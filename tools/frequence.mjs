// Présence des chapitres dans les sujets d'écrit : node tools/frequence.mjs [--ecrire]
// Extrait le texte des sujets (pdftotext doit être installé), compte des mots-clés par chapitre,
// et déclare un chapitre « présent » dans un sujet quand ses mots-clés y pèsent assez.
// C'est une estimation par mots-clés, pas un étiquetage question par question.
// Avec --ecrire, reporte le résultat dans data/index.json (champs "sujets" et "poids").
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..', '..'); // dossier du projet, qui contient le corpus
const ANNEES = [2009, 2026];

// Mots-clés (sans accents, minuscules). Chaque entrée : [expression régulière, seuil].
// Le chapitre est compté « présent » dans un sujet dès que ses mots-clés y apparaissent au moins « seuil » fois.
// Les seuils sont bas pour les notions qui s'écrivent surtout en symboles (intégrales) et hauts pour le vocabulaire courant.
const MOTS = {
  'arithmetique': [[/pgcd|ppcm|bezout|congru|nombres? premiers?|premiers? entre eux|z\/[a-z0-9]+z|diviseurs?|divisib|modulo/g, 4]],
  'anneaux-polynomes': [[/polynomes?|irreductible|anneaux?|ideal|ideaux|sous-corps|corps fini|fraction rationnelle|racines? (de|du|multiple|simple|double|n-ieme|complexe|reelle)/g, 8]],
  'groupes': [[/sous-groupe|groupes?\b|permutation|isomorphisme de groupe|morphisme de groupe|cyclique|groupe symetrique|signature/g, 5]],
  'espaces-vectoriels': [[/espaces? vectoriel|sous-espace|application lineaire|endomorphisme|matrices?|noyau|\brang\b|\bbase\b|famille libre|lineairement independant|inversible/g, 12]],
  'determinants-dualite': [[/determinant|\bdet\b|forme lineaire|formes lineaires|hyperplan|espace dual|base duale|comatrice|vandermonde/g, 4]],
  'reduction': [[/valeurs? propres?|vecteurs? propres?|diagonalis|trigonalis|polynome caracteristique|polynome minimal|sous-espaces? propres?|nilpotent|spectre|cayley/g, 4]],
  'quadratique-euclidien': [[/produit scalaire|euclidien|orthogonal|orthonorm|forme quadratique|formes quadratiques|matrices? symetriques?|symetrique (reelle|definie|positive)|definie positive|adjoint|hermitien|bilineaire/g, 5]],
  'reels-suites': [[/\bsuites?\b|borne superieure|borne inferieure|monotone|croissante|sous-suite|suite extraite|adjacentes|cauchy\b/g, 8]],
  'series': [[/\bseries?\b(?! (entiere|de fourier|de fonctions|trigonometrique))|sommable|absolument convergente|serie numerique|critere de|reste d'ordre/g, 4]],
  'fonctions': [[/\bcontinue|derivable|derivee|accroissements finis|rolle|taylor|developpement limite|convexe|valeurs intermediaires|monotonie|equivalent/g, 6]],
  'integration': [[/integrales?\b|integrable|primitive|convergence dominee|integration par parties|changement de variable|integrale generalisee|impropre/g, 2]],
  'analyse-numerique': [[/methode de newton|interpolation|lagrange|quadrature|methode des (trapezes|rectangles)|simpson|point fixe|vitesse de convergence|approximation|valeur approchee|majoration de l'erreur|dichotomie/g, 3]],
  'series-entieres': [[/series? entieres?|rayon de convergence|developpable en serie|developpement en serie entiere/g, 2]],
  'topologie': [[/\bnormes?\b|norme[es]\b|compact|\bouvert|\bferme[es]?\b|complet\b|banach|lipschitz|uniformement continue|dense\b|adherence|connexe/g, 6]],
  'suites-series-fonctions': [[/converge(nce)? uniforme|uniformement (sur|vers)|converge(nce)? normale|normalement|converge(nce)? simple|simplement (sur|vers)|suite de fonctions|serie de fonctions|series de fonctions|weierstrass/g, 2]],
  'fourier': [[/fourier|parseval|coefficients? trigonometrique|polynomes? trigonometrique|2π-periodique|2pi-periodique|dirichlet/g, 2]],
  'calcul-differentiel': [[/differentielle (de|en|d)|differentiable|derivees? partielles?|gradient|jacobien|hessien|extremum|point critique|fonctions? de (deux|plusieurs) variables|inversion locale|fonctions implicites/g, 3]],
  'equations-differentielles': [[/equations? differentielles?|systeme differentiel|cauchy-lipschitz|probleme de cauchy|wronskien|solution maximale|variation de la constante/g, 2]],
  'geometrie-affine-euclidienne': [[/affine|isometrie|rotation|barycentre|triangle|cercle|similitude|homothetie|translation|reflexion|angle|plan euclidien|convexite|enveloppe convexe|polygone|coplanaire|alignes/g, 6]],
  'coniques': [[/coniques?|ellipses?\b|hyperbole|parabole|foyers?\b|excentricite|directrice/g, 2]],
  'courbes': [[/courbes? parametre|arc parametre|courbure|abscisse curviligne|longueur de (l'arc|la courbe)|point regulier|tangente a la courbe|coordonnees polaires|rebroussement/g, 2]],
  'integrales-multiples': [[/integrales? doubles?|integrales? multiples?|fubini|integrale curviligne|coordonnees (polaires|spheriques)|jacobien/g, 1]],
  'probabilites': [[/probabilites?|variables? aleatoires?|esperance|variance|independantes|loi (de|binomiale|uniforme|normale|geometrique|exponentielle)|evenements?|densite/g, 4]],
  'theoremes-limites': [[/loi (faible |forte )?des grands nombres|central limite|limite centrale|tchebychev|bienayme|markov|convergence en (loi|probabilite)|estimateur|intervalle de confiance|chaine de markov/g, 2]],
  'logique-ensembles': [[/denombr|cardinal|injecti|surjecti|bijecti|relation d'equivalence|relation d'ordre|recurrence|combinaisons?|coefficients? binomia/g, 4]],
  'algorithmique': [[/algorithmes?|python|programme informatique|ecrire une fonction|complexite|pseudo-code|\bdef\b/g, 2]],
};

function texteDe(annee, n) {
  const candidats = [`01_Sujets_officiels/${annee}_ecrit${n}_sujet.pdf`, `04_Annales_Mercier_1989-2023/agregationinterne${annee}comp${n}e.pdf`];
  for (const c of candidats) {
    const chemin = join(racine, c);
    if (!existsSync(chemin)) continue;
    let t = '';
    try { t = execFileSync('pdftotext', ['-enc', 'UTF-8', chemin, '-'], { encoding: 'utf8', maxBuffer: 1 << 26 }); } catch (e) { continue; }
    if (t.length > 4000) return t.normalize('NFKD').replace(/[̀-ͯ´`ˆ¨¸]/g, '').toLowerCase().replace(/\s+/g, ' ');
  }
  return null;   // PDF scanné : pas de texte exploitable
}

const presence = {}, lus = [], illisibles = [];
for (const ch in MOTS) presence[ch] = [];
for (let a = ANNEES[0]; a <= ANNEES[1]; a++) for (const n of [1, 2]) {
  const t = texteDe(a, n);
  if (!t) { illisibles.push(`${a} E${n}`); continue; }
  lus.push(`${a} E${n}`);
  for (const ch in MOTS) {
    const [re, seuil] = MOTS[ch][0];
    if ((t.match(re) || []).length >= seuil) presence[ch].push(`${a} E${n}`);
  }
}

const N = lus.length;
const lignes = Object.keys(MOTS).map(ch => ({ ch, sujets: presence[ch].length }))
  .sort((a, b) => b.sujets - a.sujets);
// Planchers posés à la main : ces notions s'écrivent en symboles (∫, Σ) que l'extraction du texte perd,
// donc le comptage les sous-estime. Les intégrales sont partout en seconde épreuve.
const PLANCHER = { 'integration': 3, 'series': 2, 'suites-series-fonctions': 2 };
for (const l of lignes) l.poids = Math.max(PLANCHER[l.ch] || 1, l.sujets >= N * 0.4 ? 3 : l.sujets >= N * 0.2 ? 2 : 1);
console.log(`${N} sujets lus (${ANNEES[0]}-${ANNEES[1]}). Illisibles (scans) : ${illisibles.join(', ') || 'aucun'}`);
console.table(lignes);
if (process.argv.includes('--detail')) for (const ch in presence) console.log(ch.padEnd(30), presence[ch].join(' · '));

if (process.argv.includes('--ecrire')) {
  const f = join(racine, 'app', 'data', 'index.json');
  let json = readFileSync(f, 'utf8');
  json = json.replace(/,\s*"sujets": \d+, "poids": \d/g, '').replace(/\n\s*"ecrits":[^\n]*\n/, '\n');
  for (const l of lignes) {
    const re = new RegExp(`("id": "${l.ch}", "nom": "[^"]*", "ref": "[^"]*")`);
    if (!re.test(json)) { console.error('chapitre absent de index.json : ' + l.ch); continue; }
    json = json.replace(re, `$1, "sujets": ${l.sujets}, "poids": ${l.poids}`);
  }
  json = json.replace(/^\{\n/, `{\n  "ecrits": { "sujetsLus": ${N}, "periode": "${ANNEES[0]}-${ANNEES[1]}" },\n`);
  JSON.parse(json);
  writeFileSync(f, json);
  console.log('index.json mis à jour.');
}
