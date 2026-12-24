/* Règles du jeu Braises : données + simulation, sans affichage. */
const RES={bois:'Bois',vivres:'Vivres',pierre:'Pierre',fibre:'Fibre',argile:'Argile',minerai:'Minerai',planche:'Planche',outil:'Outil simple',corde:'Corde',panier:'Panier',charbon:'Charbon',brique:'Brique',poterie:'Poterie',bloc:'Bloc taillé',ragout:'Ragoût',toile:'Toile',meuble:'Meuble',lingot:'Lingot de cuivre',cuivre:'Outil en cuivre',lanterne:'Lanterne',charrette:'Charrette',verre:'Verre',livre:'Livre',engrenage:'Engrenage',mecanisme:'Mécanisme',vitrail:'Vitrail',chaudiere:'Chaudière',automate:'Automate'};
const BRUT=['bois','vivres','pierre','fibre','argile','minerai'];
// i : ingrédients, t : secondes à la main, h : indice
const REC={
 planche:{i:{bois:2},t:3,h:''},
 outil:{i:{bois:2,pierre:1},t:5,h:'Un manche et quelque chose de dur au bout.'},
 corde:{i:{fibre:3},t:5,h:'Une seule matière, tressée avec elle-même.'},
 panier:{i:{bois:1,fibre:2},t:5,h:'Des tiges souples autour d’une armature.'},
 toile:{i:{fibre:4,outil:1},t:8,h:'La même plante que la corde, mais travaillée à l’outil.'},
 meuble:{i:{planche:4,corde:1},t:9,h:'Du bois scié, bien ligaturé.'},
 bloc:{i:{pierre:4,outil:1},t:8,h:'La roche se laisse faire quand on est équipé.'},
 poterie:{i:{argile:3},t:6,h:'Une terre qui se modèle toute seule.'},
 charbon:{i:{bois:3,argile:1},t:6,h:'Du bois qui brûle lentement, étouffé sous la terre.'},
 brique:{i:{argile:2,charbon:1},t:7,h:'De la terre et une forte chaleur.'},
 ragout:{i:{vivres:6,poterie:1},t:8,h:'La récolte, dans un bon récipient.'},
 lingot:{i:{minerai:3,charbon:2},t:10,h:'La montagne rencontre la braise.'},
 cuivre:{i:{lingot:1,outil:1},t:10,h:'L’outil du début, en version métal.'},
 lanterne:{i:{lingot:1,poterie:1},t:10,h:'Du métal autour d’un petit pot : la lumière.'},
 charrette:{i:{planche:6,cuivre:1},t:14,h:'Il faut un bon outil en métal pour cintrer ces planches.'},
 verre:{i:{pierre:2,charbon:2},t:9,h:'De la roche fondue jusqu’à devenir transparente.'},
 livre:{i:{toile:1,planche:2},t:12,h:'Des pages en étoffe entre deux couvertures rigides.'},
 engrenage:{i:{lingot:1,cuivre:1},t:12,h:'Du cuivre façonné par un outil de cuivre.'},
 mecanisme:{i:{engrenage:2,meuble:1},t:18,h:'Des roues dentées dans un beau coffre de bois.'},
 vitrail:{i:{verre:2,lanterne:1},t:16,h:'La lumière à travers la transparence.'},
 chaudiere:{i:{lingot:3,bloc:2},t:18,h:'Une cuve de métal sur un socle bien taillé.'},
 automate:{i:{engrenage:2,chaudiere:1},t:24,h:'Des dents, de la vapeur, et ça marche tout seul.'}};
const TER={camp:'Campement',foret:'Forêt',plaine:'Plaine',colline:'Colline',argile:'Berge argileuse',montagne:'Montagne',eau:'Lac'};
const BAT={
 scierie:{n:'Scierie',sur:'foret',p:'bois',v:.3,c:{bois:8},d:'Produit du bois.'},
 potager:{n:'Potager',sur:'plaine',p:'vivres',v:.3,c:{bois:10},d:'Produit des vivres, pour accueillir des colons.'},
 carriere:{n:'Carrière',sur:'colline',p:'pierre',v:.24,c:{bois:16},d:'Produit de la pierre.'},
 cabane:{n:'Cabane',sur:'plaine',c:{bois:15,planche:6},d:'Loge de nouveaux colons.'},
 liniere:{n:'Champ de lin',sur:'plaine',p:'fibre',v:.26,c:{bois:20,outil:2},tech:'tressage',d:'Produit de la fibre.'},
 atelier:{n:'Atelier',sur:'plaine',c:{planche:10,pierre:12},tech:'etabli',d:'Fabrique tout seul la recette de ton choix.'},
 entrepot:{n:'Entrepôt',sur:'plaine',c:{planche:12,pierre:15},tech:'entreposage',d:'Augmente le stockage de chaque ressource.'},
 ecole:{n:'École',sur:'plaine',p:'savoir',v:.12,c:{planche:15,outil:4},tech:'transmission',d:'Produit du savoir.'},
 glaisiere:{n:'Glaisière',sur:'argile',p:'argile',v:.24,c:{planche:10,pierre:15},tech:'terrecuite',d:'Produit de l’argile.'},
 mine:{n:'Mine',sur:'montagne',p:'minerai',v:.18,c:{planche:20,outil:8,bloc:4},tech:'prospection',d:'Produit du minerai de cuivre.'},
 quai:{n:'Quai de pêche',sur:'eau',p:'vivres',v:.34,c:{planche:14,corde:4},tech:'peche',d:'Produit des vivres sur le lac.'},
 moulin:{n:'Moulin',sur:'plaine',c:{planche:18,bloc:6,toile:2},tech:'meunerie',sou:1,d:'Aucun colon : il renforce les cultures voisines.'},
 jardin:{n:'Jardin',sur:'plaine',c:{planche:10,poterie:6},tech:'jardins',sou:1,d:'Aucun colon : il renforce les écoles et agrandit les cabanes voisines (+1 place par niveau, 5 au plus).'},
 marche:{n:'Marché',sur:'plaine',c:{planche:20,toile:4,corde:4},tech:'marches',sou:1,d:'Récompenses des commandes +3 % par niveau et par bâtiment voisin.'},
 forge:{n:'Forge',sur:'plaine',c:{brique:20,bloc:10,lingot:6},tech:'forgeage',sou:1,d:'Aucun colon : elle renforce les mines, carrières et ateliers voisins.'},
 observatoire:{n:'Observatoire',sur:'montagne',c:{verre:90,engrenage:45,livre:60,bloc:200},tech:'merveilles',mer:1,req:'ecole',d:'Merveille unique : tout le savoir +40 %.'},
 phare:{n:'Grand Phare',sur:'eau',c:{brique:250,vitrail:40,chaudiere:25},tech:'merveilles',mer:1,req:'marche',d:'Merveille unique : récompenses des commandes +50 %.'},
 horloge:{n:'Grande Horloge',sur:'plaine',c:{mecanisme:45,brique:200,automate:20},tech:'merveilles',mer:1,req:'atelier',d:'Merveille unique : +25 % pour tout bâtiment à 2 cases ou moins.'}};
