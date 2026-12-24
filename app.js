'use strict';
/* Agrégatix : moteur des cartes et des cours. Aucune dépendance hormis KaTeX (vendor/).
   Les autres fichiers : labo.js et labos.js (animations), accueil.js (mission du jour, parcours, bilan),
   ecrit.js (problèmes à rédiger, kit de survie, stratégie). Tous partagent la même portée globale. */

const CLE = 'agregatix.v1';
const TAILLE_SESSION = 10;
const INTERVALLES = [0, 1, 3, 7, 16, 35];          // jours avant de revoir, par boîte
const BOITE_MAX = INTERVALLES.length - 1;
const MODES = { vf: 'Vrai ou faux ?', qcm: 'Le bon énoncé', erreur: "Traque à l'erreur", piste: 'Par où partir ?', cours: 'Rappel de cours' };
const FREQ = { 3: 'Très fréquent', 2: 'Régulier', 1: 'Occasionnel' };   // présence du chapitre aux écrits (index.json, champ poids)
const TIRAGE = { 3: 6, 2: 3, 1: 0.2 };              // chances relatives d'une carte neuve en session du jour
const MEMOIRE = 8;                                  // dernières réponses retenues par chapitre
const ECHECS_ALERTE = 3;                            // échecs parmi elles à partir desquels les rappels de cours passent devant
const RAPPELS_MAX = 3;                              // rappels prioritaires par session
const TITRES = ['Bizuth', 'Candidat', 'Préparationnaire', 'Admissible', 'Admis', 'Agrégé', 'Major'];
/* Maîtrise (0-1) à atteindre pour chaque titre : le niveau suit ce que tu sais vraiment, pas le temps passé. */
const SEUILS = [0, 0.05, 0.15, 0.35, 0.55, 0.75, 0.90];
const CLE_SESSION = 'agregatix.session.v1';

const $app = document.getElementById('app');
const $voile = document.getElementById('voile');
const $feuille = document.getElementById('feuille');

let programme = null;          // data/index.json
let cartes = [];               // toutes les cartes
let parChapitre = {};          // id chapitre -> cartes
let chapitres = {};            // id chapitre -> chapitre (avec couleur du domaine)
let etat = charger();
let session = null;

/* ---------- Utilitaires ---------- */
const aujourdhui = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
const echapper = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const melanger = t => { const a = t.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const vibrer = motif => { try { navigator.vibrate && navigator.vibrate(motif); } catch (e) { /* sans vibreur */ } };

/* Texte de carte -> HTML : $...$ et $$...$$ rendus par KaTeX, **gras**, retours à la ligne. */
/* Code : ```bloc``` (police fixe, indentation conservée) et `en ligne`. Ni LaTeX ni gras à l'intérieur. */
const CODE = /(```\n?[\s\S]+?```|`[^`\n]+`)/g;
function fmt(texte) {
  return String(texte).split(CODE).map(bout => {
    if (bout.startsWith('```')) return `<pre class="code">${echapper(bout.slice(3, -3).replace(/^\n|\n$/g, ''))}</pre>`;
    if (bout.startsWith('`') && bout.length > 2) return `<code>${echapper(bout.slice(1, -1))}</code>`;
    return fmtTexte(bout);
  }).join('');
}
function fmtTexte(texte) {
  // Les formules sont mises de côté pendant le traitement du gras, qui peut ainsi en contenir.
  const formules = [];
  const t = texte.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map(bout => {
    if (!bout.startsWith('$') || bout.length < 3) return echapper(bout);
    const affiche = bout.startsWith('$$');
    let h;
    try { h = katex.renderToString(affiche ? bout.slice(2, -2) : bout.slice(1, -1), { displayMode: affiche, throwOnError: false }); }
    catch (e) { h = echapper(bout); }
    if (!affiche && bout.length <= 20) h = `<span class="insec">${h}</span>`;      // une formule courte ne se coupe pas en fin de ligne
    return `\u0001${formules.push(h) - 1}\u0001`;
  }).join('');
  return t.replace(/ (?=[:;?!»])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>').replace(/\u0001(\d+)\u0001/g, (_, i) => formules[i]);
}

/* ---------- Figures ----------
   Une carte peut porter un champ "figure" : { x: [min, max], y: [min, max], el: [...] }, dessiné en SVG dans un repère
   orthonormé (ou de hauteur h × largeur si "h" est donné). Le format des éléments est décrit dans tools/GUIDE_CARTES.md. */
let numFigure = 0;
const expr = (e, v) => new Function(v, 'with (Math) { return (' + e + '); }');
function figure(f) {
  const L = 300, [x0, x1] = f.x, [y0, y1] = f.y;
  const H = Math.round(L * (f.h || (y1 - y0) / (x1 - x0)));
  const X = x => (x - x0) / (x1 - x0) * L, Y = y => H - (y - y0) / (y1 - y0) * H;
  const n = v => Math.round(v * 10) / 10;
  const P = p => `${n(X(p[0]))},${n(Y(p[1]))}`;
  const marge = 3 * (y1 - y0);
  const trace = pts => {                               // ligne brisée, coupée là où la courbe sort franchement du cadre
    let d = '', leve = true;
    for (const p of pts) {
      if (!isFinite(p[0]) || !isFinite(p[1]) || p[1] > y1 + marge || p[1] < y0 - marge) { leve = true; continue; }
      d += (leve ? 'M' : 'L') + P(p); leve = false;
    }
    return d;
  };
  const pas = (de, a, g) => Array.from({ length: 241 }, (_, i) => g(de + (a - de) * i / 240));
  const cls = (e, base) => `class="${base} c-${e.c || 'a'}${e.tirets ? ' tirets' : ''}"`;
  const ancre = { n: [0, -8, 'middle'], s: [0, 16, 'middle'], e: [8, 4, 'start'], o: [-8, 4, 'end'],
    ne: [6, -6, 'start'], no: [-6, -6, 'end'], se: [6, 14, 'start'], so: [-6, 14, 'end'] };
  const texte = (p, s, pos) => { const [dx, dy, a] = ancre[pos || 'ne']; return `<text x="${n(X(p[0]) + dx)}" y="${n(Y(p[1]) + dy)}" text-anchor="${a}">${echapper(String(s))}</text>`; };
  let fond = '', devant = '';
  if (f.axes !== false) {
    const axeX = y0 < 0 && y1 > 0, axeY = x0 < 0 && x1 > 0;
    if (axeX) fond += `<path class="axe" d="M0,${n(Y(0))}H${L}"/><path class="pointe" d="M${L},${n(Y(0))}l-7,-3.5v7z"/>`;
    if (axeY) fond += `<path class="axe" d="M${n(X(0))},${H}V0"/><path class="pointe" d="M${n(X(0))},0l-3.5,7h7z"/>`;
    if (x1 - x0 <= 14 && y1 - y0 <= 14) {
      for (let k = Math.ceil(x0); k <= x1; k++) if (k && axeX && X(k) < L - 8) fond += `<path class="axe" d="M${n(X(k))},${n(Y(0) - 3)}v6"/>`;
      for (let k = Math.ceil(y0); k <= y1; k++) if (k && axeY && Y(k) > 8) fond += `<path class="axe" d="M${n(X(0) - 3)},${n(Y(k))}h6"/>`;
      if (f.unites !== false && axeX && axeY && x1 > 1 && y1 > 1) fond += `<text class="unite" x="${n(X(1))}" y="${n(Y(0) + 14)}" text-anchor="middle">1</text><text class="unite" x="${n(X(0) - 6)}" y="${n(Y(1) + 4)}" text-anchor="end">1</text>`;
    }
  }
  for (const e of f.el || []) {
    if (e.t === 'f') { const g = expr(e.e, 'x'); fond += `<path ${cls(e, 'trait')} d="${trace(pas(e.de ?? x0, e.a ?? x1, x => [x, g(x)]))}"/>`; }
    else if (e.t === 'param') { const gx = expr(e.x, 't'), gy = expr(e.y, 't'); fond += `<path ${cls(e, 'trait')} d="${trace(pas(e.de, e.a, t => [gx(t), gy(t)]))}"/>`; }
    else if (e.t === 'polaire') { const g = expr(e.r, 't'); fond += `<path ${cls(e, 'trait')} d="${trace(pas(e.de, e.a, t => [g(t) * Math.cos(t), g(t) * Math.sin(t)]))}"/>`; }
    else if (e.t === 'zone') {
      const haut = expr(e.e, 'x'), bas = expr(e.e2 || '0', 'x'), de = e.de ?? x0, a = e.a ?? x1;
      const bord = pas(de, a, x => [x, haut(x)]).concat(pas(a, de, x => [x, bas(x)]));
      fond += `<polygon ${cls(e, 'zone')} points="${bord.map(P).join(' ')}"/>`;
    }
    else if (e.t === 'poly') fond += `<polygon ${cls(e, e.plein ? 'zone bord' : 'trait')} points="${e.pts.map(P).join(' ')}"/>`;
    else if (e.t === 'cercle') fond += `<ellipse ${cls(e, e.plein ? 'zone bord' : 'trait')} cx="${n(X(e.o[0]))}" cy="${n(Y(e.o[1]))}" rx="${n(e.r * L / (x1 - x0))}" ry="${n(e.r * H / (y1 - y0))}"/>`;
    else if (e.t === 'seg' || e.t === 'droite') {
      let a = e.a, b = e.b;
      if (e.t === 'droite') { const k = 50 * (x1 - x0 + y1 - y0) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1), u = [(b[0] - a[0]) * k, (b[1] - a[1]) * k]; b = [a[0] + u[0], a[1] + u[1]]; a = [a[0] - u[0], a[1] - u[1]]; }
      fond += `<path ${cls(e, 'trait')} d="M${P(a)}L${P(b)}"/>`;
      if (e.fleche) {
        const ax = X(a[0]), ay = Y(a[1]), bx = X(b[0]), by = Y(b[1]), l = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / l, uy = (by - ay) / l;
        fond += `<polygon ${cls(e, 'plein')} points="${n(bx)},${n(by)} ${n(bx - 9 * ux + 4 * uy)},${n(by - 9 * uy - 4 * ux)} ${n(bx - 9 * ux - 4 * uy)},${n(by - 9 * uy + 4 * ux)}"/>`;
      }
    }
    else if (e.t === 'pt') devant += `<circle ${cls(e, 'plein')} cx="${n(X(e.p[0]))}" cy="${n(Y(e.p[1]))}" r="3.2"/>` + (e.n ? texte(e.p, e.n, e.pos) : '');
    else if (e.t === 'txt') devant += texte(e.p, e.s, e.pos || 'n');
  }
  const id = 'cadre' + (++numFigure);
  return `<figure class="figure"><svg viewBox="0 0 ${L} ${H}" role="img" aria-label="${echapper(f.legende || 'Figure')}">
    <clipPath id="${id}"><rect width="${L}" height="${H}"/></clipPath><g clip-path="url(#${id})">${fond}${devant}</g></svg>
    ${f.legende ? `<figcaption>${fmt(f.legende)}</figcaption>` : ''}</figure>`;
}

