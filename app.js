const C=window.COURS;
const SEED=`CREATE TABLE entreprise(id INTEGER PRIMARY KEY, nom TEXT NOT NULL, naf TEXT, ville TEXT, effectif INTEGER);
INSERT INTO entreprise VALUES (1,'Menuiserie Dubois','1623Z','Limoges',12),(2,'Garage Lafont','4520A','Guéret',6),(3,'Imprimerie Vallée','1812Z','Limoges',25),(4,'Cabinet Morel','8623Z',NULL,4),(5,'Boulangerie Petit','1071C','Saint-Junien',8);
CREATE TABLE mesure_bruit(id INTEGER PRIMARY KEY, entreprise_id INTEGER REFERENCES entreprise(id), poste TEXT NOT NULL, lex8h REAL, date_mesure TEXT);
INSERT INTO mesure_bruit VALUES (1,1,'Scie circulaire',91.0,'2026-03-12'),(2,1,'Ponçage',86.5,'2026-03-12'),(3,2,'Carrosserie',83.0,'2026-04-02'),(4,3,'Presse offset',88.0,'2026-05-20'),(5,3,'Massicot',84.0,'2026-05-20'),(6,5,'Pétrin',79.5,'2026-06-11');
CREATE TABLE produit(id INTEGER PRIMARY KEY, nom TEXT NOT NULL, cmr INTEGER DEFAULT 0);
INSERT INTO produit VALUES (1,'Acétone',0),(2,'Formaldéhyde',1),(3,'Eau de Javel',0),(4,'Vernis polyuréthane',0),(5,'Farine (poussières)',0);
CREATE TABLE inventaire(entreprise_id INTEGER REFERENCES entreprise(id), produit_id INTEGER REFERENCES produit(id), quantite_l REAL, PRIMARY KEY(entreprise_id, produit_id));
INSERT INTO inventaire VALUES (1,1,20),(1,4,50),(3,1,10),(3,2,5),(4,3,8),(5,5,200);`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K='atelier-laure-v2';let S={st:{},ex:{},last:null,visual:{},recall:{}};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const ALL=[];C.forEach(c=>c.parts.forEach(p=>p.ch.forEach(ch=>ALL.push({c,p,ch}))));
const find=id=>ALL.find(x=>x.ch.id===id);
let cur=S.last&&find(S.last)?S.last:ALL[0].ch.id, course=find(cur).c.id, view='accueil';

/* SQL engine */
let SQL=null;const sqlReady=(typeof initSqlJs==='function'?initSqlJs():Promise.reject('sql.js absent')).then(s=>SQL=s).catch(e=>console.error(e));
function freshDb(){const db=new SQL.Database();db.exec(SEED);return db}
function runSql(db,code){const r=db.exec(code);return r.length?r[r.length-1]:{columns:[],values:[]}}
function tableHtml(r){if(!r||!r.columns.length)return '<div class="out">Requête exécutée (aucun résultat à afficher).</div>';
  return '<div class="scroll"><table class="res"><tr>'+r.columns.map(c=>`<th>${esc(c)}</th>`).join('')+'</tr>'+r.values.slice(0,200).map(v=>'<tr>'+v.map(x=>x===null?'<td class="td-null">NULL</td>':`<td>${esc(x)}</td>`).join('')+'</tr>').join('')+'</table></div>'}
const norm=(r,ordered)=>{const rows=r.values.map(v=>JSON.stringify(v.map(x=>typeof x==='number'?Math.round(x*1000)/1000:x)));return ordered?rows.join('|'):rows.sort().join('|')};

/* Python engine */
const PRE_ORM=`from sqlalchemy import create_engine, String, ForeignKey, select, func, update, delete, or_
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, Session
from datetime import date
engine = create_engine("sqlite://")
class Base(DeclarativeBase):
    pass
`;
const MODELS=`class Entreprise(Base):
    __tablename__ = "entreprise"
    id: Mapped[int] = mapped_column(primary_key=True)
    nom: Mapped[str] = mapped_column(String(100))
    ville: Mapped[str | None] = mapped_column(String(50))
    mesures: Mapped[list["Mesure"]] = relationship(back_populates="entreprise", cascade="all, delete-orphan")
class Mesure(Base):
    __tablename__ = "mesure_bruit"
    id: Mapped[int] = mapped_column(primary_key=True)
    entreprise_id: Mapped[int | None] = mapped_column(ForeignKey("entreprise.id"))
    poste: Mapped[str] = mapped_column(String(80))
    lex8h: Mapped[float]
    entreprise: Mapped["Entreprise"] = relationship(back_populates="mesures")
Base.metadata.create_all(engine)
`;
const SEEDPY=`with Session(engine) as _s:
    _e = {i: Entreprise(id=i, nom=n, ville=v) for i, n, v in [(1,"Menuiserie Dubois","Limoges"),(2,"Garage Lafont","Guéret"),(3,"Imprimerie Vallée","Limoges"),(4,"Cabinet Morel",None),(5,"Boulangerie Petit","Saint-Junien")]}
    _s.add_all(_e.values())
    for i, e, p, l in [(1,1,"Scie circulaire",91.0),(2,1,"Ponçage",86.5),(3,2,"Carrosserie",83.0),(4,3,"Presse offset",88.0),(5,3,"Massicot",84.0),(6,5,"Pétrin",79.5)]:
        _s.add(Mesure(id=i, entreprise_id=e, poste=p, lex8h=l))
    _s.commit()
`;
/* Worker Python : la page ne gèle plus, et une boucle sans fin est arrêtée */
let PW=null,pwId=0,pwCb={},pwOff=false,pwReady=false;
function pyWorker(){if(pwOff)return null;if(PW)return PW;
  try{PW=new Worker(new URL('py-worker.js',location.href).href)}catch(e){pwOff=true;return null}
  PW.onmessage=e=>{const d=e.data;if(d.ready)pwReady=true;const c=pwCb[d.id];if(c)c(d)};
  PW.onerror=e=>{e.preventDefault&&e.preventDefault();const cbs=Object.values(pwCb);pwCb={};PW=null;if(!pwReady)pwOff=true;cbs.forEach(c=>c({done:true,fatal:'worker'}))};
  return PW}
function pyPreload(){const w=pyWorker();if(w&&!pwReady)w.postMessage({id:++pwId,kind:'init'})}
function pyNeed(ex){const n=[];if(ex.np||ex.pd)n.push('numpy');if(ex.pd)n.push('pandas');if(ex.sq||ex.type==='orm')n.push('sqlite3');if(ex.type==='orm')n.push('sqlalchemy');return n}
function pyPre(ex){return ex.type==='orm'?PRE_ORM+(ex.bare?'':MODELS)+(ex.seed?SEEDPY:''):'import warnings\nwarnings.filterwarnings("ignore")\n'}
let busyPython=false;
async function runPy(ex,code,status){
  if(busyPython)return {ok:false,out:'Une exécution Python est déjà en cours. Attends sa fin.'};busyPython=true;try{
  const w=pyWorker();if(!w)throw new Error('Démarre le serveur local pour exécuter Python.');
  const r=await new Promise(res=>{const id=++pwId;let t=setTimeout(()=>{delete pwCb[id];try{PW.terminate()}catch(e){}PW=null;pwReady=false;res({ok:false,out:'Le chargement a dépassé 90 secondes. Réessaie.'})},90000);
    status(pwReady?'Préparation…':'Démarrage de Python dans le navigateur (la première fois : 10 à 30 s, la page reste utilisable)…');
    pwCb[id]=d=>{if(d.status){status(d.status);if(d.running){clearTimeout(t);t=setTimeout(()=>{delete pwCb[id];try{PW.terminate()}catch(e){}PW=null;pwReady=false;
        res({ok:false,out:'Arrêt automatique : le code tournait depuis plus de 15 s (boucle sans fin, ou input() qui attend une saisie ?). Python a été relancé : corrige et réessaie.'})},15000)}return}
      clearTimeout(t);delete pwCb[id];res(d)};
    w.postMessage({id,kind:'run',need:pyNeed(ex),pre:pyPre(ex),code})});
  if(r.fatal){if(pwOff)throw new Error('Worker Python indisponible');throw new Error(r.fatal)}
  return r}finally{busyPython=false}}