const AGES=['Âge du bois','Âge de la pierre','Âge du cuivre','Âge de la vapeur'];
const TECH={
 etabli:{n:'Établi',a:0,s:12,r:[],d:'Débloque l’atelier, qui automatise une recette.'},
 eclaireurs:{n:'Éclaireurs',a:0,s:20,r:[],d:'Révèle un deuxième cercle de terres.'},
 tressage:{n:'Tressage',a:0,s:18,r:[],d:'Débloque le champ de lin.'},
 entreposage:{n:'Entreposage',a:0,s:25,r:['etabli'],d:'Débloque l’entrepôt. Stockage +20.'},
 transmission:{n:'Transmission',a:0,s:30,r:['etabli'],d:'Débloque l’école.'},
 haches:{n:'Haches affûtées',a:0,s:35,r:['etabli'],d:'Scieries +30 %.'},
 terrecuite:{n:'Terre cuite',a:1,s:65,r:['eclaireurs'],d:'Débloque la glaisière.'},
 taille:{n:'Taille de pierre',a:1,s:80,r:['haches'],d:'Carrières +30 %.'},
 conseil:{n:'Conseil du village',a:1,s:90,r:['transmission'],d:'Donne une vocation à la colonie, modifiable quand tu veux.'},
 irrigation:{n:'Irrigation',a:1,s:105,r:['tressage'],d:'Potagers et champs de lin +30 %.'},
 foyers:{n:'Foyers en brique',a:1,s:125,r:['terrecuite'],d:'Une place de plus dans chaque cabane.'},
 cartographie:{n:'Cartographie',a:1,s:145,r:['eclaireurs','transmission'],d:'Révèle un troisième cercle de terres.'},
 prospection:{n:'Prospection',a:1,s:155,r:['taille','eclaireurs'],d:'Débloque la mine.'},
 charpentiers:{n:'Charpentiers',a:1,s:130,r:['haches','conseil'],d:'Un deuxième bâtisseur : deux chantiers en même temps.'},
 corporation:{n:'Corporation',a:2,s:600,r:['charpentiers','metallurgie'],d:'Un troisième bâtisseur.'},
 grues:{n:'Grues à vapeur',a:3,s:1600,r:['corporation','vapeur'],d:'Un quatrième bâtisseur.'},
 intendance:{n:'Intendance',a:1,s:80,r:['entreposage'],d:'Ajoute un bouton pour récolter tous les bâtiments d’un coup.'},
 comptoir:{n:'Comptoir',a:2,s:560,r:['cartographie'],d:'Troque 3 ressources contre 1, sans limite.'},
 metallurgie:{n:'Métallurgie',a:2,s:680,r:['prospection','terrecuite'],d:'Ateliers +30 %.'},
 roues:{n:'La roue',a:2,s:750,r:['cartographie','taille'],d:'Toutes les récoltes +20 %.'},
 foyer:{n:'Le Grand Foyer',a:2,s:940,r:['metallurgie','foyers'],d:'Débloque le grand chantier du campement.'},
 peche:{n:'Pêche',a:1,s:70,r:['eclaireurs','tressage'],d:'Débloque le quai, à bâtir sur le lac.'},
 marches:{n:'Marchés',a:1,s:85,r:['transmission'],d:'Débloque le marché et les commandes, qui rapportent du renom.'},
 urbanisme:{n:'Urbanisme',a:1,s:100,r:['entreposage','transmission'],d:'Révèle les quartiers : trois bâtiments précis qui se touchent donnent un grand bonus.'},
 jardins:{n:'Jardins',a:1,s:115,r:['terrecuite','conseil'],d:'Débloque le jardin.'},
 meunerie:{n:'Meunerie',a:1,s:145,r:['irrigation','taille'],d:'Débloque le moulin.'},
 savoirfaire:{n:'Savoir-faire',a:2,s:640,r:['conseil','taille'],d:'Spécialise les bâtiments de niveau 3 : rendement ou rayonnement.'},
 forgeage:{n:'Forge',a:2,s:820,r:['metallurgie'],d:'Débloque la forge.'},
 expeditions:{n:'Expéditions',a:3,s:2740,r:['cartographie','roues'],d:'Révèle le quatrième et dernier cercle de terres.'},
 vapeur:{n:'Machine à vapeur',a:3,s:3240,r:['metallurgie','roues'],d:'Ateliers et mines +25 %.'},
 merveilles:{n:'Merveilles',a:3,s:4680,r:['foyer','vapeur'],d:'Débloque trois bâtiments uniques et spectaculaires.'},
 automates:{n:'Automates',a:3,s:6480,r:['vapeur','savoirfaire'],d:'Un poste sans colon produit quand même à moitié.'}};
