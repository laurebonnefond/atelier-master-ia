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
 set innerHTML(html){this.html=html;this.nodes=[...html.matchAll(/<(button|div|section|aside)\b([^>]*)>/g)].map(m=>new Node(m[1],parseAttrs(m[2])));}
 get innerHTML(){return this.html||'';}
 querySelectorAll(s){return this.nodes.filter(n=>n.matches(s));}
 querySelector(s){return this.querySelectorAll(s)[0]||null;}
 click(s){const n=this.querySelector(s);assert(n,s);assert(!n.disabled,s);assert(n.onclick,s);n.onclick();}
}
const ctx={window:{},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},console,setTimeout:(fn)=>{const id=++timerId;timers.push({id,fn});return id;},clearTimeout:id=>{timers=timers.filter(t=>t.id!==id);}};
vm.createContext(ctx);
for(const s of ['cours.js','explications.js','enrichissements.js','missions.js','revisions-jeu.js','jeu.js'])vm.runInContext(fs.readFileSync(path.join(rootDir,s),'utf8'),ctx);
const worlds=ctx.window.BRICK_WORLDS,G=ctx.window.BRICK_GAME,ms=worlds.flatMap(w=>w.missions);assert.equal(worlds.length,11);assert.equal(ms.length,38);assert.equal(new Set(ms.map(m=>m.id)).size,38);
const fiches=ctx.window.COURS.flatMap(c=>c.parts.flatMap(p=>p.ch)).map(c=>c.id);
for(const m of ms){
 assert(fiches.includes(m.source),m.id);const solution=m.slots.map(s=>s.expected);
 assert.equal(new Set(m.tiles.map(t=>t.id)).size,m.tiles.length);assert.equal(new Set(solution).size,m.slots.length);
 assert(solution.every(id=>m.tiles.some(t=>t.id===id)));
 assert(G.validate(m,solution).ok,m.id);assert.equal(G.validate(m,[]).at,0);
 for(let i=0;i<solution.length;i++){
  const incomplete=[...solution];incomplete[i]=null;assert.equal(G.validate(m,incomplete).at,i);
  const wrong=[...solution];wrong[i]=solution[(i+1)%solution.length];assert.equal(G.validate(m,wrong).at,i);
 }
 assert.equal(G.normalizeBoard(m,[solution[0],solution[0]])[1],null);
}
assert.equal(G.starCount(1),3);assert.equal(G.starCount(3),2);assert.equal(G.starCount(4),1);
const root=new Root();let openFiche='';
G.mount(root,{openFiche:x=>openFiche=x});
function state(){return JSON.parse(storage['atelier-laure-bricks-v1']);}
function place(id,i){root.click('[data-tile="'+id+'"]');root.click('[data-slot="'+i+'"]');}
function flush(){let lim=100;while(timers.length&&lim--){timers.shift().fn();}assert(lim>0);}
const m=worlds[0].missions[0];assert(root.querySelector('[data-mission="1"]').disabled);
// Fill first correct, then wrong. Test animation halts at first incorrect and no pass after.
place(m.slots[0].expected,0);place(m.slots[2].expected,1);root.click('#game-run');flush();
assert(root.innerHTML.includes('Blocage à l’emplacement 2'));assert(!state().done[m.id]);
assert(root.innerHTML.includes('slot-state">✕ Bloqué'));assert.equal(root.innerHTML.match(/slot-state">✓ Validé/g).length,1);
// Move misplaced tile by selecting occupied slot, then drop in its correct place.
root.click('[data-slot="1"]');root.click('[data-slot="2"]');place(m.slots[1].expected,1);place(m.slots[3].expected,3);
root.click('#game-step');assert(root.innerHTML.includes('Étape 1 validée'));root.click('#game-run');flush();
assert(root.innerHTML.includes('Mission réussie'));assert.equal(state().done[m.id],2);assert(!root.querySelector('[data-mission="1"]').disabled);
root.click('[data-mission="1"]');root.click('#game-solution');root.click('#game-run');flush();assert(root.innerHTML.includes('Démonstration terminée'));assert(!state().done[worlds[0].missions[1].id]);assert(root.querySelector('[data-mission="2"]').disabled);
root.click('#game-reset');assert(root.innerHTML.includes('+ Déposer une brique'));assert(root.innerHTML.includes('0/4 placées'));
// Test drag/drop and removal.
const m2=worlds[0].missions[1], id=m2.slots[0].expected, drag=root.querySelector('[data-tile="'+id+'"]'), dataTransfer={setData(k,v){this.value=v;},getData(){return this.value;}};
drag.events.dragstart({dataTransfer,preventDefault(){}});root.querySelector('[data-drop="0"]').events.drop({dataTransfer,preventDefault(){}});assert(root.innerHTML.includes('1/4 placées'));root.click('[data-remove="0"]');assert(root.innerHTML.includes('0/4 placées'));
// Complete every world by selecting correct tiles and stepping.
for(const w of worlds){
 root.click('[data-world="'+w.id+'"]');
 for(let i=0;i<w.missions.length;i++){
  const x=w.missions[i];root.click('[data-mission="'+i+'"]');root.click('#game-reset');
  x.slots.forEach((s,j)=>place(s.expected,j));root.click('#game-run');flush();assert(root.innerHTML.includes('Mission réussie'),x.id);assert(state().done[x.id],x.id);
 }
}
assert.equal(Object.keys(state().done).length,38);
root.click('[data-world="tree"]');assert(root.innerHTML.includes('tree-root'));
root.click('[data-lesson="me-arch-tree"]');assert.equal(openFiche,'me-arch-tree');
G.mount(root);assert(root.innerHTML.includes('38/38'));G.stop();
console.log('PASS : 11 mondes / 38 missions guidées.');
const reviews=ctx.window.REVIEW_WORLDS, extra=reviews.flatMap(w=>w.missions);
assert.equal(reviews.flatMap(w=>w.chapters).length,107);
assert.equal(extra.length,394);
assert.equal(reviews.flatMap(w=>w.chapters).reduce((n,c)=>n+c.notions,0),1217);
const allFiches=ctx.window.COURS.flatMap(c=>c.parts.flatMap(p=>p.ch));
for(const fiche of allFiches){
 const fm=extra.filter(m=>m.source===fiche.id);
 assert(fm.some(m=>m.id==='scene-'+fiche.id),fiche.id);
 const terms=fm.filter(m=>m.id.startsWith('terms-')).flatMap(m=>m.tiles.map(t=>[t.label,t.why]));
 for(const d of ctx.window.DET[fiche.id])for(const [term,def] of d.k)assert(terms.some(t=>t[0]===term&&t[1]===def),fiche.id+' : '+term);
 for(const n of ctx.window.ENRICHISSEMENTS[fiche.id]||[])assert(terms.some(t=>t[0]===n.title&&t[1]===n.explain),fiche.id+' : '+n.title);
}
for(const m of extra){
 assert(fiches.includes(m.source));
 assert(new Set(m.tiles.map(t=>t.label)).size===m.tiles.length,m.id+' tile');
 if(m.mode==='tree')assert(new Set(m.slots.map(t=>t.label)).size===m.slots.length,m.id+' slots');
 const solution=m.slots.map(s=>s.expected);
 assert(G.validate(m,solution).ok,m.id);
 for(let i=0;i<solution.length;i++){
  const incomplete=[...solution];incomplete[i]=null;assert.equal(G.validate(m,incomplete).at,i);
 }
}
// Open any fiche directly, check full-width board, red stop, green success, retained board in enlarged view.
G.mount(root,{source:'sq-join',openFiche:x=>openFiche=x});
assert(root.innerHTML.includes('Scène : INNER'));assert(root.innerHTML.includes('full-brick-workshop'));assert(!root.innerHTML.includes('actor-scene'));
const sq=extra.find(x=>x.id==='scene-sq-join');
root.click('#game-run');flush();assert(root.innerHTML.includes('flow-result error'));assert(root.innerHTML.includes('Sortie'));assert(root.innerHTML.includes('Non atteinte'));
for(let i=0;i<sq.slots.length;i++)place(sq.slots[i].expected,i);
root.click('#game-focus');assert(root.innerHTML.includes('focus-workshop'));assert(root.innerHTML.includes('4/4 placées'));root.click('#game-focus');assert(!root.innerHTML.includes('focus-workshop'));
root.click('#game-run');flush();assert(state().done[sq.id]);assert(root.innerHTML.includes('Mission réussie'));assert(root.innerHTML.includes('flow-result success'));assert(root.innerHTML.includes('Atteinte'));
root.click('[data-collection="guided"]');assert(root.innerHTML.includes('38/38'));
root.click('[data-collection="review"]');assert(root.innerHTML.includes('1/394'));
G.stop();
console.log('PASS : 107 fiches, 394 activités, 1217 associations, plateau complet, feux rouge/vert, vue agrandie et accès fiche direct.');
