'use strict';
/* Agrégatix : préparation à la rédaction. Problèmes (data/problemes.json), kit de survie (data/kit.json), épreuves blanches, stratégie.
   Progression : etat.pb[id] = { q: { n° : { ind, vu, c: [critères cochés] } }, fini }, etat.kit[id] = { b, d, v }. */
let PROBLEMES = [], KIT = { themes: [], cartes: [] };
const problemeDe = id => PROBLEMES.find(p => p.id === id);
const BLANCS = {
  'blanc-1': { titre: 'Épreuve blanche d\'algèbre', pbs: ['racine-carree', 'ordre-fini'], duree: 180 },
  'blanc-2': { titre: 'Épreuve blanche d\'analyse', pbs: ['dirichlet', 'zeta'], duree: 180 } };
/* Les problèmes des épreuves blanches restent cachés ailleurs tant que la copie n'est pas rendue. */
const reserve = id => Object.entries(BLANCS).some(([b, x]) => x.pbs.includes(id) && !(etat.pb[b] && etat.pb[b].rendu));
const problemesDe = ch => PROBLEMES.filter(p => p.chapitres.includes(ch) && !reserve(p.id)).map(p => p.id);
const suiviPb = id => etat.pb[id] || (etat.pb[id] = { q: {} });
const questionsVues = p => Object.values((etat.pb[p.id] || { q: {} }).q || {}).filter(q => q.vu).length;
function notePb(p) {
  const s = etat.pb[p.id]; let pts = 0, sur = 0;
  p.questions.forEach((q, i) => { sur += q.pts; const r = s && s.q[i]; if (r && r.vu) pts += q.pts * q.criteres.filter((_, k) => r.c && r.c[k]).length / q.criteres.length; });
  return Math.round(2 * 20 * pts / sur) / 2;
}
function criteresManques() {
  const n = {};
  for (const p of PROBLEMES) { const s = etat.pb[p.id]; if (!s || !s.fini) continue; p.questions.forEach((q, i) => q.criteres.forEach((c, k) => { if (!(s.q[i] && s.q[i].c && s.q[i].c[k])) n[c] = (n[c] || 0) + 1; })); }
  return Object.entries(n).sort((a, b) => b[1] - a[1]);
}

/* ---------- Écran « Écrit » ---------- */
const ligneProbleme = id => {
  const p = problemeDe(id), v = questionsVues(p), ok = etat.pb[id] && etat.pb[id].fini;
  return `<button class="ligne-el${ok ? ' ok' : ''}" data-a="probleme" data-id="${id}"><span class="ico">${ok ? '✓' : '✍️'}</span><span class="txt"><b>${fmt(p.titre)}</b><small>${fmt(p.theme)}</small></span><span class="min">${ok ? `${nb(notePb(p), notePb(p) % 1 ? 1 : 0)}/20` : v ? `${v}/${p.questions.length}` : p.duree + ' min'}</span></button>`;
};
function ecranEcrit() {
  noterRoute({ v: 'ecrit' });
  const sus = KIT.cartes.filter(c => etat.kit[c.id] && etat.kit[c.id].b >= 2).length;
  let h = `<h1 class="titre-ecran">Préparer l'écrit</h1><p class="chapo">Reconnaître la bonne réponse ne suffit pas : à l'écrit, il faut la produire. Ici, prends une feuille.</p>
    <section class="partie"><h2>🧰 Kit de survie</h2><p class="intro">Ce kit contient ${KIT.cartes.length} réflexes de la forme « quand je vois… je pense à… j'écris… ». Essaie de répondre avant de révéler.</p>
      <div class="ligne-pc"><span>${sus}/${KIT.cartes.length} réflexes acquis</span></div><div class="barre"><i style="width:${100 * sus / KIT.cartes.length}%"></i></div>
      <button class="gros" data-a="kit">S'entraîner (4 min)</button>
      <details class="tout-kit"><summary>Parcourir tout le kit</summary>${KIT.themes.map(t => `<h4>${t.nom}</h4>${KIT.cartes.filter(c => c.th === t.id).map(c => `<details class="kit-l"><summary>${fmt(c.quand)}</summary>${dosKit(c)}</details>`).join('')}`).join('')}</details></section>
    <section class="partie"><h2>🧭 Tenir six heures</h2><p class="intro">Voici comment choisir tes questions, gérer ton temps et rédiger pour être lu.</p><button class="gros calme" data-a="strategie">Voir la stratégie</button></section>`;
  for (const e of [1, 2]) h += `<section class="partie"><h2><span>Épreuve ${e}</span> ${e === 1 ? 'Algèbre et géométrie' : 'Analyse et probabilités'}</h2><div class="liste">${PROBLEMES.filter(p => p.epreuve === e && !reserve(p.id)).map(p => ligneProbleme(p.id)).join('')}</div></section>`;
  h += `<section class="partie"><h2>⏱️ Épreuves blanches</h2><p class="intro">Chaque épreuve dure trois heures et contient deux problèmes, sans indice. Garde-les pour la dernière quinzaine.</p><div class="liste">${Object.entries(BLANCS).map(([id, b]) => { const s = etat.pb[id]; return `<button class="ligne-el${s && s.rendu ? ' ok' : ''}" data-a="blanc" data-id="${id}"><span class="ico">${s && s.rendu ? '✓' : '⏱️'}</span><span class="txt"><b>${b.titre}</b><small>${s && s.rendu ? 'Copie rendue, à corriger' : s && s.debut ? 'En cours' : 'Deux problèmes inédits'}</small></span><span class="min">3 h</span></button>`; }).join('')}</div></section>`;
  poser(h);
}

