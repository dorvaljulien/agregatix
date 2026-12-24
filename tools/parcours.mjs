// Partie 1 des chapitres : les parcours de cours progressifs. node tools/parcours.mjs
// Source : un fichier par chapitre dans tools/parcours/<id-chapitre>.mjs (texte en String.raw : antislashs LaTeX simples).
// Le script vérifie le format et chaque formule (KaTeX), écrit data/parcours/<id-chapitre>.json
// et reporte le nombre de niveaux dans le champ « parcours » de data/index.json. On peut le relancer sans risque.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ici = dirname(fileURLToPath(import.meta.url));
const racine = join(ici, '..');
const katex = createRequire(import.meta.url)(join(racine, 'vendor', 'katex', 'katex.min.js'));
const fichierIndex = join(racine, 'data', 'index.json');
const programme = JSON.parse(readFileSync(fichierIndex, 'utf8'));
const chapitres = new Map(programme.domaines.flatMap(d => d.chapitres).map(c => [c.id, c]));
const sortie = join(racine, 'data', 'parcours');
mkdirSync(sortie, { recursive: true });

const BLOCS = ['p', 'def', 'thm', 'ex', 'att', 'met', 'fig', 'labo'];
const LABOS = new Set([...readFileSync(join(racine, 'labos.js'), 'utf8').matchAll(/\blabo\('([a-z-]+)'/g)].map(m => m[1]));
const titres = {};
const erreurs = [];
function texte(ou, s) {
  if (typeof s !== 'string' || !s.trim()) return erreurs.push(`${ou} : texte vide`);
  if (/[\u0000-\u0009\u000b-\u001f]/.test(s)) erreurs.push(`${ou} : caractère de contrôle`);
  if (/ /.test(s)) erreurs.push(`${ou} : espace insécable`);
  if ((s.match(/\$/g) || []).length % 2) erreurs.push(`${ou} : nombre impair de $`);
  for (const m of s.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) {
    try { katex.renderToString(m[1] ?? m[2], { throwOnError: true, displayMode: m[1] !== undefined }); }
    catch (e) { erreurs.push(`${ou} : formule invalide ${m[0]} → ${e.message}`); }
  }
}

let total = { niveaux: 0, questions: 0 };
const fichiers = readdirSync(join(ici, 'parcours')).filter(f => f.endsWith('.mjs') && !f.startsWith('_'));
for (const f of fichiers) {
  const ch = f.replace(/\.mjs$/, '');
  if (!chapitres.has(ch)) { erreurs.push(`${f} : chapitre inconnu`); continue; }
  const { default: p } = await import(pathToFileURL(join(ici, 'parcours', f)).href);
  texte(`${ch} intro`, p.intro);
  const niveaux = p.niveaux.map((n, i) => {
    const id = `${ch}-n${i + 1}`;
    texte(`${id} titre`, n.titre); texte(`${id} objectif`, n.objectif);
    if (!n.etapes.length) erreurs.push(`${id} : aucune étape`);
    n.etapes.forEach((e, j) => {
      const ou = `${id} étape ${j + 1}`;
      texte(`${ou} titre`, e.titre);
      if (!e.blocs.length) erreurs.push(`${ou} : aucun bloc`);
      e.blocs.forEach((b, k) => {
        if (!BLOCS.includes(b.k)) erreurs.push(`${ou} bloc ${k + 1} : type inconnu ${b.k}`);
        if (b.k === 'labo') { if (!LABOS.has(b.id)) erreurs.push(`${ou} bloc ${k + 1} : labo inconnu ${b.id}`); }
        else if (b.k !== 'fig') texte(`${ou} bloc ${k + 1}`, b.t);
        else if (!b.figure || !b.figure.el) erreurs.push(`${ou} bloc ${k + 1} : figure vide`);
        else if (b.figure.legende) texte(`${ou} bloc ${k + 1} légende`, b.figure.legende);
        if (b.titre !== undefined) texte(`${ou} bloc ${k + 1} titre`, b.titre);
      });
      if (!e.quiz.length) erreurs.push(`${ou} : pas de quiz`);
      e.quiz.forEach((q, k) => {
        const qo = `${ou} question ${k + 1}`;
        texte(`${qo} énoncé`, q.enonce); texte(`${qo} explication`, q.explication);
        if (q.type === 'vf') { if (typeof q.reponse !== 'boolean') erreurs.push(`${qo} : réponse vrai/faux manquante`); }
        else if (q.type === 'qcm') {
          if (q.choix.length < 2 || q.choix.length > 4) erreurs.push(`${qo} : 2 à 4 choix`);
          q.choix.forEach((c, m) => texte(`${qo} choix ${m + 1}`, c));
          if (new Set(q.choix).size !== q.choix.length) erreurs.push(`${qo} : choix en double`);
        } else erreurs.push(`${qo} : type inconnu`);
        total.questions++;
      });
    });
    total.niveaux++; titres[id] = n.titre;
    return { id, ...n };
  });
  writeFileSync(join(sortie, ch + '.json'), JSON.stringify({ ch, intro: p.intro, niveaux }, null, 1) + '\n');
  chapitres.get(ch).parcours = niveaux.length;
}

if (erreurs.length) { console.error(erreurs.join('\n')); console.error(`\n${erreurs.length} erreur(s) : rien n'est écrit dans index.json.`); process.exit(1); }
// index.json : on ne touche qu'au champ « parcours », ligne par ligne, pour garder la mise en forme du fichier.
let index = readFileSync(fichierIndex, 'utf8');
for (const [id, c] of chapitres) {
  const re = new RegExp(`(\\{ "id": "${id}",[^\\n]*?)(, "parcours": \\d+)?( \\})`);
  index = index.replace(re, (_, debut, __, fin) => debut + (c.parcours ? `, "parcours": ${c.parcours}` : '') + fin);
}
JSON.parse(index);
writeFileSync(fichierIndex, index);
writeFileSync(join(racine, 'data', 'niveaux.json'), JSON.stringify(titres, null, 1) + '\n');   // titres seuls, pour l'écran d'accueil
console.log(`${fichiers.length} chapitre(s), ${total.niveaux} niveaux, ${total.questions} questions écrites dans data/parcours/.`);
