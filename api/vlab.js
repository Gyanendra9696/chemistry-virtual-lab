/* Virtual Chemistry Lab — backend (Vercel serverless function)
   One endpoint: POST /api/vlab?a=<action>
   Storage: Upstash Redis over REST (Vercel Marketplace → "Upstash for Redis").
   Environment variables (Vercel → Project → Settings → Environment Variables):
     KV_REST_API_URL / KV_REST_API_TOKEN   (added automatically by the Upstash integration;
                                            UPSTASH_REDIS_REST_URL / _TOKEN also accepted)
     VLAB_SECRET        long random text — signs login tokens and salts PINs (required)
     GOOGLE_CLIENT_ID   OAuth client id for "Sign in with Google" (optional)
     ALLOWED_ORIGINS    comma list, e.g. https://yourblog.blogspot.com (optional; default allows all)
*/
const crypto = require('crypto');

const DB_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const DB_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const SECRET = process.env.VLAB_SECRET || '';
const GCID = process.env.GOOGLE_CLIENT_ID || '';
const DEV = process.env.VLAB_DEV === '1'; // local testing only: in-memory store + fake Google tokens
const ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim().replace(/\/$/, '')).filter(Boolean);

/* ---------- storage ---------- */
const mem = global.__vlabMem || (global.__vlabMem = { kv: new Map(), sets: new Map() });
async function redis(cmds) {
  if (!DB_URL || !DB_TOKEN) {
    if (!DEV) throw httpErr(500, 'Database not connected. Add Upstash Redis to this Vercel project.');
    return cmds.map(memCmd);
  }
  const r = await fetch(DB_URL.replace(/\/$/, '') + '/pipeline', {
    method: 'POST', headers: { Authorization: 'Bearer ' + DB_TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds)
  });
  if (!r.ok) throw httpErr(502, 'Database error (' + r.status + ')');
  const out = await r.json();
  return out.map(x => { if (x.error) throw httpErr(502, 'Database error: ' + x.error); return x.result; });
}
function memCmd([c, k, ...a]) {
  const kv = mem.kv, sets = mem.sets;
  switch (c) {
    case 'GET': return kv.has(k) ? kv.get(k) : null;
    case 'SET': if (a.includes('NX') && kv.has(k)) return null; kv.set(k, a[0]); return 'OK';
    case 'MGET': return [k, ...a].map(x => kv.has(x) ? kv.get(x) : null);
    case 'SADD': { const s = sets.get(k) || new Set(); sets.set(k, s); a.forEach(x => s.add(x)); return 1; }
    case 'SMEMBERS': return [...(sets.get(k) || [])];
    case 'INCR': { const v = (+kv.get(k) || 0) + 1; kv.set(k, String(v)); return v; }
    case 'EXPIRE': return 1;
    case 'DEL': kv.delete(k); return 1;
  }
  throw new Error('mem: ' + c);
}
const one = async cmd => (await redis([cmd]))[0];
const getJ = async k => { const v = await one(['GET', k]); return v ? JSON.parse(v) : null; };
const setJ = (k, v, nx) => one(nx ? ['SET', k, JSON.stringify(v), 'NX'] : ['SET', k, JSON.stringify(v)]);
const K = {
  school: c => 'vlab:school:' + c,
  stu: (c, r) => 'vlab:stu:' + c + ':' + r.toLowerCase(),
  roster: c => 'vlab:roster:' + c,
  g: sub => 'vlab:g:' + sub,
  rl: k => 'vlab:rl:' + k
};

/* ---------- helpers ---------- */
function httpErr(status, msg) { const e = new Error(msg); e.status = status; return e; }
const b64u = b => Buffer.from(b).toString('base64url');
function sign(p) { const body = b64u(JSON.stringify(p)); return body + '.' + crypto.createHmac('sha256', SECRET).update(body).digest('base64url'); }
function verify(t) {
  if (typeof t !== 'string' || !t.includes('.')) throw httpErr(401, 'Please log in again.');
  const [body, sig] = t.split('.');
  const want = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
  if (sig.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want))) throw httpErr(401, 'Please log in again.');
  const p = JSON.parse(Buffer.from(body, 'base64url').toString());
  if (!p.x || p.x < Date.now()) throw httpErr(401, 'Session expired — please log in again.');
  return p;
}
const hashPin = (pin, salt) => crypto.scryptSync(String(pin), 'vlab:' + salt + ':' + SECRET, 32).toString('hex');
const sameHash = (a, b) => typeof a === 'string' && typeof b === 'string' && a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const DAY = 864e5;

