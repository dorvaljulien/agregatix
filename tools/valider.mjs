// Validation des cartes : node tools/valider.mjs [id-chapitre]
// Vérifie le format, les identifiants, les chapitres, et que chaque formule passe dans KaTeX.
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const katex = createRequire(import.meta.url)(join(racine, 'vendor', 'katex', 'katex.min.js'));
const programme = JSON.parse(readFileSync(join(racine, 'data', 'index.json'), 'utf8'));
const chapitres = new Map(programme.domaines.flatMap(d => d.chapitres).map(c => [c.id, c]));

const erreurs = [];
const ids = new Set();
const bilan = {};

function texte(id, champ, s) {
  if (typeof s !== 'string' || !s.trim()) return erreurs.push(`${id} : champ « ${champ} » vide ou absent`);
  if ((s.match(/```/g) || []).length % 2) erreurs.push(id + ' : bloc de code (triple accent grave) non refermé dans « ' + champ + ' »');
  if (/ /.test(s)) erreurs.push(id + ' : espace insécable dans « ' + champ + ' » (indenter dans un bloc de code)');
  s = s.replace(/```[\s\S]*?```|`[^`\n]+`/g, ' ');  // le code n'est ni du LaTeX ni du texte mis en forme
  if (/[\u0000-\u0009\u000b-\u001f]/.test(s)) erreurs.push(`${id} : caractère de contrôle dans « ${champ} » (antislash non doublé dans le JSON ?)`);
  if (((s.match(/\$/g) || []).length) % 2) erreurs.push(`${id} : nombre impair de $ dans « ${champ} »`);
  for (const m of s.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) {
    try { katex.renderToString(m[1] ?? m[2], { throwOnError: true, displayMode: m[1] !== undefined }); }
    catch (e) { erreurs.push(`${id} : formule invalide dans « ${champ} » : ${m[0]} → ${e.message}`); }
  }
}
const indice = (id, champ, v, n) => { if (!Number.isInteger(v) || v < 0 || v >= n) erreurs.push(`${id} : « ${champ} » hors limites`); };

// Figure : mêmes règles que le moteur de dessin de app.js.
const nombre = v => typeof v === 'number' && Number.isFinite(v);
const point = v => Array.isArray(v) && v.length === 2 && v.every(nombre);
const TYPES_EL = { f: ['e'], param: ['x', 'y'], polaire: ['r'], zone: ['e'], poly: [], cercle: [], seg: [], droite: [], pt: [], txt: [] };
function figure(id, f) {
  const err = m => erreurs.push(`${id} : figure : ${m}`);
  if (!f || typeof f !== 'object') return err('doit être un objet');
  for (const axe of ['x', 'y']) if (!point(f[axe]) || f[axe][0] >= f[axe][1]) return err(`« ${axe} » doit valoir [min, max]`);
  if (f.quand !== undefined && f.quand !== 'apres') err('« quand » ne peut valoir que "apres"');
  if (f.legende !== undefined) texte(id, 'figure.legende', f.legende);
  if (!Array.isArray(f.el) || !f.el.length) return err('« el » doit lister au moins un élément');
  f.el.forEach((e, k) => {
    const ou = `el[${k}]`;
    if (!(e.t in TYPES_EL)) return err(`${ou} : type inconnu « ${e.t} »`);
    if (e.c !== undefined && !'abmfdt'.includes(e.c)) err(`${ou} : couleur inconnue « ${e.c} »`);
    const variable = e.t === 'f' || e.t === 'zone' ? 'x' : 't';
    const de = e.de ?? f.x[0], a = e.a ?? f.x[1];
    if (['param', 'polaire'].includes(e.t) && !(nombre(e.de) && nombre(e.a))) err(`${ou} : « de » et « a » obligatoires`);
    for (const champ of TYPES_EL[e.t].concat(e.t === 'zone' && e.e2 ? ['e2'] : [])) {
      try {
        const g = new Function(variable, 'with (Math) { return (' + e[champ] + '); }');
        const finis = Array.from({ length: 41 }, (_, i) => g(de + (a - de) * i / 40)).filter(Number.isFinite).length;
        if (finis < 10) err(`${ou} : « ${champ} » n'est presque jamais défini sur l'intervalle`);
      } catch (x) { err(`${ou} : expression « ${champ} » invalide (${x.message})`); }
    }
    if (e.t === 'poly' && !(Array.isArray(e.pts) && e.pts.length >= 3 && e.pts.every(point))) err(`${ou} : « pts » doit lister au moins 3 points`);
    if (e.t === 'cercle' && !(point(e.o) && nombre(e.r) && e.r > 0)) err(`${ou} : il faut un centre « o » et un rayon « r »`);
    if ((e.t === 'seg' || e.t === 'droite') && !(point(e.a) && point(e.b))) err(`${ou} : il faut deux points « a » et « b »`);
    if ((e.t === 'pt' || e.t === 'txt') && !point(e.p)) err(`${ou} : il faut un point « p »`);
    if (e.t === 'txt' && typeof e.s !== 'string') err(`${ou} : il faut un texte « s »`);
    if (e.pos !== undefined && !['n', 's', 'e', 'o', 'ne', 'no', 'se', 'so'].includes(e.pos)) err(`${ou} : « pos » inconnu`);
  });
}

const seul = process.argv[2];
for (const fichier of readdirSync(join(racine, 'data', 'cartes')).filter(f => f.endsWith('.json') && (!seul || f === seul + '.json'))) {
  const ch = fichier.replace('.json', '');
  if (!chapitres.has(ch)) erreurs.push(`${fichier} : aucun chapitre « ${ch} » dans index.json`);
  else if (!seul && !chapitres.get(ch).cartes) erreurs.push(`${fichier} : le chapitre n'a pas "cartes": true dans index.json`);
  let cartes;
  try { cartes = JSON.parse(readFileSync(join(racine, 'data', 'cartes', fichier), 'utf8')); }
  catch (e) { erreurs.push(`${fichier} : JSON illisible : ${e.message}`); continue; }
  for (const c of cartes) {
    const id = c.id || `(sans id, ${fichier})`;
    if (ids.has(id)) erreurs.push(`${id} : identifiant en double`);
    ids.add(id);
    if (c.ch !== ch) erreurs.push(`${id} : « ch » vaut ${c.ch}, attendu ${ch}`);
    bilan[ch] = bilan[ch] || {}; bilan[ch][c.type] = (bilan[ch][c.type] || 0) + 1;
    texte(id, 'enonce', c.enonce);
    if (c.figure !== undefined) figure(id, c.figure);
    if (c.type === 'cours') {
      texte(id, 'titre', c.titre);
      texte(id, 'question', c.question);
      if (!Array.isArray(c.choix) || c.choix.length < 3) { erreurs.push(`${id} : il faut au moins 3 choix`); continue; }
      c.choix.forEach((x, k) => texte(id, `choix[${k}]`, x));
      indice(id, 'bonne', c.bonne, c.choix.length);
      texte(id, 'explication', c.explication);
    } else if (c.type === 'vf') {
      if (typeof c.reponse !== 'boolean') erreurs.push(`${id} : « reponse » doit être true ou false`);
      texte(id, 'explication', c.explication);
    } else if (c.type === 'qcm') {
      if (!Array.isArray(c.choix) || c.choix.length < 3) { erreurs.push(`${id} : il faut au moins 3 choix`); continue; }
      c.choix.forEach((x, k) => texte(id, `choix[${k}]`, x));
      indice(id, 'bonne', c.bonne, c.choix.length);
      texte(id, 'explication', c.explication);
    } else if (c.type === 'erreur') {
      if (!Array.isArray(c.lignes) || c.lignes.length < 3) { erreurs.push(`${id} : il faut au moins 3 lignes`); continue; }
      c.lignes.forEach((x, k) => texte(id, `lignes[${k}]`, x));
      indice(id, 'fausse', c.fausse, c.lignes.length);
      texte(id, 'explication', c.explication);
    } else if (c.type === 'piste') {
      if (!Array.isArray(c.choix) || c.choix.length < 3) { erreurs.push(`${id} : il faut au moins 3 pistes`); continue; }
      c.choix.forEach((x, k) => {
        for (const champ of ['titre', 'info', 'retour']) texte(id, `choix[${k}].${champ}`, x[champ]);
        if (!['bon', 'possible', 'impasse'].includes(x.verdict)) erreurs.push(`${id} : verdict inconnu pour choix[${k}]`);
      });
      if (!c.choix.some(x => x.verdict === 'bon')) erreurs.push(`${id} : aucune piste « bon »`);
      if (!c.choix.some(x => x.verdict === 'impasse')) erreurs.push(`${id} : aucune piste « impasse »`);
      texte(id, 'direction', c.direction);
    } else erreurs.push(`${id} : type inconnu « ${c.type} »`);
  }
}

console.table(bilan);
console.log(`${ids.size} cartes.`);
if (seul && !ids.size) erreurs.push(`aucune carte trouvée pour « ${seul} »`);
if (erreurs.length) { console.error(`\n${erreurs.length} erreur(s) :\n- ` + erreurs.join('\n- ')); process.exit(1); }
console.log('Tout est valide.');
