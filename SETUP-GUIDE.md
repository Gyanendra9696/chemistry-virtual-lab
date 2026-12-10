# Virtual Chemistry Lab: Blogspot (front end) + Vercel (back end)

**Kaun kya karta hai:**
- **Blogspot** par students lab kholte hain. Ye front end hai (`blogger-theme.xml`).
- **Vercel** par 3 cheezein hain:
  - Lab ki JS/CSS files
  - Login/save API (`api/vlab.js`)
  - Database (Upstash Redis, free)

Sab kuch free plans par chal jaata hai.

---

## Step 1: Code GitHub par daalo
1. https://github.com par login karo, phir **New repository** banao. Naam do, jaise `chemistry-lab`. Repository Public ya Private dono chalega.
2. Repo ke andar **"uploading an existing file"** par click karo.
3. Is ZIP ko unzip karo. Uske andar ki **saari files aur folders** (`api`, `css`, `js`, `index.html`, …) drag karke daalo. Folder ke andar wala content daalna hai, folder khud nahi.
4. **Commit changes** dabao.

## Step 2: Vercel par project banao
1. https://vercel.com par jao, **Continue with GitHub** se login karo.
2. **Add New → Project** chuno, `chemistry-lab` repo par **Import** dabao.
3. Framework Preset **Other** rehne do, phir **Deploy** dabao.
4. Deploy hone ke baad aapko address milega, jaise `https://chemistry-lab-xyz.vercel.app`. **Ise copy kar lo.**

## Step 3: Database jodo (Upstash Redis)
1. Vercel par apne project mein **Storage** tab kholo.
2. **Create Database / Browse Marketplace** mein jao, **Upstash → Redis (Free)** chuno, phir **Connect to project** dabao.
3. Ye `KV_REST_API_URL` aur `KV_REST_API_TOKEN` apne aap jod deta hai.

## Step 4: Secret key daalo
1. **Settings → Environment Variables** kholo.
2. Ye variable add karo:
   - Name: `VLAB_SECRET`
   - Value: koi lamba random text (kam se kam 32 akshar). Example: `k8Hq2…` jaisa, keyboard par kuch bhi lamba type kar do.
3. ⚠️ **Is key ko baad mein kabhi mat badalna.** Badalne par sabke PIN aur login bekaar ho jayenge.
4. **Deployments → (latest) → ⋯ → Redeploy** dabao.

**Check karo:** `https://<aapka-address>.vercel.app/api/vlab` kholo. Wahan `{"ok":true,"google":…,"db":true}` dikhna chahiye.

## Step 5: Blogspot par lagao
1. https://www.blogger.com par jao. Naya blog banao, ya purana chuno.
2. **Theme → Customise (▼) → Restore → Backup** dabao. Pehle purani theme ka backup download kar lo.
3. Phir **Theme → ▼ → Edit HTML** kholo.
   - Sab kuch hata do (Ctrl+A → Delete).
   - `blogger-theme.xml` ka poora content paste karo.
4. Upar **SETTINGS** wali line mein `https://chemistry-virtual-lab-self.vercel.app` ki jagah apna Vercel address likho. Address ke end mein `/` mat lagana.
5. **Save** dabao. Ab apna blog kholo, lab chal jayegi 🎉

**Dusra tareeka:** Agar blog ki theme nahi badalni, to `blogger-post-embed.html` ka code kisi post ya page mein daalo. Post ke HTML view mein paste karna hai. Address wahan bhi badalna hai.

## Step 6 (optional): Gmail se login
1. https://console.cloud.google.com kholo. Naya project banao.
2. **APIs & Services → OAuth consent screen** bharo:
   - External chuno.
   - App name daalo, jaise "Chemistry Lab".
   - Apni email daalo.
   - Publish karo.
3. **Credentials → Create credentials → OAuth client ID** chuno:
   - Type: **Web application** chuno.
   - **Authorised JavaScript origins** mein ye dono address daalo:
     - `https://aapka-blog.blogspot.com`
     - `https://aapka-project.vercel.app`
4. Jo **Client ID** mile (`….apps.googleusercontent.com`), use do jagah daalo:
   - Vercel mein environment variable `GOOGLE_CLIENT_ID` banao, phir **Redeploy** karo.
   - Blogger theme ki SETTINGS line `window.VLAB_GOOGLE_CLIENT_ID = '…'` mein daalo.

## Optional: sirf apne blog ko API use karne do
Vercel mein `ALLOWED_ORIGINS` = `https://aapka-blog.blogspot.com,https://aapka-project.vercel.app` daalo, phir Redeploy karo.

---

## Update kaise karein
- GitHub repo mein file badlo, to Vercel apne aap naya version live kar deta hai.
- Blogger theme dobara paste nahi karni padti, kyunki JS/CSS Vercel se hi aati hai.

## Login ke baare mein
- **School login:**
  - Teacher school banata hai aur 6 akshar ka code students ko deta hai.
  - Student "New student" se roll no. aur 4-digit PIN chunta hai.
  - PIN bhool jaye to teacher dashboard mein **Reset PIN** dabaye.
- **Security:**
  - PIN server par scrypt + secret key se hash hota hai.
  - 15 minute mein 8 galat try ke baad login ruk jaata hai.
  - Login token par signature hota hai, isliye koi student dusre ka data nahi badal sakta.
- **Guest:** Bina login ke bhi sab chalta hai. Progress sirf usi browser mein rehta hai.