const VOC={artisans:['Artisans','Ateliers +40 %'],batisseurs:['Bâtisseurs','Coûts −20 %, chantiers +25 %'],savants:['Savants','Savoir +40 %'],recolteurs:['Récolteurs','Récoltes +20 %']};
const FOYER=[{bloc:40,planche:60},{brique:60,corde:40},{lingot:40,meuble:20,lanterne:20},{toile:30,ragout:30,cuivre:20,charrette:10}];
const SAISONS=[['Printemps','Potagers et lin +25 %'],['Été','Carrières, glaisières, mines et quais +25 %'],['Automne','Scieries +25 %'],['Hiver','Ateliers et écoles +25 %']],DUREE=240;
const aBat=(s,b,l=1)=>s.tuiles.some(t=>t.b===b&&t.l>=l);
const ENVIES=[
 ['Pose une scierie sur une forêt',s=>aBat(s,'scierie'),6],
 ['Plante un potager sur une plaine',s=>aBat(s,'potager'),6],
 ['Ouvre une carrière sur la colline',s=>aBat(s,'carriere'),8],
 ['Dans Recettes, essaie bois + pierre',s=>s.rec.outil,8],
 ['Construis une cabane',s=>aBat(s,'cabane'),8],
 ['Accueille un 5e colon',s=>s.pop>=5,8],
 ['Construis un atelier et choisis sa recette',s=>s.tuiles.some(t=>t.b==='atelier'&&t.r),12],
 ['Envoie des éclaireurs',s=>s.tech.eclaireurs,10],
 ['Trouve comment faire de la corde',s=>s.rec.corde,12],
 ['Construis un entrepôt',s=>aBat(s,'entrepot'),15],
 ['Améliore un bâtiment au niveau 2',s=>s.tuiles.some(t=>t.l>=2),15],
 ['Ouvre une école',s=>aBat(s,'ecole'),15],
 ['Atteins 10 colons',s=>s.pop>=10,20],
 ['Découvre la brique',s=>s.rec.brique,25],
 ['Livre ta première commande',s=>s.livre>=1,20],
 ['Compose un premier quartier',s=>quartiers(s).length>=1,30],
 ['Donne une vocation à ta colonie',s=>!!s.voc,20],
 ['Ouvre une mine',s=>aBat(s,'mine'),30],
 ['Fonds ton premier lingot',s=>s.rec.lingot,30],
 ['Obtiens +50 % de voisinage sur un bâtiment',s=>s.tuiles.some((t,i)=>t.b&&bonus(s,i,t.b,t)>=50),40],
 ['Découvre 15 recettes',s=>Object.keys(s.rec).length>=15,50],
 ['Termine le Grand Foyer',s=>s.foyer>=4,100],
 ['Monte un bâtiment au niveau 7',s=>s.tuiles.some(t=>t.l>=7),120],
 ['Réunis 4 quartiers en même temps',s=>quartiers(s).length>=4,120],
 ['Livre 25 commandes',s=>s.livre>=25,150],
 ['Découvre les 22 recettes',s=>Object.keys(s.rec).length>=22,150],
 ['Bâtis une merveille',s=>merveilles(s)>=1,200],
 ['Atteins 50 colons',s=>s.pop>=50,250],
 ['Réunis les 8 quartiers',s=>quartiers(s).length>=8,400],
 ['Monte un bâtiment au niveau 10',s=>s.tuiles.some(t=>t.l>=10),400],
 ['Bâtis trois merveilles',s=>merveilles(s)>=3,500],
 ['Allume un deuxième Grand Foyer',s=>foyers(s)>=2,600],
 ['Allume les trois Grands Foyers',s=>foyers(s)>=3,1000],
 ['Bâtis les neuf merveilles',s=>merveilles(s)>=9,2000]];
// Carte : 37 hexagones, du centre vers l'extérieur
const DIR=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const TERR=['camp','foret','plaine','plaine','foret','colline','plaine',
 'plaine','argile','plaine','eau','plaine','foret','plaine','colline','montagne','montagne','foret','plaine',
 'foret','plaine','argile','eau','eau','eau','argile','plaine','plaine','plaine','foret','plaine','colline','montagne','montagne','colline','plaine','plaine',
 'plaine','foret','colline','plaine','eau','eau','eau','plaine','argile','plaine','foret','plaine','plaine','colline','plaine','foret','montagne','montagne','colline','montagne','plaine','plaine','plaine','plaine'];