/* ---------- Sauvegarde ---------- */
function charger() {
  const vide = { xp: 0, serie: 0, dernierJour: null, cartes: {}, signalements: [], chap: {}, tri: 'priorite', parcours: {},
    labo: {}, pb: {}, kit: {}, temps: {}, reglages: {}, mission: null };
  try { return Object.assign(vide, JSON.parse(localStorage.getItem(CLE)) || {}); }
  catch (e) { return vide; }
}
/* Avant la première écriture de la nouvelle version, on garde une copie de l'ancienne progression. */
function garderCopie() {
  if (etat.v2) return;
  try {
    const ancien = localStorage.getItem(CLE);
    if (ancien && !localStorage.getItem(CLE + '.avant-refonte')) localStorage.setItem(CLE + '.avant-refonte', ancien);
    if (ancien && Object.keys(etat.cartes).length + Object.keys(etat.parcours).length) etat.accueilRefonte = true;
  } catch (e) { /* stockage indisponible */ }
  etat.v2 = 1; etat.tri = 'priorite'; sauver();
}
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { /* stockage indisponible */ } }

/* Session en cours : gardée à part pour qu'on la retrouve si l'appli est rechargée ou fermée par le système. */
function sauverSession() {
  try {
    if (!session) { localStorage.removeItem(CLE_SESSION); return; }
    const v = session.vue;
    localStorage.setItem(CLE_SESSION, JSON.stringify({
      file: session.file.map(c => c.id), i: session.i, total: session.total, faits: session.faits, bons: session.bons,
      xp: session.xp, combo: session.combo, libre: session.libre, ch: session.ch, revues: [...session.revues], rappels: [...session.rappels], echecs: session.echecs,
      vue: v && { id: v.carte.id, repondu: v.repondu, choisi: v.choisi, ordre: v.ordre, revue: v.revue, verdict: v.verdict }
    }));
  } catch (e) { /* stockage indisponible */ }
}
function reprendreSession() {
  try {
    const o = JSON.parse(localStorage.getItem(CLE_SESSION));
    if (!o || !o.vue) return false;
    const parId = Object.fromEntries(cartes.map(c => [c.id, c]));
    const file = o.file.map(id => parId[id]);
    if (file.some(c => !c) || !file[o.i] || file[o.i].id !== o.vue.id) return false;
    session = { file, i: o.i, total: o.total, faits: o.faits, bons: o.bons, xp: o.xp, combo: o.combo, libre: o.libre, ch: o.ch || null, revues: new Set(o.revues), vue: null, rappels: new Set(o.rappels || []), echecs: o.echecs || {} };
    session.vue = { carte: file[o.i], repondu: o.vue.repondu, choisi: o.vue.choisi, ordre: o.vue.ordre, revue: o.vue.revue, verdict: o.vue.verdict };
    noterRoute({ v: 'session' }); dessiner();
    return true;
  } catch (e) { session = null; return false; }
}