/* ---------- Un problème ---------- */
function ecranProbleme(id) {
  noterRoute({ v: 'probleme', id });
  const p = problemeDe(id), s = suiviPb(id);
  poser(`<div class="haut-ch collant"><button class="retour" data-a="reculer" aria-label="Retour">←</button><div class="avance"><small>Épreuve ${p.epreuve} · ${p.duree} min environ</small><div class="barre"><i id="avance-pb"></i></div></div><span class="compte" id="note-pb"></span></div>
    <h1 class="titre-niv">${fmt(p.titre)}</h1><div class="b-p">${fmtLecon(p.intro)}</div>
    <div class="bloc b-met"><span class="etq">Mode d'emploi</span><p>Rédige chaque question sur papier, comme au concours. Bloqué plus de cinq minutes ? Ouvre un indice. Puis compare avec le corrigé et coche honnêtement ce que ta copie contient.</p></div>
    ${p.questions.map((q, i) => `<section class="question-pb" id="pb-${i}">${questionPb(p, i)}</section>`).join('')}<div id="fin-pb"></div>`);
  majPb(p);
}
function questionPb(p, i) {
  const q = p.questions[i], s = suiviPb(p.id).q[i] || {}, ind = s.ind || 0;
  let h = `<div class="tete-q"><span class="num-q">${i + 1}</span><span class="pts">${q.pts} pt${q.pts > 1 ? 's' : ''}</span></div><div class="b-p">${fmtLecon(q.q)}</div>`;
  for (let k = 0; k < ind; k++) h += `<div class="indice"><b>Indice ${k + 1}</b> ${fmt(q.indices[k])}</div>`;
  if (!s.vu) h += `<div class="deux">${ind < q.indices.length ? `<button class="petit-b" data-a="indice" data-q="${i}">💡 Indice ${ind + 1}/${q.indices.length}</button>` : ''}<button class="petit-b fort" data-a="corrige" data-q="${i}">Comparer au corrigé</button></div>`;
  else h += `<div class="corrige"><span class="etq">Copie modèle</span>${fmtLecon(q.corrige)}</div>
    <div class="criteres"><h3>Dans ma copie, il y a…</h3>${q.criteres.map((c, k) => `<button class="critere${s.c && s.c[k] ? ' ok' : ''}" data-a="critere" data-q="${i}" data-k="${k}" aria-pressed="${!!(s.c && s.c[k])}"><i>${s.c && s.c[k] ? '✓' : ''}</i><span>${fmt(c)}</span></button>`).join('')}</div>`;
  return h;
}
function majPb(p) {
  const v = questionsVues(p), s = suiviPb(p.id);
  document.getElementById('avance-pb').style.width = `${100 * v / p.questions.length}%`;
  document.getElementById('note-pb').textContent = v ? `${nb(notePb(p), 1)}/20` : `0/${p.questions.length}`;
  document.getElementById('fin-pb').innerHTML = v < p.questions.length ? '' : `<div class="bilan"><div class="grand">✍️</div><h2>${nb(notePb(p), notePb(p) % 1 ? 1 : 0)}/20 par auto-évaluation</h2>
    <p>Coche encore ce que tu avais écrit, puis valide. Les critères manquants iront dans ton bilan.</p><div class="bloc b-thm gauche"><span class="etq">À retenir</span>${fmtLecon(p.bilan)}</div>
    ${s.fini ? boutonSuite() : `<button class="gros" data-a="fini-pb">Valider ce problème</button>`}<button class="gros calme" data-a="ecrit">Tous les problèmes</button></div>`;
}

