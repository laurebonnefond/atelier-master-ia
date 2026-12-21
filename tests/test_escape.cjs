const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const rootDir=path.resolve(__dirname,'..');
let storage={},timers=[],timerId=0;
function parseAttrs(s){const o={};for(const m of s.matchAll(/([\w-]+)(?:="([^"]*)"|='([^']*)')?/g)){o[m[1]]=m[2]??m[3]??true;}return o;}
class Node{
 constructor(tag,a={}){this.tag=tag;this.a=a;this.disabled=!!a.disabled;this.dataset={};for(const [k,v] of Object.entries(a)){if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,x)=>x.toUpperCase())]=v;}this.events={};this.classList={add(){},remove(){},toggle(){}};this.style={};}
 addEventListener(ev,fn){this.events[ev]=fn;}
 focus(){}
 setAttribute(){}
 matches(sel){if(sel[0]==='#')return this.a.id===sel.slice(1);if(sel[0]==='.')return (this.a.class||'').split(' ').includes(sel.slice(1));let m=sel.match(/^\[([\w-]+)(?:="([^"]*)")?\]$/);return !!m&&m[1] in this.a&&(m[2]===undefined||this.a[m[1]]===m[2]);}
}
class Root{
 set innerHTML(html){this.html=html;this.nodes=[...html.matchAll(/<(button|div|section|aside|input)\b([^>]*)>/g)].map(m=>new Node(m[1],parseAttrs(m[2])));}
 get innerHTML(){return this.html||'';}
 querySelectorAll(s){return this.nodes.filter(n=>n.matches(s));}
 querySelector(s){return this.querySelectorAll(s)[0]||null;}
 click(s){const n=this.querySelector(s);assert(n,s);assert(!n.disabled,s);assert(n.onclick,s);n.onclick();}
}
const ctx={window:{},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},console,setTimeout:(fn)=>{const id=++timerId;timers.push({id,fn});return id;},clearTimeout:id=>{timers=timers.filter(t=>t.id!==id);}};

vm.createContext(ctx);
for(const s of ['cours.js','escape.js'])vm.runInContext(fs.readFileSync(path.join(rootDir,s),'utf8'),ctx);
const G=ctx.window.ESCAPE_GAME, root=new Root(), fiches=new Set(ctx.window.COURS.flatMap(c=>c.parts.flatMap(p=>p.ch.map(x=>x.id))));
assert.equal(G.cases.length,6);let total=0;let opened='';
G.mount(root,{openFiche:x=>opened=x});assert(root.innerHTML.includes('Mini escape games'));assert(root.innerHTML.includes('escape-figure'));
for(const scenario of G.cases){
 root.click('[data-case="'+scenario.id+'"]');
 assert(root.innerHTML.includes('Ton rôle'));
 for(const step of scenario.steps){
  total++;assert(fiches.has(step.source));assert.equal(step.options.length,3);assert.equal(step.why.length,3);
  const bad=(step.correct+1)%3;root.click('[data-choice="'+bad+'"]');assert(root.innerHTML.includes('Essaie encore'));assert(!root.querySelector('#escape-next'));
  root.click('#escape-hint');assert(root.innerHTML.includes('escape-hint'));
  root.click('[data-choice="'+step.correct+'"]');assert(root.innerHTML.includes('Poste déverrouillé'));assert(root.innerHTML.includes('Chiffre obtenu'));
  root.click('#escape-next');
 }
 assert(root.innerHTML.includes('Le coffre final'));root.querySelector('#escape-code').value='0000';root.click('#escape-open');assert(root.innerHTML.includes('Code incorrect'));
 root.querySelector('#escape-code').value=scenario.steps.map(s=>s.digit).join('');root.click('#escape-open');assert(root.innerHTML.includes('Coffre ouvert'));
}
assert.equal(total,24);assert.equal(Object.keys(JSON.parse(storage['atelier-laure-escape-v1'])).length,6);
G.mount(root,{openFiche:x=>opened=x});assert(root.innerHTML.includes('6/6'));root.click('[data-source="ap-http"]');assert.equal(opened,'ap-http');
console.log('PASS : 6 scénarios, 24 décisions, rôles, erreurs, indices, codes invalides/valides et progression persistante.');