/* ---------- Progression ---------- */
const suivi = id => etat.cartes[id];
/* Avant l'écrit, une carte ne disparaît jamais plus longtemps que la moitié du temps restant : elle repasse au moins une fois. */
const plafonner = (depuis, intervalle) => { const reste = jourEcrit() - depuis; return reste > 1 ? Math.min(intervalle, Math.max(1, Math.floor(reste / 2))) : intervalle; };
const echeance = s => { const vu = s.v ?? s.d - INTERVALLES[s.b]; return s.d >= jourEcrit() && vu < jourEcrit() ? vu + plafonner(vu, s.d - vu) : s.d; };
const estDue = c => { const s = suivi(c.id); return s && echeance(s) <= aujourdhui(); };
const estNeuve = c => !suivi(c.id);
function maitrise(liste) {
  if (!liste.length) return 0;
  return liste.reduce((t, c) => t + (suivi(c.id) ? suivi(c.id).b : 0), 0) / (BOITE_MAX * liste.length);
}
function niveau(m) {
  let n = 0;
  while (n + 1 < SEUILS.length && m >= SEUILS[n + 1]) n++;
  return { n: n + 1, titre: TITRES[n], bas: SEUILS[n], haut: n + 1 < SEUILS.length ? SEUILS[n + 1] : 1 };
}
function noter(carte, verdict) {
  const j = aujourdhui();
  const s = suivi(carte.id) || { b: 0, d: j, n: 0 };
  if (verdict === 'bon') s.b = Math.min(BOITE_MAX, s.b + 1);
  else if (verdict === 'faux') s.b = Math.max(0, Math.min(s.b - 2, 1));
  s.d = j + (verdict === 'bon' ? plafonner(j, INTERVALLES[s.b]) : 1);
  s.n++;
  s.v = j;                                          // dernier jour où la carte a été vue
  etat.cartes[carte.id] = s;
}
/* Mémoire courte par chapitre : 1 = réussi, 0 = raté. Les rappels de cours n'y comptent pas. */
function retenir(carte, verdict) {
  if (carte.type === 'cours') return;
  etat.chap[carte.ch] = (etat.chap[carte.ch] || []).concat(verdict === 'faux' ? 0 : 1).slice(-MEMOIRE);
}
const enDifficulte = ch => (etat.chap[ch] || []).filter(x => !x).length >= ECHECS_ALERTE;
const estCours = c => c.type === 'cours';
const vueAujourdhui = c => { const s = suivi(c.id); return s && s.v === aujourdhui(); };
const rang = c => suivi(c.id) ? suivi(c.id).b : -1;
/* Rappels de cours des chapitres où ça coince, pas déjà vus aujourd'hui : les moins bien sus d'abord. */
function rappelsPrioritaires(liste) {
  const parCh = {};
  for (const c of liste) if (estCours(c) && enDifficulte(c.ch) && !vueAujourdhui(c)) (parCh[c.ch] = parCh[c.ch] || []).push(c);
  const lots = Object.values(parCh).map(l => l.sort((a, b) => rang(a) - rang(b)).slice(0, 2));
  lots.sort((a, b) => (chapitres[b[0].ch].poids || 1) - (chapitres[a[0].ch].poids || 1));
  return lots.flat().slice(0, RAPPELS_MAX);
}
function marquerJour() {
  const j = aujourdhui();
  if (etat.dernierJour === j) return;
  etat.serie = etat.dernierJour === j - 1 ? etat.serie + 1 : 1;
  etat.dernierJour = j;
}