const CARTE=[{q:0,r:0,a:0}];
for(let k=1;k<=4;k++){let q=0,r=-k;for(const[d,e]of DIR)for(let n=0;n<k;n++){CARTE.push({q,r,a:k});q+=d;r+=e}}
// Vallées : la première est dessinée à la main, les autres mélangent chaque cercle de façon fixe
const VALLEES=[['Vallée des Braises',0],['Vallée des Brumes',7],['Vallée des Cimes',9]];
function vallee(n){let g=VALLEES[n]?.[1]||0;const T=[...TERR];if(g){const h=()=>(g=(g*16807)%2147483647)/2147483647;for(const[d,f]of[[7,19],[19,37],[37,61]])for(let i=f-1;i>d;i--){const j=d+Math.floor(h()*(i-d+1));[T[i],T[j]]=[T[j],T[i]]}}CARTE.forEach((c,i)=>c.t=T[i])}
vallee(0);

const VOIS=CARTE.map(c=>DIR.map(([d,e])=>CARTE.findIndex(x=>x.q===c.q+d&&x.r===c.r+e)).filter(i=>i>=0));
// Voisinage : [case voisine, % par case]. Un bâtiment de soutien compte autant de fois que son niveau.
const PRES={scierie:[['foret',10],['entrepot',10]],potager:[['eau',20],['moulin',12],['cabane',5]],liniere:[['eau',20],['moulin',12]],carriere:[['montagne',15],['forge',12]],glaisiere:[['eau',10],['atelier',10]],mine:[['montagne',15],['forge',12]],quai:[['eau',8],['marche',10]],atelier:[['entrepot',20],['forge',12],['ecole',8]],ecole:[['cabane',10],['jardin',12]]};
const nomDe=k=>(BAT[k]?.n||TER[k]).toLowerCase();
const dist=(i,j)=>{const x=CARTE[i],y=CARTE[j];return Math.max(Math.abs(x.q-y.q),Math.abs(x.r-y.r),Math.abs(x.q+x.r-y.q-y.r))};
const facteur=(s,t)=>(t&&t.s==='ray'?2:1)*(1+.1*parf(s,'voisin'));
// Détail des voisins utiles : [{j, k, n}]
const voisins=(s,i,b)=>VOIS[i].flatMap(j=>(PRES[b]||[]).filter(p=>CARTE[j].a<=anneau(s)&&(CARTE[j].t===p[0]||s.tuiles[j].b===p[0])).map(p=>({j,k:p[0],n:p[1]*(BAT[p[0]]?.sou?s.tuiles[j].l:1)})));
const bonus=(s,i,b,t)=>Math.round(voisins(s,i,b).reduce((n,v)=>n+v.n,0)*facteur(s,t));
const donneA=(s,i,b)=>VOIS[i].reduce((n,j)=>{const t=s.tuiles[j],p=(PRES[t.b]||[]).find(p=>p[0]===b);return n+(p?Math.round(p[1]*facteur(s,t)):0)},0);
// Quartiers : trois bâtiments qui se touchent tous
const QUART={
 bois:{n:'Faubourg du bois',b:['scierie','atelier','entrepot'],d:'Scieries +20 %'},
 artisans:{n:'Rue des artisans',b:['atelier','entrepot','cabane'],d:'Ateliers +15 %'},
 ferme:{n:'Ferme communale',b:['potager','moulin','cabane'],d:'Potagers et lin +20 %'},
 savant:{n:'Quartier savant',b:['ecole','jardin','cabane'],d:'Savoir +20 %'},
 potiers:{n:'Cour des potiers',b:['glaisiere','atelier','ecole'],d:'Glaisières +30 %'},
 port:{n:'Port marchand',b:['quai','marche','entrepot'],d:'Récompenses des commandes +25 %'},
 mines:{n:'Bassin minier',b:['mine','carriere','forge'],d:'Mines et carrières +25 %'},
 bourg:{n:'Grand bourg',b:['cabane','marche','jardin'],d:'+6 places'}};
