/* Génération de révisions à partir des définitions et schémas déjà inclus dans les fiches. */
(function(){
'use strict';
const courses=window.COURS||[], explanations=window.EXPLICATIONS||{}, det=window.DET||{};
const courseIcons={py:'🐍',sql:'🗃️',orm:'🔗',api:'🌐',meth:'🛠️',algo:'🧠'};
function typeOf(label){
 const s=label.toLowerCase();
 if(/\b(if|elif|else|where|having|guard|permission|filter|filtr|condition|assert|validation)/.test(s))return 'condition';
 if(/\b(sql|orm|session|base|table|index|dataframe|dataset|sqlite|postgres|mysql)/.test(s))return 'base';
 if(/\b(api|http|tcp|dns|socket|request|route|router|client|serveur|proxy|réseau)/.test(s))return 'réseau';
 if(/\b(token|jwt|auth|sécurité|secret|cors|tls|https)/.test(s))return 'sécurité';
 if(/\b(git|docker|kubernetes|pip|venv|requirements|config|fichier|dossier|package)/.test(s))return 'config';
 if(/\b(test|pytest|tdd|assert|régression)/.test(s))return 'test';
 if(/\b(print|return|retour|affich|résultat|response|sortie|réponse)/.test(s))return 'sortie';
 if(/\b(valeur|objet|variable|texte|liste|dict|donnée|entier)/.test(s))return 'donnée';
 return 'traitement';
}
const worlds=courses.map(c=>{
 const w={id:'review-'+c.id,title:c.t,desc:'Choisis une fiche, reconstitue sa scène ou associe ses mots-clés.',icon:courseIcons[c.id]||'📚',free:true,missions:[],chapters:[]};
 for(const p of c.parts)for(const ch of p.ch){
  const ex=explanations[ch.id];if(!ex)continue;
  const title=ch.t,wid='scene-'+ch.id;
  const steps=ex.steps||[], repeated=new Set(steps.filter((s,i)=>steps.some((o,j)=>j!==i&&o.label===s.label)).map(s=>s.label));
  const scene={id:wid,title:'Scène : '+title,source:ch.id,mode:ex.comparison?'tree':'flow',brief:ex.example+' '+(ex.comparison?'Associe chaque élément à sa signification dans cette comparaison.':'Reconstitue le cheminement de cet exemple pédagogique.'),initial:ex.comparison?'Éléments à comparer':'Début de l’exemple',output:ex.comparison?'Comparaison comprise':(steps.at(-1)?.detail||'Schéma reconstitué'),tip:ex.plain,lesson:ex.why+' '+ex.trap,slots:[],tiles:[]};
  steps.forEach((s,i)=>{
   const id=wid+'-'+i,label=repeated.has(s.label)?s.label+' — '+s.detail:s.label;
   scene.tiles.push({id,label,kind:typeOf(label),payload:s.detail||s.label,why:s.detail||ex.plain});
   scene.slots.push({expected:id,label:ch.id==='sq-join'?['Table des entreprises : A, B','Table des mesures disponibles : A1, A2','Résultat des seules correspondances : A1, A2','Résultat conservant les entreprises sans mesure : A1, A2, B'][i]:ex.comparison?(s.detail||'Élément '+(i+1)):'Étape '+(i+1)});
  });
  w.missions.push(scene);const pairs=[];
  for(const d of det[ch.id]||[])for(const [term,def] of d.k||[])if(!pairs.some(x=>x[0]===term&&x[1]===def))pairs.push([term,def]);
  // Les notions enrichies hors vocabulaire DET restent jouables (une association titre → explication).
  for(const n of (window.ENRICHISSEMENTS||{})[ch.id]||[])if(!pairs.some(x=>x[0]===n.title&&x[1]===n.explain))pairs.push([n.title,n.explain]);
  // Des lots courts et sans définitions identiques évitent les choix indiscernables.
  const chunks=[];for(const pair of pairs){let chunk=chunks.at(-1);if(!chunk||chunk.length>=5||chunk.some(x=>x[0]===pair[0]||x[1]===pair[1])){chunk=[];chunks.push(chunk);}chunk.push(pair);}
  chunks.forEach((chunk,k)=>{
   const id='terms-'+ch.id+'-'+(k+1),m={id,title:'Notions '+(k+1)+'/'+chunks.length,source:ch.id,mode:'tree',brief:'Associe les personnages ou les briques au bon rôle. Ce jeu vérifie les définitions de la fiche, et non un ordre chronologique.',initial:'Notions : '+title,output:'Associations correctes',tip:ex.plain,lesson:ex.trap,slots:[],tiles:[]};
   chunk.forEach(([term,def],i)=>{const tid=id+'-'+i;m.tiles.push({id:tid,label:term,kind:typeOf(term),payload:term+' : '+def,why:def});m.slots.push({expected:tid,label:def});});w.missions.push(m);
  });
  w.chapters.push({id:ch.id,title,part:p.t,notions:pairs.length});
 }
 return w;
});
window.REVIEW_WORLDS=worlds;
})();