const nz=s=>String(s).trim().split('\n').map(l=>l.trim().replace(/\s+/g,' ')).join('\n');

/* API simulator */
function apiState(){return {ent:[[1,'Menuiserie Dubois','Limoges'],[2,'Garage Lafont','Guéret'],[3,'Imprimerie Vallée','Limoges'],[4,'Cabinet Morel',null],[5,'Boulangerie Petit','Saint-Junien']].map(([id,nom,ville])=>({id,nom,ville,v:1})),
  mes:[[1,1,'Scie circulaire',91],[2,1,'Ponçage',86.5],[3,2,'Carrosserie',83],[4,3,'Presse offset',88],[5,3,'Massicot',84],[6,5,'Pétrin',79.5]].map(([id,e,p,l])=>({id,entreprise_id:e,poste:p,lex8h:l,date:'2026-01-01'})),next:7,hits:[]}}
const TOKENS={none:'aucun token',inf:'infirmière (valide)',cons:'consultant (valide, lecture et création)',exp:'expiré'};
function err(code,msg,details){return {status:code,body:{error:{status_code:code,message:msg,...(details?{details}:{})}}}}
const RL={200:'OK',201:'Created',204:'No Content',304:'Not Modified',400:'Bad Request',401:'Unauthorized',403:'Forbidden',404:'Not Found',405:'Method Not Allowed',409:'Conflict',412:'Precondition Failed',429:'Too Many Requests'};
function apiCall(st,req){
  const now=Date.now();st.hits=st.hits.filter(t=>now-t<10000);st.hits.push(now);
  if(st.hits.length>8)return Object.assign(err(429,'Too many requests',{detail:'Request was throttled. Expected available in 10 seconds.'}),{headers:{'Retry-After':'10','X-RateLimit-Limit':'8','X-RateLimit-Remaining':'0'}});
  const [path,qs]=req.path.trim().split('?');const p=path.replace(/\/+$/,'');const q=new URLSearchParams(qs||'');const m=req.method;
  const auth=()=>req.token==='none'?Object.assign(err(401,'Authentication credentials were not provided.'),{headers:{'WWW-Authenticate':'Bearer'}}):req.token==='exp'?Object.assign(err(401,'token_not_valid',{detail:'Given token not valid for any token type'}),{headers:{'WWW-Authenticate':'Bearer'}}):null;
  const tag=e=>`"v${e.v}"`;let mm;
  if(p==='/api/me'){if(m!=='GET')return err(405,`Method "${m}" not allowed.`);const a=auth();if(a)return a;return {status:200,body:req.token==='inf'?{username:'laure',role:'infirmiere',email:'laure@exemple.fr'}:{username:'invite',role:'consultant'}}}
  if(p==='/api/entreprises'){if(m==='GET')return {status:200,headers:{'Cache-Control':'public, max-age=300'},body:st.ent.map(({v,...e})=>e)};
    if(m==='POST'){const a=auth();if(a)return a;let b;try{b=JSON.parse(req.body||'')}catch(e){return err(400,'JSON invalide')}if(!b.nom)return err(400,'Validation failed',{nom:'champ obligatoire'});const e={id:Math.max(0,...st.ent.map(x=>x.id))+1,nom:String(b.nom),ville:b.ville??null,v:1};st.ent.push(e);return {status:201,headers:{Location:'/api/entreprises/'+e.id},body:{id:e.id,nom:e.nom,ville:e.ville}}}
    return err(405,`Method "${m}" not allowed.`)}
  if((mm=p.match(/^\/api\/entreprises\/(\d+)$/))){const e=st.ent.find(x=>x.id===+mm[1]);
    if(m==='GET'){if(!e)return err(404,'Not found');if(req.inm&&req.inm.trim()===tag(e))return {status:304,headers:{ETag:tag(e)},body:null};return {status:200,headers:{ETag:tag(e),'Cache-Control':'private, max-age=60'},body:{id:e.id,nom:e.nom,ville:e.ville}}}
    if(m==='PUT'||m==='PATCH'){const a=auth();if(a)return a;if(!e)return err(404,'Not found');if(req.im&&req.im.trim()!==tag(e))return err(412,'Precondition Failed',{detail:`La fiche a changé : version actuelle ${tag(e)}`});let b;try{b=JSON.parse(req.body||'')}catch(x){return err(400,'JSON invalide')}
      if(m==='PUT'&&!b.nom)return err(400,'Validation failed',{nom:'PUT remplace tout : nom obligatoire'});Object.assign(e,{nom:b.nom??e.nom,ville:('ville' in b)?b.ville:(m==='PUT'?null:e.ville)});e.v++;return {status:200,headers:{ETag:tag(e)},body:{id:e.id,nom:e.nom,ville:e.ville}}}
    if(m==='DELETE'){const a=auth();if(a)return a;if(req.token==='cons')return err(403,'You do not have permission to perform this action.');if(!e)return err(404,'Not found');st.ent=st.ent.filter(x=>x!==e);st.mes=st.mes.filter(x=>x.entreprise_id!==e.id);return {status:204,body:null}}
    return err(405,`Method "${m}" not allowed.`)}
  if((mm=p.match(/^\/api\/entreprises\/(\d+)\/mesures$/))){if(m!=='GET')return err(405,`Method "${m}" not allowed.`);const e=st.ent.find(x=>x.id===+mm[1]);if(!e)return err(404,'Not found');
    let r=st.mes.filter(x=>x.entreprise_id===e.id);if(q.has('min_lex')){const v=parseFloat(q.get('min_lex'));if(isNaN(v))return err(400,'Validation failed',{min_lex:'nombre attendu'});r=r.filter(x=>x.lex8h>=v)}return {status:200,body:{entreprise:e.nom,count:r.length,results:r}}}
  if(p==='/api/mesures'){if(m==='GET')return {status:200,body:{count:st.mes.length,results:st.mes}};
    if(m==='POST'){const a=auth();if(a)return a;let b;try{b=JSON.parse(req.body||'')}catch(e){return err(400,'JSON invalide',{body:'corps JSON attendu'})}
      const d={};if(!b.poste)d.poste='champ obligatoire';if(typeof b.lex8h!=='number')d.lex8h='nombre attendu';if(!Number.isInteger(b.entreprise_id))d.entreprise_id='entier attendu';
      if(Object.keys(d).length)return err(400,'Validation failed',d);if(!st.ent.find(x=>x.id===b.entreprise_id))return err(400,'Validation failed',{entreprise_id:'entreprise inconnue'});
      if(st.mes.find(x=>x.entreprise_id===b.entreprise_id&&x.poste===b.poste&&x.date===(b.date||'2026-01-01')))return err(409,'Conflict',{detail:'Une mesure existe déjà pour ce poste et cette date.'});
      const x={id:st.next++,entreprise_id:b.entreprise_id,poste:String(b.poste),lex8h:b.lex8h,date:b.date||'2026-01-01'};st.mes.push(x);return {status:201,headers:{Location:'/api/mesures/'+x.id},body:x}}
    return err(405,`Method "${m}" not allowed.`)}
  if((mm=p.match(/^\/api\/mesures\/(\d+)$/))){const x=st.mes.find(y=>y.id===+mm[1]);
    if(m==='GET')return x?{status:200,body:x}:err(404,'Not found');
    if(m==='DELETE'){const a=auth();if(a)return a;if(req.token==='cons')return err(403,'You do not have permission to perform this action.');if(!x)return err(404,'Not found');st.mes=st.mes.filter(y=>y!==x);return {status:204,body:null}}
    return err(405,`Method "${m}" not allowed.`)}
  return err(404,'Route inconnue',{path:p});
}
function apiConsole(box,goal,onOk){
  const st=apiState();
  box.innerHTML=`<div class="row"><select aria-label="Méthode" class="am" style="min-height:40px;border-radius:9px;border:1px solid var(--line);background:var(--bg);padding:0 8px">${['GET','POST','PUT','PATCH','DELETE'].map(x=>`<option>${x}</option>`).join('')}</select>
  <input class="ap" aria-label="Chemin" value="/api/entreprises" style="flex:1 1 220px;min-height:40px;border-radius:9px;border:1px solid var(--line);background:var(--bg);padding:0 10px;font-family:'JetBrains Mono',monospace;font-size:15px">
  <select aria-label="Token" class="at" style="min-height:40px;border-radius:9px;border:1px solid var(--line);background:var(--bg);padding:0 8px">${Object.entries(TOKENS).map(([k,v])=>`<option value="${k}">Token : ${v}</option>`).join('')}</select></div>
  <details><summary style="cursor:pointer;font-size:14px;color:var(--mute);padding:4px 0">Corps JSON et en-têtes conditionnels</summary>
  <textarea class="ed ab" style="min-height:90px" aria-label="Corps JSON">{"entreprise_id": 4, "poste": "Aspiration", "lex8h": 81.5}</textarea>
  <div class="row"><input class="ainm" placeholder='If-None-Match ex. "v1"' aria-label="If-None-Match" style="min-height:38px;border-radius:9px;border:1px solid var(--line);background:var(--bg);padding:0 10px;flex:1 1 180px"><input class="aim" placeholder='If-Match ex. "v1"' aria-label="If-Match" style="min-height:38px;border-radius:9px;border:1px solid var(--line);background:var(--bg);padding:0 10px;flex:1 1 180px"></div></details>
  <div class="row"><button type="button" class="main asend">Envoyer</button><button type="button" class="areset">Réinitialiser les données</button></div><div class="aout"></div>`;
  let s=st;const $=c=>box.querySelector(c);
  $('.areset').onclick=()=>{s=apiState();$('.aout').innerHTML='<div class="out">Données remises à zéro.</div>'};
  $('.asend').onclick=()=>{const req={method:$('.am').value,path:$('.ap').value,token:$('.at').value,body:$('.ab').value,inm:$('.ainm').value,im:$('.aim').value};
    const r=apiCall(s,req);const h=Object.assign({},r.body?{'Content-Type':'application/json'}:{},r.headers||{});
    const col=r.status<300?'var(--gd)':r.status<400?'var(--amb)':'var(--warn)';
    $('.aout').innerHTML=`<div class="out"><span style="color:var(--mute)">${esc(req.method)} ${esc(req.path)}${req.token!=='none'?'\nAuthorization: Bearer '+(req.token==='exp'?'eyJ…(expiré)':'eyJ…'):''}${req.inm?'\nIf-None-Match: '+esc(req.inm):''}${req.im?'\nIf-Match: '+esc(req.im):''}</span>\n\n<b style="color:${col}">HTTP/1.1 ${r.status} ${RL[r.status]||''}</b>\n${Object.entries(h).map(([k,v])=>esc(k)+': '+esc(v)).join('\n')}${r.body!==null&&r.body!==undefined?'\n\n'+esc(JSON.stringify(r.body,null,2)):''}</div>`;
    if(goal){const pth=req.path.split('?')[0].replace(/\/+$/,'');const okk=r.status===goal.status&&(!goal.method||goal.method===req.method)&&(!goal.path||goal.path===pth)&&(!goal.query||req.path.includes(goal.query));if(okk)onOk()}
  };
}