const TRI=[];VOIS.forEach((v,i)=>v.forEach(j=>v.forEach(k=>{if(i<j&&j<k&&VOIS[j].includes(k))TRI.push([i,j,k])})));
let qSig='',qRes=[],qCases={};
function quartiers(s){if(!s.tech.urbanisme)return[];const g=s.tuiles.map(t=>t.b||'').join();if(g!==qSig){qSig=g;qCases={};for(const T of TRI){const n=T.map(i=>s.tuiles[i].b||'').sort().join();for(const k in QUART)if(!qCases[k]&&[...QUART[k].b].sort().join()===n)qCases[k]=T}qRes=Object.keys(qCases)}return qRes}
const aQ=(s,k)=>quartiers(s).includes(k);
// Renom : perfectionnements sans limite de niveau
const PARF={recolte:['Récolte','+5 % sur toutes les récoltes'],atelier:['Fabrication','+5 % dans les ateliers'],savoir:['Étude','+5 % de savoir'],voisin:['Bon voisinage','+10 % sur les bonus de voisinage'],stock:['Rangement','+40 de stockage'],logis:['Hospitalité','+2 places']};
const parf=(s,k)=>s.parf?.[k]||0,coutParf=(s,k)=>3+2*parf(s,k),coutParfS=(s,k)=>150*(1+parf(s,k));
// Commandes : jamais de délai, remplaçables librement
const val=k=>REC[k]?Object.entries(REC[k].i).reduce((n,[x,q])=>n+q*val(x),0)+REC[k].t*.4:({argile:1.5,fibre:1.2,minerai:2}[k]||1);
const multCmd=s=>{let m=1;s.tuiles.forEach((t,i)=>{if(t.b==='marche')m+=.03*t.l*VOIS[i].filter(j=>s.tuiles[j].b).length;if(t.b==='phare'&&t.l)m+=.5});return m+(aQ(s,'port')?.25:0)};
function commande(s,pris=[]){const L=Object.keys(REC).filter(k=>s.rec[k]&&!pris.includes(k)),k=L[(s.tir=(s.tir||0)+1)*7%L.length]||'planche',v=60*1.07**Math.min(s.livre,45),q=Math.max(2,Math.min(Math.round(v/val(k)),Math.floor(cap(s)*.6)));return{k,q,s:Math.round(q*val(k)*.22)+6,r:1+Math.floor(s.livre/12)}}
function majCmd(s){if(!s.tech.marches)return;while(s.cmd.length<3)s.cmd.push(commande(s,s.cmd.map(c=>c.k)))}

// Trois vallées habitées en parallèle : chaque colonie garde sa carte, son stock et ses technologies.
// PARTAGE : ce que le joueur emporte partout avec lui.
const PARTAGE=['run','total','parf','renom','livre','tir','rec','guide','astuces','muet','recoltes','exploits','envie'];
const DURET=[1,1.7,2.6],DURM=[1,1.3,1.6];
const coutTech=(s,k)=>Math.round(TECH[k].s*DURET[s.vallee]/5)*5;
const coutFoyer=(s,n=s.foyer)=>{const c={};for(const k in FOYER[n])c[k]=Math.round(FOYER[n][k]*DURM[s.vallee]);return c};
const colonies=s=>[s,...Object.values(s.autres||{})];
const foyers=s=>colonies(s).filter(c=>c.foyer>=4).length;
const merveilles=s=>colonies(s).reduce((n,c)=>n+c.tuiles.filter(t=>t.b&&t.l&&BAT[t.b].mer).length,0);
const ouverte=(s,v)=>v===s.vallee||!!s.autres[v]||foyers(s)>=(s.vallee===0||s.autres[0]?v:1);
const liens=s=>1+.1*colonies(s).filter(c=>c!==s&&c.foyer>=4).length; // Grands Foyers des autres vallées
function voyage(s,v){if(v===s.vallee||!ouverte(s,v))return s;const autres={...s.autres},c={...s};for(const k of [...PARTAGE,'autres'])delete c[k];autres[s.vallee]=c;const n=autres[v]||neuf();delete autres[v];for(const k of PARTAGE)if(k in s)n[k]=s[k];else delete n[k];n.autres=autres;n.vallee=v;vallee(v);return n}
// Exploits : des paliers de plus en plus lointains, qui rapportent du renom
const somme=(s,f)=>colonies(s).reduce((n,c)=>n+c.tuiles.reduce((m,t)=>m+(t.b?f(t):0),0),0);
const EXPL={
 recoltes:['Mains vertes','récoltes',s=>s.recoltes||0,[25,250,1000,4000,12000]],
 livre:['Marchand réputé','commandes livrées',s=>s.livre,[5,25,75,200,500]],
 pop:['Grande famille','colons, toutes vallées',s=>colonies(s).reduce((n,c)=>n+c.pop,0),[10,40,90,170,280]],
 niveaux:['Bâtisseur','niveaux de bâtiments',s=>somme(s,t=>BAT[t.b].mer?0:t.l),[20,60,150,350,700]],
 max:['Finitions dorées','bâtiments au niveau 10',s=>somme(s,t=>t.l>=10?1:0),[1,5,15,35,70]],
 voisin:['Bon voisin','% de voisinage sur un bâtiment',s=>s.tuiles.reduce((m,t,i)=>Math.max(m,t.b?bonus(s,i,t.b,t):0),0),[40,100,200,350,500]],
 quartier:['Urbaniste','quartiers en même temps',s=>quartiers(s).length,[1,3,5,8]],
 rec:['Inventeur','recettes découvertes',s=>Object.keys(s.rec).length,[5,10,16,22]],
 parf:['Perfectionniste','perfectionnements',s=>Object.values(s.parf).reduce((a,b)=>a+b,0),[5,20,50,100,200]],
 foyer:['Gardien du feu','Grands Foyers',foyers,[1,2,3]],
 merv:['Légende','merveilles',merveilles,[1,3,6,9]]};
const rang=(s,k)=>s.exploits?.[k]||0,gainExpl=(s,k)=>[2,5,12,25,50][rang(s,k)];
const exploitPret=(s,k)=>rang(s,k)<EXPL[k][3].length&&EXPL[k][2](s)>=EXPL[k][3][rang(s,k)];