/* ---------- Construction d'une session ---------- */
function composer(liste, pondere) {
  const rappels = rappelsPrioritaires(liste);
  const reste = liste.filter(c => !rappels.includes(c));
  const place = TAILLE_SESSION - rappels.length;
  const dues = melanger(reste.filter(estDue)).sort((a, b) => suivi(a.id).d - suivi(b.id).d);
  // Session du jour : les cartes neuves des chapitres fréquents aux écrits sortent plus souvent.
  // et celles des chapitres déjà ouverts (cours commencé ou cartes vues) passent devant.
  const ouvert = {};
  if (pondere) for (const id in chapitres) ouvert[id] = niveauxFaits(chapitres[id]) > 0 || (parChapitre[id] || []).some(c => suivi(c.id)) ? 4 : 1;
  const cle = c => pondere ? Math.random() ** (1 / (TIRAGE[chapitres[c.ch].poids || 1] * ouvert[c.ch])) : Math.random();
  const neuves = reste.filter(estNeuve).map(c => [cle(c), c]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  let choix = dues.slice(0, place);
  choix = choix.concat(neuves.slice(0, place - choix.length));
  let libre = false;
  if (!choix.length && !rappels.length) { libre = true; choix = melanger(liste).slice(0, TAILLE_SESSION); }
  return { file: rappels.concat(melanger(choix)), libre, rappels: new Set(rappels.map(c => c.id)) };
}
function lancer(idChapitre, seulementCours) {
  const liste = idChapitre ? (parChapitre[idChapitre] || []) : cartes;
  if (!liste.length) return;
  let { file, libre, rappels } = composer(liste, !idChapitre);
  if (seulementCours) { file = liste.filter(estCours); libre = false; rappels = new Set(); if (!file.length) return; }
  session = { file, i: 0, total: file.length, faits: 0, bons: 0, xp: 0, combo: 0, libre, revues: new Set(), vue: null, rappels, echecs: {}, ch: idChapitre || null };
  afficherCarte();
}

/* ---------- Tuile de chapitre ---------- */
const pips = p => `<span class="pips p${p || 1}" aria-hidden="true"><i></i><i></i><i></i></span>`;
function tuile(ch) {
  const liste = parChapitre[ch.id] || [];
  if (!liste.length) return `<div class="tuile vide"><div class="txt"><b>${ch.nom}</b><small>§ ${ch.ref} · bientôt</small></div></div>`;
  const m = Math.round(100 * maitrise(liste));
  const aRevoir = liste.filter(estDue).length;
  const dur = enDifficulte(ch.id);
  const cours = ch.parcours ? `<small class="cours-pc">📘 Cours ${niveauxFaits(ch)}/${ch.parcours} niveaux</small>` : '';
  return `<div class="tuile" style="--c:${ch.couleur}">
    <button class="corps" data-a="chapitre" data-ch="${ch.id}">
      <div class="txt"><b>${ch.nom}${aRevoir ? `<span class="pastille">${aRevoir}</span>` : ''}</b>
      <small>§ ${ch.ref} · ${liste.length} cartes</small>
      <small class="freq">${pips(ch.poids)} ${FREQ[ch.poids || 1]} aux écrits${dur ? ' · <em>à retravailler</em>' : ''}</small>
      ${cours}
      <div class="barre"><i style="width:${m}%"></i></div></div>
      <span class="pc">${m} %</span></button></div>`;
}

/* ---------- Partie 1 : le cours en niveaux ----------
   data/parcours/<chapitre>.json : { intro, niveaux: [{ id, titre, objectif, etapes: [{ titre, blocs, quiz }] }] }.
   Progression dans etat.parcours[id du niveau] = { q: { "étape-question": { ok, c } }, e: meilleur nombre d'étoiles }. */
const parcours = {};                                  // id chapitre -> contenu, chargé à la première ouverture
let lecon = null;                                     // niveau affiché : { ch, k, ordres }
async function chargerParcours(ch) {
  if (!parcours[ch]) parcours[ch] = await (await fetch(`data/parcours/${ch}.json`)).json();
  return parcours[ch];
}
const suiviNiveau = id => etat.parcours[id] || (etat.parcours[id] = { q: {} });
const nbQuestions = niv => niv.etapes.reduce((t, e) => t + e.quiz.length, 0);
const niveauxFaits = ch => Array.from({ length: ch.parcours || 0 }, (_, i) => etat.parcours[`${ch.id}-n${i + 1}`]).filter(s => s && s.e).length;
const etoiles = (e, total = 3) => `<span class="etoiles" aria-label="${e} étoile${e > 1 ? 's' : ''} sur ${total}">${'★'.repeat(e)}<i>${'★'.repeat(total - e)}</i></span>`;
const ETIQUETTES = { def: 'Définition', thm: 'À retenir', ex: 'Exemple', att: 'Piège', met: 'Méthode' };

/* Étapes numérotées écrites à la suite (« 1. … 2. … 3. … ») : renvoie [introduction, étapes], ou null. Les formules sont protégées. */
function etapesNumerotees(l) {
  const f = [], m = l.replace(/\$[^$]+\$/g, x => `\u0002${f.push(x) - 1}\u0002`), pos = [];
  for (let n = 1, de = 0; ; n++) {
    const r = new RegExp(`(^|\\s)${n}\\. (?=\\S)`, 'g'); r.lastIndex = de; const x = r.exec(m);
    if (!x) break; pos.push([x.index, x.index + x[0].length]); de = x.index + x[0].length;
  }
  if (pos.length < 2) return null;
  const rendre = x => x.replace(/\u0002(\d+)\u0002/g, (_, i) => f[i]).trim();
  return [rendre(m.slice(0, pos[0][0])), pos.map((p, i) => rendre(m.slice(p[1], i + 1 < pos.length ? pos[i + 1][0] : undefined)))];
}
/* Texte de cours : ligne vide = nouveau paragraphe, lignes « - » = liste, « 1. … 2. … » = étapes numérotées. */
function fmtLecon(t) {
  const out = []; let para = [], liste = [];
  const fermerPara = () => { if (para.length) out.push(`<p>${fmt(para.join(' '))}</p>`); para = []; };
  const fermerListe = () => { if (liste.length) out.push(`<ul>${liste.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>`); liste = []; };
  for (const brut of String(t).split('\n')) {
    const l = brut.trim(), num = l.startsWith('- ') ? null : etapesNumerotees(l);
    if (num) { fermerListe(); if (num[0]) para.push(num[0]); fermerPara(); out.push(`<ol>${num[1].map(x => `<li>${fmt(x)}</li>`).join('')}</ol>`); }
    else if (!l) { fermerPara(); fermerListe(); }
    else if (l.startsWith('- ')) { fermerPara(); liste.push(l.slice(2)); }
    else { fermerListe(); para.push(l); }
  }
  fermerPara(); fermerListe();
  return out.join('');
}
/* Chapitres volontairement sans cours : dire pourquoi, et ce qu'il faut faire à la place. */
const A_LA_PLACE = {
  'theoremes-limites': 'La loi des grands nombres et le théorème central limite, qui en sont le cœur, sont expliqués dans le niveau 3 du chapitre « Probabilités et variables aléatoires ».',
  'algorithmique': 'Le programme n\'exige aucun développement théorique. Il suffit de savoir écrire une boucle, une condition et une fonction récursive.',
  'coniques': 'Retiens surtout qu\'une conique se reconnaît en réduisant une forme quadratique, ce qui se travaille dans le chapitre « Formes quadratiques, espaces euclidiens ».',
  'courbes': 'Retiens surtout comment étudier et tracer une courbe paramétrée.',
  'integrales-multiples': 'Retiens le théorème de Fubini et le passage en coordonnées polaires, résumés dans les rappels express.',
  'analyse-numerique': 'Les suites récurrentes se travaillent dans le chapitre « Réels et suites », et la méthode de Newton dans l\'animation ci-dessous.'
};
function sansCours(ch) {
  const n = ch.sujets || 0, total = programme.ecrits.sujetsLus;
  return `<div class="bloc b-met"><span class="etq">À laisser de côté pour l'instant</span>
    <p>Ce chapitre n'a pas de cours dans l'appli, et c'est un choix. D'après une estimation par mots-clés, ${n ? `il ne compte vraiment que dans ${n === 1 ? 'un seul' : n} des ${total} sujets étudiés` : `il ne compte vraiment dans aucun des ${total} sujets étudiés`} : d'ici aux écrits, ton temps te rapportera davantage ailleurs.</p>
    <p>${A_LA_PLACE[ch.id] || ''} S'il te reste une demi-heure, lis les rappels express de la partie 2.</p></div>`.replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»');
}

function bloc(b) {
  if (b.k === 'fig') return figure(b.figure);
  if (b.k === 'labo') return htmlLabo(b.id, true);
  if (b.k === 'p') return `<div class="b-p">${fmtLecon(b.t)}</div>`;
  return `<div class="bloc b-${b.k}"><span class="etq">${ETIQUETTES[b.k]}</span>${b.titre ? `<b class="titre">${fmt(b.titre)}</b>` : ''}${fmtLecon(b.t)}</div>`;
}

async function ecranChapitre(id) {
  noterRoute({ v: 'chapitre', id });
  session = null; lecon = null;
  const ch = chapitres[id], liste = parChapitre[id] || [];
  const p = ch.parcours ? await chargerParcours(id) : null;
  if (routeActuelle !== JSON.stringify({ v: 'chapitre', id })) return;   // on a changé d'écran pendant le chargement
  const m = Math.round(100 * maitrise(liste)), dues = liste.filter(estDue).length, neuves = liste.filter(estNeuve).length;
  let h = `<div class="haut-ch"><button class="retour" data-a="reculer" aria-label="Retour">←</button>
    <div><h1>${ch.nom}</h1><small>§ ${ch.ref} · ${pips(ch.poids)} ${FREQ[ch.poids || 1]} aux écrits</small></div></div>`;
  h += `<section class="partie"><h2><span>Partie 1</span> Reprendre le cours</h2>`;
  if (p) {
    const faits = niveauxFaits(ch);
    const prochain = p.niveaux.findIndex(n => !(etat.parcours[n.id] && etat.parcours[n.id].e));
    h += `<p class="intro">${fmt(p.intro)}</p>
      <div class="ligne-pc"><span>${faits}/${p.niveaux.length} niveaux terminés</span></div>
      <div class="barre"><i style="width:${100 * faits / p.niveaux.length}%"></i></div>
      <ol class="niveaux">${p.niveaux.map((n, k) => {
        const s = etat.parcours[n.id], rep = s ? Object.keys(s.q).length : 0, tot = nbQuestions(n);
        const etat_ = s && s.e ? etoiles(s.e) : rep ? `<span class="encours">${rep}/${tot}</span>` : `<span class="encours">${tot} questions</span>`;
        return `<li><button class="niv${k === prochain ? ' prochain' : ''}${s && s.e ? ' fait' : ''}" data-a="niveau" data-ch="${id}" data-k="${k}">
          <span class="rond">${s && s.e ? '✓' : k + 1}</span>
          <span class="txt"><b>${fmt(n.titre)}</b><small>${fmt(n.objectif)}</small></span>${etat_}</button></li>`;
      }).join('')}</ol>`;
  } else h += sansCours(ch);
  h += `</section><section class="partie"><h2><span>Partie 2</span> S'entraîner sur les questions d'écrit</h2>
    <p class="intro">Vrai ou faux, bon énoncé, traque à l'erreur et « par où partir ? », avec répétition espacée.${enDifficulte(id) && p ? ' <b>Plusieurs erreurs récentes ici : un détour par la partie 1 peut aider.</b>' : ''}</p>
    <div class="ligne-pc"><span>Maîtrise ${m} %</span><span>${dues} à revoir · ${neuves} nouvelles</span></div>
    <div class="barre"><i style="width:${m}%"></i></div>
    <button class="gros" data-a="lancer" data-ch="${id}">Lancer une session</button>
    ${liste.some(estCours) ? `<button class="gros calme" data-a="rappels" data-ch="${id}">📖 Rappels express</button>` : ''}</section>`;
  const labs = labosDe(id), pbs = problemesDe(id);
  if (labs.length || pbs.length) h += `<section class="partie"><h2><span>Aller plus loin</span> Voir et rédiger</h2><div class="liste">${labs.map(ligneLabo).join('')}${pbs.map(ligneProbleme).join('')}</div></section>`;
  poser(h);
}

async function ecranNiveau(id, k) {
  noterRoute({ v: 'niveau', id, k });
  const p = await chargerParcours(id), niv = p.niveaux[k];
  if (routeActuelle !== JSON.stringify({ v: 'niveau', id, k })) return;
  lecon = { ch: id, k, ordres: {} };
  const tot = nbQuestions(niv);
  let h = `<div class="haut-ch collant"><button class="retour" data-a="reculer" aria-label="Retour">←</button>
    <div class="avance"><small>${chapitres[id].nom} · niveau ${k + 1}/${p.niveaux.length}</small>
    <div class="barre"><i id="avance" style="width:0"></i></div></div><span class="compte" id="compte"></span></div>
    <h1 class="titre-niv">${fmt(niv.titre)}</h1><p class="objectif"><b>Objectif.</b> ${fmt(niv.objectif)}</p>
    <nav class="sommaire">${niv.etapes.map((e, j) => `<button data-a="relire" data-e="${j}">${j + 1}. ${fmt(e.titre)}</button>`).join('')}</nav>`;
  niv.etapes.forEach((e, j) => {
    h += `<section class="etape" id="etape-${j}"><h2><span>${j + 1}</span><b>${fmt(e.titre)}</b></h2>${e.blocs.map(bloc).join('')}
      <div class="quiz"><h3>Vérifie que c'est clair</h3>${e.quiz.map((q, m) => question(niv, j, m)).join('')}</div></section>`;
  });
  h += `<div id="bilan"></div>`;
  poser(h);
  majAvance(niv, tot); animerLabos($app);
}
function question(niv, j, m) {
  const q = niv.etapes[j].quiz[m], cle = `${j}-${m}`, st = suiviNiveau(niv.id).q[cle];
  let h = `<div class="qq${st ? (st.ok ? ' ok' : ' ko') : ''}" id="q-${cle}"><div class="q-enonce">${fmt(q.enonce)}</div>`;
  if (q.type === 'vf') {
    if (!st) h += `<div class="vf petit"><button class="v" data-a="q-vf" data-q="${cle}" data-r="1">Vrai</button><button class="f" data-a="q-vf" data-q="${cle}" data-r="0">Faux</button></div>`;
    else h += `<div class="vf petit fige"><span class="${q.reponse ? 'bon' : st.c === 1 ? 'faux' : ''}">Vrai</span><span class="${!q.reponse ? 'bon' : st.c === 0 ? 'faux' : ''}">Faux</span></div>`;
  } else {
    const ordre = lecon.ordres[cle] || (lecon.ordres[cle] = melanger(q.choix.map((_, i) => i)));
    for (const i of ordre) {
      const cl = !st ? '' : i === q.bonne ? ' bon' : i === st.c ? ' faux' : ' eteint';
      h += `<div class="choix${cl}"><button class="corps" data-a="q-choix" data-q="${cle}" data-k="${i}"${st ? ' disabled' : ''}>${fmt(q.choix[i])}</button></div>`;
    }
  }
  if (st) h += `<div class="q-expl"><b>${st.ok ? 'Exact.' : 'Pas tout à fait.'}</b> ${fmt(q.explication)}
    ${st.ok ? '' : `<button class="relire" data-a="relire" data-e="${j}">↑ Relire « ${fmt(niv.etapes[j].titre)} »</button>`}</div>`;
  return h + '</div>';
}
function majAvance(niv, tot) {
  const s = suiviNiveau(niv.id), rep = Object.keys(s.q).length;
  document.getElementById('avance').style.width = `${100 * rep / tot}%`;
  document.getElementById('compte').textContent = `${rep}/${tot}`;
  if (rep < tot) return;
  const bons = Object.values(s.q).filter(x => x.ok).length;
  const e = bons === tot ? 3 : bons >= 0.7 * tot ? 2 : 1;
  const p = parcours[lecon.ch], suivant = lecon.k + 1 < p.niveaux.length;
  document.getElementById('bilan').innerHTML = `<div class="bilan"><div class="grand">${etoiles(e)}</div>
    <h2>${e === 3 ? 'Sans faute !' : e === 2 ? 'Niveau validé' : 'Niveau terminé'}</h2>
    <p>${bons}/${tot} réponses justes du premier coup.${e < 3 ? ' Relis les passages des questions ratées, puis refais le quiz quand tu veux.' : ''}</p>
    ${boutonSuite()}
    ${suivant ? `<button class="gros calme" data-a="niveau" data-ch="${lecon.ch}" data-k="${lecon.k + 1}">Niveau suivant du chapitre</button>` : ''}
    <button class="gros calme" data-a="chapitre" data-ch="${lecon.ch}">Retour au chapitre</button>
    <button class="gros calme" data-a="refaire">Refaire le quiz de ce niveau</button></div>`;
}
function repondreQuiz(cle, choix) {
  const niv = parcours[lecon.ch].niveaux[lecon.k], s = suiviNiveau(niv.id);
  if (s.q[cle]) return;
  const [j, m] = cle.split('-').map(Number), q = niv.etapes[j].quiz[m];
  const ok = q.type === 'vf' ? (choix === 1) === q.reponse : choix === q.bonne;
  s.q[cle] = { ok, c: choix };
  const tot = nbQuestions(niv), fini = Object.keys(s.q).length === tot;
  if (ok) { etat.xp += s.e ? 2 : 5; vibrer(20); } else vibrer([40, 60, 40]);
  if (fini) {
    const bons = Object.values(s.q).filter(x => x.ok).length;
    const e = bons === tot ? 3 : bons >= 0.7 * tot ? 2 : 1;
    if (!s.e) etat.xp += 20;
    s.e = Math.max(s.e || 0, e);
    if (e === 3) confettis();
    surProgres();
  }
  marquerJour(); sauver();
  const ancien = document.getElementById('q-' + cle);
  ancien.outerHTML = question(niv, j, m);
  majAvance(niv, tot);
  if (fini) document.getElementById('bilan').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- Écran de carte ---------- */
function afficherCarte() {
  const s = session;
  if (s.i >= s.file.length) return fin();
  const c = s.file[s.i];
  const v = s.vue = { carte: c, repondu: false, choisi: null, ordre: null, revue: s.revues.has(c.id) };
  if (c.type === 'qcm' || c.type === 'piste' || c.type === 'cours') v.ordre = melanger(c.choix.map((_, k) => k));
  if (c.type === 'erreur') v.ordre = c.lignes.map((_, k) => k);
  noterRoute({ v: 'session' });
  sauverSession(); dessiner();
  window.scrollTo(0, 0);
}

function dessiner() {
  const s = session, v = s.vue, c = v.carte;
  const revue = v.revue;
  let verdict = '';
  if (v.repondu) {
    const titres = { bon: ['Exact !', 'Bien vu !', 'Oui !'], possible: ['Ça se défend'], faux: ['Raté', 'Pas tout à fait', 'Aïe'] }[v.verdict];
    const reponse = c.type === 'vf' ? `<b>${c.reponse ? 'Vrai' : 'Faux'}.</b> ` : '';
    verdict = `<div class="verdict ${v.verdict}"><h3>${titres[s.faits % titres.length]}</h3>${c.explication ? `<p>${reponse}${fmt(c.explication)}</p>` : ''}</div>`;
  }
  let h = `
    <div class="haut"><button class="fermer" data-a="quitter" aria-label="Quitter">✕</button>
      <div class="barre"><i style="width:${100 * s.faits / s.total}%"></i></div>
      <span class="combo">${s.combo >= 2 ? '×' + s.combo : ''}</span></div>
    <span class="mode">${MODES[c.type]}</span>${revue ? '<span class="mode revoir">À revoir</span>' : s.rappels.has(c.id) ? '<span class="mode revoir">Prioritaire</span>' : ''}`;
  const fig = c.figure ? figure(c.figure) : '';
  const apres = c.figure && c.figure.quand === 'apres';
  if (c.type === 'cours') h += `<div class="cours"><h3>${fmt(c.titre)}</h3>${fmt(c.enonce)}${fig}</div>
    <div class="enonce"><b class="appli">Application</b>${fmt(c.question)}</div>`;
  else h += `<div class="enonce">${fmt(c.enonce)}${apres ? '' : fig}</div>`;
  h += verdict + (apres && v.repondu && c.type !== 'cours' ? `<div class="enonce">${fig}</div>` : '');

  if (c.type === 'vf') {
    if (!v.repondu) h += `<div class="vf"><button class="v" data-a="vf" data-r="1">Vrai</button><button class="f" data-a="vf" data-r="0">Faux</button></div>`;
  } else {
    const consignes = { cours: 'Lis le rappel, puis réponds.', qcm: 'Choisis la bonne proposition.', erreur: 'Touche la ligne qui contient l\'erreur.', piste: 'Quelle piste suivrais-tu ? Le bouton i rappelle l\'outil, sans dire s\'il convient.' };
    if (!v.repondu) h += `<p class="consigne">${consignes[c.type]}</p>`;
    v.ordre.forEach((k, pos) => {
      let classe = 'choix', etiquette = '', retour = '';
      if (!v.repondu) { if (v.choisi === k) classe += ' choisi'; }
      else if (c.type === 'piste') {
        const ver = c.choix[k].verdict;
        classe += ' ' + (ver === 'impasse' ? 'faux' : ver) + (v.choisi === k ? '' : ' eteint');
        etiquette = `<span class="etiquette">${{ bon: 'Bonne piste', possible: 'Jouable', impasse: 'Impasse' }[ver]}${v.choisi === k ? ' · ton choix' : ''}</span><br>`;
        retour = `<span class="retour">${fmt(c.choix[k].retour)}</span>`;
      } else {
        const bonne = c.type === 'erreur' ? c.fausse : c.bonne;
        if (k === bonne) classe += ' bon'; else if (k === v.choisi) classe += ' faux'; else classe += ' eteint';
      }
      const texte = c.type === 'piste' ? c.choix[k].titre : c.type === 'erreur' ? c.lignes[k] : c.choix[k];
      const num = c.type === 'erreur' ? `<span class="num">${pos + 1}.</span>` : '';
      const info = c.type === 'piste' ? `<button class="i" data-a="info" data-k="${k}" aria-label="Rappel">i</button>` : '';
      h += `<div class="${classe}"><button class="corps" data-a="choisir" data-k="${k}">${etiquette}${num}${fmt(texte)}${retour}</button>${info}</div>`;
    });
    if (!v.repondu) h += `<div class="pied"><button class="gros${v.choisi === null ? ' calme' : ''}" data-a="valider">Valider</button></div>`;
  }

  if (v.repondu && v.verdict === 'faux') {
    const l = labosDe(c.ch).find(id => !laboFait(id)) || labosDe(c.ch)[0];
    if (l) h += `<button class="lien-labo" data-a="labo-feuille" data-id="${l}">🔬 Voir en mouvement : ${LABOS[l].titre}</button>`;
  }
  if (v.repondu) {
    if (c.direction) h += `<div class="direction"><b>La direction</b>${fmt(c.direction)}</div>`;
    const signale = etat.signalements.some(x => x.id === c.id);
    h += `<div class="pied"><button class="signaler${signale ? ' fait' : ''}" data-a="signaler" aria-label="Signaler cette carte">⚑</button>
      <button class="gros" data-a="suivante">Continuer</button></div>`;
  }
  $app.innerHTML = h;
}

function repondre(verdict) {
  const s = session, v = s.vue, c = v.carte;
  v.repondu = true; v.verdict = verdict;
  const revue = v.revue;
  if (!revue) {
    s.faits++;
    if (!s.libre) noter(c, verdict);
    retenir(c, verdict);
    if (verdict === 'bon') s.bons++;
  }
  if (verdict === 'faux') {
    s.combo = 0; vibrer([40, 60, 40]);
    if (!revue) {
      s.revues.add(c.id); s.file.push(c);                 // reviendra une fois en fin de session
      // Deuxième échec de la session sur un même chapitre : un rappel de cours arrive juste après.
      if (!estCours(c) && (s.echecs[c.ch] = (s.echecs[c.ch] || 0) + 1) === 2) {
        const rappel = (parChapitre[c.ch] || []).filter(x => estCours(x) && !s.file.includes(x) && !vueAujourdhui(x))
          .sort((a, b) => rang(a) - rang(b))[0];
        if (rappel) { s.file.splice(s.i + 1, 0, rappel); s.total++; s.rappels.add(rappel.id); }
      }
    }
  } else {
    s.combo = verdict === 'bon' ? s.combo + 1 : s.combo;
    const gain = revue ? 3 : (verdict === 'bon' ? 10 + Math.min(10, 2 * (s.combo - 1)) : 5);
    s.xp += gain; etat.xp += gain; vibrer(20);
  }
  marquerJour(); sauver(); sauverSession(); dessiner();
  const cible = c.type === 'cours' && document.querySelector('.verdict');
  if (cible) cible.scrollIntoView({ block: 'center', behavior: 'smooth' });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

function fin() {
  const s = session;
  noterRoute({ v: 'fin' }, true);
  if (!s.ch) { etat.sessionJour = aujourdhui(); sauver(); }
  surProgres();
  try { localStorage.removeItem(CLE_SESSION); } catch (e) { /* sans stockage */ }
  const pc = Math.round(100 * s.bons / s.total);
  const emoji = pc === 100 ? '🏆' : pc >= 70 ? '🎯' : pc >= 40 ? '💪' : '🌱';
  const mot = pc === 100 ? 'Sans faute !' : pc >= 70 ? 'Belle session' : pc >= 40 ? 'Ça rentre' : 'On reprend demain';
  $app.innerHTML = `<div class="fin"><div class="grand">${emoji}</div><h2>${mot}</h2>
    <p>${s.libre ? 'Entraînement libre : tout était déjà à jour.' : 'Les cartes ratées reviendront demain.'}</p>
    <div class="stats"><div class="stat"><b>${s.bons}/${s.total}</b><small>du premier coup</small></div>
    <div class="stat"><b>+${s.xp}</b><small>XP</small></div><div class="stat"><b>🔥 ${etat.serie}</b><small>série</small></div></div>
    ${boutonSuite()}
    ${s.ch ? `<button class="gros calme" data-a="chapitre" data-ch="${s.ch}">Retour au chapitre</button>` : ''}
    <button class="gros calme" data-a="accueil">Retour à l'accueil</button></div>`;
  session = null;
}

/* ---------- Feuille du bas ---------- */
function ouvrir(html) { $feuille.innerHTML = html; $feuille.hidden = false; $voile.hidden = false; }
function fermer() { $feuille.querySelectorAll('[data-labo]').forEach(el => { labosVivants = labosVivants.filter(l => l.el !== el || l.stop()); }); $feuille.hidden = true; $voile.hidden = true; $feuille.innerHTML = ''; }
$voile.addEventListener('click', fermer);

function feuilleInfo(k) {
  const ch = session.vue.carte.choix[k];
  ouvrir(`<h3>${fmt(ch.titre)}</h3><p>${fmt(ch.info)}</p><button class="gros calme" data-a="fermer">Fermer</button>`);
}
function feuillePriorites() {
  const e = programme.ecrits || {};
  const rangs = Object.values(chapitres).sort((a, b) => (b.poids || 1) - (a.poids || 1) || (b.sujets || 0) - (a.sujets || 0));
  ouvrir(`<h3>Présence aux écrits</h3>
    <small>Estimation par mots-clés sur ${e.sujetsLus || '?'} sujets (${e.periode || ''}) : le nombre de sujets où le vocabulaire du chapitre apparaît nettement.
    Ce n'est pas un étiquetage question par question, et les notions écrites en symboles (intégrales, séries) sont sous-comptées : leur niveau a été relevé à la main.
    La mission du jour, le parcours et les cartes neuves suivent cet ordre.</small>
    <table class="rangs">${rangs.map(ch => `<tr><td>${pips(ch.poids)}</td><td>${ch.nom}</td><td>${ch.sujets || 0}/${e.sujetsLus || '?'}</td></tr>`).join('')}</table>
    <button class="gros" data-a="fermer">Fermer</button>`);
}
function feuilleSignaler() {
  const c = session.vue.carte;
  const deja = etat.signalements.find(x => x.id === c.id);
  ouvrir(`<h3>Signaler la carte ${c.id}</h3><small>Erreur de maths, énoncé ambigu, faute de frappe… Le signalement est gardé sur le téléphone et s'exporte depuis les réglages.</small>
    <textarea id="note" placeholder="Qu'est-ce qui cloche ? (facultatif)">${deja ? echapper(deja.note) : ''}</textarea>
    <button class="gros" data-a="signaler-ok">Enregistrer</button>${deja ? '<button class="gros calme" data-a="signaler-non">Retirer le signalement</button>' : ''}`);
}
function feuilleReglages() {
  ouvrir(`<h3>Réglages</h3>
    <label class="champ"><span>Date du premier écrit</span><input type="date" id="r-date" value="${reglages().date}"></label>
    <label class="champ"><span>Heures de travail par semaine</span><input type="number" id="r-heures" min="1" max="60" step="0.5" value="${reglages().heures}"></label>
    <button class="gros" data-a="regler">Recalculer mon plan</button>
    <small>${etat.signalements.length} carte(s) signalée(s) · ${Object.keys(etat.cartes).length} carte(s) déjà vues</small>
    <button class="gros calme" data-a="copier-signalements">Copier les signalements</button>
    <button class="gros calme" data-a="copier-sauvegarde">Copier la sauvegarde</button>
    <button class="gros calme" data-a="restaurer">Restaurer une sauvegarde</button>
    <button class="gros calme danger" data-a="effacer">Tout remettre à zéro</button>
    <button class="gros calme" data-a="fermer">Fermer</button>`);
}
async function copier(texte, quoi) {
  try { await navigator.clipboard.writeText(texte); alert(quoi + ' : copié dans le presse-papiers.'); }
  catch (e) { prompt('Copie ce texte :', texte); }
}

/* ---------- Gestion des touches ---------- */
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-a]');
  if (!b) return;
  const a = b.dataset.a, v = session && session.vue;
  switch (a) {
    case 'lancer': lancer(b.dataset.ch || null); break;
    case 'rappels': lancer(b.dataset.ch, true); break;
    case 'tri': { etat.tri = b.dataset.t; sauver(); const y = window.scrollY; ecranParcours(); window.scrollTo(0, y); break; }
    case 'aide-priorites': feuillePriorites(); break;
    case 'accueil': accueil(); break;
    case 'reculer': reculer(); break;
    case 'quitter': if (!session.faits || confirm('Quitter la session ? Les réponses déjà données sont gardées.')) { session = null; sauverSession(); reculer(); } break;
    case 'labo-feuille': ouvrir(`${htmlLabo(b.dataset.id, true)}<button class="gros calme" data-a="fermer">Fermer</button>`); animerLabos($feuille); break;
    case 'regler': {
      const d = document.getElementById('r-date').value, n = Number(document.getElementById('r-heures').value);
      if (/^\d{4}-\d\d-\d\d$/.test(d)) etat.reglages.date = d;
      if (n >= 1 && n <= 60) etat.reglages.heures = n;
      etat.mission = null; sauver(); fermer(); accueil(); break;
    }
    case 'chapitre': ecranChapitre(b.dataset.ch); break;
    case 'niveau': ecranNiveau(b.dataset.ch, Number(b.dataset.k)); break;
    case 'q-vf': repondreQuiz(b.dataset.q, Number(b.dataset.r)); break;
    case 'q-choix': repondreQuiz(b.dataset.q, Number(b.dataset.k)); break;
    case 'relire': document.getElementById('etape-' + b.dataset.e).scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
    case 'refaire': { const niv = parcours[lecon.ch].niveaux[lecon.k]; suiviNiveau(niv.id).q = {}; sauver(); ecranNiveau(lecon.ch, lecon.k); break; }
    case 'vf': repondre((b.dataset.r === '1') === v.carte.reponse ? 'bon' : 'faux'); break;
    case 'choisir': if (!v.repondu) { v.choisi = Number(b.dataset.k); sauverSession(); dessiner(); } break;
    case 'valider': {
      if (v.choisi === null) break;
      const c = v.carte;
      if (c.type === 'piste') { const ver = c.choix[v.choisi].verdict; repondre(ver === 'impasse' ? 'faux' : ver); }
      else repondre(v.choisi === (c.type === 'erreur' ? c.fausse : c.bonne) ? 'bon' : 'faux');
      break;
    }
    case 'suivante': session.i++; afficherCarte(); break;
    case 'info': feuilleInfo(Number(b.dataset.k)); break;
    case 'fermer': fermer(); break;
    case 'signaler': feuilleSignaler(); break;
    case 'signaler-ok': {
      const id = v.carte.id, note = document.getElementById('note').value.trim();
      etat.signalements = etat.signalements.filter(x => x.id !== id).concat({ id, note, jour: new Date().toISOString().slice(0, 10) });
      sauver(); fermer(); dessiner(); break;
    }
    case 'signaler-non': etat.signalements = etat.signalements.filter(x => x.id !== v.carte.id); sauver(); fermer(); dessiner(); break;
    case 'reglages': feuilleReglages(); break;
    case 'copier-signalements': copier(JSON.stringify(etat.signalements, null, 1), 'Signalements'); break;
    case 'copier-sauvegarde': copier(JSON.stringify(etat), 'Sauvegarde'); break;
    case 'restaurer': {
      const t = prompt('Colle ici une sauvegarde :');
      if (!t) break;
      try { const o = JSON.parse(t); if (typeof o.xp !== 'number' || !o.cartes) throw 0; etat = Object.assign(charger(), o); etat.v2 = 1; etat.mission = null; sauver(); fermer(); accueil(); }
      catch (e) { alert('Sauvegarde illisible.'); }
      break;
    }
    case 'effacer': if (confirm('Effacer toute la progression ? Action définitive.')) { localStorage.removeItem(CLE); localStorage.removeItem(CLE_SESSION); etat = charger(); etat.v2 = 1; fermer(); accueil(); } break;
    default: clicAccueil(a, b) || clicEcrit(a, b);
  }
});