/* rendering */
const main=document.getElementById('main'),chlist=document.getElementById('chlist'),tabs=document.getElementById('tabs'),qin=document.getElementById('q');
function exKey(ch,i){return ch.id+'#'+i}
function progress(){const n=ALL.length,a=ALL.filter(x=>S.st[x.ch.id]==='acquis').length;const exs=ALL.reduce((t,x)=>t+x.ch.ex.length,0),d=Object.keys(S.ex).length;
  document.getElementById('gbar').style.width=(a/n*100)+'%';const b=document.getElementById('chapter-bilan');if(b){const ch=find(cur).ch;b.textContent=ch.ex.filter((_,i)=>S.ex[exKey(ch,i)]).length+' / '+ch.ex.length+' exercices validés · '+(S.visual[ch.id]?'Schéma validé':'Schéma à faire')+' · '+(S.recall[ch.id]?'Restitution évaluée':'Restitution à faire')}document.getElementById('gtxt').textContent=`${a} chapitre${a>1?'s':''} acquis sur ${n} · ${d} exercice${d>1?'s':''} réussi${d>1?'s':''} sur ${exs}`}
function drawTabs(){tabs.innerHTML=C.map(c=>`<button type="button" data-c="${c.id}" aria-pressed="${c.id===course}">${esc(c.t)}</button>`).join('')}
function drawList(){const f=qin.value.trim().toLowerCase();
  const cs=f?C:C.filter(c=>c.id===course);
  chlist.innerHTML=cs.map(c=>c.parts.map(p=>{const chs=p.ch.filter(ch=>!f||(ch.t+' '+ch.ess.join(' ')+' '+ch.code+' '+JSON.stringify((window.ENRICHISSEMENTS||{})[ch.id]||[])).toLowerCase().includes(f));if(!chs.length)return '';
    return `<div class="part">${f?esc(c.t)+' · ':''}${esc(p.t)}</div>`+chs.map(ch=>`<button type="button" class="chl" data-id="${ch.id}" aria-current="${ch.id===cur}"><i class="dot ${S.st[ch.id]||''}"></i><span>${esc(ch.t)}</span></button>`).join('')}).join('')).join('')||'<p style="font-size:14px;color:var(--mute)">Aucun chapitre ne contient ce mot.</p>'}
tabs.onclick=e=>{const b=e.target.closest('button');if(!b)return;course=b.dataset.c;qin.value='';drawTabs();drawList();const first=C.find(c=>c.id===course).parts[0].ch[0].id;go(first)};
qin.oninput=drawList;
chlist.onclick=e=>{const b=e.target.closest('.chl');if(b)go(b.dataset.id)};
function go(id){cur=id;S.last=id;save();const f=find(id);course=f.c.id;setView('cours',true);drawTabs();drawList();renderChapter();main.scrollIntoView({block:'start'});}

function detHtml(list,i){const d=list&&list[i];if(!d)return '';
  return `<details class="more"><summary>Mots-clés : ${esc(d.k.map(x=>x[0]).join(" · "))}</summary><div class="in"><dl class="kw">${d.k.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl><div class="mini">Exemple${d.lang==='sql'?' SQL':''}</div><pre class="ex small"><code>${esc(d.ex)}</code></pre>${d.r?`<div class="mini">Résultat</div><div class="res2">${esc(d.r)}</div>`:''}${d.note?`<p class="tip">${esc(d.note)}</p>`:''}</div></details>`}