const neuf=(run=0)=>({v:3,run,t:0,at:Date.now(),pop:3,savoir:0,stock:{bois:30,vivres:15},vu:{bois:1,vivres:1},rec:{planche:1},essais:{},tech:{},tuiles:CARTE.map(()=>({})),file:[],voc:'',foyer:0,envie:0,vallee:0,parf:{},renom:0,livre:0,tir:0,cmd:[],guide:0,astuces:{},total:0,recoltes:0,exploits:{},autres:{}});
// Complète une partie créée avec une version plus ancienne
function migre(s){if(!s?.v)return null;if(!('guide' in s))s.guide=99;const n=neuf(s.run);for(const k in n)if(!(k in s))s[k]=n[k];while(s.tuiles.length<CARTE.length)s.tuiles.push({});
 if(s.v<3){s.v=3;s.envie=0;while(s.envie<ENVIES.length&&ENVIES[s.envie][1](s))s.envie++}if(!s.total)s.total=s.t;for(const v in s.autres){const c=s.autres[v];for(const k of['cmd','file','essais'])c[k]=c[k]||(k==='essais'?{}:[]);while(c.tuiles.length<CARTE.length)c.tuiles.push({})}vallee(s.vallee);return s}
const anneau=s=>s.tech.expeditions?4:s.tech.cartographie?3:s.tech.eclaireurs?2:1;
const saison=s=>Math.floor(s.t/DUREE)%4;
const cap=s=>80+(s.tech.entreposage?20:0)+s.tuiles.reduce((a,t)=>a+(t.b==='entrepot'?60*t.l:0),0)+40*parf(s,'stock');
const loge=(s,i)=>{const t=s.tuiles[i];return t.b!=='cabane'?0:2*t.l+1+(s.tech.foyers?1:0)+VOIS[i].reduce((n,j)=>n+(s.tuiles[j].b==='jardin'?Math.min(5,s.tuiles[j].l):0),0)};
const places=s=>4+s.tuiles.reduce((n,t,i)=>n+loge(s,i),0)+(aQ(s,'bourg')?6:0)+2*parf(s,'logis');
const NIVMAX=10;
// Travaux : durée en secondes pour quitter chaque niveau ; le Grand Foyer débloque les niveaux élevés
const TEMPS=[0,30,180,720,2700,10800,21600,43200,72000,129600],TEMPSM=43200;
// Chaque étape du Grand Foyer exige des bâtiments développés : [combien, à quel niveau]
const REQF=[[5,3],[5,5],[6,6],[6,7]];
const combien=(s,l)=>s.tuiles.filter(t=>t.b&&t.l>=l).length;
const pretFoyer=s=>s.foyer<4&&combien(s,REQF[s.foyer][1])>=REQF[s.foyer][0];
const pretMerv=(s,b)=>!BAT[b].req||s.tuiles.some(t=>t.b===BAT[b].req&&t.l>=8);
const niveauMax=s=>[4,6,7,8,10][s.foyer];
const equipe=s=>1+(s.tech.charpentiers?1:0)+(s.tech.corporation?1:0)+(s.tech.grues?1:0);
const occupes=s=>s.tuiles.filter(t=>t.ch>0).length;
const allure=s=>1+Math.min(.5,.05*Math.max(0,libres(s)))+(s.voc==='batisseurs'?.25:0); // colons sans poste : +5 % chacun, 50 % au plus
const duree=(s,t)=>(BAT[t.b].mer?TEMPSM:TEMPS[t.l])*DURM[s.vallee];
function travaux(s,dt,dit){const v=allure(s);for(const t of s.tuiles)if(t.ch>0&&(t.ch-=dt*v)<=0){delete t.ch;delete t.prix;t.l++;if(libres(s)>0&&(t.w||0)<postes(t))t.w=(t.w||0)+1;const m=BAT[t.b].n+(BAT[t.b].mer?' : la merveille est achevée !':' : niveau '+t.l);dit?dit(m):(s.finis=[...(s.finis||[]),m].slice(-8))}}
const postes=t=>BAT[t.b]&&(BAT[t.b].p||t.b==='atelier')?Math.min(t.l,5)+1:0;
const libres=s=>s.pop-s.tuiles.reduce((a,t)=>a+(t.w||0),0);
const a=(s,k)=>s.stock[k]||0;
const peut=(s,c)=>Object.keys(c).every(k=>a(s,k)>=c[k]);
const paie=(s,c)=>{for(const k in c)s.stock[k]=a(s,k)-c[k]};
const donne=(s,k,n)=>{s.stock[k]=a(s,k)+n;if(n>0)s.vu[k]=1};
function cout(s,b,l=0){ // coût pour passer du niveau l au niveau l+1
 const c={},f=(BAT[b].mer?DURM[s.vallee]:1)*(s.voc==='batisseurs'?.8:1)*1.8**Math.min(l,4)*1.4**Math.max(0,l-4);for(const k in BAT[b].c)c[k]=Math.ceil(BAT[b].c[k]*f);
 const vert=b==='potager'||b==='liniere',x=[0,vert?{panier:4}:{outil:4},{brique:10,bloc:4},{lingot:8,corde:10},{cuivre:8,meuble:4},{brique:40,cuivre:12},{verre:35,lanterne:14},{engrenage:20,livre:16},{mecanisme:14,chaudiere:12},{automate:14,vitrail:16}][l];
 if(x)for(const k in x)c[k]=(c[k]||0)+x[k];return c}
