const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'..');
const stub=()=>({innerHTML:'',value:'',querySelector:()=>stub(),querySelectorAll:()=>[],appendChild(){},insertAdjacentHTML(){},classList:{add(){},toggle(){}},style:{},setAttribute(){},addEventListener(){},scrollIntoView(){}});
const el={};const ctx={window:{scrollTo(){}},document:{getElementById:id=>el[id]??=stub(),querySelector:()=>stub(),querySelectorAll:()=>[],createElement:()=>stub()},localStorage:{getItem(){},setItem(){}},console,initSqlJs:async()=>({}),setTimeout,clearTimeout,Math};
vm.createContext(ctx);
for(const f of ['configuration.js','cours.js','explications.js','enrichissements.js','missions.js','revisions-jeu.js','jeu.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const res=vm.runInContext("ALL.map(({ch})=>{cur=ch.id;renderChapter();return {id:ch.id,html:main.innerHTML,source:!!window.SOURCES_COURS[ch.id]}})",ctx);
assert.equal(res.length,107);assert.equal(res.filter(x=>x.source).length,57);
for(const x of res){assert(x.html.includes('Comprendre : '),x.id);assert(x.html.includes('Tout déplier'),x.id);assert(x.html.includes('Tout replier'),x.id);assert(x.html.includes('Jouer cette fiche'),x.id);assert(x.html.includes('Notions abordées'),x.id);assert(x.html.includes('Mots-clés : '),x.id);if(x.source){assert(x.html.includes('Zoom : '),x.id);assert(x.html.includes('Retrouver la notion dans le PDF'),x.id);assert(!x.html.includes('undefined'),x.id);}}
const result=vm.runInContext("(()=>{const details=[{open:false},{open:false},{open:true}], status={textContent:''}, r={querySelectorAll:()=>details,querySelector:()=>status};const a=setFicheDetails(r,true);const opened=details.every(x=>x.open);const b=setFicheDetails(r,false);return [a,opened,b,details.every(x=>!x.open),status.textContent]})()",ctx);
assert.deepEqual([...result],[3,true,3,true,'Tous les accordéons sont repliés.']);
console.log('PASS : 107 fiches rendues avec aperçu, titres détaillés, boutons et ouverture / fermeture globale de détails simulés.');
