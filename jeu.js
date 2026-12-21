/* Atelier — jeu d'assemblage original. Le moteur simule les scénarios, sans eval(). */
(function(){
'use strict';
const guidedWorlds=window.BRICK_WORLDS||[], reviewWorlds=window.REVIEW_WORLDS||[], worlds=[...guidedWorlds,...reviewWorlds], missions=worlds.flatMap(w=>w.missions);
const typeNames={donnée:'Donnée',traitement:'Traitement',condition:'Condition',sortie:'Sortie',code:'Code',appel:'Appel',réseau:'Réseau',sécurité:'Sécurité',requête:'Requête',réponse:'Réponse',base:'Base / ORM',config:'Configuration',interface:'Interface',test:'Test'};
const typeClasses={donnée:'data',traitement:'action',condition:'condition',sortie:'output',code:'code',appel:'action',réseau:'network',sécurité:'secure',requête:'network',réponse:'output',base:'data',config:'config',interface:'interface',test:'test'};
const modeNames={flow:'Flux dynamique',code:'Code et chronologie',tree:'Classement / arborescence'};
const e=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const key='atelier-laure-bricks-v1';
function read(){
 try{const x=JSON.parse(localStorage.getItem(key)||'{}');return {done:x.done||{},attempts:x.attempts||{},boards:x.boards||{},last:x.last||null};}
 catch(_){return {done:{},attempts:{},boards:{},last:null};}
}
let progress=read(), active=null, generation=0, stopTimer=null;
function save(){try{localStorage.setItem(key,JSON.stringify(progress));}catch(_){}}
function shuffled(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function normalizeBoard(m,board){const valid=new Set(m.tiles.map(t=>t.id)),seen=new Set();return m.slots.map((_,i)=>{const x=board?.[i];if(!valid.has(x)||seen.has(x))return null;seen.add(x);return x;});}
function validate(m,board){
 for(let i=0;i<m.slots.length;i++){
  const expected=m.slots[i].expected,actual=board[i];
  if(!actual||actual!==expected) return {ok:false,at:i,expected,actual:actual||null};
 }
 return {ok:true,at:m.slots.length};
}
function starCount(attempts){return attempts===1?3:attempts<=3?2:1;}
function unlocked(w,i,p=progress){return !!w.free||i===0||!!p.done[w.missions[i-1].id];}
function stars(n){return '★'.repeat(n||0)+'☆'.repeat(3-(n||0));}
function stop(){generation++;if(stopTimer!==null){clearTimeout(stopTimer);stopTimer=null;}active=null;}
function mount(root,opts={}){
 stop();
 let w=(opts.source&&reviewWorlds.find(x=>x.chapters.some(c=>c.id===opts.source)))||worlds.find(x=>x.missions.some(m=>m.id===progress.last))||worlds[0];
 let mi=Math.max(0,w.missions.findIndex(m=>opts.source?m.id==='scene-'+opts.source:m.id===progress.last));
 if(!unlocked(w,mi))mi=0;

 let m=w.missions[mi], board=[], selected=null, order=[], trace=[], cursor=-1, halted=-1, running=false, stepSession=false, shown=false, solution=false, finished=false, live=false, status='',statusKind='', lastPayload='',focusKey=null;
 let wide=false,token=++generation;
 const valid=()=>active===root&&generation===token&&!!root.querySelector('.brick-game');
 active=root;
 function killRun(){if(stopTimer!==null){clearTimeout(stopTimer);stopTimer=null;}generation++;token=generation;running=false;stepSession=false;}
 function init(){
  killRun();m=w.missions[mi];progress.last=m.id;board=normalizeBoard(m,progress.boards[m.id]);order=shuffled(m.tiles.map(t=>t.id));selected=null;trace=[];cursor=-1;halted=-1;shown=false;solution=false;finished=false;live=false;status='';statusKind='';lastPayload=m.initial;save();render();
 }
 function tile(id){return m.tiles.find(t=>t.id===id);}
 function setBoard(){if(!solution){progress.boards[m.id]=[...board];save();}}
 function clearTrace(){killRun();trace=[];cursor=-1;halted=-1;live=false;finished=false;lastPayload=m.initial;status='';statusKind='';}
 function reset(){board=m.slots.map(()=>null);selected=null;solution=false;shown=false;clearTrace();setBoard();render('game-reset');}
 function assign(id,at){
  if(running||!tile(id)||!Number.isInteger(at)||at<0||at>=board.length)return;
  clearTrace();
  const old=board.indexOf(id),displaced=board[at];if(old!==-1)board[old]=displaced===id?null:displaced;
  board[at]=id;selected=null;setBoard();render('slot-'+at);
 }
 function choose(id){
  if(running||!tile(id))return;
  selected=selected===id?null:id;render('tile-'+id);
 }
 function chooseSlot(at){
  if(running)return;
  if(selected){assign(selected,at);return;}
  if(board[at]){selected=board[at];render('slot-'+at);}
  else{status='Choisis une brique dans la réserve, puis cet emplacement.';statusKind='info';render('slot-'+at);}
 }
 function remove(at){if(running)return;clearTrace();if(selected===board[at])selected=null;board[at]=null;setBoard();render('slot-'+at);}
 function begin(){
  clearTrace();selected=null;stepSession=true;live=true;
  if(!solution){progress.attempts[m.id]=(progress.attempts[m.id]||0)+1;save();}
  status=solution?'Démonstration de la solution : aucun point attribué.':'Le flux démarre. On vérifie les briques dans l’ordre.';statusKind='info';
 }
 function advance(){
  if(!valid()||!stepSession)return false;
  const i=cursor+1, expected=m.slots[i]?.expected, actual=board[i],expectedTile=tile(expected);
  if(i>=board.length)return complete();
  if(actual!==expected){
   cursor=i;halted=i;running=false;stepSession=false;finished=true;statusKind='error';
   status=!actual?`Blocage à l’emplacement ${i+1} : il manque une brique. ${expectedTile.why}`:`Blocage à l’emplacement ${i+1} : « ${tile(actual).label.trim()} » n’assure pas le rôle voulu. ${tile(actual).why} Ici : ${expectedTile.why}`;
   trace.push({i,kind:'error',title:m.slots[i].label,text:!actual?'Emplacement vide.':`Brique mal placée : ${tile(actual).label.trim()}`,payload:lastPayload});
   render('game-step');return false;
  }
  cursor=i;lastPayload=tile(actual).payload;trace.push({i,kind:'ok',title:tile(actual).label.trim(),text:tile(actual).why,payload:lastPayload});
  if(i===board.length-1)return complete();
  statusKind='info';status=`Étape ${i+1} validée : ${lastPayload}`;render();return true;
 }
 function complete(){
  running=false;stepSession=false;finished=true;statusKind='success';
  if(solution){status='Démonstration terminée. Rejoue seul pour gagner des étoiles.';}
  else {
   const n=starCount(progress.attempts[m.id]||1),old=progress.done[m.id]||0;progress.done[m.id]=Math.max(n,old);save();
   status=`Mission réussie ! ${stars(n)} · ${m.output}.`;
  }
  render('game-run');return false;
 }
 function nextTick(){
  if(!valid()||!running)return;
  if(advance()){stopTimer=setTimeout(nextTick,800);}
 }
 function auto(){
  if(running)return;
  if(!stepSession)begin();
  running=true;render();stopTimer=setTimeout(nextTick,400);
 }
 function step(){
  if(running)return;if(!stepSession)begin();advance();
 }
 function pause(){
  if(stopTimer!==null){clearTimeout(stopTimer);stopTimer=null;}running=false;status='Simulation en pause. Reprends le flux ou avance d’une étape.';statusKind='info';render('game-step');
 }
 function showSolution(){clearTrace();solution=true;board=m.slots.map(s=>s.expected);selected=null;shown=true;status='Solution affichée pour apprendre. Lance le flux pour observer le résultat, puis rejoue seul.';statusKind='info';render('game-run');}
 function switchWorld(id){const nw=worlds.find(x=>x.id===id);if(!nw)return;w=nw;mi=w.free?0:Math.max(0,w.missions.findIndex((x,i)=>unlocked(w,i)&&!progress.done[x.id]));if(w.missions.every(x=>progress.done[x.id]))mi=0;init();}
 function switchCollection(name){const list=name==='review'?reviewWorlds:guidedWorlds;if(list.length)switchWorld(list[0].id);}

 function nextMission(){if(w.free){const i=mi+1;return w.missions[i]?.source===m.source?i:-1;}return mi+1<w.missions.length?mi+1:-1;}
 function chooseReview(source){const i=w.missions.findIndex(x=>x.source===source);if(i>=0)switchMission(i);}

 function switchMission(i){if(!unlocked(w,i)||!w.missions[i])return;mi=i;init();}
 function kindClass(t){return typeClasses[t?.kind]||'code';}
 function tileHtml(t,placed=false,at=-1){
  const cls=kindClass(t),chosen=selected===t.id;
  return `<button type="button" class="brick-tile kind-${cls} ${chosen?'chosen':''}" data-${placed?'slot':'tile'}="${e(placed?at:t.id)}" data-brick="${e(t.id)}" draggable="${!running}" aria-pressed="${chosen}" ${running?'disabled':''} title="${e(typeNames[t.kind]||t.kind)}"><span class="brick-studs" aria-hidden="true"><i></i><i></i><i></i></span><span class="brick-kind">${e(typeNames[t.kind]||t.kind)}</span><code>${e(t.label)}</code></button>`;
 }
 function boardHtml(){
  const tree=m.mode==='tree',projectTree=w.id==='tree';
  return `<div class="brick-board full-board ${tree?(projectTree?'tree-board project-tree-board':'tree-board'):m.mode==='code'?'code-board':'flow-board'}" aria-label="${tree?'Emplacements de classement':'Circuit à assembler'}">${projectTree?'<div class="tree-root"><span aria-hidden="true">▾</span> projet/</div>':''}${board.map((id,i)=>{
   const t=tile(id),state=halted===i?'blocked':trace.some(x=>x.i===i&&x.kind==='ok')?'passed':running&&cursor+1===i?'current':halted>=0&&i>halted?'unvisited':'waiting';
   const next=i<board.length-1?'→ Poste '+(i+2):'→ Sortie';
   return `<div class="brick-slot ${state} ${tree?'tree-slot':''}" data-drop="${i}"><div class="slot-head"><span class="slot-number">${String(i+1).padStart(2,'0')}</span><span>${e(m.slots[i].label)}</span>${t?`<button type="button" class="brick-remove" data-remove="${i}" aria-label="Retirer la brique de l’emplacement ${i+1}" ${running?'disabled':''}>×</button>`:''}</div>${t?tileHtml(t,true,i):`<button type="button" class="slot-empty" data-slot="${i}" ${running?'disabled':''}>+ Déposer une brique</button>`}<div class="slot-state">${state==='blocked'?'✕ Bloqué':state==='passed'?'✓ Validé':state==='current'?'● Test en cours':state==='unvisited'?'— Non traversé':id?'En place':'À compléter'}</div>${!tree?`<div class="board-next ${state==='passed'?'green':state==='blocked'?'red':''}"><span>${state==='blocked'?'⛔ Flux arrêté':next}</span></div>`:''}</div>`;
  }).join('')}</div>`;
 }
 function flowResult(){
  const state=finished?(halted>=0?'error':'success'):running?'running':'idle', tree=m.mode==='tree';
  const label=state==='error'?(tree?'Association incorrecte':'ROUGE · Flux bloqué'):state==='success'?(tree?'VERT · Associations validées':'VERT · Flux complet'):state==='running'?'Test en cours':'Prêt pour le test';
  const parts=board.map((id,i)=>{const t=tile(id),ok=trace.some(x=>x.i===i&&x.kind==='ok'),bad=halted===i,st=bad?'red':ok?'green':running&&i===cursor+1?'active':'neutral';return `<div class="result-node ${st}"><span class="result-dot">${bad?'×':ok?'✓':i+1}</span><b>${e(t?.label.trim()||'Poste vide')}</b><small>${bad?'Bloqué':ok?'Validé':halted>=0&&i>halted?'Non traversé':'En attente'}</small></div>`;});
  const payload=halted>=0?'Dernière donnée valide : '+lastPayload:finished?m.output:lastPayload;
  return `<section class="flow-result ${state}" aria-label="Résultat du test"><div class="result-head"><span class="signal" aria-hidden="true"></span><div><h3>${e(label)}</h3><p>${halted>=0?'Arrêt au poste '+(halted+1)+' sur '+board.length:finished?board.length+' sur '+board.length+' postes validés':trace.filter(t=>t.kind==='ok').length+' / '+board.length+' postes validés'}</p></div><b class="result-counter">${trace.filter(t=>t.kind==='ok').length}/${board.length}</b></div><div class="flow-line" aria-label="Progression visuelle du contrôle">${board.map((_,i)=>`<span class="${halted===i?'red':trace.some(t=>t.i===i&&t.kind==='ok')?'green':running&&i===cursor+1?'active':'neutral'}" title="Poste ${i+1}"><i></i></span>`).join('')}</div><div class="result-chain ${tree?'association-chain':''}"><div class="result-node endpoint start"><span class="result-dot">→</span><b>${tree?'Début contrôle':'Entrée'}</b><small>Départ</small></div>${parts.join('')}<div class="result-node endpoint ${state==='success'?'green':state==='error'?'red':'neutral'}"><span class="result-dot">${state==='success'?'✓':state==='error'?'×':'○'}</span><b>Sortie</b><small>${state==='success'?'Atteinte':state==='error'?'Non atteinte':'En attente'}</small></div></div><div class="result-explanation"><b>${e(payload)}</b><p>${e(status||'Assemble les pièces puis lance le test. Le premier emplacement incorrect arrête le contrôle.')}</p></div></section>`;
 }
 function render(focus){
  if(active!==root)return;
  const collection=w.free?reviewWorlds:guidedWorlds, collectionMissions=collection.flatMap(x=>x.missions), totalDone=collectionMissions.filter(x=>progress.done[x.id]).length, totalStars=collectionMissions.reduce((n,x)=>n+(progress.done[x.id]||0),0);
  const placed=new Set(board.filter(Boolean));
  root.innerHTML=`<section class="brick-game mode-bricks full-brick-workshop ${wide?'focus-workshop':''}">
   <div class="game-banner"><div><div class="game-kicker">ATELIER DE GAMIFICATION</div><h2>Code en briques</h2><p>Construis ton circuit complet, puis vérifie où le flux passe ou s’arrête.</p></div><div class="game-metrics"><span><strong>${totalDone}/${collectionMissions.length}</strong> missions</span><span><strong class="gold">★ ${totalStars}</strong> / ${collectionMissions.length*3}</span></div></div>
   <div class="game-switches"><div class="switch-group" role="group" aria-label="Parcours"><button data-collection="guided" aria-pressed="${!w.free}">Missions guidées · 38</button><button data-collection="review" aria-pressed="${!!w.free}">Réviser les 107 fiches</button></div><button id="game-focus" aria-pressed="${wide}">${wide?'Quitter la vue agrandie':'⛶ Vue agrandie'}</button></div>
   <div class="game-layout"><aside class="game-worlds" aria-label="Mondes"><h3>Monde de jeu</h3>${collection.map(world=>{const n=world.missions.filter(x=>progress.done[x.id]).length;return `<button class="world-button ${world.id===w.id?'active':''}" data-world="${e(world.id)}" aria-pressed="${world.id===w.id}"><span class="world-icon" aria-hidden="true">${world.icon}</span><span><b>${e(world.title)}</b><small>${n}/${world.missions.length} missions</small></span><span class="world-track" aria-hidden="true"><i style="width:${n/world.missions.length*100}%"></i></span></button>`;}).join('')}</aside>
   <div class="game-body"><div class="game-world-head"><div><h3>${e(w.title)}</h3><p>${e(w.desc)}</p></div><button class="game-fiche" data-lesson="${e(m.source)}">Revoir la fiche ↗</button></div>
   ${w.free?`<div class="review-select"><label for="review-fiche">Fiche à travailler</label><select id="review-fiche">${w.chapters.map(c=>`<option value="${e(c.id)}" ${c.id===m.source?'selected':''}>${e(c.title)} · ${c.notions} notions</option>`).join('')}</select><p class="muted">Les scènes et les associations de cette fiche sont accessibles librement.</p></div>`:''}
   <div class="mission-list" aria-label="Niveaux">${w.missions.map((x,i)=>w.free&&x.source!==m.source?'':`<button type="button" data-mission="${i}" aria-pressed="${i===mi}" ${!unlocked(w,i)?'disabled':''}><span>${w.free?"":(i+1)+". "}${e(x.title)}</span><small>${unlocked(w,i)?stars(progress.done[x.id]||0):'🔒 À débloquer'}</small></button>`).join('')}</div>
   <div class="game-panel mission-intro"><div class="game-mode">${e(modeNames[m.mode])}</div><h3>${e(m.title)}</h3><p>${e(m.brief)}</p><details class="game-how"><summary>Comment jouer ?</summary><p>Clique sur une brique, puis un emplacement (ou glisse-la). Au clavier, utilise Tab puis Entrée. Une brique en place peut être déplacée ou retirée. Lance le flux ou avance pas à pas. Trois étoiles au premier essai, deux en trois essais ou moins, une ensuite. ${w.free?'Toutes les activités de révision sont accessibles directement.':'Chaque niveau réussi débloque le suivant dans son monde.'}</p></details></div>
   <div class="workbench"><div class="game-panel palette-panel"><div class="game-section-title"><h3>Réserve de briques</h3><span>${board.filter(Boolean).length}/${board.length} placées</span></div><div class="brick-palette">${order.filter(id=>!placed.has(id)).map(id=>tileHtml(tile(id))).join('')||'<p class="muted">Toutes les briques utiles sont placées.</p>'}</div><p class="game-selection" aria-live="polite">${selected?`Brique sélectionnée : ${e(tile(selected).label.trim())}. Choisis un emplacement.`:'Sélectionne une brique ou glisse-la.'}</p></div>
   <div class="game-panel circuit-panel"><div class="game-section-title"><h3>${m.mode==='tree'?'Emplacements à associer':m.mode==='code'?'Programme à assembler':'Circuit à assembler'}</h3><span>Départ → ${m.mode==='tree'?'classement':'arrivée'}</span></div><div class="flow-endpoint"><b>Entrée</b><span>${e(m.initial)}</span></div>${boardHtml()}<div class="flow-endpoint output-endpoint ${finished&&halted<0?'done':''}"><b>Sortie attendue</b><span>${e(m.output)}</span></div>
   <div class="game-toolbar"><button class="main" id="game-run" ${running?'disabled':''}>${stepSession?'▶ Reprendre':'▶ Lancer le flux'}</button><button id="game-step" ${running?'disabled':''}>▸ Pas à pas</button>${running?'<button id="game-pause">Pause</button>':''}<button id="game-reset" ${running?'disabled':''}>${solution?'Rejouer seul':'Vider le circuit'}</button><button id="game-hint" ${running?'disabled':''}>Indice</button><button id="game-solution" ${running?'disabled':''}>Voir la solution</button></div>
   ${shown?`<div class="game-hint"><b>Indice</b><p>${e(m.tip||m.lesson||'Cherche d’abord la donnée d’entrée, puis les opérations qui la transforment et la sortie attendue.')}</p></div>`:''}
   <div class="game-feedback ${e(statusKind)}" role="status" aria-live="polite">${e(status||'Le parcours s’arrête automatiquement dès qu’une brique manque ou ne correspond pas au rôle demandé.')}</div>${flowResult()}</div></div>
   <div class="game-panel trace-panel"><div class="game-section-title"><h3>Journal du flux</h3><span>${e(live?'Simulation en cours / observée':'En attente')}</span></div><div class="payload"><span>État actuel</span><code>${e(lastPayload)}</code></div>${trace.length?`<ol class="game-trace">${trace.map(t=>`<li class="${e(t.kind)}"><span class="trace-index">${t.i+1}</span><div><b>${e(t.title)}</b><p>${e(t.text)}</p><code>${e(t.payload)}</code></div></li>`).join('')}</ol>`:'<p class="muted">Le journal affiche la valeur produite et la raison de chaque passage. Rien n’est envoyé à un vrai serveur.</p>'}${finished&&halted<0?`<div class="game-end"><p>${e(m.lesson||'Tu as identifié le cheminement de ce scénario.')}</p>${!solution&&nextMission()>=0?`<button class="main" data-mission="${nextMission()}">Niveau suivant →</button>`:!solution?(w.free?'<b>Dernière activité de cette fiche. Tu peux choisir une autre fiche ou revenir sur une activité.</b>':'<b>Monde terminé ! Tu peux en choisir un autre.</b>'):''}</div>`:''}</div>
   <p class="muted game-footer">Simulation pédagogique de scénarios : les éléments placés ne sont pas exécutés comme du code réel. Les laboratoires Python et SQL restent disponibles pour exécuter. Progression du jeu conservée dans ce navigateur.</p></div></div></section>`;
  bind();
  if(focus){
   const target=focus.startsWith('slot-')?root.querySelector('[data-slot="'+focus.slice(5)+'"]'):focus.startsWith('tile-')?root.querySelector('[data-tile="'+focus.slice(5)+'"]'):root.querySelector('#'+focus);
   if(target&&!target.disabled)target.focus({preventScroll:true});
  }

 }
 function bind(){
  root.querySelectorAll('[data-collection]').forEach(b=>b.onclick=()=>switchCollection(b.dataset.collection));
  const focus=root.querySelector('#game-focus');if(focus)focus.onclick=()=>{wide=!wide;render('game-focus');};
  const select=root.querySelector('#review-fiche');if(select)select.onchange=()=>chooseReview(select.value);
  root.querySelectorAll('[data-world]').forEach(b=>b.onclick=()=>switchWorld(b.dataset.world));
  root.querySelectorAll('[data-mission]').forEach(b=>b.onclick=()=>switchMission(Number(b.dataset.mission)));
  root.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>{stop();opts.openFiche?.(b.dataset.lesson);});
  root.querySelectorAll('[data-tile]').forEach(b=>b.onclick=()=>choose(b.dataset.tile));
  root.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>chooseSlot(Number(b.dataset.slot)));
  root.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>remove(Number(b.dataset.remove)));
  root.querySelectorAll('[data-brick]').forEach(b=>b.addEventListener('dragstart',ev=>{if(running){ev.preventDefault();return;}ev.dataTransfer.setData('text/plain',b.dataset.brick);ev.dataTransfer.effectAllowed='move';}));
  root.querySelectorAll('[data-drop]').forEach(b=>{
   b.addEventListener('dragover',ev=>{if(!running){ev.preventDefault();ev.dataTransfer.dropEffect='move';b.classList.add('drop-hover');}});
   b.addEventListener('dragleave',()=>b.classList.remove('drop-hover'));
   b.addEventListener('drop',ev=>{ev.preventDefault();b.classList.remove('drop-hover');assign(ev.dataTransfer.getData('text/plain'),Number(b.dataset.drop));});
  });
  const click=(id,fn)=>{const b=root.querySelector('#'+id);if(b)b.onclick=fn;};
  click('game-run',auto);click('game-step',step);click('game-pause',pause);click('game-reset',reset);
  click('game-hint',()=>{shown=!shown;render('game-hint');});click('game-solution',showSolution);
 }
 init();
}
window.BRICK_GAME={mount,stop,validate,normalizeBoard,starCount,unlocked};
})();