const comparatifs={
  'me-arch-tree':[['Fichier ou dossier','Rôle','Exemple'],['main.py / __main__.py','Point d’entrée','Appelle le service principal'],['__init__.py','Initialise un package classique','Peut être vide'],['services/','Règles métier','calculer_score()'],['models/','Structures et mapping','Entreprise'],['repositories/','Accès aux données','chercher_entreprise()'],['tests/','Tests automatisés','test_calcul.py'],['.venv/','Dépendances isolées','À ne pas versionner'],['requirements.txt','Liste des dépendances Python','pip install -r requirements.txt']],
  'me-arch-why':[['Concept','Question à poser','Exemple'],['Architecture','Comment les pièces s’assemblent-elles ?','Route → service → repository'],['Paradigme','Quelle manière d’écrire le code ?','Objet, fonctionnel, procédural'],['Design pattern','Quel problème récurrent résoudre ?','Strategy pour un calcul interchangeable'],['Framework','Avec quel cadre technique ?','Django ou FastAPI']],
  'sq-join':[['Jointure','Lignes gardées','Cas entreprise / mesure'],['INNER','Correspondances','Entreprises ayant des mesures'],['LEFT','Toutes de gauche','Toutes les entreprises'],['RIGHT','Toutes de droite','Toutes les mesures'],['FULL','Toutes des deux côtés','Toutes lignes avec ou sans correspondance']],
  'ap-methods':[['HTTP','CRUD','Idempotent ?'],['GET','Read','Oui'],['POST','Create / action','Pas garanti'],['PUT','Update (remplacement)','Oui'],['PATCH','Update (modification)','Pas garanti'],['DELETE','Delete','Oui']],
  'me-arch-logic':[['Fonction','Effet','Test'],['return x * 2','Renvoie un résultat','assert doubler(3) == 6'],['print(x * 2)','Affiche seulement','Observer stdout'],['db.execute(...)','Peut modifier une base','Test d’intégration']],
  'me-dk-base':[['Objet','Image mentale','Commande'],['Dockerfile','Recette','Écrire le fichier'],['Image','Modèle prêt à lancer','docker build'],['Conteneur','Instance vivante','docker run'],['Registre','Catalogue d’images','docker pull']],
  'ts-why':[['Niveau','Ce qui est vérifié','Exemple'],['Unitaire','Une fonction seule','Calcul de total'],['Intégration','Plusieurs composants','Service + base'],['Fonctionnel','Comportement attendu','Créer une mesure'],['E2E','Parcours complet','Interface → API → base']],
  'pa-def':[['Style','Intention','Exemple'],['Impératif','Donner les étapes','for / if'],['Objet','État + comportement','class Entreprise'],['Fonctionnel','Transformer les données','Fonction pure'],['Déclaratif','Dire le résultat','SELECT'],['Événementiel','Réagir à un événement','onClick / async']]
};
function compareTable(id){const rows=comparatifs[id];if(!rows)return '';return '<div class="panel"><h3>Comparatif visuel</h3><div class="scroll"><table class="res comparison">'+rows.map((r,i)=>'<tr>'+r.map(v=>i===0?'<th>'+esc(v)+'</th>':'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</table></div></div>'}

function explicationsSimples(id){
  const e=(window.EXPLICATIONS||{})[id];if(!e)return '';
  const cards=e.steps.map((step,i)=>`<div class="explain-node"><div class="explain-label">${esc(step.label)}</div>${step.detail?`<div class="explain-detail">${esc(step.detail)}</div>`:''}</div>${!e.comparison&&i<e.steps.length-1?'<div class="explain-arrow" aria-hidden="true">→</div>':''}`).join('');
  return `<div class="explain-section">
    <details class="more explain">
      <summary>Comprendre : ${esc(find(id).ch.t)}</summary>
      <div class="in explain-in"><h4>Qu’est-ce que c’est ?</h4><p>${esc(e.plain)}</p>
      <h4>À quoi ça sert et comment ça marche ?</h4><p>${esc(e.why)}</p>
      <div class="explain-tip"><strong>Le piège à éviter</strong><p>${esc(e.trap)}</p></div></div>
    </details>
    <details class="more explain scenario">
      <summary>Exemple et schéma : ${esc(e.steps.map(s=>s.label).join(e.comparison?" · ":" → "))}</summary>
      <div class="in explain-in"><p>${esc(e.example)}</p><h4>${e.comparison?'Comparer les éléments':'Visualiser l’exemple'}</h4>
        <div class="explain-diagram ${e.comparison?'compare-grid':''}" aria-label="Schéma de l’exemple">${cards}</div>
        <p class="muted">${e.comparison?'Les cartes illustrent des cas ou des rôles différents : elles ne sont pas forcément des étapes successives.':'Ce schéma représente l’exemple choisi ; le code réel peut comporter d’autres étapes.'}</p>
      </div>
    </details>
  </div>`;
}


function visualDetail(id){
 const v=(window.VISUELS_COURS||{})[id];if(!v)return '';
 return `<figure class="lecture-visuelle"><figcaption>${esc(v.title)}</figcaption><div class="scroll"><table class="res lesson-table"><thead><tr>${v.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')}</tr></thead><tbody>${v.rows.map(row=>'<tr>'+row.map((x,i)=>i===0?'<th scope="row">'+esc(x)+'</th>':'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')}</tbody></table></div><p class="lesson-note">${esc(v.note)}</p></figure>`;
}
function sourceLink(src,page,label){
 if(window.ATELIER_PUBLIC)return '<span class="source-link source-reference">'+esc(label)+'</span>';
 return `<a class="source-link" href="sources/${esc(src.file)}#page=${Number(page)||1}" target="_blank" rel="noopener">${esc(label)}</a>`;
}
function notionsDetail(id){
 const list=(window.ENRICHISSEMENTS||{})[id]||[],src=(window.SOURCES_COURS||{})[id],visual=visualDetail(id);
 if(!list.length&&!visual)return '';
 return `<details class="more notion-box"><summary>Zoom : ${esc(list.map(n=>n.title).join(" · ")||"comparatif visuel")}</summary><div class="in notion-in">${list.map(n=>`<details class="notion-item"><summary>${esc(n.title)}</summary><div class="notion-body"><p>${esc(n.explain)}</p><div class="mini-trace"><div><span>Exemple à lire</span><code>${esc(n.example)}</code></div><div class="trace-arrow" aria-hidden="true">→</div><div><span>Ce qu'il faut comprendre</span><p>${esc(n.result)}</p></div></div>${src?sourceLink(src,parseInt(n.pages,10),'PDF · p. '+n.pages):''}</div></details>`).join('')}${visual}${originalVisual(id)}</div></details>`;
}
function originalVisual(id){
 if(window.ATELIER_PUBLIC)return '';
 const v=(window.IMAGES_COURS||{})[id];if(!v)return '';
 const src={file:v.doc+'.pdf'};
 return `<details class="more source-visual"><summary>Voir le schéma original du cours</summary><div class="in"><figure class="original-figure"><a href="sources/${esc(src.file)}#page=${v.page}" target="_blank" rel="noopener"><img src="sources/visuels/${esc(v.image)}" alt="${esc(v.caption)}" loading="lazy"></a><figcaption>${esc(v.caption)} · page ${v.page} du support PDF. Cliquer pour l’ouvrir.</figcaption></figure></div></details>`;
}
function ficheSources(id){
 const src=(window.SOURCES_COURS||{})[id];if(!src)return '';
 return `<details class="more page-source"><summary>Retrouver la notion dans le PDF · pages ${esc(src.range)}</summary><div class="in"><p>${window.ATELIER_PUBLIC?'Repères de pages : les supports originaux restent dans ta version locale.':'Ouvre une diapositive du cours original dans un nouvel onglet.'}</p><div class="source-topics">${src.topics.map(t=>sourceLink(src,t.n,'p. '+t.n+' · '+t.title)).join('')}</div></div></details>`;
}
function homeSources(){
 return `<section class="blk"><details class="more page-source"><summary>Les 4 supports PDF vérifiés · 417 pages</summary><div class="in"><p>Les fiches reprennent les chapitres des quatre supports. ${window.ATELIER_PUBLIC?'Les supports originaux et leurs illustrations ne sont pas publiés. Les références de pages permettent de les retrouver dans ta copie locale.':'Les documents originaux sont inclus pour retrouver les illustrations, les détails et les exercices proposés par les enseignants.'}</p><div class="source-topics">${(window.DOCUMENTS_COURS||[]).map(d=>sourceLink(d,1,d.label+' · '+d.pages+' pages · '+d.ficheCount+' fiches')).join('')}</div><p><a href="VERIFICATION_COURS.md" target="_blank" rel="noopener">Voir le bilan de couverture complet</a></p></div></details></section>`;
}

function ficheToolbar(ch){
 const terms=[...new Set((window.DET[ch.id]||[]).flatMap(d=>d.k.map(x=>x[0])).concat((window.ENRICHISSEMENTS||{})[ch.id]?.map(x=>x.title)||[]))];
 return `<div class="fiche-toolbar"><div class="fiche-controls"><button class="main" id="fiche-expand">▾ Tout déplier</button><button id="fiche-collapse">▸ Tout replier</button><button id="fiche-play">🧩 Jouer cette fiche</button></div><p class="fiche-preview"><b>Notions abordées :</b> ${esc(terms.slice(0,7).join(" · "))}${terms.length>7?' · + '+(terms.length-7)+' notions':''}</p><details class="more topic-index"><summary>Voir toutes les notions (${terms.length})</summary><div class="topic-chips">${terms.map(t=>'<span>'+esc(t)+'</span>').join('')}</div></details><p id="fiche-expand-status" class="muted" role="status" aria-live="polite"></p></div>`;
}
function setFicheDetails(root,open){
 const panels=[...root.querySelectorAll('details')];
 panels.forEach(d=>{d.open=open;});
 const status=root.querySelector('#fiche-expand-status');
 if(status)status.textContent=open?'Tous les accordéons sont dépliés.':'Tous les accordéons sont repliés.';
 return panels.length;
}
function renderChapter(){
  const {c,p,ch}=find(cur), f=window.FICHES[ch.id], idx=ALL.findIndex(x=>x.ch.id===cur),prev=ALL[idx-1],next=ALL[idx+1],stv=S.st[ch.id]||'voir';
  const exCount=ch.ex.filter((_,i)=>S.ex[exKey(ch,i)]).length;
  main.innerHTML=`<div class="crumb">${esc(c.t)} / ${esc(p.t.replace(/^Partie \d+ · /,''))}</div>
  <div class="chead"><div><div class="kicker">FICHE ${idx+1} / ${ALL.length}</div><h2>${esc(ch.t)}</h2></div><div class="status" role="group" aria-label="État de maîtrise">${[['voir','À voir'],['revoir','À revoir'],['acquis','Acquis']].map(([k,l])=>`<button data-s="${k}" aria-pressed="${stv===k}">${l}</button>`).join('')}</div></div>
  ${ficheToolbar(ch)}
  ${["py-mod","py-class"].includes(ch.id)?`<p><a class="panel" style="display:block" href="v7-python.html#${ch.id==="py-mod"?"modules":"classes"}">V7 · Cours approfondi interactif →</a></p>`:""}
  <nav class="stepnav"><a href="#comprendre">Comprendre</a><a href="#manipuler">Manipuler</a><a href="#verifier">Vérifier</a></nav>
  <section class="blk" id="comprendre"><div class="concept"><div class="kicker">L’IDÉE CLÉ</div><p>${esc(f.core)}</p></div>
  <div class="twocol"><div class="analogy panel"><h3>Analogie terrain</h3><p>${esc(f.analogy)}</p></div><div class="compare panel"><h3>Ne pas confondre</h3><p>${esc(f.contrast)}</p></div></div>
  ${explicationsSimples(ch.id)}
  ${notionsDetail(ch.id)}
  ${ficheSources(ch.id)}
  <div class="panel visual"><h3>Le cheminement en un coup d’œil</h3><div class="diagram">${f.flow.map((x,i)=>`<div class="node"><span>${i+1}</span>${esc(x)}</div>${i<f.flow.length-1?'<div class="arrow">→</div>':''}`).join('')}</div></div>
  ${compareTable(ch.id)}<details class="more source"><summary>Approfondir : ${esc(ch.t)} · cours et vocabulaire détaillé</summary><div class="in">${ch.fig||''}<ul class="ess">${ch.ess.map((x,i)=>`<li>${x}${detHtml((window.DET||{})[ch.id],i)}</li>`).join('')}</ul>${ch.schema?'<ol class="flow">'+ch.schema.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':''}<div class="prev"><b>Application à PréventIA</b><p>${ch.prev}</p></div></div></details></section>
  <section class="blk" id="manipuler"><h3 class="section-title">Manipuler</h3><div class="panel"><h3>Mini bac à sable visuel</h3><p>Reconstitue le cheminement sans regarder le schéma. Clique sur les blocs dans l’ordre.</p><div id="order"></div></div>
  <details class="more" open><summary>Code à lire et à reproduire : ${esc(ch.t)}</summary><div class="in"><pre class="ex"><code>${esc(ch.code)}</code></pre><button id="copycode" style="margin-top:8px">Copier le code</button></div></details><div id="practice"></div></section>
  <section class="blk" id="verifier"><h3 class="section-title">Vérifier</h3><div class="panel recall"><h3>Question de restitution</h3><p>${esc(f.q)}</p><textarea id="recall" placeholder="Explique avec tes propres mots…" rows="3"></textarea><div class="row"><button id="reveal">Voir la correction</button></div><div id="correction" hidden><p><strong>Réponse attendue :</strong> ${esc(f.a)}</p><div class="row"><button class="main" id="recall-yes">J’ai compris</button><button id="recall-no">À revoir</button></div></div><p id="recallstatus" class="fb">${S.recall[ch.id]?'✓ Restitution autoévaluée':''}</p></div><div id="quiz"></div><div class="panel"><strong>Mon bilan</strong><p id="chapter-bilan">${exCount} / ${ch.ex.length} exercices validés · ${S.visual[ch.id]?'Schéma validé':'Schéma à faire'} · ${S.recall[ch.id]?'Restitution évaluée':'Restitution à faire'}</p><p class="muted">Marque « Acquis » quand tu peux expliquer et refaire sans la solution.</p></div></section>
  <div class="nav2">${prev?`<button data-go="${prev.ch.id}">← ${esc(prev.ch.t)}</button>`:'<span></span>'}${next?`<button class="main" data-go="${next.ch.id}">${esc(next.ch.t)} →</button>`:''}</div>`;
  main.querySelector('#fiche-expand').onclick=()=>setFicheDetails(main,true);
  main.querySelector('#fiche-collapse').onclick=()=>setFicheDetails(main,false);
  main.querySelector('#fiche-play').onclick=()=>{setView('jeu',true);window.BRICK_GAME.mount(main,{openFiche:go,source:ch.id});window.scrollTo(0,0);};
  main.querySelector('.status').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.s;if(k==='voir')delete S.st[ch.id];else S.st[ch.id]=k;save();main.querySelectorAll('[data-s]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s===k));drawList();progress()};
  main.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  main.querySelector('#copycode').onclick=async()=>{try{await navigator.clipboard.writeText(ch.code);main.querySelector('#copycode').textContent='Copié !'}catch(e){main.querySelector('#copycode').textContent='Sélectionne le code pour le copier'}};
  const order=main.querySelector('#order'); sequenceLab(order,f.flow,ch.id);
  const rec=main.querySelector('#recall'), key='atelier-laure-recall:'+ch.id;try{rec.value=localStorage.getItem(key)||''}catch(e){}
  rec.oninput=()=>{try{localStorage.setItem(key,rec.value)}catch(e){}};
  main.querySelector('#reveal').onclick=()=>main.querySelector('#correction').hidden=false;
  main.querySelector('#recall-yes').onclick=()=>{S.recall[ch.id]=true;save();main.querySelector('#recallstatus').textContent='✓ Restitution autoévaluée';progress()};
  main.querySelector('#recall-no').onclick=()=>{delete S.recall[ch.id];S.st[ch.id]='revoir';save();drawList();main.querySelector('#recallstatus').textContent='Noté : à revoir';progress()};
  ch.ex.forEach((ex,i)=>main.querySelector(ex.type==='qcm'?'#quiz':'#practice').appendChild(renderEx(ch,ex,i)));
  if(!ch.ex.some(e=>e.type==='qcm')){
    main.querySelector('#quiz').innerHTML='<p class="muted">Valide ta restitution et les exercices pratiques ci-dessus : le résultat est contrôlé automatiquement pour les exercices exécutables.</p>'}
}
function sequenceLab(box,steps,id){
  let selected=[],pool=steps.map((s,i)=>i).sort(()=>Math.random()-.5);if(pool.every((v,i)=>v===i))pool.reverse();
  function draw(msg='',ok=false){box.innerHTML=`<div class="pool">${pool.filter(i=>!selected.includes(i)).map(i=>`<button data-pick="${i}">${esc(steps[i])}</button>`).join('')}</div><div class="seq-target">${selected.length?selected.map((i,n)=>`<button data-remove="${i}">${n+1}. ${esc(steps[i])} ×</button>`).join(''):'Clique sur un premier bloc…'}</div><div class="row"><button class="main check-seq" ${selected.length!==steps.length?'disabled':''}>Vérifier l’ordre</button><button class="reset-seq">Recommencer</button></div><p class="fb ${ok?'good':''}" role="status">${esc(msg)}</p>`;
  box.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{selected.push(+b.dataset.pick);draw()});
  box.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{selected=selected.filter(v=>v!==+b.dataset.remove);draw()});
  box.querySelector('.reset-seq').onclick=()=>{selected=[];draw()};
  box.querySelector('.check-seq').onclick=()=>{let ok=selected.every((v,i)=>v===i);if(ok){S.visual[id]=true;save();progress()}draw(ok?'✓ Ordre correct.':'Compare avec le schéma, puis recommence.',ok)}}
  draw(S.visual[id]?'Déjà réussi : tu peux le refaire.':'')
}
function markOk(el,ch,i){el.classList.add('ok');if(!S.ex[exKey(ch,i)]){S.ex[exKey(ch,i)]=1;save();progress()}
  if(ch.ex.every((_,j)=>S.ex[exKey(ch,j)])&&S.st[ch.id]!=='acquis'){const n=el.querySelector('.fb');if(n)n.insertAdjacentHTML('beforeend',' <br>Tous les exercices de ce chapitre sont réussis : tu peux le marquer « Acquis ».')}}
function renderEx(ch,ex,i){
  const el=document.createElement('div');el.className='exo'+(S.ex[exKey(ch,i)]?' ok':'');
  const lab={qcm:'Question',sql:'SQL · exécuté dans ton navigateur',py:'Python · exécuté dans ton navigateur',orm:'SQLAlchemy · exécuté dans ton navigateur',api:'Simulateur d\'API',cmd:'Terminal simulé · tape la commande'}[ex.type];
  el.innerHTML=`<div class="lab">${lab}${S.ex[exKey(ch,i)]?' · déjà réussi':''}</div><p class="q">${esc(ex.q)}</p>`;
  if(ex.type==='qcm'){
    el.insertAdjacentHTML('beforeend',`<div class="opts">${ex.o.map((o,j)=>`<button type="button" data-j="${j}">${esc(o)}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>`);
    el.insertAdjacentHTML('beforeend','<button class="retry" hidden>Rejouer la question</button>');
    el.querySelector('.retry').onclick=()=>{el.querySelectorAll('.opts button').forEach(b=>b.classList.remove('good','bad'));el.querySelector('.fb').textContent='';el.querySelector('.retry').hidden=true};
    el.querySelector('.opts').onclick=e=>{const b=e.target.closest('button');if(!b||el.querySelector('.good'))return;const j=+b.dataset.j;el.querySelector('.retry').hidden=false;
      el.querySelector(`[data-j="${ex.a}"]`).classList.add('good');const fb=el.querySelector('.fb');
      if(j===ex.a){fb.className='fb good';fb.textContent='Juste. '+ex.e;markOk(el,ch,i)}else{b.classList.add('bad');fb.className='fb bad';fb.textContent='Pas tout à fait. '+ex.e;if(S.st[ch.id]!=='acquis'){S.st[ch.id]='revoir';save();drawList()}}};
  }else if(ex.type==='sql'){
    el.insertAdjacentHTML('beforeend',`<textarea class="ed" spellcheck="false" aria-label="Ta requête SQL">${esc(ex.start||'')}</textarea>
    <div class="row"><button type="button" class="main run">Exécuter et vérifier</button><button type="button" class="sol">Voir la solution</button><button type="button" class="reset">Repartir de zéro</button><button type="button" class="schema">Tables disponibles</button></div><p class="fb" aria-live="polite"></p><div class="res"></div>`);
    const ta=el.querySelector('textarea'),fb=el.querySelector('.fb'),res=el.querySelector('.res');
    el.querySelector('.reset').onclick=()=>{ta.value=ex.start||'';res.innerHTML='';fb.className='fb';fb.textContent='';ta.focus()};
    el.querySelector('.schema').onclick=()=>{res.innerHTML='<div class="out">entreprise(id, nom, naf, ville, effectif)\nmesure_bruit(id, entreprise_id → entreprise.id, poste, lex8h, date_mesure)\nproduit(id, nom, cmr)\ninventaire(entreprise_id → entreprise.id, produit_id → produit.id, quantite_l)</div>'};
    el.querySelector('.sol').onclick=()=>{ta.value=ex.sol};
    el.querySelector('.run').onclick=async()=>{await sqlReady;if(!SQL){fb.className='fb bad';fb.textContent='Le moteur SQL n\'a pas pu se charger.';return}
      if(ex.must&&!ta.value.toLowerCase().includes(ex.must)){fb.className='fb bad';fb.textContent='Il manque l\'instruction attendue : '+ex.must.toUpperCase()+'.';return}
      const a=freshDb(),b=freshDb();let ra,rb;
      try{ra=runSql(a,ta.value);if(ex.check)ra=runSql(a,ex.check)}catch(e){fb.className='fb bad';fb.textContent='Erreur SQL : '+e.message;res.innerHTML='';return}
      rb=runSql(b,ex.sol);if(ex.check)rb=runSql(b,ex.check);
      res.innerHTML=(ex.check?'<div style="font-size:13px;color:var(--mute);margin-top:6px">Vérification : '+esc(ex.check)+'</div>':'')+tableHtml(ra);
      const ok=ra.columns.length===rb.columns.length&&norm(ra,ex.ordered)===norm(rb,ex.ordered);
      fb.className='fb '+(ok?'good':'bad');fb.textContent=ok?'Juste : ton résultat est identique à celui attendu.':`Pas encore : attendu ${rb.values.length} ligne(s) et ${rb.columns.length} colonne(s), tu obtiens ${ra.values.length} ligne(s) et ${ra.columns.length} colonne(s).`;
      if(ok)markOk(el,ch,i)};
  }else if(ex.type==='py'||ex.type==='orm'){
    el.insertAdjacentHTML('beforeend',`${ex.type==='orm'?'<div style="font-size:13px;color:var(--mute);margin-bottom:6px">Déjà prêts : les imports, <code>engine</code> en mémoire'+(ex.bare?' et <code>Base</code>':', les modèles <code>Entreprise</code> et <code>Mesure</code>')+(ex.seed?', et les données du registre bruit':'')+'.</div>':''}<textarea class="ed" spellcheck="false" aria-label="Ton code Python">${esc(ex.start||'')}</textarea>
    <div class="row"><button type="button" class="main run">Exécuter et vérifier</button><button type="button" class="sol">Voir la solution</button><button type="button" class="reset">Repartir de zéro</button></div><p class="fb" aria-live="polite"></p><div class="res"></div>`);
    const ta=el.querySelector('textarea'),fb=el.querySelector('.fb'),res=el.querySelector('.res'),rb=el.querySelector('.run'),dk='atelier-laure-draft:'+exKey(ch,i);
    try{const d=localStorage.getItem(dk);if(d!==null)ta.value=d}catch(e){}
    ta.addEventListener('input',()=>{try{localStorage.setItem(dk,ta.value)}catch(e){}});
    ta.addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();const s=ta.selectionStart;ta.setRangeText('    ',s,ta.selectionEnd,'end')}});
    el.querySelector('.sol').onclick=()=>{if(ta.value.trim()&&ta.value!==ex.sol&&ta.value!==(ex.start||''))el.dataset.mine=ta.value;ta.value=ex.sol;fb.className='fb';fb.textContent='Solution affichée. « Repartir de zéro » remet l\'énoncé de départ pour réécrire ta propre version.'};
    el.querySelector('.reset').onclick=()=>{ta.value=ex.start||'';try{localStorage.removeItem(dk)}catch(e){}res.innerHTML='';fb.className='fb';fb.textContent='';ta.focus()};
    rb.onclick=async()=>{if(rb.disabled)return;rb.disabled=true;const st=t=>{fb.className='fb';fb.textContent=t};
      try{const r=await runPy(ex,ta.value,st);res.innerHTML=`<div class="out">${esc(r.out||'(rien d\'affiché : as-tu mis un print ?)')}</div>`;
        const ok=r.ok&&nz(r.out)===nz(ex.expect);fb.className='fb '+(ok?'good':'bad');fb.textContent=ok?'Juste : la sortie est celle attendue.':(r.ok?'Le code tourne, mais la sortie attendue est : '+ex.expect:'Erreur Python : lis la dernière ligne ci-dessous.');if(ok)markOk(el,ch,i)}
      catch(e){fb.className='fb bad';fb.textContent='Python n\'a pas pu se charger ici (connexion ou blocage du navigateur). Compare ton code avec « Voir la solution », ou exécute-le dans ton terminal.'}
      finally{rb.disabled=false}};
  }else if(ex.type==='cmd'){
    el.insertAdjacentHTML('beforeend',`<div class="term"><span class="ps">$</span><textarea class="ed cmdin" rows="${ex.rows||1}" spellcheck="false" autocapitalize="off" aria-label="Ta commande"></textarea></div>
    <div class="row"><button type="button" class="main run">Lancer</button><button type="button" class="sol">Voir la solution</button></div><p class="fb" aria-live="polite"></p><div class="res"></div>`);
    const ta=el.querySelector('textarea'),fb=el.querySelector('.fb'),res=el.querySelector('.res');
    el.querySelector('.sol').onclick=()=>{ta.value=ex.sol};
    const go2=()=>{const v=ta.value.replace(/\s+/g,' ').trim();if(!v){fb.className='fb bad';fb.textContent='Tape une commande.';return}
      const miss=ex.re.findIndex(r=>!new RegExp(r,'i').test(v));
      if(miss<0){res.innerHTML=`<div class="out">${esc(ex.out||'')}</div>`;fb.className='fb good';fb.textContent='Juste. '+(ex.e||'');markOk(el,ch,i)}
      else{res.innerHTML='';fb.className='fb bad';fb.textContent='Pas encore : '+((ex.hint||[])[miss]||'compare avec la solution.')}};
    el.querySelector('.run').onclick=go2;
    ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&(ex.rows||1)===1){e.preventDefault();go2()}});
  }else if(ex.type==='api'){
    el.insertAdjacentHTML('beforeend',`<div class="con"></div><p class="fb good" aria-live="polite"></p>`);
    apiConsole(el.querySelector('.con'),ex.goal,()=>{const fb=el.querySelector('.fb');fb.textContent='Objectif atteint : '+ex.goal.status+' '+(RL[ex.goal.status]||'')+'.';markOk(el,ch,i)});
  }
  return el;
}

/* views */
function setView(v,silent){if(v!=='jeu')window.BRICK_GAME?.stop();view=v;document.querySelectorAll('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));document.getElementById('side').hidden=(v!=='cours');
 document.querySelector('.wrap').classList.toggle('wide',v!=='cours');if(silent)return;
 if(v==='cours')renderChapter();else if(v==='sql')renderSql();else if(v==='api')renderApi();else if(v==='python')renderPython();else if(v==='accueil')renderHome();else if(v==='jeu')window.BRICK_GAME.mount(main,{openFiche:go});else if(v==='escape')window.ESCAPE_GAME.mount(main,{openFiche:go});else renderCible();window.scrollTo(0,0)}
function renderHome(){
 const labels={py:['Python','Comprendre et transformer les données','01', '#5368d7'],sql:['SQL','Interroger et structurer les données','02','#087e80'],orm:['SQLAlchemy','Relier les objets et les tables','03','#7d57bd'],api:['API REST','Échanger avec une application','04','#c16c2b'],meth:['Architecture & outils','Assembler, versionner, tester et déployer','05','#336aab'],algo:['Algorithmes & paradigmes','Raisonner avant de coder','06','#b04f79']};
 main.innerHTML=`<div class="hero"><div class="kicker">CARNET INTERACTIF · MASTER IA, DATA & DEV</div><h2>Comprendre le code.<br>Le manipuler. Le retenir.</h2><p>Un parcours conçu pour Laure, avec des exemples de prévention et des fiches de révision courtes.</p><button class="main" id="resume">${S.last?'Reprendre ma dernière fiche':'Commencer le parcours'} →</button><div class="hero-stats"><div><strong>${ALL.length}</strong><span>fiches</span></div><div><strong>${ALL.reduce((n,x)=>n+x.ch.ex.length,0)}</strong><span>exercices & QCM</span></div><div><strong>${Object.keys(S.visual).length}</strong><span>schémas réussis</span></div></div></div>
 <section class="blk game-home"><div><h3>🧩 Code en briques</h3><p>432 activités de construction en briques sur un plateau pleine largeur, avec contrôle du flux.</p></div><button class="main" data-lab="jeu">Assembler →</button></section>
 <section class="blk game-home"><div><h3>🔐 Mini escape games</h3><p>Incarne une professionnelle du code, fais avancer les personnages et ouvre les coffres en résolvant les scénarios.</p></div><button class="main" data-lab="escape">Jouer →</button></section>
 <section class="blk"><h3 class="section-title">Carte heuristique du parcours</h3><div class="map"><div class="hub">MASTER IA & DATA<span>Relier le code, la donnée et le métier</span></div><div class="mapgrid">${C.map(c=>{const l=labels[c.id];return `<button class="module" data-course="${c.id}" style="--accent:${l[3]}"><strong>${esc(l[0])}</strong><span>${esc(l[1])}</span><small>${c.parts.reduce((n,p)=>n+p.ch.length,0)} fiches →</small></button>`}).join('')}</div></div></section>
 <section class="blk"><h3 class="section-title">Comment tout s’articule</h3><div class="diagram large"><div class="node">Interface<br><small>Vue / navigateur</small></div><div class="arrow">→</div><div class="node">API<br><small>HTTP / routes</small></div><div class="arrow">→</div><div class="node">Métier<br><small>Python / fonctions</small></div><div class="arrow">→</div><div class="node">Données<br><small>ORM / SQL</small></div></div><div class="undermap"><div><b>Git</b> · versionner le code</div><div><b>Tests</b> · vérifier chaque couche</div><div><b>Docker</b> · reproduire l’environnement</div></div></section>
 ${homeSources()}<section class="blk"><h3 class="section-title">Entrer directement dans un laboratoire</h3><div class="labgrid">${[['python','Python libre','Écris et exécute du vrai Python'],['sql','SQL libre','Interroge une base SQLite fictive'],['api','API REST','Simule requêtes, statuts et permissions'],['cible','Révision ciblée','Révise ce qui reste à consolider'],['jeu','Code en briques','Assemble les architectures et observe les flux']].map(([v,t,d])=>`<button data-lab="${v}"><strong>${t}</strong><span>${d}</span> →</button>`).join('')}</div></section><p class="muted">Les données et les valeurs de santé au travail sont fictives et ne constituent pas des conseils réglementaires ou cliniques. Les commandes terminal et les API sont simulées ; Python et SQLite sont exécutés localement dans le navigateur. Les progrès restent dans ce navigateur.</p>`;
 main.querySelector('#resume').onclick=()=>go(cur);main.querySelectorAll('[data-course]').forEach(b=>b.onclick=()=>go(C.find(c=>c.id===b.dataset.course).parts[0].ch[0].id));main.querySelectorAll('[data-lab]').forEach(b=>b.onclick=()=>setView(b.dataset.lab));
}
function renderPython(){
 main.innerHTML=`<div class="crumb">LABORATOIRE</div><h2>Bac à sable Python libre</h2><p>Modifie le code, exécute, observe et recommence. Chaque exécution démarre dans un contexte neuf. Le premier lancement peut prendre une trentaine de secondes.</p><div class="panel"><div class="row"><label><input id="pnp" type="checkbox"> NumPy</label><label><input id="ppd" type="checkbox"> pandas</label><label><input id="psq" type="checkbox"> sqlite3</label></div><textarea class="ed" id="pcode" spellcheck="false" style="min-height:240px">def doubler(x):
    return x * 2

print(doubler(7))
assert doubler(7) == 14</textarea><div class="row"><button class="main" id="prun">Exécuter Python</button><button id="preset">Réinitialiser</button></div><p class="fb" id="pf" role="status"></p><pre class="out" id="po"></pre></div><p class="muted">Ne saisis pas de vraies données de santé ou d’identifiants. Les accès réseau et input() ne sont pas pris en charge comme dans un terminal complet.</p>`;
 const ta=main.querySelector('#pcode'), b=main.querySelector('#prun'),f=main.querySelector('#pf'),o=main.querySelector('#po'),read=()=>({type:'py',np:main.querySelector('#pnp').checked,pd:main.querySelector('#ppd').checked,sq:main.querySelector('#psq').checked});const initial=ta.value;main.querySelector('#preset').onclick=()=>{ta.value=initial;o.textContent='';f.textContent=''};b.onclick=async()=>{b.disabled=true;try{const r=await runPy(read(),ta.value,t=>f.textContent=t);o.textContent=r.out||'(aucune sortie)';f.textContent=r.ok?'Exécution terminée.':'Erreur : lis la dernière ligne.'}catch(e){f.textContent='Python indisponible : ouvre le dossier via le serveur local (voir README).'}finally{b.disabled=false}}
}
document.getElementById('modes').onclick=e=>{const b=e.target.closest('button');if(b)setView(b.dataset.v)};
function renderSql(){
  main.innerHTML=`<div class="chead"><h2>Bac à sable SQL : le registre bruit</h2></div>
  <p style="max-width:72ch">Une vraie base SQLite tourne dans ton navigateur. Essaie n'importe quelle requête du cours : rien ne peut casser, « Réinitialiser » recharge les données d'origine.</p>
  <svg viewBox="0 0 900 150" style="width:100%;max-width:900px;height:auto" role="img" aria-label="Schéma des tables : produit relié à inventaire, relié à entreprise, reliée à mesure_bruit">
   <g font-family="Inter" font-size="14">${[['produit','id · nom · cmr',10],['inventaire','entreprise_id · produit_id · qté',240],['entreprise','id · nom · naf · ville · effectif',490],['mesure_bruit','id · entreprise_id · poste · lex8h',700]].map(([t,s,x])=>`<rect x="${x}" y="30" width="${t==='inventaire'?220:190}" height="80" rx="12" style="fill:var(--mist);stroke:var(--g)"/><text x="${x+14}" y="60" font-weight="700" font-family="Space Grotesk" font-size="18" style="fill:var(--ink)">${t}</text><text x="${x+14}" y="88" font-size="11.5" style="fill:var(--mute)">${s}</text>`).join('')}
   <path d="M200 70H238M460 70H488M680 70H698" style="stroke:var(--gd)" stroke-width="2.5"/><text x="210" y="62" font-size="12" style="fill:var(--gd)">1-N</text><text x="463" y="62" font-size="12" style="fill:var(--gd)">N-1</text><text x="680" y="62" font-size="12" style="fill:var(--gd)">1-N</text></g></svg>
  <textarea class="ed" id="sbx" spellcheck="false" aria-label="Requête SQL" style="min-height:170px">SELECT e.nom, COUNT(m.id) AS nb_mesures, MAX(m.lex8h) AS pire
FROM entreprise e
LEFT JOIN mesure_bruit m ON m.entreprise_id = e.id
GROUP BY e.id
ORDER BY pire DESC;</textarea>
  <div class="row"><button type="button" class="main" id="sbr">Exécuter</button><button type="button" id="sbz">Réinitialiser les données</button>
  ${['SELECT * FROM inventaire;','EXPLAIN QUERY PLAN SELECT * FROM mesure_bruit WHERE entreprise_id = 1;','SELECT p.nom, SUM(i.quantite_l) FROM produit p JOIN inventaire i ON i.produit_id = p.id GROUP BY p.id;'].map((s,i)=>`<button type="button" data-ex="${esc(s)}">Exemple ${i+1}</button>`).join('')}</div>
  <p class="fb" id="sbf" aria-live="polite"></p><div id="sbo"></div>`;
  let db=null;const ta=main.querySelector('#sbx');
  main.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{ta.value=b.dataset.ex});
  main.querySelector('#sbz').onclick=async()=>{await sqlReady;db=freshDb();main.querySelector('#sbf').textContent='Données d\'origine rechargées.'};
  main.querySelector('#sbr').onclick=async()=>{await sqlReady;if(!SQL)return;if(!db)db=freshDb();const f=main.querySelector('#sbf');
    try{const t0=performance.now();const r=runSql(db,ta.value);f.className='fb good';f.textContent=`${r.values.length} ligne(s) · ${(performance.now()-t0).toFixed(1)} ms`;main.querySelector('#sbo').innerHTML=tableHtml(r)}
    catch(e){f.className='fb bad';f.textContent='Erreur SQL : '+e.message}};
}
function renderApi(){
  main.innerHTML=`<div class="chead"><h2>Console API : le serveur PréventIA simulé</h2></div>
  <p style="max-width:74ch">Un faux serveur REST, qui répond comme un vrai : codes, en-têtes, JSON. Il garde ses données tant que tu ne réinitialises pas.</p>
  <div class="scroll"><table class="res stack"><tr><th>Méthode et chemin</th><th>Ce que fait le serveur</th></tr>
  ${[['GET /api/entreprises','liste (public)'],['POST /api/entreprises','crée (token)'],['GET /api/entreprises/1','une fiche + ETag ; If-None-Match → 304'],['PUT · PATCH /api/entreprises/1','modifie (token) ; If-Match périmé → 412'],['DELETE /api/entreprises/1','infirmière seulement, sinon 403'],['GET /api/entreprises/1/mesures?min_lex=85','mesures filtrées'],['GET · POST /api/mesures','liste ; création (token, validation, doublon → 409)'],['DELETE /api/mesures/3','infirmière seulement'],['GET /api/me','ton profil (token)'],['plus de 8 requêtes en 10 s','429 Too Many Requests']].map(([a,b])=>`<tr><td><code>${a}</code></td><td>${b}</td></tr>`).join('')}</table></div>
  <div class="exo" style="margin-top:18px"><div class="con"></div></div>`;
  apiConsole(main.querySelector('.con'));
}
function renderCible(){
  const opts=C.map(c=>{const r=ALL.filter(x=>x.c===c&&S.st[x.ch.id]==='revoir').length;return `<option value="${c.id}">${esc(c.t)}${r?` (${r} à revoir)`:''}</option>`}).join('');
  main.innerHTML=`<div class="chead"><h2>Révision ciblée</h2></div>
  <p style="max-width:72ch">Je te sers tous les exercices des chapitres choisis, à la suite. Une erreur au QCM passe le chapitre en « À revoir ».</p>
  <div class="row"><label for="cs">Cours</label><select id="cs" style="min-height:40px;border-radius:9px;border:1px solid var(--line);background:var(--bg);padding:0 8px"><option value="all">Tous les cours</option>${opts}</select>
  <label for="cw">Chapitres</label><select id="cw" style="min-height:40px;border-radius:9px;border:1px solid var(--line);background:var(--bg);padding:0 8px"><option value="revoir">à revoir</option><option value="pasacquis">pas encore acquis</option><option value="hasard">3 au hasard</option><option value="tous">tous</option></select>
  <button type="button" class="main" id="cgo">Lancer</button></div><div id="cbox"></div>`;
  main.querySelector('#cgo').onclick=()=>{const cs=main.querySelector('#cs').value,cw=main.querySelector('#cw').value;
    let L=ALL.filter(x=>cs==='all'||x.c.id===cs);
    if(cw==='revoir')L=L.filter(x=>S.st[x.ch.id]==='revoir');if(cw==='pasacquis')L=L.filter(x=>S.st[x.ch.id]!=='acquis');
    if(cw==='hasard')L=L.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]);
    const box=main.querySelector('#cbox');box.innerHTML=L.length?'':'<p class="fb">Aucun chapitre dans cette sélection. Essaie « pas encore acquis » ou « 3 au hasard ».</p>';
    L.forEach(({c,ch})=>{const h=document.createElement('div');h.innerHTML=`<h3 style="margin-top:26px">${esc(ch.t)} <span style="font:400 14px Inter;color:var(--mute)">· ${esc(c.t)} · <a href="#" data-go="${ch.id}" style="color:var(--gd)">relire le chapitre</a></span></h3>`;
      h.querySelector('[data-go]').onclick=e=>{e.preventDefault();go(ch.id)};box.appendChild(h);ch.ex.forEach((ex,i)=>box.appendChild(renderEx(ch,ex,i)))})};
}
drawTabs();drawList();setView('accueil');progress();