/* ---------- Kit de survie ---------- */
const dosKit = c => `<div class="dos"><p><b>Je pense à</b> ${fmt(c.pense)}</p><p class="phrase"><b>J'écris</b> « ${fmt(c.ecris)} »</p>${c.piege ? `<p class="att"><b>Piège</b> ${fmt(c.piege)}</p>` : ''}</div>`;
let kit = null;
function lancerKit() {
  const j = aujourdhui(), due = KIT.cartes.filter(c => etat.kit[c.id] && etat.kit[c.id].d <= j).sort((a, b) => etat.kit[a.id].b - etat.kit[b.id].b), neuf = KIT.cartes.filter(c => !etat.kit[c.id]);
  let file = due.slice(0, 5); file = file.concat(neuf.slice(0, 8 - file.length)); if (!file.length) file = melanger(KIT.cartes).slice(0, 8);
  kit = { file, i: 0, bons: 0 }; ecranKit(false);
}
function ecranKit(dos) {
  if (!kit) return accueil();
  noterRoute({ v: 'kit' });
  if (kit.i >= kit.file.length) {
    etat.kitJour = aujourdhui(); marquerJour(); surProgres(); noterRoute({ v: 'fin' }, true);
    $app.innerHTML = `<div class="fin"><div class="grand">🧰</div><h2>${kit.bons}/${kit.file.length} réflexes en place</h2><p>Les autres reviendront demain.</p>${boutonSuite()}<button class="gros calme" data-a="ecrit">Préparer l'écrit</button></div>`; kit = null; return;
  }
  const c = kit.file[kit.i];
  $app.innerHTML = `<div class="haut"><button class="fermer" data-a="reculer" aria-label="Quitter">✕</button><div class="barre"><i style="width:${100 * kit.i / kit.file.length}%"></i></div></div>
    <span class="mode">${KIT.themes.find(t => t.id === c.th).nom}</span><div class="carte-kit"><small>Quand je vois…</small><div class="quand">${fmt(c.quand)}</div>${dos ? dosKit(c) : '<p class="consigne">Dis à voix haute l\'outil et la phrase que tu écrirais.</p>'}</div>
    ${dos ? '<div class="vf"><button class="f" data-a="kit-note" data-r="0">À revoir</button><button class="v" data-a="kit-note" data-r="1">Je l\'avais</button></div>' : '<button class="gros" data-a="kit-dos">Révéler</button>'}`;
  window.scrollTo(0, 0);
}
function noterKit(ok) {
  const c = kit.file[kit.i], j = aujourdhui(), s = etat.kit[c.id] || { b: 0 };
  s.b = ok ? Math.min(BOITE_MAX, s.b + 1) : 0; s.d = j + (ok ? plafonner(j, INTERVALLES[s.b]) : 1); etat.kit[c.id] = s;
  if (ok) { kit.bons++; etat.xp += 5; vibrer(20); } marquerJour(); sauver(); kit.i++; ecranKit(false);
}

/* ---------- Épreuve blanche ---------- */
let minuteur = null;
function ecranBlanc(id) {
  noterRoute({ v: 'blanc', id }); clearInterval(minuteur);
  const b = BLANCS[id], s = etat.pb[id] || {}, tete = `<div class="haut-ch collant"><button class="retour" data-a="reculer" aria-label="Retour">←</button><div class="avance"><small>${b.titre}</small></div><span class="compte" id="chrono"></span></div>`;
  if (s.rendu) return poser(`${tete}<h1 class="titre-niv">Copie rendue</h1><p class="chapo">Prends une vraie pause. Ensuite, corrige chaque problème avec sa grille : c'est en voyant ce qui manque à ta copie que tu progresses.</p><div class="liste">${b.pbs.map(ligneProbleme).join('')}</div><button class="gros calme" data-a="blanc-refaire" data-id="${id}">Refaire cette épreuve</button>`);
  if (!s.debut) return poser(`${tete}<h1 class="titre-niv">${b.titre}</h1><div class="bloc b-met"><span class="etq">Les conditions</span><ul><li>Tu travailles trois heures d'affilée, sans cours ni calculatrice. L'appli ne te sert qu'à lire l'énoncé.</li><li>Lis d'abord les deux problèmes en entier (dix minutes).</li><li>Commence par celui où tu te sens le mieux.</li><li>Tu peux admettre le résultat d'une question et continuer, à condition de l'écrire clairement.</li></ul></div>
    <p class="chapo">Le chronomètre continue même si tu fermes l'appli.</p><button class="gros" data-a="blanc-go" data-id="${id}">Démarrer les trois heures</button>`);
  poser(`${tete}${b.pbs.map((q, n) => { const p = problemeDe(q); return `<h1 class="titre-niv">Problème ${n + 1}. ${fmt(p.titre)}</h1><div class="b-p">${fmtLecon(p.intro)}</div>${p.questions.map((x, i) => `<div class="question-pb"><div class="tete-q"><span class="num-q">${i + 1}</span><span class="pts">${x.pts} pts</span></div><div class="b-p">${fmtLecon(x.q)}</div></div>`).join('')}`; }).join('')}<button class="gros" data-a="blanc-rendre" data-id="${id}">Rendre ma copie</button>`);
  const tic = () => { const e = document.getElementById('chrono'); if (!e || !routeActuelle.includes('"blanc"')) return clearInterval(minuteur); const r = Math.round((s.debut + b.duree * 60000 - Date.now()) / 1000); e.textContent = r > 0 ? `${Math.floor(r / 3600)}:${String(Math.floor(r / 60) % 60).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}` : 'Temps écoulé'; e.classList.toggle('fini', r <= 600); };
  tic(); minuteur = setInterval(tic, 1000);
}