const str = (v, max, name, req = true) => {
  v = (v == null ? '' : String(v)).trim();
  if (req && !v) throw httpErr(400, 'Please fill in ' + name + '.');
  if (v.length > max) throw httpErr(400, name + ' is too long.');
  return v;
};
const code = v => { v = String(v || '').trim().toUpperCase(); if (!/^[A-Z0-9]{6}$/.test(v)) throw httpErr(400, 'School code must be 6 letters/numbers.'); return v; };
const roll = v => { v = String(v || '').trim(); if (!/^[A-Za-z0-9-]{1,12}$/.test(v)) throw httpErr(400, 'Roll number: up to 12 letters/numbers.'); return v; };
const pin4 = v => { v = String(v || ''); if (!/^\d{4}$/.test(v)) throw httpErr(400, 'PIN must be 4 digits.'); return v; };
const tpin = v => { v = String(v || ''); if (!/^\d{4,6}$/.test(v)) throw httpErr(400, 'Teacher PIN must be 4–6 digits.'); return v; };
const cls = v => { v = +v; if (!(v >= 6 && v <= 12)) throw httpErr(400, 'Class must be 6–12.'); return v; };
function progObj(v) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
  if (JSON.stringify(v).length > 150000) throw httpErr(413, 'Progress data too large.');
  return v;
}
async function rateLimit(key, max, sec) {
  const [n] = await redis([['INCR', K.rl(key)], ['EXPIRE', K.rl(key), String(sec)]]);
  if (n > max) throw httpErr(429, 'Too many tries. Please wait 15 minutes.');
}
function genCode() { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const b = crypto.randomBytes(6); let c = ''; for (let i = 0; i < 6; i++) c += A[b[i] % A.length]; return c; }
const pubStu = s => ({ code: s.code, roll: s.roll, name: s.name, cls: s.cls, avatar: s.avatar, schoolName: s.schoolName, prog: s.prog || {}, at: s.at });

async function googleUser(cred) {
  if (DEV && typeof cred === 'string' && cred.startsWith('dev:')) { const email = cred.slice(4); return { sub: 'dev-' + email, email, name: email.split('@')[0] }; }
  if (!GCID) throw httpErr(400, 'Google sign-in is not set up on the server (GOOGLE_CLIENT_ID).');
  const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(String(cred || '')));
  if (!r.ok) throw httpErr(401, 'Google sign-in failed. Try again.');
  const t = await r.json();
  if (t.aud !== GCID || !['accounts.google.com', 'https://accounts.google.com'].includes(t.iss) || +t.exp * 1000 < Date.now() || String(t.email_verified) !== 'true') throw httpErr(401, 'Google sign-in could not be verified.');
  return { sub: t.sub, email: t.email, name: t.name || '' };
}