const coutColon=s=>{const n=s.pop-3,c={vivres:Math.round(10+5*n**1.2)};if(s.pop>=15)c.ragout=s.pop-12;return c};
const multSavoir=s=>(s.voc==='savants'?1.4:1)*(aQ(s,'savant')?1.2:1)*(1+.05*parf(s,'savoir'))*(s.tuiles.some(t=>t.b==='observatoire'&&t.l)?1.4:1);
function vitesse(s,t){ // unités par seconde
 const B=BAT[t.b],P=postes(t);if(!P)return 0;const S=saison(s),T=s.tech,i=s.tuiles.indexOf(t),w=t.w+(T.automates?(P-t.w)/2:0);if(!w)return 0;
 let m=w*(1+.25*(t.l-1))*(1+bonus(s,i,t.b,t)/100)*(t.s==='rend'?1.4:1);
 if(s.tuiles.some((x,j)=>x.b==='horloge'&&x.l&&dist(i,j)<=2))m*=1.25;
 if(t.b==='atelier'){if(!t.r)return 0;return m*.6/REC[t.r].t*(T.metallurgie?1.3:1)*(T.vapeur?1.25:1)*(s.voc==='artisans'?1.4:1)*(S===3?1.25:1)*(aQ(s,'artisans')?1.15:1)*liens(s)*(1+.05*parf(s,'atelier'))}
 m*=B.v;if(t.b==='ecole')return m*multSavoir(s)*(S===3?1.25:1);
 if(t.b==='scierie')m*=(T.haches?1.3:1)*(S===2?1.25:1)*(aQ(s,'bois')?1.2:1);
 else if(t.b==='potager'||t.b==='liniere')m*=(T.irrigation?1.3:1)*(S===0?1.25:1)*(aQ(s,'ferme')?1.2:1);
 else m*=(S===1?1.25:1)*(t.b==='carriere'&&T.taille?1.3:1)*(t.b==='mine'&&T.vapeur?1.25:1)*(t.b==='glaisiere'?(aQ(s,'potiers')?1.3:1):t.b!=='quai'&&aQ(s,'mines')?1.25:1);
 return m*(T.roues?1.2:1)*(s.voc==='recolteurs'?1.2:1)*liens(s)*(1+.05*parf(s,'recolte'))}
const capSavoir=s=>(cap(s)-60)*10; // réserve de savoir : modeste au départ, elle suit le stockage
// Réserve propre à chaque bâtiment : pleine, il s'arrête jusqu'à la récolte
const produit=t=>t.b==='atelier'?t.r:BAT[t.b]?.p;
const capBat=t=>!postes(t)?0:t.b==='atelier'?10+10*t.l:t.b==='ecole'?120*t.l:80*t.l;
const RESERVE=.15; // les ateliers laissent toujours ce fond de stock
function pas(s,dt,dit){
 const C=cap(s);s.t+=dt;s.total=(s.total||0)+dt;travaux(s,dt,dit);const CS=capSavoir(s),sv=n=>{s.savoir+=Math.max(0,Math.min(n,CS-s.savoir))};sv(.1*dt*multSavoir(s));majCmd(s);
 for(const t of s.tuiles){const v=vitesse(s,t)*dt;if(!v)continue;
  let n=Math.min(v,capBat(t)-(t.q||0));
  if(t.b==='atelier'){const I=REC[t.r].i;for(const k in I)n=Math.min(n,(a(s,k)-C*RESERVE)/I[k]);if(n>0)for(const k in I)s.stock[k]-=I[k]*n}
  if(n>0)t.q=(t.q||0)+n}
 let d=dt;while(s.file.length&&d>0){const f=s.file[0];if(f.reste>d){f.reste-=d;d=0}else{d-=f.reste;donne(s,f.r,1);if(--f.n)f.reste=REC[f.r].t;else s.file.shift()}}
 while(s.envie<ENVIES.length&&ENVIES[s.envie][1](s)){const e=ENVIES[s.envie++];s.savoir+=e[2];dit&&dit(`Envie comblée : +${e[2]} savoir`)}}