/* ---------- Stratégie ---------- */
function ecranStrategie() {
  noterRoute({ v: 'strategie' });
  const plan = [['0 h 00', 20, 'Lire tout le sujet', 'Repère les parties indépendantes, les questions de cours et les résultats que l\'énoncé donne : une question « montrer que… » te livre la réponse, et tu peux t\'en servir ensuite.', 'a'], ['0 h 20', 100, 'Engranger', 'Traite les premières questions de chaque partie. Soigne la rédaction et cite les hypothèses, car ce sont les points les plus sûrs. En 2026, la première épreuve commençait par des affirmations à déclarer vraies ou fausses en justifiant : dans ce cas, donne une démonstration ou un contre-exemple à chaque fois.', 'b'], ['2 h 00', 10, 'Faire une pause', 'Mange, bois et relève la tête. Relis la liste des questions que tu as laissées de côté.', 'd'], ['2 h 10', 130, 'Creuser', 'Choisis une ou deux parties et avance le plus loin possible dans chacune. Cela vaut mieux que de traiter une question par-ci par-là.', 'm'], ['4 h 20', 70, 'Revenir', 'Reprends les questions sautées avec un œil neuf. S\'il te manque un résultat, admets-le en l\'écrivant clairement, puis avance.', 'v'], ['5 h 30', 30, 'Relire', 'Vérifie que chaque question porte son numéro, que les résultats sont encadrés et qu\'aucune hypothèse ne manque. Numérote tes copies.', 'f']];
  poser(`<div class="haut-ch"><button class="retour" data-a="reculer" aria-label="Retour">←</button><div><h1>Tenir six heures</h1><small>Une méthode, à adapter à ton rythme</small></div></div>
    <section class="partie"><h2>Le fil des six heures</h2><p class="intro">Chacune des deux épreuves dure six heures, de 9 h à 15 h. Les heures ci-dessous sont comptées depuis le début de l'épreuve.</p><div class="frise">${plan.map(([, d, , , c]) => `<i style="flex:${d};background:${COUL[c]}"></i>`).join('')}</div>${plan.map(([t, , n, x, c]) => `<div class="phase"><span style="background:${COUL[c]}"></span><div><b>${t} · ${n}</b><p>${x}</p></div></div>`).join('')}</section>
    <section class="partie"><h2>Les cinq règles qui sauvent des points</h2><ol class="regles">
      <li><b>Vérifie les hypothèses de chaque théorème.</b> Nomme le théorème, vérifie chaque hypothèse sur ton objet, puis conclus. Écris une ligne par étape.</li>
      <li><b>Ne reste pas bloqué plus de dix minutes.</b> Laisse de la place sur ta copie, écris « En admettant le résultat de la question 3… » et avance.</li>
      <li><b>Sers-toi de l'énoncé.</b> Une question sert presque toujours à la suivante. Si tu bloques, relis les deux questions précédentes.</li>
      <li><b>N'essaie jamais de cacher un trou.</b> Il vaut mieux écrire « Je n'ai pas su justifier que… » qu'un argument faux, qui fait douter du reste.</li>
      <li><b>Présente chaque objet avant de l'utiliser.</b> Écris « Soit $x \\in E$ » ou « Soit $\\varepsilon > 0$ » : aucune lettre ne doit apparaître sans avoir été présentée.</li></ol></section>
    <section class="partie"><h2>Squelettes de rédaction</h2>
      <div class="bloc b-met"><b class="titre">Appliquer un théorème</b><p>« La fonction $f$ est continue sur le segment $[a, b]$ et dérivable sur $]a, b[$, car… D'après le théorème des accroissements finis, il existe $c \\in \\,]a, b[$ tel que… »</p></div>
      <div class="bloc b-met"><b class="titre">Récurrence</b><p>« Pour $n \\in \\mathbb N$, notons $\\mathcal P(n)$ la propriété : … Initialisation : $\\mathcal P(0)$ est vraie, car… Hérédité : soit $n \\in \\mathbb N$ tel que $\\mathcal P(n)$ soit vraie. Montrons que $\\mathcal P(n + 1)$ est vraie… Conclusion : par récurrence, $\\mathcal P(n)$ est vraie pour tout $n \\in \\mathbb N$. »</p></div>
      <div class="bloc b-met"><b class="titre">Analyse et synthèse</b><p>« Analyse : supposons qu'une telle décomposition existe. Alors nécessairement… Synthèse : réciproquement, posons… Vérifions que cette décomposition convient… »</p></div>
      <div class="bloc b-met"><b class="titre">Double inclusion, équivalence</b><p>Traite chaque sens dans un paragraphe séparé, annoncé par $\\Rightarrow$ et $\\Leftarrow$. Une chaîne d'équivalences n'est valable que si **chaque** étape en est une.</p></div></section>
    <section class="partie"><h2>La dernière semaine</h2><ul class="regles"><li>Ne commence plus aucun chapitre nouveau. Révise avec les cartes et le kit de survie, et fais une épreuve blanche.</li><li>Prépare ta convocation, ta pièce d'identité, une montre, des stylos et un repas. Vérifie sur la convocation l'heure, le lieu et le matériel autorisé.</li><li>En 2026, le sujet de la première épreuve interdisait la calculatrice et tout appareil électronique. Entraîne-toi donc à calculer à la main, et prends une montre qui ne soit pas connectée.</li><li>La veille, passe une heure au plus sur le kit de survie, puis repose-toi. Pour tenir six heures, le plus utile est d'avoir bien dormi.</li></ul></section>
    <button class="gros" data-a="kit">Réviser le kit de survie</button>`.replace(/\$([^$]+)\$/g, (m) => fmt(m)).replace('**chaque**', '<b>chaque</b>'));
}