/* Formules affichées trop larges pour l'écran : réduites jusqu'à 70 %, au-delà elles défilent. */
function ajusterFormules() {
  document.querySelectorAll('.katex-display:not([data-aj])').forEach(e => {
    const k = e.querySelector('.katex'); if (!k || !e.clientWidth) return;
    e.dataset.aj = 1;
    const r = e.clientWidth / e.scrollWidth;
    if (r < .995) k.style.fontSize = `${(1.05 * Math.max(.7, r * .985)).toFixed(3)}em`;
  });
}
let ajustement = 0;
new MutationObserver(() => { if (!ajustement) ajustement = requestAnimationFrame(() => { ajustement = 0; ajusterFormules(); }); }).observe(document.body, { childList: true, subtree: true });

/* ---------- Démarrage ---------- */
async function demarrer() {
  try {
    programme = await (await fetch('data/index.json')).json();
    const ids = programme.domaines.flatMap(d => d.chapitres).filter(ch => ch.cartes).map(ch => ch.id);
    const [pbs, reflexes, titres] = await Promise.all(['problemes', 'kit', 'niveaux'].map(n => fetch(`data/${n}.json`).then(r => r.json())));
    PROBLEMES = pbs; KIT = reflexes; TITRES_NIVEAUX = titres;
    const lots = await Promise.all(ids.map(id => fetch(`data/cartes/${id}.json`).then(r => r.json())));
    cartes = lots.flat();
    for (const d of programme.domaines) for (const ch of d.chapitres) chapitres[ch.id] = Object.assign(ch, { couleur: d.couleur });
    for (const c of cartes) (parChapitre[c.ch] = parChapitre[c.ch] || []).push(c);
    garderCopie();
    accueil(); reprendreSession();                        // l'accueil reste derrière la session : la touche Retour y ramène
  } catch (e) {
    $app.innerHTML = '<p class="chargement">Impossible de charger les cartes. Vérifie la connexion puis recharge la page.</p>';
  }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
demarrer();
