/* Reaction Mixer — chemicals and reactions (NCERT Class 6–12 level) */
window.MIX=(function(){
/* t: liq (solution/liquid) · metal · powder (solid) · gas · cryst (crystals) */
const CH={
 HCl:{n:'Dilute hydrochloric acid',f:'HCl',g:'Acids',t:'liq',c:'#eef5fa'},
 H2SO4:{n:'Dilute sulphuric acid',f:'H₂SO₄',g:'Acids',t:'liq',c:'#eef5fa'},
 HNO3:{n:'Dilute nitric acid',f:'HNO₃',g:'Acids',t:'liq',c:'#f3f6f0'},
 AcOH:{n:'Ethanoic acid (vinegar)',f:'CH₃COOH',g:'Acids',t:'liq',c:'#f5f3ea'},
 NaOH:{n:'Sodium hydroxide solution',f:'NaOH',g:'Bases',t:'liq',c:'#f1f5f8'},
 CaOH2:{n:'Lime water',f:'Ca(OH)₂',g:'Bases',t:'liq',c:'#f3f6f8'},
 NH3:{n:'Ammonia solution',f:'NH₃(aq)',g:'Bases',t:'liq',c:'#f1f6f9'},
 Zn:{n:'Zinc granules',f:'Zn',g:'Metals',t:'metal',c:'#9aa5b1'},
 Mg:{n:'Magnesium ribbon',f:'Mg',g:'Metals',t:'metal',c:'#c9ced4'},
 Fe:{n:'Iron nails / filings',f:'Fe',g:'Metals',t:'metal',c:'#6c757d'},
 Cu:{n:'Copper turnings',f:'Cu',g:'Metals',t:'metal',c:'#c8743a'},
 Al:{n:'Aluminium foil',f:'Al',g:'Metals',t:'metal',c:'#dee2e6'},
 Na:{n:'Sodium (small piece)',f:'Na',g:'Metals',t:'metal',c:'#ced4da'},
 CuSO4:{n:'Copper sulphate solution',f:'CuSO₄',g:'Salts',t:'liq',c:'#3c8fd8'},
 FeSO4:{n:'Ferrous sulphate solution',f:'FeSO₄',g:'Salts',t:'liq',c:'#c7e0b4'},
 ZnSO4:{n:'Zinc sulphate solution',f:'ZnSO₄',g:'Salts',t:'liq',c:'#f1f5f8'},
 AgNO3:{n:'Silver nitrate solution',f:'AgNO₃',g:'Salts',t:'liq',c:'#f3f5f7'},
 BaCl2:{n:'Barium chloride solution',f:'BaCl₂',g:'Salts',t:'liq',c:'#f2f5f8'},
 PbNO3:{n:'Lead nitrate solution',f:'Pb(NO₃)₂',g:'Salts',t:'liq',c:'#f2f5f8'},
 KI:{n:'Potassium iodide solution',f:'KI',g:'Salts',t:'liq',c:'#f3f5f7'},
 NaCl:{n:'Sodium chloride solution',f:'NaCl',g:'Salts',t:'liq',c:'#f1f5f8'},
 Na2SO4:{n:'Sodium sulphate solution',f:'Na₂SO₄',g:'Salts',t:'liq',c:'#f1f5f8'},
 FeCl3:{n:'Ferric chloride solution',f:'FeCl₃',g:'Salts',t:'liq',c:'#d9a33a'},
 KSCN:{n:'Potassium thiocyanate',f:'KSCN',g:'Salts',t:'liq',c:'#f2f5f7'},
 Na2S2O3:{n:'Sodium thiosulphate',f:'Na₂S₂O₃',g:'Salts',t:'liq',c:'#f2f5f7'},
 KMnO4:{n:'Potassium permanganate (acidified)',f:'KMnO₄',g:'Salts',t:'liq',c:'#7b1fa2'},
 NH4Cl:{n:'Ammonium chloride',f:'NH₄Cl',g:'Salts',t:'powder',c:'#f8f9fa'},
 CaCO3:{n:'Marble chips',f:'CaCO₃',g:'Carbonates & oxides',t:'powder',c:'#f1f3f5'},
 Na2CO3:{n:'Sodium carbonate',f:'Na₂CO₃',g:'Carbonates & oxides',t:'powder',c:'#ffffff'},
 NaHCO3:{n:'Baking soda',f:'NaHCO₃',g:'Carbonates & oxides',t:'powder',c:'#ffffff'},
 CaO:{n:'Quicklime',f:'CaO',g:'Carbonates & oxides',t:'powder',c:'#f8f9fa'},
 CuO:{n:'Copper(II) oxide',f:'CuO',g:'Carbonates & oxides',t:'powder',c:'#2b2d31'},
 MnO2:{n:'Manganese dioxide',f:'MnO₂',g:'Carbonates & oxides',t:'powder',c:'#343a40'},
 aCuSO4:{n:'Anhydrous copper sulphate (white)',f:'CuSO₄',g:'Crystals (heat these)',t:'powder',c:'#f4f4f0'},
 CuSO4x:{n:'Blue vitriol crystals',f:'CuSO₄·5H₂O',g:'Crystals (heat these)',t:'cryst',c:'#2f7fd0'},
 FeSO4x:{n:'Green vitriol crystals',f:'FeSO₄·7H₂O',g:'Crystals (heat these)',t:'cryst',c:'#9fd09a'},
 PbNO3s:{n:'Lead nitrate powder',f:'Pb(NO₃)₂',g:'Crystals (heat these)',t:'powder',c:'#ffffff'},
 Sugar:{n:'Sugar',f:'C₁₂H₂₂O₁₁',g:'Crystals (heat these)',t:'cryst',c:'#fffdf5'},
 H2O:{n:'Water',f:'H₂O',g:'Others',t:'liq',c:'#d6ecf7'},
 H2O2:{n:'Hydrogen peroxide',f:'H₂O₂',g:'Others',t:'liq',c:'#eef5fa'},
 CO2:{n:'Carbon dioxide gas',f:'CO₂',g:'Others',t:'gas',c:'#ffffff'},
 Phth:{n:'Phenolphthalein',f:'Phenolphthalein',g:'Indicators',t:'liq',c:'#f8f9fa'},
 MO:{n:'Methyl orange',f:'Methyl orange',g:'Indicators',t:'liq',c:'#f59f00'},
 I2:{n:'Iodine solution',f:'I₂ (in KI)',g:'Indicators',t:'liq',c:'#b5651d'},
 BrW:{n:'Bromine water',f:'Br₂(aq)',g:'Indicators',t:'liq',c:'#e8892a'},
 Bened:{n:'Benedict’s reagent',f:'Benedict’s',g:'Indicators',t:'liq',c:'#3e7ed6'},
 Tollens:{n:'Tollens’ reagent',f:'[Ag(NH₃)₂]⁺',g:'Indicators',t:'liq',c:'#f3f5f7'},
 EtOH:{n:'Ethanol',f:'C₂H₅OH',g:'Organic',t:'liq',c:'#f5f7f9'},
 Phenol:{n:'Phenol solution',f:'C₆H₅OH',g:'Organic',t:'liq',c:'#f7f3ee'},
 Starch:{n:'Starch solution',f:'Starch',g:'Organic',t:'liq',c:'#f4f4f2'},
 Glucose:{n:'Glucose solution',f:'C₆H₁₂O₆',g:'Organic',t:'liq',c:'#f5f6f2'},
 Oil:{n:'Vegetable oil',f:'Oil (C=C)',g:'Organic',t:'liq',c:'#f2d785'}
};
const GROUPS=['Acids','Bases','Metals','Salts','Carbonates & oxides','Indicators','Organic','Crystals (heat these)','Others'];
const R={};const key=(a,b)=>b?[a,b].sort().join('+'):a;
const add=(a,b,o)=>{R[key(a,b)]=o};
const H2T='Bring a burning splint near: the gas burns with a “pop” → hydrogen.',CO2T='Pass the gas through lime water: it turns milky → carbon dioxide.',O2T='A glowing splint bursts into flame → oxygen.';
const C10A='Class 10 · Ch 2 Acids, Bases and Salts',C10R='Class 10 · Ch 1 Chemical Reactions and Equations',C10M='Class 10 · Ch 3 Metals and Non-metals',C12C='Class 12 · Ch 5 Coordination Compounds';
const metalAcid=(m,acid,eq,o={})=>add(m,acid,Object.assign({eq,type:'Displacement (metal + acid)',gas:{n:'H₂',k:.8},consume:1,temp:5,obs:['Bubbles of colourless gas on the metal','The metal slowly dissolves','The mixture becomes warm'],test:H2T,why:`${CH[m].n.split(' ')[0]} is more reactive than hydrogen, so it pushes hydrogen out of the acid.`,cls:C10A,prod:'Salt + hydrogen gas'},o));
metalAcid('Zn','HCl','Zn + 2HCl → ZnCl₂ + H₂↑');
metalAcid('Zn','H2SO4','Zn + H₂SO₄ → ZnSO₄ + H₂↑');
metalAcid('Mg','HCl','Mg + 2HCl → MgCl₂ + H₂↑',{gas:{n:'H₂',k:1},temp:14,obs:['Vigorous fizzing','Magnesium disappears quickly','The beaker becomes hot']});
metalAcid('Mg','H2SO4','Mg + H₂SO₄ → MgSO₄ + H₂↑',{gas:{n:'H₂',k:1},temp:14,obs:['Vigorous fizzing','Magnesium disappears quickly','The beaker becomes hot']});
metalAcid('Fe','HCl','Fe + 2HCl → FeCl₂ + H₂↑',{gas:{n:'H₂',k:.4},sol:'#cfe5c0',temp:2,obs:['Slow bubbles on iron','Solution turns pale green (Fe²⁺)']});
metalAcid('Fe','H2SO4','Fe + H₂SO₄ → FeSO₄ + H₂↑',{gas:{n:'H₂',k:.4},sol:'#cfe5c0',temp:2,obs:['Slow bubbles on iron','Solution turns pale green (Fe²⁺)']});
metalAcid('Al','HCl','2Al + 6HCl → 2AlCl₃ + 3H₂↑',{gas:{n:'H₂',k:.7},temp:10,obs:['Slow at first (oxide layer), then brisk fizzing','Foil dissolves; mixture gets warm']});
metalAcid('Mg','AcOH','Mg + 2CH₃COOH → (CH₃COO)₂Mg + H₂↑',{gas:{n:'H₂',k:.55},temp:4,obs:['Steady bubbling (slower than with HCl — weak acid)']});
metalAcid('Zn','AcOH','Zn + 2CH₃COOH → (CH₃COO)₂Zn + H₂↑',{gas:{n:'H₂',k:.2},temp:1,obs:['Very slow bubbles — ethanoic acid is a weak acid']});
metalAcid('Na','HCl','2Na + 2HCl → 2NaCl + H₂↑',{gas:{n:'H₂',k:1},flame:'#ffb703',temp:30,obs:['Violent reaction with a hissing sound','Hydrogen catches fire with a yellow flame'],safety:'Extremely dangerous — never done in a school lab.'});
const noMA=(m,acid)=>add(m,acid,{none:1,why:`${CH[m].n.split(' ')[0]} is below hydrogen in the reactivity series, so it cannot displace hydrogen from a dilute acid.`,cls:C10M});
noMA('Cu','HCl');noMA('Cu','H2SO4');noMA('Cu','AcOH');
add('Cu','HNO3',{eq:'3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O',type:'Redox (oxidising acid)',gas:{n:'NO',k:.7},fumes:'#a0522d',sol:'#4f9ee8',consume:1,temp:6,obs:['Copper dissolves','Solution turns blue (Cu²⁺)','Colourless NO gas turns brown (NO₂) in air'],why:'Nitric acid is an oxidising acid: its nitrate ion, not H⁺, oxidises copper, so even an unreactive metal dissolves.',cls:'Class 12 · Ch 7 p-Block (NCERT 2022 edition)',prod:'Copper nitrate + nitric oxide + water',safety:'Nitrogen oxides are toxic — use a fume hood.'});
add('Na','H2O',{eq:'2Na + 2H₂O → 2NaOH + H₂↑',type:'Metal + water',gas:{n:'H₂',k:1},flame:'#ffb703',consume:1,temp:30,obs:['Sodium melts into a shiny ball and darts around','Hissing; hydrogen may catch fire','Solution becomes basic (NaOH)'],test:'Add phenolphthalein — it turns pink (NaOH formed).',why:'Sodium is so reactive that it displaces hydrogen even from cold water.',cls:C10M,prod:'Sodium hydroxide + hydrogen',safety:'Teacher demonstration only, with a rice-sized piece.'});
add('Mg','H2O',{heat:1,eq:'Mg + 2H₂O → Mg(OH)₂ + H₂↑',type:'Metal + water',gas:{n:'H₂',k:.3},consume:.4,temp:0,obs:['Slow bubbles in hot water','Magnesium floats as bubbles stick to it'],why:'Magnesium reacts very slowly with cold water but faster with hot water.',cls:C10M,prod:'Magnesium hydroxide + hydrogen'});
add('CaO','H2O',{eq:'CaO + H₂O → Ca(OH)₂ + heat',type:'Combination (exothermic)',cloud:'#ffffff',cloudK:.55,consume:1,temp:45,steam:1,obs:['Hissing sound','A lot of heat is given out — steam rises','A milky suspension (slaked lime) forms'],why:'Quicklime combines with water to form slaked lime; the reaction releases a large amount of heat.',cls:C10R,prod:'Calcium hydroxide (slaked lime)',safety:'Very hot — do not touch the beaker.'});
add('aCuSO4','H2O',{eq:'CuSO₄ (white) + 5H₂O → CuSO₄·5H₂O (blue)',type:'Hydration',sol:'#3c8fd8',consume:1,temp:6,obs:['White powder turns blue','The beaker becomes slightly warm'],why:'Anhydrous copper sulphate takes up water of crystallisation and becomes blue — a test for water.',cls:C10A,prod:'Hydrated copper sulphate (blue)'});
const disp=(m,s,eq,sol,dep,o={})=>add(m,s,Object.assign({eq,type:'Displacement reaction',sol,deposit:dep,consume:.3,temp:3,why:`${CH[m].n.split(' ')[0]} is more reactive than the metal in the salt, so it displaces it.`,cls:C10R,prod:'New salt + less reactive metal'},o));
disp('Fe','CuSO4','Fe + CuSO₄ → FeSO₄ + Cu','#a6d49f','#b4572e',{obs:['Brown coating of copper on iron','Blue solution turns pale green']});
disp('Zn','CuSO4','Zn + CuSO₄ → ZnSO₄ + Cu','#e9f1f6','#b4572e',{obs:['Reddish-brown copper deposits on zinc','Blue colour fades to colourless']});
disp('Mg','CuSO4','Mg + CuSO₄ → MgSO₄ + Cu','#e9f1f6','#b4572e',{temp:8,obs:['Fast reddish-brown deposit','Blue colour disappears','Beaker becomes warm']});
disp('Al','CuSO4','2Al + 3CuSO₄ → Al₂(SO₄)₃ + 3Cu','#dbe9f2','#b4572e',{obs:['Slow brown deposit on aluminium','Blue colour slowly fades']});
disp('Cu','AgNO3','Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag','#7fb6ea','#e9ecef',{obs:['Shiny silver crystals grow on copper','Colourless solution turns blue']});
disp('Fe','AgNO3','Fe + 2AgNO₃ → Fe(NO₃)₂ + 2Ag','#d7e8c9','#e9ecef',{obs:['Silver-grey deposit on iron','Solution turns pale green']});
disp('Zn','AgNO3','Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag','#f1f5f8','#e9ecef',{obs:['Grey-silver crystals form on zinc']});
disp('Zn','FeSO4','Zn + FeSO₄ → ZnSO₄ + Fe','#eef3f6','#495057',{obs:['Dark grey iron deposits on zinc','Pale green colour fades']});
disp('Mg','ZnSO4','Mg + ZnSO₄ → MgSO₄ + Zn','#f1f5f8','#868e96',{obs:['Grey zinc deposits on magnesium']});
const noD=(m,s,than)=>add(m,s,{none:1,why:`${CH[m].n.split(' ')[0]} is less reactive than ${than}, so it cannot displace it from its salt solution.`,cls:C10R});
noD('Cu','FeSO4','iron');noD('Cu','ZnSO4','zinc');noD('Fe','ZnSO4','zinc');noD('Cu','CuSO4','itself (same metal)');
const neut=(a,b,eq,o={})=>add(a,b,Object.assign({eq,type:'Neutralisation',temp:6,obs:['No visible change','The mixture becomes warm (heat released)'],why:'An acid and a base cancel each other: H⁺ + OH⁻ → H₂O, forming a salt and water and releasing heat.',cls:C10A,prod:'Salt + water',test:'Add a drop of phenolphthalein first to see the colour vanish at neutralisation.'},o));
neut('HCl','NaOH','HCl + NaOH → NaCl + H₂O');neut('H2SO4','NaOH','H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O');neut('HNO3','NaOH','HNO₃ + NaOH → NaNO₃ + H₂O');
neut('AcOH','NaOH','CH₃COOH + NaOH → CH₃COONa + H₂O',{temp:3});neut('HCl','CaOH2','2HCl + Ca(OH)₂ → CaCl₂ + 2H₂O');neut('H2SO4','CaOH2','H₂SO₄ + Ca(OH)₂ → CaSO₄ + 2H₂O');
neut('HCl','NH3','HCl + NH₃ → NH₄Cl',{fumes:'#ffffff',obs:['White fumes of ammonium chloride above the beaker','Mixture becomes warm']});
const carb=(a,b,eq,o={})=>add(a,b,Object.assign({eq,type:'Acid + carbonate',gas:{n:'CO₂',k:.9},consume:1,temp:1,obs:['Brisk effervescence (fizzing)','The solid dissolves'],test:CO2T,why:'Acids react with carbonates and hydrogen carbonates to give a salt, water and carbon dioxide.',cls:C10A,prod:'Salt + water + carbon dioxide'},o));
carb('HCl','Na2CO3','Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑');carb('HCl','NaHCO3','NaHCO₃ + HCl → NaCl + H₂O + CO₂↑',{gas:{n:'CO₂',k:1}});carb('HCl','CaCO3','CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑',{gas:{n:'CO₂',k:.8}});
carb('H2SO4','Na2CO3','Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑');carb('H2SO4','NaHCO3','2NaHCO₃ + H₂SO₄ → Na₂SO₄ + 2H₂O + 2CO₂↑',{gas:{n:'CO₂',k:1}});
carb('H2SO4','CaCO3','CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂↑',{gas:{n:'CO₂',k:.35},consume:.3,obs:['Fizzing starts, then slows down','Insoluble CaSO₄ coats the marble and stops the reaction']});
carb('AcOH','NaHCO3','CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑',{gas:{n:'CO₂',k:1},foam:1,temp:-3,obs:['Very vigorous fizzing and foam','The mixture feels slightly cold (endothermic)']});
carb('AcOH','Na2CO3','2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑');carb('AcOH','CaCO3','2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + H₂O + CO₂↑',{gas:{n:'CO₂',k:.4},obs:['Slow fizzing on the marble chips']});
add('CaOH2','CO2',{eq:'Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O',type:'Precipitation (test for CO₂)',bubbleIn:1,cloud:'#ffffff',cloudK:.75,obs:['Clear lime water turns milky','A white precipitate of calcium carbonate forms'],why:'CO₂ reacts with lime water to form insoluble calcium carbonate — this is the test for carbon dioxide.',cls:C10A,prod:'Calcium carbonate (white) + water'});
const ppt=(a,b,eq,col,name,o={})=>add(a,b,Object.assign({eq,type:'Double displacement (precipitation)',ppt:col,obs:[`A ${name} precipitate forms at once`,'It slowly settles to the bottom'],why:'Two soluble salts exchange ions; one of the new compounds is insoluble and separates out as a precipitate.',cls:C10R,prod:eq.split('→')[1].trim()},o));
ppt('AgNO3','NaCl','AgNO₃ + NaCl → AgCl↓ + NaNO₃','#f8f9fa','white curdy (AgCl)');
ppt('AgNO3','HCl','AgNO₃ + HCl → AgCl↓ + HNO₃','#f8f9fa','white curdy (AgCl)',{type:'Precipitation (test for Cl⁻)'});
ppt('AgNO3','KI','AgNO₃ + KI → AgI↓ + KNO₃','#f2d43a','yellow (AgI)',{cls:'Class 12 · Ch 6 Haloalkanes (test for I⁻)'});
ppt('AgNO3','NaOH','2AgNO₃ + 2NaOH → Ag₂O↓ + 2NaNO₃ + H₂O','#7a4b26','brown (Ag₂O)',{cls:'Class 12 · Ch 8 (preparing Tollens’ reagent)'});
ppt('BaCl2','Na2SO4','BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl','#ffffff','white (BaSO₄)');
ppt('BaCl2','H2SO4','BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl','#ffffff','white (BaSO₄)',{type:'Precipitation (test for SO₄²⁻)'});
ppt('BaCl2','CuSO4','BaCl₂ + CuSO₄ → BaSO₄↓ + CuCl₂','#ffffff','white (BaSO₄)',{sol:'#5aa9c8',obs:['White precipitate forms','Solution stays blue-green (CuCl₂)']});
ppt('PbNO3','KI','Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃','#ffd60a','bright yellow (PbI₂)',{obs:['A brilliant yellow precipitate forms instantly','It settles as “golden rain”']});
ppt('PbNO3','NaCl','Pb(NO₃)₂ + 2NaCl → PbCl₂↓ + 2NaNO₃','#ffffff','white (PbCl₂)');
ppt('PbNO3','H2SO4','Pb(NO₃)₂ + H₂SO₄ → PbSO₄↓ + 2HNO₃','#ffffff','white (PbSO₄)');
ppt('CuSO4','NaOH','CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄','#7fb8e6','pale blue (Cu(OH)₂)',{sol:'#e6f0f6',obs:['A pale blue jelly-like precipitate forms','The blue colour moves into the precipitate']});
ppt('FeSO4','NaOH','FeSO₄ + 2NaOH → Fe(OH)₂↓ + Na₂SO₄','#5f7f4f','dirty green (Fe(OH)₂)',{sol:'#eef3ea'});
ppt('FeCl3','NaOH','FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl','#a0522d','reddish-brown (Fe(OH)₃)',{sol:'#f3ece4'});
ppt('FeCl3','NH3','FeCl₃ + 3NH₄OH → Fe(OH)₃↓ + 3NH₄Cl','#a0522d','reddish-brown (Fe(OH)₃)',{sol:'#f3ece4'});
ppt('ZnSO4','NaOH','ZnSO₄ + 2NaOH → Zn(OH)₂↓ + Na₂SO₄','#ffffff','white gelatinous (Zn(OH)₂)');
ppt('CuSO4','KI','2CuSO₄ + 4KI → 2CuI↓ + I₂ + 2K₂SO₄','#efe4cf','off-white (CuI)',{sol:'#8a5a2b',type:'Redox + precipitation',obs:['Solution turns brown (iodine released)','Off-white CuI precipitate forms'],cls:'Class 12 · Ch 4 d- and f-Block'});
add('CuSO4','NH3',{eq:'CuSO₄ + 4NH₃ → [Cu(NH₃)₄]SO₄',type:'Complex formation',sol:'#1f3ab8',cloud:'#9fc5ea',cloudK:.6,cloudFade:1,obs:['A pale blue precipitate forms first','With more ammonia it dissolves','An intense deep-blue solution forms'],why:'Ammonia molecules replace water around Cu²⁺ and form the deep-blue tetraamminecopper(II) complex ion.',cls:C12C,prod:'[Cu(NH₃)₄]²⁺ (deep blue)'});
add('FeCl3','KSCN',{eq:'Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺',type:'Complex formation (test for Fe³⁺)',sol:'#b3141b',obs:['Blood-red colour appears at once'],why:'Thiocyanate binds Fe³⁺ to form a blood-red complex ion — a sensitive test for Fe³⁺.',cls:'Class 11 · Ch 6 Equilibrium',prod:'[Fe(SCN)]²⁺ (blood red)'});
add('FeSO4','KMnO4',{eq:'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O',type:'Redox reaction',sol:'#f3ecc0',obs:['Purple colour of permanganate disappears','Solution becomes pale yellow (Fe³⁺)'],why:'Fe²⁺ is oxidised to Fe³⁺ and purple MnO₄⁻ is reduced to almost colourless Mn²⁺.',cls:'Class 11 · Ch 7 Redox Reactions',prod:'Mn²⁺ + Fe³⁺ + water'});
add('H2O2','KMnO4',{eq:'2MnO₄⁻ + 5H₂O₂ + 6H⁺ → 2Mn²⁺ + 5O₂↑ + 8H₂O',type:'Redox reaction',sol:'#f4f1f6',gas:{n:'O₂',k:.8},obs:['Purple colour disappears','Bubbles of oxygen'],test:O2T,why:'H₂O₂ reduces permanganate and is itself oxidised to oxygen gas.',cls:'Class 11 · Ch 7 Redox Reactions',prod:'Mn²⁺ + oxygen + water'});
add('H2O2','MnO2',{eq:'2H₂O₂ —(MnO₂)→ 2H₂O + O₂↑',type:'Catalytic decomposition',gas:{n:'O₂',k:1},foam:1,temp:12,steam:.4,obs:['Very fast bubbling and foam','The beaker gets warm','The black MnO₂ is not used up'],test:O2T,why:'MnO₂ is a catalyst: it speeds up the breakdown of hydrogen peroxide but is not used up.',cls:'Class 12 · Ch 3 Chemical Kinetics',prod:'Water + oxygen'});
add('CuO','HCl',{eq:'CuO + 2HCl → CuCl₂ + H₂O',type:'Basic oxide + acid',sol:'#3fa7a0',consume:1,temp:3,obs:['Black powder dissolves','Solution turns blue-green (CuCl₂)'],why:'Metal oxides are basic; they react with acids to give a salt and water.',cls:C10A,prod:'Copper(II) chloride + water'});
add('CuO','H2SO4',{heat:1,eq:'CuO + H₂SO₄ → CuSO₄ + H₂O',type:'Basic oxide + acid',sol:'#3c8fd8',consume:1,obs:['On warming, black powder dissolves','Solution turns blue (CuSO₄)'],why:'Metal oxides are basic; they react with acids to give a salt and water.',cls:C10A,prod:'Copper sulphate + water'});
const ind=(a,b,col,txt,cls)=>add(a,b,{eq:txt,type:'Indicator test',sol:col,obs:[`Colour becomes ${txt.split('→')[1]?txt.split('→')[1].trim():txt}`],why:'Indicators change colour depending on whether the solution is acidic or basic.',cls:cls||C10A,prod:'No new product — only the indicator colour changes'});
['NaOH','CaOH2','NH3'].forEach(b=>ind(b,'Phth','#f06595','Phenolphthalein → pink (basic)'));
ind('Na2CO3','Phth','#f06595','Phenolphthalein → pink (basic salt)');ind('NaHCO3','Phth','#f7b0cc','Phenolphthalein → light pink (weakly basic)');
['HCl','H2SO4','AcOH','HNO3'].forEach(a=>ind(a,'Phth','#f8f9fa','Phenolphthalein → stays colourless (acidic)'));
['HCl','H2SO4','HNO3'].forEach(a=>ind(a,'MO','#e03131','Methyl orange → red (acidic)'));ind('AcOH','MO','#f0603a','Methyl orange → red-orange (weak acid)');
['NaOH','NH3','CaOH2'].forEach(b=>ind(b,'MO','#fcc419','Methyl orange → yellow (basic)'));
add('Starch','I2',{eq:'Starch + I₂ → blue-black complex',type:'Test for starch',sol:'#1c1a4e',obs:['Intense blue-black colour'],why:'Iodine fits inside the coiled starch (amylose) chains and gives a blue-black colour.',cls:'Class 12 · Ch 10 Biomolecules',prod:'Starch–iodine complex'});
add('Glucose','Bened',{heat:1,eq:'Glucose (–CHO) + Cu²⁺ → Cu₂O↓ (brick red)',type:'Test for reducing sugar',sol:'#d9762f',solPath:['#3e7ed6','#4fb36a','#e0c341','#d9762f'],ppt:'#b5452a',obs:['On heating: blue → green → yellow → orange','A brick-red precipitate of Cu₂O forms'],why:'Glucose has a free aldehyde group that reduces blue Cu²⁺ to brick-red copper(I) oxide.',cls:'Class 12 · Ch 10 Biomolecules',prod:'Copper(I) oxide (brick red)'});
add('Starch','Bened',{heat:1,none:1,why:'Starch is a non-reducing sugar, so it does not reduce Benedict’s reagent — the solution stays blue.',cls:'Class 12 · Ch 10 Biomolecules'});
add('Glucose','Tollens',{heat:1,eq:'RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag↓ + 2H₂O + 4NH₃',type:'Tollens’ (silver mirror) test',mirror:1,obs:['A shiny silver mirror forms on the inside of the glass'],why:'The aldehyde group of glucose reduces Ag⁺ to metallic silver, which coats the glass.',cls:'Class 12 · Ch 8 Aldehydes and Ketones',prod:'Silver metal (mirror)'});
add('EtOH','Na',{eq:'2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑',type:'Alcohol + sodium',gas:{n:'H₂',k:.6},consume:1,temp:6,obs:['Steady effervescence','Sodium slowly disappears'],test:H2T,why:'The O–H hydrogen of alcohols is slightly acidic and is replaced by sodium.',cls:'Class 12 · Ch 7 Alcohols, Phenols and Ethers',prod:'Sodium ethoxide + hydrogen'});
add('AcOH','EtOH',{heat:1,eq:'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄)',type:'Esterification',smell:'#e64980',temp:0,obs:['On warming with a few drops of conc. H₂SO₄…','A sweet, fruity smell of ester'],why:'An acid and an alcohol condense to form an ester and water; conc. H₂SO₄ is the catalyst.',cls:'Class 10 · Ch 4 Carbon and its Compounds',prod:'Ethyl ethanoate (ester) + water'});
add('FeCl3','Phenol',{eq:'6C₆H₅OH + Fe³⁺ → [Fe(OC₆H₅)₆]³⁻ + 6H⁺',type:'Test for phenol',sol:'#6b2fa0',obs:['Violet colour appears'],why:'Phenols form a violet complex with neutral ferric chloride.',cls:'Class 12 · Ch 7 Alcohols, Phenols and Ethers',prod:'Violet iron–phenoxide complex'});
add('BrW','Phenol',{eq:'C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr',type:'Electrophilic substitution',sol:'#f6f4ea',ppt:'#ffffff',obs:['Orange bromine water is decolourised','A white precipitate of 2,4,6-tribromophenol forms'],why:'The –OH group activates the benzene ring so strongly that bromine substitutes at three positions.',cls:'Class 12 · Ch 7 Alcohols, Phenols and Ethers',prod:'2,4,6-Tribromophenol (white)'});
add('BrW','Oil',{eq:'>C=C< + Br₂ → >C(Br)–C(Br)<',type:'Addition (test for unsaturation)',sol:'#f6efd4',obs:['Orange colour of bromine water disappears on shaking'],why:'Vegetable oils contain C=C double bonds; bromine adds across them.',cls:'Class 11 · Ch 9 Hydrocarbons',prod:'Brominated (saturated) oil'});
add('NH4Cl','NaOH',{heat:1,eq:'NH₄Cl + NaOH → NaCl + H₂O + NH₃↑',type:'Ammonium salt + base',gas:{n:'NH₃',k:.4},smell:'#74c0fc',consume:1,obs:['Pungent smell of ammonia on warming','Moist red litmus held at the mouth turns blue'],test:'Moist red litmus turns blue → ammonia.',why:'Bases drive out ammonia gas from ammonium salts.',cls:C10A,prod:'Sodium chloride + water + ammonia'});
add('CaOH2','NH4Cl',{heat:1,eq:'2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃↑',type:'Ammonium salt + base',gas:{n:'NH₃',k:.4},smell:'#74c0fc',consume:1,obs:['Pungent smell of ammonia on warming'],test:'Moist red litmus turns blue → ammonia.',why:'Bases drive out ammonia gas from ammonium salts.',cls:C10A,prod:'Calcium chloride + water + ammonia'});
add('HCl','Na2S2O3',{eq:'Na₂S₂O₃ + 2HCl → 2NaCl + SO₂ + S↓ + H₂O',type:'Precipitation (sulphur)',cloud:'#f2e3a0',cloudK:.9,smell:'#adb5bd',obs:['Solution slowly turns milky pale-yellow (sulphur)','Smell of sulphur dioxide'],why:'Thiosulphate decomposes in acid to give finely divided sulphur; the rate depends on temperature and concentration.',cls:'Class 12 · Ch 3 Chemical Kinetics',prod:'Sulphur + sulphur dioxide + salt'});
add('NaOH','Zn',{heat:1,eq:'Zn + 2NaOH → Na₂ZnO₂ + H₂↑',type:'Metal + base',gas:{n:'H₂',k:.4},consume:.6,obs:['On warming, bubbles of hydrogen'],test:H2T,why:'Zinc (an amphoteric metal) reacts with hot sodium hydroxide to form sodium zincate and hydrogen.',cls:C10A,prod:'Sodium zincate + hydrogen'});
add('Al','NaOH',{eq:'2Al + 2NaOH + 2H₂O → 2NaAlO₂ + 3H₂↑',type:'Metal + base',gas:{n:'H₂',k:.7},consume:1,temp:15,obs:['Vigorous bubbling after a short delay','The mixture becomes hot'],test:H2T,why:'Aluminium is amphoteric and reacts with sodium hydroxide, releasing hydrogen.',cls:C10M,prod:'Sodium aluminate + hydrogen'});
/* heating a single substance */
const single=(a,o)=>add(a,null,Object.assign({single:1,heat:1,cls:C10R},o));
single('Mg',{eq:'2Mg + O₂ → 2MgO',type:'Combination (burning)',flash:1,residue:'#ffffff',obs:['Burns with a dazzling white light','White powder (magnesium oxide) is left'],why:'Magnesium combines with oxygen of the air when heated strongly.',prod:'Magnesium oxide (white)',safety:'Do not look directly at the flame.'});
single('NaHCO3',{eq:'2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑',type:'Thermal decomposition',gas:{n:'CO₂',k:.5},drops:1,residue:'#ffffff',obs:['Water droplets on the cooler part of the tube','Gas turns lime water milky'],test:CO2T,why:'On heating, baking soda breaks down — this is why it makes cakes rise.',prod:'Sodium carbonate + water + CO₂',cls:C10A});
single('CuSO4x',{eq:'CuSO₄·5H₂O → CuSO₄ + 5H₂O',type:'Dehydration',drops:1,steam:1,residue:'#f4f4f0',obs:['Blue crystals turn white','Water droplets collect at the mouth of the tube'],why:'Heating removes the water of crystallisation; the blue colour is due to the water.',prod:'Anhydrous copper sulphate (white) + water',cls:C10A});
single('FeSO4x',{eq:'2FeSO₄ → Fe₂O₃ + SO₂ + SO₃',type:'Thermal decomposition',fumes:'#e9ecef',smell:'#adb5bd',residue:'#8b3a1e',obs:['Green crystals first turn white (lose water)','Then a reddish-brown solid (Fe₂O₃) forms','Smell of burning sulphur'],why:'Ferrous sulphate decomposes on strong heating into ferric oxide and oxides of sulphur.',prod:'Ferric oxide + SO₂ + SO₃'});
single('PbNO3s',{eq:'2Pb(NO₃)₂ → 2PbO + 4NO₂↑ + O₂↑',type:'Thermal decomposition',fumes:'#a0522d',residue:'#f2d43a',obs:['Crackling sound','Brown fumes of nitrogen dioxide','Yellow residue of lead oxide'],why:'Lead nitrate breaks down on heating into lead oxide, nitrogen dioxide and oxygen.',prod:'Lead oxide + NO₂ + O₂',safety:'NO₂ is toxic — use a fume hood.'});
single('CaCO3',{eq:'CaCO₃ → CaO + CO₂↑',type:'Thermal decomposition',gas:{n:'CO₂',k:.3},residue:'#ffffff',obs:['On very strong heating, CO₂ is given off','White quicklime remains'],test:CO2T,why:'Limestone decomposes into quicklime and CO₂ — used to make cement.',prod:'Calcium oxide + carbon dioxide'});
single('Sugar',{eq:'C₁₂H₂₂O₁₁ → 12C + 11H₂O',type:'Decomposition (charring)',steam:1,drops:1,smell:'#a0522d',residue:'#1d1d1d',obs:['Sugar melts and turns brown (caramel smell)','Finally a black mass of carbon remains'],why:'Heat breaks sugar down into carbon and water vapour.',prod:'Carbon (black) + water',cls:'Class 6/7 · Changes Around Us'});
single('NH4Cl',{eq:'NH₄Cl ⇌ NH₃ + HCl',type:'Sublimation',fumes:'#ffffff',residue:'#ffffff',obs:['White fumes rise','A white solid deposits on the cooler part of the tube'],why:'Ammonium chloride changes directly from solid to vapour and back (sublimes).',prod:'Ammonia + hydrogen chloride (recombine on cooling)',cls:'Class 9 · Ch 5 Mixtures and their Separation'});
return{CH,GROUPS,R,key,
 lookup(a,b,heat){const ca=CH[a],cb=b&&CH[b];if(!a)return null;
  if(!b){const r=R[a];if(r&&r.single)return heat?r:{need:'heat',r};return{alone:1}}
  if(a===b)return{none:1,why:'Both are the same substance, so nothing new is formed — you only have more of it.'};
  const r=R[key(a,b)];if(r){if(r.heat&&!heat)return{need:'heat',r};return r}
  const w=ca.n==='Water'?cb:cb.n==='Water'?ca:null;
  if(w){if(w.t==='metal')return{none:1,why:`${w.n.split(' ')[0]} does not react noticeably with cold water.`};return{dissolve:1,sol:w.t==='liq'?w.c:'#e9f2f8',why:`${w.n} mixes with water. No new substance forms — this is a physical change, not a reaction.`}}
  return{none:1,why:'These two substances do not react with each other under these conditions.'}}};
})();