/* ---------- Clics propres à ces écrans ---------- */
function clicEcrit(a, b) {
  const enPb = routeActuelle && JSON.parse(routeActuelle).v === 'probleme' ? problemeDe(JSON.parse(routeActuelle).id) : null;
  switch (a) {
    case 'ecrit': ecranEcrit(); return true;
    case 'strategie': ecranStrategie(); return true;
    case 'probleme': ecranProbleme(b.dataset.id); return true;
    case 'kit': lancerKit(); return true;
    case 'kit-dos': ecranKit(true); return true;
    case 'kit-note': noterKit(b.dataset.r === '1'); return true;
    case 'blanc': ecranBlanc(b.dataset.id); return true;
    case 'blanc-go': etat.pb[b.dataset.id] = { q: {}, debut: Date.now() }; sauver(); ecranBlanc(b.dataset.id); return true;
    case 'blanc-rendre': if (confirm('Rendre la copie ? Les corrigés deviendront accessibles.')) { etat.pb[b.dataset.id].rendu = aujourdhui(); etat.xp += 60; marquerJour(); surProgres(); ecranBlanc(b.dataset.id); } return true;
    case 'blanc-refaire': if (confirm('Repartir de zéro sur cette épreuve ?')) { delete etat.pb[b.dataset.id]; sauver(); ecranBlanc(b.dataset.id); } return true;
  }
  if (!enPb) return false;
  const i = Number(b.dataset.q), s = suiviPb(enPb.id), redessiner = () => { document.getElementById('pb-' + i).innerHTML = questionPb(enPb, i); majPb(enPb); };
  switch (a) {
    case 'indice': s.q[i] = s.q[i] || {}; s.q[i].ind = (s.q[i].ind || 0) + 1; sauver(); redessiner(); return true;
    case 'corrige': s.q[i] = s.q[i] || {}; s.q[i].vu = 1; s.q[i].c = s.q[i].c || []; etat.xp += 5; marquerJour(); sauver(); redessiner(); return true;
    case 'critere': { const c = s.q[i].c, k = Number(b.dataset.k); c[k] = c[k] ? 0 : 1; if (c[k]) vibrer(15); sauver(); redessiner(); return true; }
    case 'fini-pb': s.fini = aujourdhui(); etat.xp += 30; confettis(); surProgres(); majPb(enPb); return true;
  }
  return false;
}
