var __defProp = Object.defineProperty;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a2, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a2, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a2, prop, b[prop]);
    }
  return a2;
};
const RES = { bois: "Bois", vivres: "Vivres", pierre: "Pierre", fibre: "Fibre", argile: "Argile", minerai: "Minerai", planche: "Planche", outil: "Outil simple", corde: "Corde", panier: "Panier", charbon: "Charbon", brique: "Brique", poterie: "Poterie", bloc: "Bloc taillé", ragout: "Ragoût", toile: "Toile", meuble: "Meuble", lingot: "Lingot de cuivre", cuivre: "Outil en cuivre", lanterne: "Lanterne", charrette: "Charrette", verre: "Verre", livre: "Livre", engrenage: "Engrenage", mecanisme: "Mécanisme", vitrail: "Vitrail", chaudiere: "Chaudière", automate: "Automate", acier: "Acier", poutre: "Poutre d’acier", papier: "Papier", encre: "Encre", gazette: "Gazette", porcelaine: "Porcelaine", ampoule: "Ampoule", moteur: "Moteur", montre: "Montre", tableau: "Tableau", fusee: "Feu d’artifice", festin: "Festin" };
const BRUT = ["bois", "vivres", "pierre", "fibre", "argile", "minerai"];
const REC = {
  planche: { i: { bois: 3 }, t: 3, h: "" },
  outil: { i: { bois: 2, pierre: 1 }, t: 5, h: "Un manche et quelque chose de dur au bout." },
  corde: { i: { fibre: 4 }, t: 5, h: "Une seule matière, tressée avec elle-même." },
  panier: { i: { bois: 1, fibre: 2 }, t: 5, h: "Des tiges souples autour d’une armature." },
  toile: { i: { fibre: 6, outil: 1 }, t: 8, h: "La même plante que la corde, mais travaillée à l’outil." },
  meuble: { i: { planche: 4, corde: 1 }, t: 9, h: "Du bois scié, bien ligaturé." },
  bloc: { i: { pierre: 6, outil: 1 }, t: 8, h: "La roche se laisse faire quand on est équipé." },
  poterie: { i: { argile: 4 }, t: 6, h: "Une terre qui se modèle toute seule." },
  charbon: { i: { bois: 4, argile: 1 }, t: 6, h: "Du bois qui brûle lentement, étouffé sous la terre." },
  brique: { i: { argile: 3, charbon: 1 }, t: 7, h: "De la terre et une forte chaleur." },
  ragout: { i: { vivres: 10, poterie: 1 }, t: 8, h: "La récolte, dans un bon récipient." },
  lingot: { i: { minerai: 5, charbon: 2 }, t: 10, h: "La montagne rencontre la braise." },
  cuivre: { i: { lingot: 1, outil: 1 }, t: 10, h: "L’outil du début, en version métal." },
  lanterne: { i: { lingot: 1, poterie: 1 }, t: 10, h: "Du métal autour d’un petit pot : la lumière." },
  charrette: { i: { planche: 6, cuivre: 1 }, t: 14, h: "Il faut un bon outil en métal pour cintrer ces planches." },
  verre: { i: { pierre: 4, charbon: 2 }, t: 9, h: "De la roche fondue jusqu’à devenir transparente." },
  livre: { i: { toile: 1, planche: 2 }, t: 12, h: "Des pages en étoffe entre deux couvertures rigides." },
  engrenage: { i: { lingot: 1, cuivre: 1 }, t: 12, h: "Du cuivre façonné par un outil de cuivre." },
  mecanisme: { i: { engrenage: 2, meuble: 1 }, t: 18, h: "Des roues dentées dans un beau coffre de bois." },
  vitrail: { i: { verre: 2, lanterne: 1 }, t: 16, h: "La lumière à travers la transparence." },
  chaudiere: { i: { lingot: 3, bloc: 2 }, t: 18, h: "Une cuve de métal sur un socle bien taillé." },
  automate: { i: { engrenage: 2, chaudiere: 1 }, t: 24, h: "Des dents, de la vapeur, et ça marche tout seul." },
  encre: { i: { charbon: 2, vivres: 4 }, t: 8, h: "Du noir de braise lié au jus des baies." },
  papier: { i: { bois: 4, toile: 1 }, t: 10, h: "De vieilles étoffes et des copeaux, réduits en pâte." },
  acier: { i: { lingot: 3, charbon: 4 }, t: 14, h: "Un métal déjà fondu, remis longtemps dans la braise." },
  poutre: { i: { acier: 1, planche: 5 }, t: 14, h: "Le cœur en métal dur, l’habit en bois scié." },
  porcelaine: { i: { argile: 6, verre: 1 }, t: 14, h: "Une terre fine qui veut devenir transparente." },
  gazette: { i: { papier: 2, encre: 1 }, t: 14, h: "Du noir sur du blanc : les nouvelles du jour." },
  festin: { i: { ragout: 3, verre: 1 }, t: 18, h: "Un bon plat mérite de jolis verres." },
  ampoule: { i: { verre: 2, cuivre: 1 }, t: 16, h: "Un fil de cuivre bien outillé dans une bulle transparente." },
  fusee: { i: { charbon: 4, papier: 2 }, t: 18, h: "De la poudre noire roulée dans des feuilles. Attention, ça part !" },
  tableau: { i: { toile: 2, encre: 2 }, t: 20, h: "Une étoffe tendue et de quoi dessiner." },
  montre: { i: { engrenage: 2, verre: 1 }, t: 22, h: "De toutes petites dents sous un couvercle transparent." },
  moteur: { i: { acier: 3, mecanisme: 1 }, t: 28, h: "La mécanique la plus fine, dans le métal le plus dur." }
};
const TER = { camp: "Campement", foret: "Forêt", plaine: "Plaine", colline: "Colline", argile: "Berge argileuse", montagne: "Montagne", eau: "Lac" };
const BAT = {
  scierie: { n: "Scierie", sur: "foret", p: "bois", v: 0.3, c: { bois: 8 }, d: "Produit du bois." },
  potager: { n: "Potager", sur: "plaine", p: "vivres", v: 0.3, c: { bois: 10 }, d: "Produit des vivres, pour accueillir des colons." },
  carriere: { n: "Carrière", sur: "colline", p: "pierre", v: 0.24, c: { bois: 16 }, d: "Produit de la pierre." },
  cabane: { n: "Cabane", sur: "plaine", c: { bois: 15, planche: 6 }, d: "Loge de nouveaux colons." },
  liniere: { n: "Champ de lin", sur: "plaine", p: "fibre", v: 0.26, c: { bois: 20, outil: 2 }, tech: "tressage", d: "Produit de la fibre." },
  atelier: { n: "Atelier", sur: "plaine", c: { planche: 10, pierre: 12 }, tech: "etabli", d: "Fabrique tout seul la recette de ton choix." },
  entrepot: { n: "Entrepôt", sur: "plaine", c: { planche: 12, pierre: 15 }, tech: "entreposage", d: "Augmente le stockage de chaque ressource." },
  ecole: { n: "École", sur: "plaine", p: "savoir", v: 0.06, c: { planche: 15, outil: 4 }, tech: "transmission", d: "Produit du savoir." },
  glaisiere: { n: "Glaisière", sur: "argile", p: "argile", v: 0.24, c: { planche: 10, pierre: 15 }, tech: "terrecuite", d: "Produit de l’argile." },
  mine: { n: "Mine", sur: "montagne", p: "minerai", v: 0.18, c: { planche: 20, outil: 8, bloc: 4 }, tech: "prospection", d: "Produit du minerai de cuivre." },
  quai: { n: "Quai de pêche", sur: "eau", p: "vivres", v: 0.34, c: { planche: 14, corde: 4 }, tech: "peche", d: "Produit des vivres sur le lac." },
  moulin: { n: "Moulin", sur: "plaine", c: { planche: 18, bloc: 6, toile: 2 }, tech: "meunerie", sou: 1, d: "Aucun colon : il renforce les cultures voisines." },
  jardin: { n: "Jardin", sur: "plaine", c: { planche: 10, poterie: 6 }, tech: "jardins", sou: 1, d: "Aucun colon : il renforce les écoles et agrandit les cabanes voisines (+1 place par niveau, 5 au plus)." },
  marche: { n: "Marché", sur: "plaine", c: { planche: 20, toile: 4, corde: 4 }, tech: "marches", sou: 1, d: "Récompenses des commandes +3 % par niveau et par bâtiment voisin." },
  forge: { n: "Forge", sur: "plaine", c: { brique: 20, bloc: 10, lingot: 6 }, tech: "forgeage", sou: 1, d: "Aucun colon : elle renforce les mines, carrières et ateliers voisins." },
  observatoire: { n: "Observatoire", sur: "montagne", c: { bois: 6e3, pierre: 1e4, verre: 350, engrenage: 200, livre: 250 }, tech: "merveilles", mer: 1, req: "ecole", d: "Merveille unique : tout le savoir +40 %." },
  phare: { n: "Grand Phare", sur: "eau", c: { bois: 8e3, argile: 8e3, brique: 500, vitrail: 200, chaudiere: 140 }, tech: "merveilles", mer: 1, req: "marche", d: "Merveille unique : récompenses des commandes +50 %." },
  horloge: { n: "Grande Horloge", sur: "plaine", c: { pierre: 8e3, minerai: 6e3, brique: 500, mecanisme: 200, automate: 110 }, tech: "merveilles", mer: 1, req: "atelier", d: "Merveille unique : +25 % pour tout bâtiment à 2 cases ou moins." }
};
const AGES = ["Âge du bois", "Âge de la pierre", "Âge du cuivre", "Âge de la vapeur", "Âge de l’acier", "Âge des Lumières", "Âge d’or"];
const TECH = {
  etabli: { n: "Établi", a: 0, s: 12, r: [], d: "Débloque l’atelier, qui automatise une recette." },
  eclaireurs: { n: "Éclaireurs", a: 0, s: 20, r: [], d: "Révèle un deuxième cercle de terres." },
  tressage: { n: "Tressage", a: 0, s: 18, r: [], d: "Débloque le champ de lin." },
  entreposage: { n: "Entreposage", a: 0, s: 25, r: ["etabli"], d: "Débloque l’entrepôt. Stockage +20." },
  transmission: { n: "Transmission", a: 0, s: 30, r: ["etabli"], d: "Débloque l’école." },
  haches: { n: "Haches affûtées", a: 0, s: 35, r: ["etabli"], d: "Scieries +30 %." },
  terrecuite: { n: "Terre cuite", a: 1, s: 65, r: ["eclaireurs"], d: "Débloque la glaisière." },
  taille: { n: "Taille de pierre", a: 1, s: 80, r: ["haches"], d: "Carrières +30 %." },
  conseil: { n: "Conseil du village", a: 1, s: 90, r: ["transmission"], d: "Donne une vocation à la colonie, modifiable quand tu veux." },
  irrigation: { n: "Irrigation", a: 1, s: 105, r: ["tressage"], d: "Potagers et champs de lin +30 %." },
  foyers: { n: "Foyers en brique", a: 1, s: 125, r: ["terrecuite"], d: "Une place de plus dans chaque cabane." },
  cartographie: { n: "Cartographie", a: 1, s: 145, r: ["eclaireurs", "transmission"], d: "Révèle un troisième cercle de terres." },
  prospection: { n: "Prospection", a: 1, s: 155, r: ["taille", "eclaireurs"], d: "Débloque la mine." },
  charpentiers: { n: "Charpentiers", a: 1, s: 130, r: ["haches", "conseil"], d: "Toutes les améliorations coûtent 10 % de moins." },
  corporation: { n: "Corporation", a: 2, s: 600, r: ["charpentiers", "metallurgie"], d: "Encore 10 % de moins sur les améliorations." },
  grues: { n: "Grues à vapeur", a: 3, s: 1600, r: ["corporation", "vapeur"], d: "Encore 10 % de moins sur les améliorations." },
  intendance: { n: "Intendance", a: 1, s: 80, r: ["entreposage"], d: "Ajoute un bouton pour récolter tous les bâtiments d’un coup." },
  comptoir: { n: "Comptoir", a: 2, s: 560, r: ["cartographie"], d: "Troque 3 ressources contre 1, sans limite." },
  metallurgie: { n: "Métallurgie", a: 2, s: 680, r: ["prospection", "terrecuite"], d: "Ateliers +30 %." },
  roues: { n: "La roue", a: 2, s: 750, r: ["cartographie", "taille"], d: "Toutes les récoltes +20 %." },
  foyer: { n: "Architecture", a: 2, s: 940, r: ["metallurgie", "foyers"], d: "Permet à l’hôtel de ville de dépasser le niveau 4." },
  peche: { n: "Pêche", a: 1, s: 70, r: ["eclaireurs", "tressage"], d: "Débloque le quai, à bâtir sur le lac." },
  marches: { n: "Marchés", a: 1, s: 85, r: ["transmission"], d: "Débloque le marché et les commandes, qui rapportent du renom." },
  urbanisme: { n: "Urbanisme", a: 1, s: 100, r: ["entreposage", "transmission"], d: "Révèle les quartiers : trois bâtiments précis qui se touchent donnent un grand bonus." },
  jardins: { n: "Jardins", a: 1, s: 115, r: ["terrecuite", "conseil"], d: "Débloque le jardin." },
  meunerie: { n: "Meunerie", a: 1, s: 145, r: ["irrigation", "taille"], d: "Débloque le moulin." },
  savoirfaire: { n: "Savoir-faire", a: 2, s: 640, r: ["conseil", "taille"], d: "Spécialise les bâtiments de niveau 3 : rendement ou rayonnement." },
  forgeage: { n: "Forge", a: 2, s: 820, r: ["metallurgie"], d: "Débloque la forge." },
  expeditions: { n: "Expéditions", a: 3, s: 2740, r: ["cartographie", "roues"], d: "Révèle le quatrième et dernier cercle de terres." },
  vapeur: { n: "Machine à vapeur", a: 3, s: 3240, r: ["metallurgie", "roues"], d: "Ateliers et mines +25 %." },
  merveilles: { n: "Merveilles", a: 3, s: 4680, r: ["foyer", "vapeur"], d: "Débloque trois bâtiments uniques et spectaculaires." },
  automates: { n: "Automates", a: 3, s: 6480, r: ["vapeur", "savoirfaire"], d: "Un poste sans colon produit quand même à moitié." },
  defrichage: { n: "Défrichage", a: 1, v: 1, s: 120, r: ["haches", "taille"], d: "Transforme une forêt en plaine et donne du bois. La forêt est perdue, et ses bonus avec." },
  reboisement: { n: "Reboisement", a: 1, v: 2, s: 150, r: ["defrichage", "irrigation"], d: "Replante des arbres : une plaine redevient forêt, mais il faut attendre que les arbres poussent avant de scier." },
  sylviculture: { n: "Sylviculture", a: 2, v: 2, s: 700, r: ["reboisement", "savoirfaire"], d: "Les forêts repoussent deux fois plus vite et portent 50 % de bois en plus." },
  cueillette: { n: "Cueillette", a: 0, h: 0, s: 14, r: [], e: { main: 4 }, o: { bois: 20 }, d: "Ramasser à la main rapporte trois fois plus." },
  sechoirs: { n: "Séchoirs", a: 0, h: 0, s: 28, r: ["entreposage"], e: { reserve: 0.2 }, o: { planche: 15, bois: 50 }, d: "Les réserves des bâtiments contiennent 20 % de plus." },
  filage: { n: "Filage", a: 1, h: 1, s: 75, r: ["tressage"], e: { liniere: 0.2 }, o: { corde: 15, outil: 12 }, d: "Champs de lin +20 %." },
  etals: { n: "Étals couverts", a: 1, h: 2, s: 95, r: ["marches"], e: { cmd: 0.1 }, o: { toile: 8, planche: 40 }, d: "Récompenses des commandes +10 %." },
  silos: { n: "Silos", a: 1, h: 2, s: 110, r: ["sechoirs", "urbanisme"], e: { reserve: 0.25 }, o: { bloc: 20, planche: 60 }, d: "Réserves des bâtiments +25 %." },
  apprentis: { n: "Apprentissage", a: 1, h: 1, s: 115, r: ["transmission", "intendance"], e: { ecole: 0.15 }, o: { outil: 30, panier: 15 }, d: "Écoles +15 %." },
  mortier: { n: "Mortier", a: 1, h: 2, s: 120, r: ["taille", "terrecuite"], e: { construction: 0.05 }, o: { argile: 90, pierre: 90 }, d: "Constructions et améliorations −5 %." },
  filets: { n: "Grands filets", a: 1, h: 2, s: 125, r: ["peche"], e: { quai: 0.25 }, o: { corde: 40 }, d: "Quais de pêche +25 %." },
  ruches: { n: "Apiculture", a: 1, h: 2, s: 135, r: ["irrigation"], e: { potager: 0.15, liniere: 0.15 }, o: { panier: 25, planche: 50 }, d: "Les abeilles aident : potagers et champs de lin +15 %." },
  puits: { n: "Puits", a: 1, h: 2, s: 140, r: ["foyers"], e: { places: 2 }, o: { brique: 25, corde: 20 }, d: "Deux places de plus dans la colonie." },
  relais: { n: "Relais de poste", a: 1, h: 1, v: 1, s: 130, r: ["cartographie", "marches"], e: { caravane: 0.5 }, o: { corde: 30, panier: 20 }, d: "Caravanes : chargement +50 %." },
  pisciculture: { n: "Pisciculture", a: 2, h: 3, v: 1, s: 560, r: ["peche", "irrigation"], e: { quai: 0.2, lim_quai: 1 }, o: { corde: 80, poterie: 50 }, d: "Quais +20 %, et un quai de plus autorisé." },
  administration: { n: "Administration", a: 2, h: 3, s: 600, r: ["conseil", "intendance"], e: {}, o: { livre: 15, meuble: 15 }, d: "Ouvre les décrets, dans l’onglet Colonie : des choix pour orienter ta vallée." },
  galeries: { n: "Galeries étayées", a: 2, h: 3, s: 620, r: ["prospection", "charpentiers"], e: { mine: 0.2, carriere: 0.2 }, o: { planche: 150, corde: 60 }, d: "Mines et carrières +20 %." },
  greniers: { n: "Greniers", a: 2, h: 3, s: 640, r: ["silos", "meunerie"], e: { lim_potager: 1, stock: 20 }, o: { planche: 160, bloc: 50 }, d: "Un potager de plus autorisé. Stockage +20." },
  fours: { n: "Grands fours", a: 2, h: 3, s: 660, r: ["terrecuite", "metallurgie"], e: { glaisiere: 0.2, atelier: 0.1 }, o: { brique: 120, charbon: 60 }, d: "Glaisières +20 %, ateliers +10 %." },
  comptabilite: { n: "Comptabilité", a: 2, h: 3, s: 680, r: ["comptoir", "intendance"], e: { stock: 60 }, o: { livre: 25, papier: 20 }, d: "Stockage +60." },
  guildes: { n: "Guildes marchandes", a: 2, h: 3, s: 720, r: ["etals", "comptoir"], e: { cmd: 0.15 }, o: { toile: 60, cuivre: 20 }, d: "Récompenses des commandes +15 %." },
  routes: { n: "Routes pavées", a: 2, h: 3, s: 800, r: ["roues", "mortier"], e: { recolte: 0.1 }, o: { bloc: 140, charrette: 15 }, d: "Toutes les récoltes +10 %." },
  imprimerie: { n: "Imprimerie", a: 2, h: 3, s: 850, r: ["savoirfaire", "apprentis"], e: { savoir: 0.15, capsavoir: 0.2 }, o: { papier: 50, encre: 40 }, d: "Savoir +15 %, et 20 % de savoir en plus en réserve." },
  hospices: { n: "Hospices", a: 2, h: 3, s: 900, r: ["puits", "foyer"], e: { places: 4 }, o: { brique: 150, meuble: 40 }, d: "Quatre places de plus." },
  compagnons: { n: "Compagnonnage", a: 2, h: 3, s: 960, r: ["corporation", "savoirfaire"], e: { lim_atelier: 1 }, o: { meuble: 60, cuivre: 50 }, d: "Un atelier de plus autorisé." },
  gardes: { n: "Gardes forestiers", a: 2, h: 3, v: 2, s: 820, r: ["sylviculture"], e: { eco: 12 }, o: { lanterne: 40, panier: 80 }, d: "Équilibre de la vallée +12." },
  scievapeur: { n: "Scies à vapeur", a: 3, h: 4, s: 1900, r: ["vapeur"], e: { scierie: 0.35 }, o: { engrenage: 60, chaudiere: 15 }, d: "Scieries +35 %." },
  pompes: { n: "Pompes à vapeur", a: 3, h: 4, s: 2200, r: ["vapeur", "galeries"], e: { mine: 0.2, glaisiere: 0.25 }, o: { chaudiere: 25, cuivre: 80 }, d: "Mines +20 %, glaisières +25 %." },
  conserverie: { n: "Conserverie", a: 3, h: 4, s: 2400, r: ["vapeur", "greniers"], e: { potager: 0.2, quai: 0.25 }, o: { verre: 120, ragout: 80 }, d: "Potagers +20 %, quais +25 %." },
  hydraulique: { n: "Moulins hydrauliques", a: 3, h: 4, s: 2700, r: ["vapeur", "meunerie"], e: { voisin: 0.15 }, o: { mecanisme: 20, planche: 250 }, d: "Tous les bonus de voisinage +15 %." },
  horlogerie: { n: "Horlogerie", a: 3, h: 4, s: 3e3, r: ["vapeur", "savoirfaire"], e: { atelier: 0.15 }, o: { montre: 30, mecanisme: 25 }, d: "Ateliers +15 %." },
  telegraphe: { n: "Télégraphe", a: 3, h: 4, s: 3300, r: ["expeditions"], e: { traj: 1 }, o: { cuivre: 120, verre: 80 }, d: "Les caravanes voyagent deux fois plus vite." },
  lycees: { n: "Lycées", a: 3, h: 4, s: 3600, r: ["imprimerie", "vapeur"], e: { ecole: 0.25 }, o: { livre: 120, encre: 80 }, d: "Écoles +25 %." },
  faubourgs: { n: "Faubourgs", a: 3, h: 4, s: 3900, r: ["hospices", "vapeur"], e: { lim_cabane: 1, places: 2 }, o: { brique: 220, lanterne: 60 }, d: "Une cabane de plus autorisée, et deux places." },
  acierie: { n: "Aciérie", a: 4, h: 4, s: 7e3, r: ["vapeur", "fours"], e: { atelier: 0.15 }, o: { acier: 60, brique: 250 }, d: "Ateliers +15 %. Ouvre tout l’âge de l’acier." },
  moissonneuses: { n: "Moissonneuses", a: 4, h: 4, s: 7500, r: ["acierie", "ruches"], e: { potager: 0.3, liniere: 0.3 }, o: { acier: 70, mecanisme: 40 }, d: "Potagers et champs de lin +30 %." },
  dragues: { n: "Dragues", a: 4, h: 4, s: 7800, r: ["acierie", "filets"], e: { quai: 0.25, glaisiere: 0.25 }, o: { acier: 80, chaudiere: 40 }, d: "Quais et glaisières +25 %." },
  entrepotsacier: { n: "Halles d’acier", a: 4, h: 4, s: 8200, r: ["acierie", "comptabilite"], e: { stock: 120, reserve: 0.25 }, o: { poutre: 60, bloc: 200 }, d: "Stockage +120, réserves des bâtiments +25 %." },
  poudre: { n: "Poudre de mine", a: 4, h: 4, s: 8600, r: ["acierie", "pompes"], e: { mine: 0.25, carriere: 0.3 }, o: { fusee: 50, charbon: 200 }, d: "Mines +25 %, carrières +30 %." },
  bourse: { n: "Bourse du commerce", a: 4, h: 4, s: 9e3, r: ["guildes", "acierie"], e: { cmd: 0.25 }, o: { gazette: 60, montre: 40 }, d: "Récompenses des commandes +25 %." },
  gratteciel: { n: "Charpentes d’acier", a: 4, h: 4, s: 9500, r: ["acierie", "faubourgs"], e: { lim_cabane: 1, places: 4 }, o: { poutre: 90, verre: 150 }, d: "Une cabane de plus autorisée, et quatre places." },
  rails: { n: "Chemin de fer", a: 4, h: 4, s: 1e4, r: ["acierie", "routes"], e: { recolte: 0.15, caravane: 1 }, o: { poutre: 100, charrette: 80 }, d: "Récoltes +15 %, caravanes deux fois plus chargées." },
  manufactures: { n: "Manufactures", a: 4, h: 4, s: 10500, r: ["acierie", "compagnons"], e: { lim_atelier: 1 }, o: { poutre: 110, mecanisme: 70 }, d: "Un atelier de plus autorisé." },
  laminoirs: { n: "Laminoirs", a: 4, h: 4, s: 11e3, r: ["manufactures", "horlogerie"], e: { construction: 0.07 }, o: { acier: 160, chaudiere: 80 }, d: "Constructions et améliorations −7 %." },
  academie: { n: "Académie", a: 5, h: 5, s: 13e3, r: ["lycees", "administration"], e: { lim_ecole: 1 }, o: { livre: 250, porcelaine: 80 }, d: "Une école de plus autorisée." },
  bibliotheque: { n: "Grande bibliothèque", a: 5, h: 5, s: 13500, r: ["lycees", "bourse"], e: { savoir: 0.15, capsavoir: 0.3 }, o: { livre: 300, gazette: 120 }, d: "Savoir +15 %, et 30 % de savoir en plus en réserve." },
  serres: { n: "Serres botaniques", a: 5, h: 5, s: 14e3, r: ["jardins", "moissonneuses"], e: { lim_jardin: 1, voisin: 0.1 }, o: { verre: 300, poutre: 80 }, d: "Un jardin de plus autorisé, bonus de voisinage +10 %." },
  thermes: { n: "Thermes", a: 5, h: 5, s: 14500, r: ["gratteciel"], e: { places: 8 }, o: { porcelaine: 150, brique: 400 }, d: "Huit places de plus." },
  geologie: { n: "Géologie", a: 5, h: 5, s: 15e3, r: ["poudre", "academie"], e: { mine: 0.3, carriere: 0.2 }, o: { livre: 200, lanterne: 200 }, d: "Mines +30 %, carrières +20 %." },
  electricite: { n: "Électricité", a: 5, h: 5, s: 15500, r: ["laminoirs", "telegraphe"], e: { atelier: 0.2, recolte: 0.1 }, o: { ampoule: 120, cuivre: 250 }, d: "Ateliers +20 %, récoltes +10 %." },
  boulevards: { n: "Grands boulevards", a: 5, h: 5, s: 16e3, r: ["gratteciel", "rails"], e: { quartier: 0.5 }, o: { bloc: 450, lanterne: 180 }, d: "Les bonus de quartier sont multipliés par 1,5." },
  opera: { n: "Opéra", a: 5, h: 5, s: 16500, r: ["thermes", "bourse"], e: { cmd: 0.25 }, o: { tableau: 90, vitrail: 80 }, d: "Récompenses des commandes +25 %." },
  gastronomie: { n: "Gastronomie", a: 5, h: 5, s: 17e3, r: ["conserverie", "opera"], e: { colon: 0.2, places: 4 }, o: { festin: 80, porcelaine: 120 }, d: "Accueillir un colon coûte 20 % de moins. Quatre places de plus." },
  foretsanciennes: { n: "Forêts anciennes", a: 5, h: 5, v: 2, s: 15800, r: ["gardes", "geologie"], e: { eco: 15, scierie: 0.25 }, o: { tableau: 50, panier: 300 }, d: "Équilibre de la vallée +15, scieries +25 %." },
  moteurs: { n: "Force motrice", a: 6, h: 6, s: 19e3, r: ["electricite", "rails"], e: { recolte: 0.25 }, o: { moteur: 80, poutre: 200 }, d: "Toutes les récoltes +25 %." },
  robotique: { n: "Ateliers automates", a: 6, h: 6, s: 19500, r: ["electricite", "automates"], e: { atelier: 0.35 }, o: { automate: 120, moteur: 70 }, d: "Ateliers +35 %." },
  universite: { n: "Université", a: 6, h: 6, s: 2e4, r: ["academie", "bibliotheque"], e: { savoir: 0.3 }, o: { livre: 450, tableau: 120 }, d: "Savoir +30 %." },
  citejardin: { n: "Cité-jardin", a: 6, h: 6, s: 20500, r: ["serres", "boulevards"], e: { lim_cabane: 2, places: 6 }, o: { porcelaine: 300, poutre: 220 }, d: "Deux cabanes de plus autorisées, et six places." },
  ingenierie: { n: "Grand génie", a: 6, h: 6, s: 21e3, r: ["moteurs", "laminoirs"], e: { construction: 0.1 }, o: { moteur: 120, montre: 150 }, d: "Constructions et améliorations −10 %." },
  monuments: { n: "Art des monuments", a: 6, h: 6, s: 21500, r: ["merveilles", "opera"], e: { merv: 0.25 }, o: { tableau: 150, vitrail: 200 }, d: "Les merveilles coûtent 25 % de moins." },
  exposition: { n: "Exposition universelle", a: 6, h: 6, s: 22e3, r: ["opera", "universite"], e: { cmd: 0.5 }, o: { fusee: 200, ampoule: 250 }, d: "Récompenses des commandes +50 %." },
  harmonie: { n: "Harmonie", a: 6, h: 6, s: 22500, r: ["citejardin", "boulevards"], e: { voisin: 0.3 }, o: { festin: 200, tableau: 150 }, d: "Tous les bonus de voisinage +30 %." },
  encyclopedie: { n: "Grande Encyclopédie", a: 6, h: 6, s: 23e3, r: ["universite", "geologie"], e: {}, o: { gazette: 350, livre: 500 }, d: "Ouvre les Grandes études : des recherches qui n’ont plus de fin." }
};
const DECRETS = { chantiers: { n: "Grands chantiers", e: { construction: 0.12, savoir: -0.1 }, d: "Constructions −12 %, savoir −10 %" }, ecoles: { n: "École pour tous", e: { savoir: 0.25, recolte: -0.1 }, d: "Savoir +25 %, récoltes −10 %" }, moisson: { n: "Grande moisson", e: { potager: 0.4, liniere: 0.3, atelier: -0.1 }, d: "Potagers +40 %, lin +30 %, ateliers −10 %" }, veillees: { n: "Veillées d’atelier", e: { atelier: 0.3, recolte: -0.1 }, d: "Ateliers +30 %, récoltes −10 %" }, foire: { n: "Foire permanente", e: { cmd: 0.3, atelier: -0.05 }, d: "Récompenses des commandes +30 %, ateliers −5 %" }, portes: { n: "Portes ouvertes", e: { places: 6, colon: 0.2, savoir: -0.1 }, d: "+6 places, colons −20 %, savoir −10 %" }, reserves: { n: "Réserves publiques", e: { stock: 100, cmd: -0.1 }, d: "Stockage +100, commandes −10 %" }, pierre: { n: "Pierre et métal", e: { mine: 0.35, carriere: 0.35, potager: -0.15 }, d: "Mines et carrières +35 %, potagers −15 %" }, fetes: { n: "Fêtes de quartier", e: { voisin: 0.25, atelier: -0.05 }, d: "Bonus de voisinage +25 %, ateliers −5 %" }, sols: { n: "Respect des sols", v: 2, e: { eco: 15, mine: -0.15 }, d: "Équilibre +15, mines −15 %" } };
const placesDecrets = (s) => s.tech.administration ? [0, 0, 0, 1, 1, 2, 3][s.foyer] : 0;
const ETUDES = { agronomie: { n: "Agronomie", e: { recolte: 0.04 }, o: ["festin", "moteur"], d: "Récoltes +4 % par niveau" }, mecanique: { n: "Mécanique", e: { atelier: 0.04 }, o: ["montre", "moteur"], d: "Ateliers +4 % par niveau" }, philosophie: { n: "Philosophie", e: { savoir: 0.04 }, o: ["livre", "tableau"], d: "Savoir +4 % par niveau" }, logistique: { n: "Logistique", e: { stock: 20 }, o: ["poutre", "gazette"], d: "Stockage +20 par niveau" }, art: { n: "Beaux-arts", e: { cmd: 0.05 }, o: ["porcelaine", "tableau"], d: "Commandes +5 % par niveau" }, accueil: { n: "Art de vivre", e: { places: 1 }, o: ["ampoule", "festin"], d: "Une place de plus par niveau" } };
let xS = null, xC = {};
const X = (s, k) => {
  if (xS !== s) {
    xS = s;
    xC = {};
    const plus = (e, m = 1) => {
      for (const k2 in e) xC[k2] = (xC[k2] || 0) + e[k2] * m;
    };
    for (const t in s.tech) if (TECH[t]) plus(TECH[t].e);
    for (const d of (s.decrets || []).slice(0, placesDecrets(s))) plus(DECRETS[d].e);
    for (const g in s.etudes || {}) plus(ETUDES[g].e, s.etudes[g]);
  }
  return xC[k] || 0;
};
const change = () => {
  xS = null;
};
const TOBJ = {
  tressage: { bois: 40 },
  eclaireurs: { vivres: 30, planche: 6 },
  entreposage: { planche: 14 },
  transmission: { planche: 16, outil: 4 },
  haches: { outil: 10 },
  terrecuite: { pierre: 60, outil: 10 },
  peche: { corde: 15, panier: 8 },
  taille: { pierre: 80, outil: 15 },
  intendance: { planche: 40, panier: 15 },
  marches: { corde: 15, panier: 12 },
  conseil: { planche: 50, corde: 12 },
  urbanisme: { planche: 60, bloc: 12 },
  irrigation: { planche: 40, corde: 20 },
  jardins: { poterie: 20, panier: 12 },
  foyers: { brique: 30 },
  defrichage: { outil: 30, corde: 15 },
  charpentiers: { planche: 70, corde: 25 },
  cartographie: { corde: 30, panier: 25 },
  meunerie: { toile: 12, bloc: 20 },
  reboisement: { panier: 30, poterie: 25 },
  prospection: { bloc: 20, outil: 25 },
  comptoir: { poterie: 60, panier: 40 },
  corporation: { meuble: 50, cuivre: 30 },
  savoirfaire: { livre: 25, cuivre: 15 },
  metallurgie: { brique: 70, lingot: 20 },
  sylviculture: { panier: 80, poterie: 60 },
  roues: { planche: 200, cuivre: 20 },
  forgeage: { brique: 100, lingot: 50 },
  foyer: { bloc: 90, brique: 110, meuble: 35 },
  grues: { charrette: 50, engrenage: 60 },
  expeditions: { charrette: 60, lanterne: 80, toile: 100 },
  vapeur: { lingot: 180, engrenage: 70 },
  merveilles: { livre: 160, verre: 160, engrenage: 90 },
  automates: { mecanisme: 80, chaudiere: 60 }
};
const techVisible = (s, k) => !(TECH[k].v > s.vallee);
const VOC = { artisans: ["Artisans", "Ateliers +40 %"], batisseurs: ["Bâtisseurs", "Constructions et améliorations −20 %"], savants: ["Savants", "Savoir +40 %"], recolteurs: ["Récolteurs", "Récoltes +20 %"] };
const HDV = ["Campement", "Maison commune", "Halle en bois", "Mairie en pierre", "Hôtel de ville", "Grand hôtel de ville", "Palais des Braises"], HMAX = 6;
const FOYER = [{ bois: 60, planche: 12 }, { bois: 220, pierre: 140, planche: 35, outil: 14 }, { bois: 900, pierre: 800, bloc: 50, corde: 40, brique: 35 }, { pierre: 3e3, argile: 1500, brique: 150, lingot: 70, meuble: 60 }, { argile: 7e3, minerai: 5e3, lingot: 220, lanterne: 130, meuble: 130, toile: 200, acier: 80, papier: 80 }, { bois: 14e3, minerai: 14e3, ragout: 350, cuivre: 250, charrette: 150, toile: 350, poutre: 150, porcelaine: 120, moteur: 50 }];
const SAISONS = [["Printemps", "Potagers et lin +25 %"], ["Été", "Carrières, glaisières, mines et quais +25 %"], ["Automne", "Scieries +25 %"], ["Hiver", "Ateliers et écoles +25 %"]], DUREE = 240;
const aBat = (s, b, l = 1) => s.tuiles.some((t) => t.b === b && t.l >= l);
const ENVIES = [
  ["Pose une scierie sur une forêt", (s) => aBat(s, "scierie"), 6],
  ["Plante un potager sur une plaine", (s) => aBat(s, "potager"), 6],
  ["Ouvre une carrière sur la colline", (s) => aBat(s, "carriere"), 8],
  ["Dans Recettes, essaie bois + pierre", (s) => s.rec.outil, 8],
  ["Construis une cabane", (s) => aBat(s, "cabane"), 8],
  ["Accueille un 5e colon", (s) => s.pop >= 5, 8],
  ["Améliore l’hôtel de ville au niveau 2", (s) => s.foyer >= 1, 8],
  ["Construis un atelier et choisis sa recette", (s) => s.tuiles.some((t) => t.b === "atelier" && t.r), 8],
  ["Envoie des éclaireurs", (s) => s.tech.eclaireurs, 8],
  ["Trouve comment faire de la corde", (s) => s.rec.corde, 8],
  ["Construis un entrepôt", (s) => aBat(s, "entrepot"), 9],
  ["Améliore un bâtiment au niveau 2", (s) => s.tuiles.some((t) => t.l >= 2), 9],
  ["Ouvre une école", (s) => aBat(s, "ecole"), 9],
  ["Atteins 10 colons", (s) => s.pop >= 10, 12],
  ["Découvre la brique", (s) => s.rec.brique, 15],
  ["Livre ta première commande", (s) => s.livre >= 1, 12],
  ["Compose un premier quartier", (s) => quartiers(s).length >= 1, 18],
  ["Donne une vocation à ta colonie", (s) => !!s.voc, 12],
  ["Ouvre une mine", (s) => aBat(s, "mine"), 18],
  ["Fonds ton premier lingot", (s) => s.rec.lingot, 18],
  ["Obtiens +50 % de voisinage sur un bâtiment", (s) => s.tuiles.some((t, i) => t.b && bonus(s, i, t.b, t) >= 50), 24],
  ["Découvre 15 recettes", (s) => Object.keys(s.rec).length >= 15, 30],
  ["Monte l’hôtel de ville au niveau 5", (s) => s.foyer >= 4, 60],
  ["Monte un bâtiment au niveau 7", (s) => s.tuiles.some((t) => t.l >= 7), 72],
  ["Réunis 4 quartiers en même temps", (s) => quartiers(s).length >= 4, 72],
  ["Livre 25 commandes", (s) => s.livre >= 25, 90],
  ["Découvre 22 recettes", (s) => Object.keys(s.rec).length >= 22, 90],
  ["Bâtis une merveille", (s) => merveilles(s) >= 1, 120],
  ["Atteins 50 colons", (s) => s.pop >= 50, 150],
  ["Réunis les 8 quartiers", (s) => quartiers(s).length >= 8, 240],
  ["Monte un bâtiment au niveau 10", (s) => s.tuiles.some((t) => t.l >= 10), 240],
  ["Fabrique de l’acier", (s) => s.rec.acier, 60],
  ["Monte l’hôtel de ville au niveau 6", (s) => s.foyer >= 5, 150],
  ["Prends un premier décret", (s) => (s.decrets || []).length > 0, 60],
  ["Imprime une gazette", (s) => s.rec.gazette, 80],
  ["Acquiers 50 technologies dans une vallée", (s) => Object.keys(s.tech).length >= 50, 200],
  ["Découvre les 34 recettes", (s) => Object.keys(s.rec).length >= 34, 250],
  ["Bâtis le Palais des Braises", (s) => s.foyer >= 6, 300],
  ["Achève la Grande Encyclopédie", (s) => s.tech.encyclopedie, 400],
  ["Mène 10 grandes études", (s) => Object.values(s.etudes || {}).reduce((a2, b) => a2 + b, 0) >= 10, 500],
  ["Bâtis trois merveilles", (s) => merveilles(s) >= 3, 300],
  ["Aie deux hôtels de ville au niveau 5", (s) => foyers(s) >= 2, 360],
  ["Aie trois hôtels de ville au niveau 5", (s) => foyers(s) >= 3, 600],
  ["Bâtis les neuf merveilles", (s) => merveilles(s) >= 9, 1200],
  ["Bâtis le Palais des Braises dans les trois vallées", (s) => colonies(s).filter((c) => c.foyer >= HMAX).length >= 3, 3e3]
];
const DIR = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]];
const TERR = [
  "camp",
  "foret",
  "plaine",
  "plaine",
  "foret",
  "colline",
  "plaine",
  "plaine",
  "argile",
  "plaine",
  "eau",
  "plaine",
  "foret",
  "plaine",
  "colline",
  "montagne",
  "montagne",
  "foret",
  "plaine",
  "foret",
  "plaine",
  "argile",
  "eau",
  "eau",
  "eau",
  "argile",
  "plaine",
  "plaine",
  "plaine",
  "foret",
  "plaine",
  "colline",
  "montagne",
  "montagne",
  "colline",
  "plaine",
  "plaine",
  "plaine",
  "foret",
  "colline",
  "plaine",
  "eau",
  "eau",
  "eau",
  "plaine",
  "argile",
  "plaine",
  "foret",
  "plaine",
  "plaine",
  "colline",
  "plaine",
  "foret",
  "montagne",
  "montagne",
  "colline",
  "montagne",
  "plaine",
  "plaine",
  "plaine",
  "plaine"
];
const CARTE = [{ q: 0, r: 0, a: 0 }];
for (let k = 1; k <= 4; k++) {
  let q = 0, r = -k;
  for (const [d, e] of DIR) for (let n = 0; n < k; n++) {
    CARTE.push({ q, r, a: k });
    q += d;
    r += e;
  }
}
const PLAINES = [17, 29, 47];
const VALLEES = [["Vallée des Braises", 0], ["Vallée des Brumes", 7], ["Vallée des Cimes", 9]];
function vallee(n, terre) {
  var _a;
  let g = ((_a = VALLEES[n]) == null ? void 0 : _a[1]) || 0;
  const T = [...TERR];
  if (g) {
    const h = () => (g = g * 16807 % 2147483647) / 2147483647;
    for (const [d, f] of [[7, 19], [19, 37], [37, 61]]) for (let i = f - 1; i > d; i--) {
      const j = d + Math.floor(h() * (i - d + 1));
      [T[i], T[j]] = [T[j], T[i]];
    }
  }
  if (!n) for (const i of PLAINES) T[i] = "plaine";
  CARTE.forEach((c, i) => c.t = (terre == null ? void 0 : terre[i]) || T[i]);
}
vallee(0);
const VOIS = CARTE.map((c) => DIR.map(([d, e]) => CARTE.findIndex((x) => x.q === c.q + d && x.r === c.r + e)).filter((i) => i >= 0));
const PRES = { scierie: [["foret", 10], ["entrepot", 10]], potager: [["eau", 20], ["moulin", 12], ["cabane", 5]], liniere: [["eau", 20], ["moulin", 12]], carriere: [["montagne", 15], ["forge", 12]], glaisiere: [["eau", 10], ["atelier", 10]], mine: [["montagne", 15], ["forge", 12]], quai: [["eau", 8], ["marche", 10]], atelier: [["entrepot", 20], ["forge", 12], ["ecole", 8]], ecole: [["cabane", 10], ["jardin", 12]] };
const nomDe = (k) => {
  var _a;
  return (((_a = BAT[k]) == null ? void 0 : _a.n) || TER[k]).toLowerCase();
};
const dist = (i, j) => {
  const x = CARTE[i], y = CARTE[j];
  return Math.max(Math.abs(x.q - y.q), Math.abs(x.r - y.r), Math.abs(x.q + x.r - y.q - y.r));
};
const facteur = (s, t) => (t && t.s === "ray" ? 2 : 1) * (1 + 0.1 * parf(s, "voisin") + X(s, "voisin"));
const voisins = (s, i, b) => VOIS[i].flatMap((j) => (PRES[b] || []).filter((p) => CARTE[j].a <= anneau(s) && (CARTE[j].t === p[0] || s.tuiles[j].b === p[0])).map((p) => {
  var _a;
  return { j, k: p[0], n: p[1] * (((_a = BAT[p[0]]) == null ? void 0 : _a.sou) ? s.tuiles[j].l : 1) };
}));
const GENE = { ecole: [["forge", 15], ["marche", 10], ["scierie", 10]], potager: [["forge", 12], ["mine", 12]], liniere: [["forge", 12], ["carriere", 10]], quai: [["glaisiere", 10]], cabane: [["carriere", 1], ["forge", 1], ["mine", 1]] };
const genes = (s, i, b) => VOIS[i].flatMap((j) => (GENE[b] || []).filter((p) => s.tuiles[j].b === p[0]).map((p) => ({ j, k: p[0], n: p[1] })));
const totGene = (s, i, b) => genes(s, i, b).reduce((n, g) => n + g.n, 0);
const bonus = (s, i, b, t) => b === "cabane" ? 0 : Math.max(-50, Math.round(voisins(s, i, b).reduce((n, v) => n + v.n, 0) * facteur(s, t)) - totGene(s, i, b));
const donneA = (s, i, b) => VOIS[i].reduce((n, j) => {
  var _a;
  const t = s.tuiles[j], p = (PRES[t.b] || []).find((p2) => p2[0] === b), g = t.b === "cabane" ? 0 : ((_a = (GENE[t.b] || []).find((p2) => p2[0] === b)) == null ? void 0 : _a[1]) || 0;
  return n + (p ? Math.round(p[1] * facteur(s, t)) : 0) - g;
}, 0);
const donnePlaces = (s, i, b) => VOIS[i].reduce((n, j) => n + (s.tuiles[j].b !== "cabane" ? 0 : b === "jardin" ? 1 : GENE.cabane.some((p) => p[0] === b) ? -1 : 0), 0);
const QUART = {
  bois: { n: "Faubourg du bois", b: ["scierie", "atelier", "entrepot"], d: "Scieries +20 %" },
  artisans: { n: "Rue des artisans", b: ["atelier", "entrepot", "cabane"], d: "Ateliers +15 %" },
  ferme: { n: "Ferme communale", b: ["potager", "moulin", "cabane"], d: "Potagers et lin +20 %" },
  savant: { n: "Quartier savant", b: ["ecole", "jardin", "cabane"], d: "Savoir +20 %" },
  potiers: { n: "Cour des potiers", b: ["glaisiere", "atelier", "ecole"], d: "Glaisières +30 %" },
  port: { n: "Port marchand", b: ["quai", "marche", "entrepot"], d: "Récompenses des commandes +25 %" },
  mines: { n: "Bassin minier", b: ["mine", "carriere", "forge"], d: "Mines et carrières +25 %" },
  bourg: { n: "Grand bourg", b: ["cabane", "marche", "jardin"], d: "+6 places" }
};
const TRI = [];
VOIS.forEach((v, i) => v.forEach((j) => v.forEach((k) => {
  if (i < j && j < k && VOIS[j].includes(k)) TRI.push([i, j, k]);
})));
let qSig = "", qRes = [], qCases = {};
function quartiers(s) {
  if (!s.tech.urbanisme) return [];
  const g = s.tuiles.map((t) => t.b || "").join();
  if (g !== qSig) {
    qSig = g;
    qCases = {};
    for (const T of TRI) {
      const n = T.map((i) => s.tuiles[i].b || "").sort().join();
      for (const k in QUART) if (!qCases[k] && [...QUART[k].b].sort().join() === n) qCases[k] = T;
    }
    qRes = Object.keys(qCases);
  }
  return qRes;
}
const qx = (s) => 1 + X(s, "quartier");
const aQ = (s, k) => quartiers(s).includes(k);
const PARF = { recolte: ["Récolte", "+5 % sur toutes les récoltes"], atelier: ["Fabrication", "+5 % dans les ateliers"], savoir: ["Étude", "+5 % de savoir"], voisin: ["Bon voisinage", "+10 % sur les bonus de voisinage"], stock: ["Rangement", "+25 de stockage"], logis: ["Hospitalité", "+2 places"] };
const parf = (s, k) => {
  var _a;
  return ((_a = s.parf) == null ? void 0 : _a[k]) || 0;
}, coutParf = (s, k) => 3 + 2 * parf(s, k), coutParfS = (s, k) => 300 * (1 + parf(s, k));
const val = (k) => REC[k] ? Object.entries(REC[k].i).reduce((n, [x, q]) => n + q * val(x), 0) + REC[k].t * 0.4 : { argile: 1.5, fibre: 1.2, minerai: 2 }[k] || 1;
const multCmd = (s) => {
  let m = 1;
  s.tuiles.forEach((t, i) => {
    if (t.b === "marche") m += 0.03 * t.l * VOIS[i].filter((j) => s.tuiles[j].b).length;
    if (t.b === "phare" && t.l) m += 0.5;
  });
  return m + (aQ(s, "port") ? 0.25 * qx(s) : 0) + X(s, "cmd");
};
function commande(s, pris = []) {
  const L = Object.keys(REC).filter((k2) => s.rec[k2] && !pris.includes(k2)), k = L[Math.floor((s.tir = (s.tir || 0) + 1) * 0.618034 % 1 * L.length)] || "planche", v = 60 * 1.07 ** Math.min(s.livre, 45), q = Math.max(2, Math.min(Math.round(v / val(k)), Math.floor(cap(s) * 0.6)));
  return { k, q, s: Math.round(q * val(k) * 0.14) + 4, r: 1 + Math.floor(s.livre / 12) };
}
const PRIMES = { renom: ["Du renom", (s) => Math.round((5 + s.livre / 8) * multCmd(s))], savoir: ["Du savoir", (s) => Math.round((60 + s.livre * 4) * multCmd(s))], chantier: ["Un coup de main", () => 1], stock: ["Un convoi de matières premières", () => 50] };
const texPrime = (s, k) => {
  const n = PRIMES[k][1](s);
  return { renom: `+${n} renom`, savoir: `+${n} savoir`, chantier: "ta prochaine amélioration à moitié prix", stock: `+${n} % du stockage en bois, vivres, pierre et fibre` }[k];
};
function grande(s) {
  const x = commande(s), y = commande(s, [x.k]);
  s.nspe = (s.nspe || 0) + 1;
  const P = Object.keys(PRIMES), i = s.nspe % P.length;
  return { i: [x, y].map((c) => ({ k: c.k, q: Math.min(Math.ceil(c.q * 1.5), Math.floor(cap(s) * 0.7)) })), p: [P[i], P[(i + 1 + (s.nspe >> 2) % 3) % P.length]] };
}
function majCmd(s) {
  var _a;
  if (!s.tech.marches) return;
  if (!s.spe && s.livre >= ((_a = s.speA) != null ? _a : s.speA = s.livre + 4) && Object.keys(s.rec).length > 3) s.spe = grande(s);
  while (s.cmd.length < 3) s.cmd.push(commande(s, s.cmd.map((c) => c.k)));
}
const PARTAGE = ["run", "total", "parf", "renom", "livre", "tir", "rec", "guide", "astuces", "muet", "recoltes", "exploits", "envie", "replants"];
const DURET = [1, 1.5, 2], DURM = [1.5, 1.9, 2.3], DURA = [1.5, 2.6, 2.6, 2], DURO = [1, 1.3, 1.6];
const CARAC = [{ bois: 1.25, vivres: 1.25, minerai: 0.75 }, { savoir: 1.4, argile: 1.3, fibre: 1.2, pierre: 0.65 }, { minerai: 1.6, pierre: 1.4, bois: 0.7, vivres: 0.75 }];
const carac = (s, k) => {
  var _a;
  return ((_a = CARAC[s.vallee]) == null ? void 0 : _a[k]) || 1;
};
const TRAJET = 20 * 6e4, charge = (s) => Math.round((100 + 50 * s.tuiles.reduce((n, t) => n + (t.b === "marche" ? t.l : 0), 0)) * (1 + X(s, "caravane")));
const trajet = (s) => TRAJET / (1 + X(s, "traj"));
const caravaneLibre = (s, now) => !(s.caravane > now);
function envoie(s, v, k, q, now) {
  const d = s.autres[v];
  q = Math.floor(Math.min(q, charge(s), a(s, k)));
  if (!d || q < 1 || !caravaneLibre(s, now)) return 0;
  s.stock[k] -= q;
  (d.convois = d.convois || []).push({ k, q, fin: now + trajet(s), de: s.vallee });
  s.caravane = now + trajet(s);
  return q;
}
function arrivages(s, now) {
  const L = (s.convois || []).filter((c) => c.fin <= now);
  if (L.length) {
    s.convois = s.convois.filter((c) => c.fin > now);
    for (const c of L) donne(s, c.k, c.q);
  }
  return L;
}
const coutTech = (s, k) => k === "etabli" ? 12 : Math.round(TECH[k].s * (DURA[TECH[k].a] || 1) * DURET[s.vallee] / 5) * 5;
const BASE2 = { comptoir: ["bois", "fibre"], corporation: ["bois", "pierre"], savoirfaire: ["fibre", "bois"], metallurgie: ["argile", "minerai"], sylviculture: ["vivres", "fibre"], roues: ["bois", "pierre"], forgeage: ["pierre", "minerai"], foyer: ["pierre", "argile"], grues: ["bois", "minerai"], expeditions: ["vivres", "bois"], vapeur: ["minerai", "argile"], merveilles: ["pierre", "argile"], automates: ["minerai", "fibre"] };
const objTech = (s, k) => {
  const c = {};
  for (const x of BASE2[k] || []) c[x] = Math.ceil((TECH[k].a > 2 ? 450 : 250) * DURO[s.vallee]);
  const o = TOBJ[k] || TECH[k].o || {};
  for (const x in o) c[x] = Math.ceil(o[x] * DURO[s.vallee]);
  return c;
};
const hdvOk = (s, k) => s.foyer >= (TECH[k].h || 0);
const coutEtude = (s, k) => {
  var _a;
  const n = ((_a = s.etudes) == null ? void 0 : _a[k]) || 0;
  return { s: Math.round(Math.min((16e3 + 1500 * n) * DURET[s.vallee], capSavoir(s) * 0.95) / 50) * 50, o: Object.fromEntries(ETUDES[k].o.map((x) => [x, Math.floor(Math.min((60 + 15 * n) * DURO[s.vallee], cap(s) * 0.9))])) };
};
const techPrete = (s, k) => !s.tech[k] && hdvOk(s, k) && techVisible(s, k) && TECH[k].r.every((r) => s.tech[r]) && s.savoir >= coutTech(s, k) && peut(s, objTech(s, k));
const coutFoyer = (s, n = s.foyer) => {
  const c = {};
  for (const k in FOYER[n]) c[k] = Math.round(FOYER[n][k] * DURM[s.vallee]);
  return c;
};
const colonies = (s) => [s, ...Object.values(s.autres || {})];
const foyers = (s) => colonies(s).filter((c) => c.foyer >= 4).length;
const merveilles = (s) => colonies(s).reduce((n, c) => n + c.tuiles.filter((t) => t.b && t.l && BAT[t.b].mer).length, 0);
const ouverte = (s, v) => v === s.vallee || !!s.autres[v] || foyers(s) >= (s.vallee === 0 || s.autres[0] ? v : 1);
const liens = (s) => 1 + 0.1 * colonies(s).filter((c) => c !== s && c.foyer >= 4).length;
function voyage(s, v) {
  if (v === s.vallee || !ouverte(s, v)) return s;
  const autres = __spreadValues({}, s.autres), c = __spreadValues({}, s);
  for (const k of [...PARTAGE, "autres"]) delete c[k];
  autres[s.vallee] = c;
  const n = autres[v] || neuf();
  delete autres[v];
  for (const k of PARTAGE) if (k in s) n[k] = s[k];
  else delete n[k];
  n.autres = autres;
  n.vallee = v;
  vallee(v, n.terre);
  return n;
}
const somme = (s, f) => colonies(s).reduce((n, c) => n + c.tuiles.reduce((m, t) => m + (t.b ? f(t) : 0), 0), 0);
const EXPL = {
  recoltes: ["Mains vertes", "récoltes", (s) => s.recoltes || 0, [25, 250, 1e3, 4e3, 12e3]],
  livre: ["Marchand réputé", "commandes livrées", (s) => s.livre, [5, 25, 75, 200, 500]],
  pop: ["Grande famille", "colons, toutes vallées", (s) => colonies(s).reduce((n, c) => n + c.pop, 0), [10, 40, 90, 170, 280]],
  niveaux: ["Bâtisseur", "niveaux de bâtiments", (s) => somme(s, (t) => BAT[t.b].mer ? 0 : t.l), [20, 60, 150, 350, 700]],
  max: ["Finitions dorées", "bâtiments au niveau 10", (s) => somme(s, (t) => t.l >= 10 ? 1 : 0), [1, 5, 15, 35, 70]],
  voisin: ["Bon voisin", "% de voisinage sur un bâtiment", (s) => s.tuiles.reduce((m, t, i) => Math.max(m, t.b ? bonus(s, i, t.b, t) : 0), 0), [40, 100, 200, 350, 500]],
  quartier: ["Urbaniste", "quartiers en même temps", (s) => quartiers(s).length, [1, 3, 5, 8]],
  rec: ["Inventeur", "recettes découvertes", (s) => Object.keys(s.rec).length, [5, 10, 16, 22, 34]],
  tech: ["Érudit", "technologies, toutes vallées", (s) => colonies(s).reduce((n, c) => n + Object.keys(c.tech).length, 0), [15, 35, 60, 120, 220]],
  parf: ["Perfectionniste", "perfectionnements", (s) => Object.values(s.parf).reduce((a2, b) => a2 + b, 0), [5, 20, 50, 100, 200]],
  foyer: ["Premier magistrat", "niveaux d’hôtel de ville, toutes vallées", (s) => colonies(s).reduce((n, c) => n + c.foyer + 1, 0), [2, 4, 7, 14, 21]],
  foret: ["Ami des forêts", "cases reboisées", (s) => s.replants || 0, [1, 5, 12, 25]],
  merv: ["Légende", "merveilles", merveilles, [1, 3, 6, 9]]
};
const rang = (s, k) => {
  var _a;
  return ((_a = s.exploits) == null ? void 0 : _a[k]) || 0;
}, gainExpl = (s, k) => [2, 5, 12, 25, 50][rang(s, k)];
const exploitPret = (s, k) => rang(s, k) < EXPL[k][3].length && EXPL[k][2](s) >= EXPL[k][3][rang(s, k)];
const neuf = (run = 0) => ({ v: 5, run, terre: {}, arbres: {}, plants: {}, defr: 0, decrets: [], etudes: {}, replants: 0, t: 0, at: Date.now(), pop: 3, savoir: 0, stock: { bois: 30, vivres: 15 }, vu: { bois: 1, vivres: 1 }, rec: { planche: 1 }, essais: {}, tech: {}, tuiles: CARTE.map(() => ({})), file: [], voc: "", foyer: 0, envie: 0, vallee: 0, parf: {}, renom: 0, livre: 0, tir: 0, cmd: [], guide: 0, astuces: {}, total: 0, recoltes: 0, exploits: {}, autres: {} });
function migre(s) {
  if (!(s == null ? void 0 : s.v)) return null;
  change();
  if (!("guide" in s)) s.guide = 99;
  const n = neuf(s.run);
  for (const k in n) if (!(k in s)) s[k] = n[k];
  while (s.tuiles.length < CARTE.length) s.tuiles.push({});
  if (s.v < 3) {
    s.v = 3;
    s.envie = 0;
    while (s.envie < ENVIES.length && ENVIES[s.envie][1](s)) s.envie++;
  }
  if (!s.total) s.total = s.t;
  for (const v in s.autres) {
    const c = s.autres[v];
    for (const k of ["cmd", "file", "essais"]) c[k] = c[k] || (k === "essais" ? {} : []);
    while (c.tuiles.length < CARTE.length) c.tuiles.push({});
  }
  if (s.v < 4) {
    s.v = 4;
    for (const c of colonies(s)) {
      rend(c, c.don);
      c.don = null;
      const N = c.tuiles.filter((t) => t.b).length, M = Math.max(0, ...c.tuiles.map((t) => t.l || 0));
      c.foyer = c.foyer > 0 ? c.foyer + 2 : M >= 4 || N > 10 ? 2 : M === 3 || N > 6 ? 1 : 0;
    }
    if (s.envie >= 6) s.envie++;
  }
  for (const c of colonies(s)) for (const t of c.tuiles) if ("ch" in t) {
    if (t.ch > 0) t.l++;
    delete t.ch;
    delete t.prix;
  }
  for (const v in s.autres) for (const k of ["terre", "arbres", "plants"]) s.autres[v][k] = s.autres[v][k] || {};
  for (const c of colonies(s)) for (const r in REC) delete c.essais[Object.keys(REC[r].i).sort().join("+")];
  if (s.v < 5) {
    s.v = 5;
    const P = ENVIES.findIndex((e) => /acier/.test(e[0]));
    if (s.envie >= P) s.envie += 9;
    if (s.t) s.nouv = 1;
    for (const c2 of colonies(s)) for (const t of c2.tuiles) if (t.b) t.anc = t.l;
    const c = s.vallee === 0 ? s : s.autres[0];
    if (c) {
      for (const i of PLAINES) if (c.tuiles[i].b === "scierie") c.terre[i] = "foret";
    }
  }
  vallee(s.vallee, s.terre);
  return s;
}
const anneau = (s) => s.tech.expeditions ? 4 : s.tech.cartographie ? 3 : s.tech.eclaireurs ? 2 : 1;
const saison = (s) => Math.floor(s.t / DUREE) % 4;
const cap = (s) => 80 + (s.tech.entreposage ? 20 : 0) + s.tuiles.reduce((a2, t) => a2 + (t.b === "entrepot" ? 45 * t.l : 0), 0) + 25 * parf(s, "stock") + X(s, "stock");
const loge = (s, i) => {
  const t = s.tuiles[i];
  return t.b !== "cabane" ? 0 : Math.max(1, 2 * t.l + 1 - totGene(s, i, "cabane") + (s.tech.foyers ? 1 : 0) + VOIS[i].reduce((n, j) => n + (s.tuiles[j].b === "jardin" ? Math.min(5, s.tuiles[j].l) : 0), 0));
};
const places = (s) => 4 + s.tuiles.reduce((n, t, i) => n + loge(s, i), 0) + (aQ(s, "bourg") ? Math.round(6 * qx(s)) : 0) + X(s, "places") + 2 * parf(s, "logis");
const NIVMAX = 10;
const LIMITE = { scierie: [1, 2, 2, 2, 3, 3, 4], potager: [1, 1, 2, 2, 3, 3, 4], carriere: [1, 1, 1, 2, 2, 3, 3], cabane: [2, 2, 3, 4, 4, 6, 8], atelier: [1, 1, 2, 2, 3, 4, 5], liniere: [0, 1, 1, 1, 2, 2, 2], entrepot: [0, 1, 1, 2, 2, 3, 3], ecole: [0, 1, 1, 1, 2, 2, 3], glaisiere: [0, 0, 1, 1, 1, 1, 2], quai: [0, 0, 1, 1, 1, 2, 3], mine: [0, 0, 0, 1, 1, 2, 2], jardin: [0, 0, 0, 1, 1, 2, 2], marche: [0, 0, 0, 1, 1, 1, 1], moulin: [0, 0, 0, 0, 1, 1, 2], forge: [0, 0, 0, 0, 1, 1, 1] };
const nombre = (s, b) => s.tuiles.filter((t) => t.b === b).length, limite = (s, b) => LIMITE[b] ? LIMITE[b][s.foyer] + (LIMITE[b][s.foyer] ? X(s, "lim_" + b) : 0) : 1, complet = (s, b) => nombre(s, b) >= limite(s, b);
const REQF = [[2, 2], [4, 3], [5, 5], [6, 6], [7, 7], [8, 8]];
const combien = (s, l) => s.tuiles.filter((t) => t.b && t.l >= l).length;
const pretFoyer = (s) => s.foyer < HMAX && (s.foyer < 3 || !!s.tech.foyer) && combien(s, REQF[s.foyer][1]) >= REQF[s.foyer][0];
const pretMerv = (s, b) => !BAT[b].req || s.tuiles.some((t) => t.b === BAT[b].req && t.l >= 8);
const niveauMax = (s) => [2, 3, 5, 6, 7, 8, 10][s.foyer];
const postes = (t) => BAT[t.b] && (BAT[t.b].p || t.b === "atelier") ? Math.min(t.l, 5) + 1 : 0;
const libres = (s) => s.pop - s.tuiles.reduce((a2, t) => a2 + (t.w || 0), 0);
const a = (s, k) => s.stock[k] || 0;
const peut = (s, c) => Object.keys(c).every((k) => a(s, k) >= c[k]);
const paie = (s, c) => {
  for (const k in c) s.stock[k] = a(s, k) - c[k];
};
const donne = (s, k, n) => {
  s.stock[k] = a(s, k) + n;
  if (n > 0) s.vu[k] = 1;
};
const EXTRA = [null, { outil: 4 }, { outil: 8, corde: 6 }, { brique: 12, bloc: 8 }, { brique: 25, meuble: 8 }, { brique: 80, cuivre: 30 }, { verre: 90, lanterne: 45 }, { engrenage: 90, livre: 75 }, { mecanisme: 90, chaudiere: 80 }, { automate: 110, vitrail: 120 }];
function cout(s, b, l = 0, n = nombre(s, b)) {
  const B = BAT[b], c = {}, m = (l || B.mer ? DURM[s.vallee] : (1 + 0.5 * n) * (1 + 0.6 * s.foyer)) * (s.voc === "batisseurs" ? 0.8 : 1) * (1 - X(s, B.mer ? "merv" : "construction")) * (l || B.mer ? 1 - 0.1 * ((s.tech.charpentiers ? 1 : 0) + (s.tech.corporation ? 1 : 0) + (s.tech.grues ? 1 : 0)) : 1);
  const brut = 1.9 ** Math.min(l, 4) * 2.7 ** Math.max(0, l - 4), fin = 1.65 ** l, base = __spreadValues({}, B.c);
  if (l >= 2) for (const k of ["bois", "pierre"]) base[k] = Math.max(base[k] || 0, 12);
  if (l >= 5) {
    base.argile = Math.max(base.argile || 0, 5);
    base.minerai = Math.max(base.minerai || 0, 5);
  }
  for (const k in base) c[k] = base[k] * (BRUT.includes(k) ? brut : fin);
  const x = l === 2 && (b === "potager" || b === "liniere") ? { panier: 8 } : EXTRA[l];
  if (x) for (const k in x) c[k] = (c[k] || 0) + x[k];
  for (const k in c) c[k] = Math.ceil(c[k] * m);
  return c;
}
const prixAm = (s, t) => {
  const c = cout(s, t.b, BAT[t.b].mer ? 0 : t.l);
  if (s.demi > 0 && !BAT[t.b].mer) for (const k in c) c[k] = Math.ceil(c[k] / 2);
  return c;
};
const manque = (c, don = {}) => {
  const m = {};
  for (const k in c) if (c[k] > (don[k] || 0)) m[k] = c[k] - (don[k] || 0);
  return m;
};
function verse(s, c, don) {
  let n = 0;
  const m = manque(c, don);
  for (const k in m) {
    const q = Math.min(m[k], Math.floor(a(s, k)));
    if (q > 0) {
      s.stock[k] -= q;
      don[k] = (don[k] || 0) + q;
      n += q;
    }
  }
  return { n, fini: !Object.keys(manque(c, don)).length };
}
const rend = (s, don, c = {}) => {
  for (const k in don || {}) if (don[k] > (c[k] || 0)) donne(s, k, don[k] - (c[k] || 0));
};
const coutColon = (s) => {
  const n = s.pop - 3, c = { vivres: Math.round((10 + 7 * n ** 1.25) * (1 - X(s, "colon"))) };
  if (s.pop >= 15) c.ragout = s.pop - 12;
  return c;
};
const multSavoir = (s) => (s.vallee === 2 ? 1 + ECO[palier(s)].s : 1) * (s.voc === "savants" ? 1.4 : 1) * (aQ(s, "savant") ? 1 + 0.2 * qx(s) : 1) * (1 + 0.05 * parf(s, "savoir")) * (1 + X(s, "savoir")) * (s.tuiles.some((t) => t.b === "observatoire" && t.l) ? 1.4 : 1);
const vivante = (s) => s.vallee === 2, arbre = (s, i) => {
  var _a, _b;
  return (_b = (_a = s.arbres) == null ? void 0 : _a[i]) != null ? _b : 1;
}, MUR = 0.4;
const boisMax = (s) => s.tech.sylviculture ? 750 : 500;
const coupe = (s, i) => [i, ...VOIS[i].filter((j) => {
  var _a;
  return CARTE[j].t === "foret" && CARTE[j].a <= anneau(s) && !s.tuiles[j].b && !((_a = s.plants) == null ? void 0 : _a[j]);
})];
const debout = (s, i) => coupe(s, i).reduce((n, j) => n + arbre(s, j), 0) * boisMax(s);
const PRESSION = { mine: 4, carriere: 3, glaisiere: 3, forge: 6, atelier: 2, scierie: 1 }, SOIN = { jardin: 3, moulin: 2, quai: 1 };
const ecoDetail = (s) => {
  let f = 0, b = 0, p = 0;
  CARTE.forEach((c, i) => {
    const t = s.tuiles[i];
    if (c.t === "foret") f += (t.b ? 3 : 7) * arbre(s, i);
    if (SOIN[t.b]) b += SOIN[t.b] * (1 + 0.2 * (t.l - 1));
    if (PRESSION[t.b]) p += PRESSION[t.b] * (1 + 0.15 * (t.l - 1));
  });
  return { base: 25, forets: Math.round(f), soin: Math.round(b), pression: Math.round(p) };
};
const equilibre = (s) => {
  const e = ecoDetail(s);
  return Math.max(0, Math.min(100, e.base + e.forets + e.soin - e.pression + X(s, "eco")));
};
const ECO = [{ n: "Nature épuisée", r: 0.5, c: 0, s: 0 }, { n: "Nature fragile", r: 1, c: 0, s: 0 }, { n: "Bel équilibre", r: 1.25, c: 0.1, s: 0.05 }, { n: "Nature florissante", r: 1.5, c: 0.25, s: 0.15 }];
const palier = (s) => {
  const e = equilibre(s);
  return e < 25 ? 0 : e < 50 ? 1 : e < 75 ? 2 : 3;
};
const repousse = (s, i) => {
  var _a;
  return 1 / 28800 * ECO[palier(s)].r * (((_a = s.plants) == null ? void 0 : _a[i]) ? 3 : 1) * (s.tech.sylviculture ? 2 : 1);
};
const coutDefr = (s) => ({ outil: Math.ceil((10 + 5 * (s.defr || 0)) * DURO[s.vallee]), corde: Math.ceil((4 + 2 * (s.defr || 0)) * DURO[s.vallee]) });
const coutPlant = (s) => ({ panier: 12, vivres: 60 });
const defrichable = (s, i) => !!s.tech.defrichage && CARTE[i].t === "foret" && !s.tuiles[i].b && CARTE[i].a <= anneau(s);
const plantable = (s, i) => !!s.tech.reboisement && !s.tuiles[i].b && CARTE[i].a <= anneau(s) && (CARTE[i].t === "plaine" || CARTE[i].t === "foret" && arbre(s, i) < 0.6 && !s.plants[i]);
const mure = (s, b, i) => {
  var _a;
  return b !== "scierie" || !vivante(s) || arbre(s, i) >= MUR && !((_a = s.plants) == null ? void 0 : _a[i]);
};
function vitesse(s, t) {
  const B = BAT[t.b], P = postes(t);
  if (!P) return 0;
  const S = saison(s), T = s.tech, i = s.tuiles.indexOf(t), w = t.w + (T.automates ? (P - t.w) / 2 : 0);
  if (!w) return 0;
  let m = w * (1 + 0.25 * (t.l - 1)) * (1 + bonus(s, i, t.b, t) / 100) * (t.s === "rend" ? 1.4 : 1);
  if (s.tuiles.some((x, j) => x.b === "horloge" && x.l && dist(i, j) <= 2)) m *= 1.25;
  if (t.b === "atelier") {
    if (!t.r) return 0;
    return m * 0.6 / REC[t.r].t * (T.metallurgie ? 1.3 : 1) * (T.vapeur ? 1.25 : 1) * (s.voc === "artisans" ? 1.4 : 1) * (S === 3 ? 1.25 : 1) * (aQ(s, "artisans") ? 1 + 0.15 * qx(s) : 1) * liens(s) * (1 + 0.05 * parf(s, "atelier")) * (1 + X(s, "atelier"));
  }
  m *= B.v * carac(s, B.p);
  if (t.b === "ecole") return m * (1 + X(s, "ecole")) * multSavoir(s) * (S === 3 ? 1.25 : 1);
  if (t.b === "scierie") m *= (vivante(s) && debout(s, i) < 3 ? 0.15 : 1) * (T.haches ? 1.3 : 1) * (S === 2 ? 1.25 : 1) * (aQ(s, "bois") ? 1 + 0.2 * qx(s) : 1);
  else if (t.b === "potager" || t.b === "liniere") m *= (T.irrigation ? 1.3 : 1) * (S === 0 ? 1.25 : 1) * (aQ(s, "ferme") ? 1 + 0.2 * qx(s) : 1) * (vivante(s) ? 1 + ECO[palier(s)].c : 1);
  else m *= (S === 1 ? 1.25 : 1) * (t.b === "quai" && vivante(s) ? 1 + ECO[palier(s)].c : 1) * (t.b === "carriere" && T.taille ? 1.3 : 1) * (t.b === "mine" && T.vapeur ? 1.25 : 1) * (t.b === "glaisiere" ? aQ(s, "potiers") ? 1 + 0.3 * qx(s) : 1 : t.b !== "quai" && aQ(s, "mines") ? 1 + 0.25 * qx(s) : 1);
  return m * (T.roues ? 1.2 : 1) * (s.voc === "recolteurs" ? 1.2 : 1) * liens(s) * (1 + 0.05 * parf(s, "recolte")) * (1 + X(s, "recolte")) * (1 + X(s, t.b));
}
const capSavoir = (s) => Math.round(((cap(s) - 60) * 10 + s.tuiles.reduce((n, t) => n + (t.b === "ecole" ? 500 * t.l : 0), 0)) * (1 + X(s, "capsavoir")));
const produit = (t) => {
  var _a;
  return t.b === "atelier" ? t.r : (_a = BAT[t.b]) == null ? void 0 : _a.p;
};
const capBat = (t, s) => !postes(t) ? 0 : Math.round((t.b === "atelier" ? 20 : t.b === "ecole" ? 120 : 80) * t.l * (1 + X(s, "reserve")));
const RESERVE = 0.15;
function pas(s, dt, dit) {
  const C = cap(s);
  s.t += dt;
  s.total = (s.total || 0) + dt;
  const CS = capSavoir(s), sv = (n) => {
    s.savoir += Math.max(0, Math.min(n, CS - s.savoir));
  };
  sv(0.03 * dt * multSavoir(s));
  majCmd(s);
  if (vivante(s)) {
    for (const i in s.arbres) if ((s.arbres[i] += repousse(s, i) * dt) >= 1) {
      delete s.arbres[i];
      delete s.plants[i];
    }
  }
  for (let i = 0; i < s.tuiles.length; i++) {
    const t = s.tuiles[i];
    if (!t.b || t.q >= capBat(t, s)) continue;
    const v = vitesse(s, t) * dt;
    if (!v) continue;
    let n = Math.min(v, capBat(t, s) - (t.q || 0));
    if (t.b === "scierie" && vivante(s) && n > 0) {
      let q = n;
      const M = boisMax(s);
      for (const j of coupe(s, i).sort((x, y) => arbre(s, y) - arbre(s, x))) {
        const p = Math.min(q, arbre(s, j) * M);
        if (p > 0) {
          s.arbres[j] = arbre(s, j) - p / M;
          q -= p;
        }
        if (q <= 1e-9) break;
      }
      n = Math.max(n - q, Math.min(n, v * 0.15));
    }
    if (t.b === "atelier") {
      const I = REC[t.r].i;
      for (const k in I) n = Math.min(n, (a(s, k) - C * RESERVE) / I[k]);
      if (n > 0) for (const k in I) s.stock[k] -= I[k] * n;
    }
    if (n > 0) t.q = (t.q || 0) + n;
  }
  let d = dt;
  while (s.file.length && d > 0) {
    const f = s.file[0];
    if (f.reste > d) {
      f.reste -= d;
      d = 0;
    } else {
      d -= f.reste;
      donne(s, f.r, 1);
      if (--f.n) f.reste = REC[f.r].t;
      else s.file.shift();
    }
  }
  while (s.envie < ENVIES.length && ENVIES[s.envie][1](s)) {
    const e = ENVIES[s.envie++];
    s.savoir += e[2];
    dit && dit(`Envie comblée : +${e[2]} savoir`);
  }
}
function avance(s, sec, dit) {
  sec = Math.min(sec, 12 * 3600);
  const n = Math.max(1, Math.min(3e3, Math.ceil(sec)));
  for (let i = 0; i < n; i++) pas(s, sec / n, dit);
}
const J = {
  batir(s, i, b) {
    const B = BAT[b], c = cout(s, b), t = s.tuiles[i];
    if (t.b || complet(s, b) || !mure(s, b, i) || CARTE[i].t !== B.sur || CARTE[i].a > anneau(s) || B.tech && !s.tech[B.tech] || B.mer && (s.tuiles.some((t2) => t2.b === b) || !pretMerv(s, b)) || !B.mer && !peut(s, c)) return;
    if (!B.mer) paie(s, c);
    const n = { b, l: B.mer ? 0 : 1, w: 0 };
    if (!B.mer) n.px = c;
    s.tuiles[i] = n;
    n.w = Math.max(0, Math.min(postes(n), libres(s)));
    return true;
  },
  ameliore(s, i) {
    const t = s.tuiles[i], B = BAT[t.b];
    if (!B || (B.mer ? t.l > 0 : t.l >= niveauMax(s))) return;
    const c = prixAm(s, t);
    t.don = t.don || {};
    const v = verse(s, c, t.don);
    if (!v.fini) return v.n > 0 ? "verse" : void 0;
    rend(s, t.don, c);
    delete t.don;
    if (!B.mer && s.demi > 0) s.demi--;
    t.l++;
    if (libres(s) > 0 && (t.w || 0) < postes(t)) t.w = (t.w || 0) + 1;
    return "monte";
  },
  reprendDon(s, i) {
    const t = s.tuiles[i];
    if (!t.don) return;
    rend(s, t.don);
    delete t.don;
    return true;
  },
  demonte(s, i) {
    const t = s.tuiles[i];
    if (!t.b) return;
    rend(s, t.don);
    if (t.b === "cabane") {
      const p = places(s) - loge(s, i);
      if (p < s.pop) return;
    }
    for (let l = 0; l < t.l; l++) {
      const c = l ? cout(s, t.b, l) : t.px || BAT[t.b].c;
      for (const k in c) donne(s, k, Math.floor(c[k] * (l && l < (t.anc || 0) ? 0.65 : 1)));
    }
    {
      const k = produit(t);
      if (k && t.q) {
        if (k === "savoir") s.savoir += t.q;
        else donne(s, k, t.q);
      }
    }
    s.tuiles[i] = {};
    return true;
  },
  ouvrier(s, i, d) {
    const t = s.tuiles[i];
    if (d > 0 ? libres(s) < 1 || t.w >= postes(t) : t.w < 1) return;
    t.w += d;
    return true;
  },
  deplace(s, i, j) {
    const t = s.tuiles[i];
    if (!t.b || s.tuiles[j].b || CARTE[j].t !== BAT[t.b].sur || !mure(s, t.b, j) || CARTE[j].a > anneau(s)) return;
    s.tuiles[j] = t;
    s.tuiles[i] = {};
    return true;
  },
  defriche(s, i) {
    const c = coutDefr(s);
    if (!defrichable(s, i) || !peut(s, c)) return;
    paie(s, c);
    const n = Math.round(Math.min(150 * arbre(s, i), Math.max(0, cap(s) - a(s, "bois"))));
    donne(s, "bois", n);
    s.defr = (s.defr || 0) + 1;
    s.terre[i] = "plaine";
    CARTE[i].t = "plaine";
    delete s.arbres[i];
    delete s.plants[i];
    return { n };
  },
  replante(s, i) {
    const c = coutPlant(s);
    if (!plantable(s, i) || !peut(s, c)) return;
    paie(s, c);
    if (CARTE[i].t !== "foret") {
      s.terre[i] = "foret";
      CARTE[i].t = "foret";
      s.arbres[i] = 0;
    }
    s.plants[i] = 1;
    s.replants = (s.replants || 0) + 1;
    return true;
  },
  specialise(s, i, k) {
    const t = s.tuiles[i];
    if (!s.tech.savoirfaire || t.l < 3 || !postes(t)) return;
    t.s = t.s === k ? "" : k;
    return true;
  },
  livrer(s, n) {
    const c = s.cmd[n];
    if (!c || a(s, c.k) < c.q) return;
    s.stock[c.k] -= c.q;
    const m = multCmd(s);
    s.savoir += Math.round(c.s * m);
    s.renom += c.r * m;
    s.livre++;
    s.cmd.splice(n, 1, commande(s, s.cmd.map((c2) => c2.k)));
    return true;
  },
  grande(s, p) {
    const g = s.spe;
    if (!g || !g.p.includes(p) || !g.i.every((c) => a(s, c.k) >= c.q)) return;
    const n = PRIMES[p][1](s);
    g.i.forEach((c) => s.stock[c.k] -= c.q);
    if (p === "renom") s.renom += n;
    if (p === "savoir") s.savoir += n;
    if (p === "chantier") s.demi = (s.demi || 0) + 1;
    if (p === "stock") for (const k of ["bois", "vivres", "pierre", "fibre"]) donne(s, k, cap(s) * n / 100);
    s.livre++;
    s.speA = s.livre + 4;
    s.spe = null;
    return true;
  },
  passe(s) {
    s.spe = null;
    s.speA = s.livre + 3;
    return true;
  },
  remplace(s, n) {
    s.cmd.splice(n, 1, commande(s, s.cmd.map((c) => c.k)));
    return true;
  },
  perfectionne(s, k) {
    const c = coutParf(s, k);
    const d = coutParfS(s, k);
    if (s.renom + 1e-9 < c || s.savoir < d) return;
    s.renom -= c;
    s.savoir -= d;
    s.parf[k] = parf(s, k) + 1;
    return true;
  },
  reclame(s, k) {
    if (!exploitPret(s, k)) return 0;
    const g = gainExpl(s, k);
    s.renom += g;
    s.exploits[k] = rang(s, k) + 1;
    return g;
  },
  recolte(s, i) {
    const t = s.tuiles[i], k = produit(t);
    if (!k || !(t.q >= 1)) return 0;
    const n = Math.min(t.q, k === "savoir" ? capSavoir(s) - s.savoir : cap(s) - a(s, k));
    if (n <= 0) return 0;
    if (k === "savoir") s.savoir += n;
    else donne(s, k, n);
    t.q -= n;
    s.recoltes = (s.recoltes || 0) + 1;
    return n;
  },
  regle(s, i, r) {
    const t = s.tuiles[i];
    if (t.r && t.q) donne(s, t.r, t.q);
    t.q = 0;
    t.r = r;
    return true;
  },
  repartir(s) {
    let n = 0;
    while (libres(s) > 0) {
      const t = s.tuiles.filter((t2) => t2.b && (t2.w || 0) < postes(t2)).sort((x, y) => x.w / postes(x) - y.w / postes(y))[0];
      if (!t) break;
      t.w++;
      n++;
    }
    return n;
  },
  ramasse(s, i) {
    const k = { foret: "bois", plaine: "vivres", colline: "pierre" }[CARTE[i].t];
    if (!k) return;
    const n = Math.min(2 + X(s, "main"), cap(s) - a(s, k));
    if (n <= 0) return;
    donne(s, k, n);
    return k;
  },
  colon(s) {
    const c = coutColon(s);
    if (s.pop >= places(s) || !peut(s, c)) return;
    paie(s, c);
    s.pop++;
    const t = s.tuiles.find((t2) => t2.b && t2.w < postes(t2));
    if (t) t.w++;
    return true;
  },
  cherche(s, k) {
    if (!techPrete(s, k)) return;
    s.savoir -= coutTech(s, k);
    paie(s, objTech(s, k));
    s.tech[k] = 1;
    change();
    return true;
  },
  decrete(s, k) {
    s.decrets = s.decrets || [];
    const i = s.decrets.indexOf(k);
    if (i >= 0) s.decrets.splice(i, 1);
    else {
      const n = placesDecrets(s);
      if (!n) return;
      while (s.decrets.length >= n) s.decrets.shift();
      s.decrets.push(k);
    }
    change();
    return true;
  },
  etudie(s, k) {
    const c = coutEtude(s, k);
    if (!s.tech.encyclopedie || s.savoir < c.s || !peut(s, c.o)) return;
    s.savoir -= c.s;
    paie(s, c.o);
    s.etudes = s.etudes || {};
    s.etudes[k] = (s.etudes[k] || 0) + 1;
    change();
    return true;
  },
  essaie(s, x, y) {
    const p = [.../* @__PURE__ */ new Set([x, y])].sort().join("+");
    for (const r in REC) if (Object.keys(REC[r].i).sort().join("+") === p) {
      if (s.rec[r]) return { r, deja: 1 };
      s.rec[r] = 1;
      s.savoir += 10;
      return { r };
    }
    s.essais[p] = 1;
    return {};
  },
  fabrique(s, r, n) {
    const c = {};
    for (const k in REC[r].i) c[k] = REC[r].i[k] * n;
    if (!s.rec[r] || !peut(s, c)) return;
    paie(s, c);
    const f = s.file.find((f2) => f2.r === r);
    f ? f.n += n : s.file.push({ r, n, reste: REC[r].t });
    return true;
  },
  annule(s, i) {
    const f = s.file[i];
    if (!f) return;
    for (const k in REC[f.r].i) donne(s, k, REC[f.r].i[k] * f.n);
    s.file.splice(i, 1);
    return true;
  },
  troc(s, x, y) {
    if (!s.tech.comptoir || x === y || a(s, x) < 15) return;
    s.stock[x] -= 15;
    donne(s, y, 5);
    return true;
  },
  chantier(s) {
    if (!pretFoyer(s)) return;
    const c = coutFoyer(s);
    s.don = s.don || {};
    const v = verse(s, c, s.don);
    if (!v.fini) return v.n > 0 ? "verse" : void 0;
    rend(s, s.don, c);
    s.don = null;
    s.foyer++;
    change();
    return "monte";
  }
};
if (typeof module !== "undefined") module.exports = { coutTechRes: objTech, DECRETS, ETUDES, X, change, hdvOk, coutEtude, placesDecrets, trajet, AGES, objTech, techPrete, techVisible, capSavoir, equilibre, ecoDetail, palier, ECO, arbre, debout, coutDefr, coutPlant, defrichable, plantable, RES, REC, BAT, TECH, FOYER, CARTE, ENVIES, neuf, pas, avance, J, cap, places, libres, cout, coutColon, postes, a, anneau, peut, NIVMAX, vitesse, migre, quartiers, QUART, TRI, vallee, bonus, donneA, coutParf, PARF, TER, VOIS, capBat, produit, HDV, HMAX, LIMITE, GENE, genes, complet, limite, nombre, charge, envoie, arrivages, carac, niveauMax, pretFoyer, pretMerv, REQF, combien, prixAm, manque, voyage, ouverte, foyers, merveilles, coutTech, coutFoyer, EXPL, exploitPret, VALLEES };
