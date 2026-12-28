"use strict";
const $=id=>document.getElementById(id);
let steps=[],step=0;function advance(){if(step<steps.length){$("trace").textContent=steps.slice(0,++step).join("\n");document.querySelectorAll("#flow .node").forEach((n,i)=>n.classList.toggle("active",i<step));} $("next").disabled=step>=steps.length;}
function scenario(direct){steps=direct?["1. Python lance bruit.py","2. __name__ = __main__","3. Condition vraie","4. Affichage : Test"]:["1. Python lance main.py","2. Import de risques.bruit ; __name__ = risques.bruit","3. Condition fausse : Test ignoré ; calcul(4) renvoie 8","4. Affichage : 8"];step=0;advance();}
$("direct").onclick=()=>scenario(true);$("importer").onclick=()=>scenario(false);$("next").onclick=advance;$("next").disabled=true;
let installed=false;$("install").onclick=()=>{installed=true;$("pipout").textContent="Pandas installé ; le nom pd reste à importer."};$("imp").onclick=()=>{$("pipout").textContent=installed?"Import réussi : pd disponible.":"ModuleNotFoundError : pandas absent de cet environnement."};$("resetpip").onclick=()=>{installed=false;$("pipout").textContent="Environnement fictif neuf."};
let value=10;$("newobj").onclick=()=>{if(!$("val").checkValidity()||$("val").value==="")return;value=Number($("val").value);$("objout").textContent="Nouvelle instance : m.valeur = "+value};$("ret").onclick=()=>{$("objout").textContent="Retour : "+value*2+"\nm.valeur reste "+value};$("mut").onclick=()=>{value*=2;$("objout").textContent="Retour : None\nm.valeur devient "+value};
$("herit").onclick=()=>{$("heritout").textContent="1. Création de l’instance Infirmier\n2. super().__init__(nom) initialise self.nom = Alice\n3. self.service = Urgences\nUn seul objet, deux attributs."};
let measures=[];$("add").onclick=()=>{measures.push([82,91,86][measures.length%3]);$("listout").textContent="e.mesures = ["+measures.join(", ")+"]\nNombre d’objets : "+measures.length};$("clear").onclick=()=>{measures=[];$("listout").textContent="[]"};
const questions=[
["Importer surface depuis calcul.py ?",["from calcul import surface","from surface import calcul","import calcul.surface"],0,"from indique le module source."],
["pip install pandas rend-il pd disponible sans import ?",["Oui","Non"],1,"Il faut encore import pandas as pd."],
["Dans from risques.bruit import calcul, risques est ici…",["Une fonction","Un package","Une instance"],1,"Le dossier organise les modules."],
["Lancé directement, __name__ vaut…",["bruit","__main__"],1,"Le point d’entrée reçoit __main__."],
["Quelles commandes pip sont valides ?",["install, list, uninstall","start, stop, delete"],0,"Les trois premières gèrent les paquets."],
["garage = Entreprise('Martin', 12) : garage désigne…",["Un attribut","Une instance","Un module"],1,"Le nom référence un objet."],
["self.effectif = effectif fait quoi ?",["Stocke la valeur dans l’instance","Crée un package"],0,"self désigne l’objet."],
["Une classe enfant peut utiliser les méthodes héritées ?",["Vrai","Faux"],0,"Oui, sans les redéfinir."],
["garage.presenter() exige de passer garage explicitement ?",["Vrai","Faux"],1,"Python fournit self."],
["Entreprise contient une liste de Mesure : notion ?",["Héritage","Composition"],1,"Relation a des."],
["Importer Entreprise depuis models/entreprise.py ?",["from models.entreprise import Entreprise","from Entreprise import models"],0,"Chemin du module puis classe."],
["a=Entreprise('Garage',12), b=Entreprise('Clinique',150). a.effectif ?",["150","12","162"],1,"Chaque instance a ses attributs."],
["Une classe peut être importée puis instanciée plusieurs fois ?",["Vrai","Faux"],0,"Définition et utilisation sont séparées."],
["Le code du cours : python main.py affiche…",["Test puis 8","8 uniquement","Test uniquement"],1,"Le bloc __main__ du module importé est ignoré."],
["m=Mesure(10); m.doubler(); print(m.valeur) avec return seul ?",["20","10","None"],1,"return ne modifie pas l’attribut."],
["Quels usages de math sont tous corrects ?",["import math; math.sqrt(25) / from math import sqrt; sqrt(25) / import math as m; m.sqrt(25)","import math as m; math.sqrt(25)"],0,"Utilise le nom effectivement importé."],
["super().__init__(nom) sert à…",["Créer un deuxième objet","Initialiser nom via le parent"],1,"Même instance."],
["Copier requirements.txt installe les paquets ?",["Vrai","Faux"],1,"Il faut python -m pip install -r requirements.txt."],
["Liste [Mesure(82), Mesure(91)] : mesures[1].valeur ?",["82","91","2"],1,"Les indices commencent à zéro."],
["class Entreprise(Base) en SQLAlchemy signifie…",["Entreprise est une fonction","Entreprise hérite de Base","Base est une instance"],1,"Héritage déclaratif ORM."]
];let i=0,correct=0,answered=false;
function draw(){const box=$("quizbox");box.replaceChildren();$("score").textContent="Score : "+correct+" / "+i+" réponses validées";if(i===questions.length){box.textContent="Quiz terminé : "+correct+"/20.";return;}answered=false;const [q,opts,a,why]=questions[i];const h=document.createElement("h3");h.textContent=(i+1)+"/20 — "+q;box.append(h);const group=document.createElement("div");group.className="options";const feedback=document.createElement("p");feedback.setAttribute("role","status");const next=document.createElement("button");next.textContent="Question suivante";next.disabled=true;opts.forEach((opt,k)=>{const b=document.createElement("button");b.textContent=opt;b.onclick=()=>{if(answered)return;answered=true;if(k===a)correct++;feedback.textContent=(k===a?"Correct. ":"À revoir. Réponse : "+opts[a]+". ")+why;feedback.className=k===a?"good":"bad";group.querySelectorAll("button").forEach(x=>x.disabled=true);next.disabled=false;$("score").textContent="Score : "+correct+" / "+(i+1);};group.append(b)});next.onclick=()=>{i++;draw()};box.append(group,feedback,next);}
$("restart").onclick=()=>{i=0;correct=0;draw()};draw();