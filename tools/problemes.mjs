// Problèmes à rédiger et kit de survie : node tools/problemes.mjs
// Sources : tools/problemes/*.mjs (texte en String.raw : antislashs LaTeX simples).
// Vérifie le format et chaque formule (KaTeX), puis écrit data/problemes.json et data/kit.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import algebre from './problemes/algebre.mjs';
import analyse from './problemes/analyse.mjs';
import kit from './problemes/kit.mjs';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const katex = createRequire(import.meta.url)(join(racine, 'vendor', 'katex', 'katex.min.js'));
const chapitres = new Set(JSON.parse(readFileSync(join(racine, 'data', 'index.json'), 'utf8')).domaines.flatMap(d => d.chapitres).map(c => c.id));
const erreurs = [];
function texte(ou, s) {
  if (typeof s !== 'string' || !s.trim()) return erreurs.push(`${ou} : texte vide`);
  if (/[\u0000-\u0009\u000b-\u001f]/.test(s)) erreurs.push(`${ou} : caractère de contrôle`);
  if ((s.match(/\$/g) || []).length % 2) erreurs.push(`${ou} : nombre impair de $`);
  for (const m of s.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) {
    try { katex.renderToString(m[1] ?? m[2], { throwOnError: true, displayMode: m[1] !== undefined }); }
    catch (e) { erreurs.push(`${ou} : formule invalide ${m[0]} → ${e.message}`); }
  }
}
const ids = new Set(), unique = id => { if (ids.has(id)) erreurs.push(`${id} : identifiant en double`); ids.add(id); };
const problemes = [...algebre, ...analyse];
for (const p of problemes) {
  unique(p.id);
  for (const k of ['titre', 'theme', 'intro', 'bilan']) texte(`${p.id} ${k}`, p[k]);
  if (![1, 2].includes(p.epreuve)) erreurs.push(`${p.id} : épreuve 1 ou 2`);
  p.chapitres.forEach(c => { if (!chapitres.has(c)) erreurs.push(`${p.id} : chapitre inconnu ${c}`); });
  const total = p.questions.reduce((t, q) => t + q.pts, 0);
  if (total !== 20) erreurs.push(`${p.id} : barème de ${total} points au lieu de 20`);
  p.questions.forEach((q, i) => {
    const ou = `${p.id} question ${i + 1}`;
    texte(ou, q.q); texte(`${ou} corrigé`, q.corrige);
    if (!q.indices.length) erreurs.push(`${ou} : au moins un indice`);
    q.indices.forEach((x, k) => texte(`${ou} indice ${k + 1}`, x));
    if (q.criteres.length < 2) erreurs.push(`${ou} : au moins deux critères`);
    q.criteres.forEach((x, k) => texte(`${ou} critère ${k + 1}`, x));
  });
}
const themes = new Set(kit.themes.map(t => t.id));
for (const c of kit.cartes) { unique(c.id); if (!themes.has(c.th)) erreurs.push(`${c.id} : thème inconnu`); for (const k of ['quand', 'pense', 'ecris']) texte(`${c.id} ${k}`, c[k]); if (c.piege) texte(`${c.id} piège`, c.piege); }
if (erreurs.length) { console.error(erreurs.join('\n')); process.exit(1); }
writeFileSync(join(racine, 'data', 'problemes.json'), JSON.stringify(problemes, null, 1) + '\n');
writeFileSync(join(racine, 'data', 'kit.json'), JSON.stringify(kit, null, 1) + '\n');
console.log(`${problemes.length} problèmes (${problemes.reduce((t, p) => t + p.questions.length, 0)} questions), ${kit.cartes.length} réflexes.`);