function avance(s,sec,dit){if(sec>12*3600){travaux(s,sec-12*3600,dit);sec=12*3600}const n=Math.max(1,Math.min(3000,Math.ceil(sec)));for(let i=0;i<n;i++)pas(s,sec/n,dit)}
// Actions : renvoient true si elles ont eu lieu
const J={
 batir(s,i,b){const B=BAT[b],c=cout(s,b),t=s.tuiles[i];if(t.b||CARTE[i].t!==B.sur||CARTE[i].a>anneau(s)||B.tech&&!s.tech[B.tech]||B.mer&&(s.tuiles.some(t=>t.b===b)||!pretMerv(s,b)||occupes(s)>=equipe(s))||!peut(s,c))return;paie(s,c);const n=B.mer?{b,l:0,w:0,ch:TEMPSM*DURM[s.vallee],prix:c}:{b,l:1,w:0};s.tuiles[i]=n;n.w=Math.max(0,Math.min(postes(n),libres(s)));return true},
 ameliore(s,i){const t=s.tuiles[i];if(!t.b||t.ch>0||t.l>=niveauMax(s)||BAT[t.b].mer||occupes(s)>=equipe(s))return;const c=cout(s,t.b,t.l);if(!peut(s,c))return;paie(s,c);t.prix=c;t.ch=duree(s,t);return true},
 arrete(s,i){const t=s.tuiles[i];if(!(t.ch>0))return;for(const k in t.prix)donne(s,k,t.prix[k]);if(BAT[t.b].mer)s.tuiles[i]={};else{delete t.ch;delete t.prix}return true},
 demonte(s,i){const t=s.tuiles[i];if(!t.b)return;if(t.ch>0)for(const k in t.prix)donne(s,k,t.prix[k]);if(t.b==='cabane'){const p=places(s)-loge(s,i);if(p<s.pop)return}
  for(let l=0;l<t.l;l++){const c=cout(s,t.b,l);for(const k in c)donne(s,k,c[k])}{const k=produit(t);if(k&&t.q){if(k==='savoir')s.savoir+=t.q;else donne(s,k,t.q)}}s.tuiles[i]={};return true},
 ouvrier(s,i,d){const t=s.tuiles[i];if(d>0?(libres(s)<1||t.w>=postes(t)):t.w<1)return;t.w+=d;return true},
 deplace(s,i,j){const t=s.tuiles[i];if(!t.b||s.tuiles[j].b||CARTE[j].t!==BAT[t.b].sur||CARTE[j].a>anneau(s))return;s.tuiles[j]=t;s.tuiles[i]={};return true},
 specialise(s,i,k){const t=s.tuiles[i];if(!s.tech.savoirfaire||t.l<3||!postes(t))return;t.s=t.s===k?'':k;return true},
 livrer(s,n){const c=s.cmd[n];if(!c||a(s,c.k)<c.q)return;s.stock[c.k]-=c.q;const m=multCmd(s);s.savoir+=Math.round(c.s*m);s.renom+=c.r*m;s.livre++;s.cmd.splice(n,1,commande(s,s.cmd.map(c=>c.k)));return true},
 remplace(s,n){s.cmd.splice(n,1,commande(s,s.cmd.map(c=>c.k)));return true},
 perfectionne(s,k){const c=coutParf(s,k);const d=coutParfS(s,k);if(s.renom+1e-9<c||s.savoir<d)return;s.renom-=c;s.savoir-=d;s.parf[k]=parf(s,k)+1;return true},
 reclame(s,k){if(!exploitPret(s,k))return 0;const g=gainExpl(s,k);s.renom+=g;s.exploits[k]=rang(s,k)+1;return g},
 recolte(s,i){const t=s.tuiles[i],k=produit(t);if(!k||!(t.q>=1))return 0;const n=k==='savoir'?t.q:Math.min(t.q,cap(s)-a(s,k));if(n<=0)return 0;if(k==='savoir')s.savoir+=n;else donne(s,k,n);t.q-=n;s.recoltes=(s.recoltes||0)+1;return n},
 regle(s,i,r){const t=s.tuiles[i];if(t.r&&t.q)donne(s,t.r,t.q);t.q=0;t.r=r;return true},
 repartir(s){let n=0;while(libres(s)>0){const t=s.tuiles.filter(t=>t.b&&(t.w||0)<postes(t)).sort((x,y)=>x.w/postes(x)-y.w/postes(y))[0];if(!t)break;t.w++;n++}return n},
 ramasse(s,i){const k={foret:'bois',plaine:'vivres',colline:'pierre'}[CARTE[i].t];if(!k)return;const n=Math.min(2,cap(s)-a(s,k));if(n<=0)return;donne(s,k,n);return k},
 colon(s){const c=coutColon(s);if(s.pop>=places(s)||!peut(s,c))return;paie(s,c);s.pop++;const t=s.tuiles.find(t=>t.b&&t.w<postes(t));if(t)t.w++;return true},
 cherche(s,k){const T=TECH[k];if(s.tech[k]||s.savoir<coutTech(s,k)||!T.r.every(r=>s.tech[r]))return;s.savoir-=coutTech(s,k);s.tech[k]=1;return true},
 essaie(s,x,y){const p=[...new Set([x,y])].sort().join('+');for(const r in REC)if(Object.keys(REC[r].i).sort().join('+')===p){if(s.rec[r])return{r,deja:1};s.rec[r]=1;s.savoir+=15;return{r}}s.essais[p]=1;return{}},
 fabrique(s,r,n){const c={};for(const k in REC[r].i)c[k]=REC[r].i[k]*n;if(!s.rec[r]||!peut(s,c))return;paie(s,c);const f=s.file.find(f=>f.r===r);f?f.n+=n:s.file.push({r,n,reste:REC[r].t});return true},
 annule(s,i){const f=s.file[i];if(!f)return;for(const k in REC[f.r].i)donne(s,k,REC[f.r].i[k]*f.n);s.file.splice(i,1);return true},
 troc(s,x,y){if(!s.tech.comptoir||x===y||a(s,x)<15)return;s.stock[x]-=15;donne(s,y,5);return true},
 chantier(s){if(!s.tech.foyer||!pretFoyer(s)||!peut(s,coutFoyer(s)))return;paie(s,coutFoyer(s));s.foyer++;return true}};
if(typeof module!=='undefined')module.exports={RES,REC,BAT,TECH,FOYER,CARTE,ENVIES,neuf,pas,avance,J,cap,places,libres,cout,coutColon,postes,a,anneau,peut,NIVMAX,vitesse,migre,quartiers,QUART,TRI,vallee,bonus,donneA,coutParf,PARF,TER,VOIS,capBat,produit,niveauMax,pretFoyer,pretMerv,REQF,combien,equipe,occupes,libres,voyage,ouverte,foyers,merveilles,coutTech,coutFoyer,EXPL,exploitPret,VALLEES};