/* ---------- actions ---------- */
const A = {
  async ping() { return { ok: true, google: !!GCID || DEV, db: !!(DB_URL && DB_TOKEN) || DEV }; },

  async createSchool(b, ip) {
    await rateLimit('cs:' + ip, 10, 3600);
    const name = str(b.name, 60, 'school name'), teacher = str(b.teacher, 40, 'your name'), city = str(b.city, 40, 'city', false), p = tpin(b.pin);
    let c = null;
    for (let i = 0; i < 8 && !c; i++) { const t = genCode(); if (await setJ(K.school(t), { name, city, teacher, tpin: hashPin(p, t + ':teacher'), created: Date.now() }, true)) c = t; }
    if (!c) throw httpErr(500, 'Could not create a code, try again.');
    return { code: c, token: sign({ k: 't', c, x: Date.now() + 30 * DAY }) };
  },

  async loginTeacher(b, ip) {
    const c = code(b.code), p = tpin(b.pin);
    await rateLimit('lt:' + c, 10, 900);
    const s = await getJ(K.school(c)); if (!s) throw httpErr(404, 'No school found with this code.');
    if (!sameHash(s.tpin, hashPin(p, c + ':teacher'))) throw httpErr(401, 'Wrong teacher PIN.');
    return { code: c, token: sign({ k: 't', c, x: Date.now() + 30 * DAY }) };
  },

  async teacherData(b) {
    const t = verify(b.token); if (t.k !== 't') throw httpErr(403, 'Teacher login needed.');
    const s = await getJ(K.school(t.c)); if (!s) throw httpErr(404, 'School not found.');
    const rolls = await one(['SMEMBERS', K.roster(t.c)]) || [];
    const vals = rolls.length ? await one(['MGET', ...rolls.map(r => K.stu(t.c, r))]) : [];
    const students = vals.filter(Boolean).map(v => pubStu(JSON.parse(v)));
    return { school: { name: s.name, city: s.city, teacher: s.teacher }, students };
  },

  async resetPin(b) {
    const t = verify(b.token); if (t.k !== 't') throw httpErr(403, 'Teacher login needed.');
    const r = roll(b.roll), key = K.stu(t.c, r), s = await getJ(key); if (!s) throw httpErr(404, 'Student not found.');
    const np = String(crypto.randomInt(1000, 10000));
    s.pin = hashPin(np, t.c + ':' + s.roll.toLowerCase()); await setJ(key, s);
    await one(['DEL', K.rl('ls:' + t.c + ':' + s.roll.toLowerCase())]);
    return { pin: np };
  },

  async register(b, ip) {
    await rateLimit('rg:' + ip, 30, 3600);
    const c = code(b.code), r = roll(b.roll), p = pin4(b.pin);
    const name = str(b.name, 40, 'your name'), k = cls(b.cls), avatar = str(b.avatar, 16, 'avatar', false) || '🧑‍🔬';
    const s = await getJ(K.school(c)); if (!s) throw httpErr(404, 'No school found with this code. Ask your teacher for the code.');
    const doc = { code: c, roll: r, name, cls: k, avatar, schoolName: s.name, pin: hashPin(p, c + ':' + r.toLowerCase()), prog: {}, created: Date.now(), at: Date.now() };
    if (!await setJ(K.stu(c, r), doc, true)) throw httpErr(409, 'This roll number is already registered. Use “School login”, or ask your teacher to reset your PIN.');
    await one(['SADD', K.roster(c), r.toLowerCase()]);
    return { token: sign({ k: 's', c, r: r.toLowerCase(), x: Date.now() + 120 * DAY }), student: pubStu(doc) };
  },

  async login(b) {
    const c = code(b.code), r = roll(b.roll), p = pin4(b.pin), rl = r.toLowerCase();
    await rateLimit('ls:' + c + ':' + rl, 8, 900);
    if (!await one(['GET', K.school(c)])) throw httpErr(404, 'No school found with this code.');
    const s = await getJ(K.stu(c, r)); if (!s) throw httpErr(404, 'Roll number not registered in this school. Use “New student”.');
    if (!sameHash(s.pin, hashPin(p, c + ':' + rl))) throw httpErr(401, 'Wrong PIN.');
    return { token: sign({ k: 's', c, r: rl, x: Date.now() + 120 * DAY }), student: pubStu(s) };
  },

  async google(b) {
    const g = await googleUser(b.credential);
    const u = await getJ(K.g(g.sub)) || { prog: {}, created: Date.now() };
    u.email = g.email; u.name = g.name; u.at = Date.now(); await setJ(K.g(g.sub), u);
    return { token: sign({ k: 'g', g: g.sub, x: Date.now() + 60 * DAY }), user: { email: u.email, name: u.name, prog: u.prog || {} } };
  },

  async me(b) {
    const t = verify(b.token);
    if (t.k === 's') { const s = await getJ(K.stu(t.c, t.r)); if (!s) throw httpErr(401, 'Account not found — please log in again.'); return { student: pubStu(s) }; }
    if (t.k === 'g') { const u = await getJ(K.g(t.g)); if (!u) throw httpErr(401, 'Please sign in again.'); return { user: { email: u.email, name: u.name, prog: u.prog || {} } }; }
    if (t.k === 't') { return { teacher: { code: t.c } }; }
    throw httpErr(401, 'Please log in again.');
  },

  async save(b) {
    const t = verify(b.token), prog = progObj(b.prog);
    if (t.k === 's') {
      const key = K.stu(t.c, t.r), s = await getJ(key); if (!s) throw httpErr(401, 'Please log in again.');
      s.prog = prog; s.at = Date.now();
      if (b.profile) { s.name = str(b.profile.name, 40, 'name'); s.cls = cls(b.profile.cls); s.avatar = str(b.profile.avatar, 16, 'avatar', false) || s.avatar; }
      await setJ(key, s); return { ok: true, at: s.at };
    }
    if (t.k === 'g') { const key = K.g(t.g), u = await getJ(key); if (!u) throw httpErr(401, 'Please sign in again.'); u.prog = prog; u.at = Date.now(); await setJ(key, u); return { ok: true, at: u.at }; }
    throw httpErr(403, 'Student login needed.');
  }
};

/* ---------- handler ---------- */
module.exports = async function handler(req, res) {
  const origin = (req.headers.origin || '').replace(/\/$/, '');
  const allow = !ORIGINS.length ? '*' : (ORIGINS.includes(origin) ? origin : ORIGINS[0]);
  res.setHeader('Access-Control-Allow-Origin', allow);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
  const send = (s, o) => { res.statusCode = s; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); };
  try {
    if (!SECRET && !DEV) throw httpErr(500, 'Server not set up: add VLAB_SECRET in Vercel environment variables.');
    const url = new URL(req.url, 'http://x'), a = url.searchParams.get('a') || 'ping';
    if (!Object.prototype.hasOwnProperty.call(A, a)) throw httpErr(404, 'Unknown action');
    let b = req.body;
    if (typeof b === 'string') { try { b = JSON.parse(b || '{}'); } catch (e) { b = {}; } }
    if (!b || typeof b !== 'object') b = {};
    const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
    send(200, await A[a](b, ip));
  } catch (e) {
    send(e.status || 500, { error: e.status ? e.message : 'Server error' });
    if (!e.status) console.error(e);
  }
};
