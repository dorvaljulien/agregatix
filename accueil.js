'use strict';
/* Agrégatix : mission du jour, parcours essentiel, Labo, bilan, et navigation (onglets, touche Retour). */

/* ---------- Réglages et calendrier ---------- */
const REGLAGES = { date: '2027-01-27', heures: 5 };    // premier écrit de la session 2027 ; modifiable dans l'appli
const reglages = () => Object.assign({}, REGLAGES, etat.reglages);
const numeroJour = iso => { const [a, m, j] = iso.split('-').map(Number); return Math.floor(Date.UTC(a, m - 1, j) / 86400000); };
const jourEcrit = () => numeroJour(reglages().date);
const joursRestants = () => jourEcrit() - aujourdhui();
const dateDe = j => new Date(j * 86400000).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const parJour = () => reglages().heures * 60 / 7;       // minutes de travail par jour
const heures = min => { const m = Math.round(min); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`; };

/* ---------- Le parcours ----------
   Six étapes. Chaque élément : [type, identifiant, priorité, minutes]. Types : niv (niveau de cours), labo, pb (problème), blanc (épreuve blanche).
   Priorité A : essentiel. B : utile s'il reste du temps. L'algèbre et l'analyse alternent, comme les deux épreuves. */
const N = (id, p = 'A', m = 14) => ['niv', id, p, m], Lb = (id, p = 'A') => ['labo', id, p, 5], Pb = (id, p = 'A', m = 45) => ['pb', id, p, m];
const ETAPES = [
  { titre: 'Les fondations', but: 'Algèbre linéaire et suites : présentes presque partout.', el: [
    N('espaces-vectoriels-n1'), Lb('noyau-image'), N('logique-ensembles-n1'), N('espaces-vectoriels-n2'), Lb('epsilon-n'), N('reels-suites-n3'), Lb('cobweb'), N('espaces-vectoriels-n3'), Lb('vecteurs-propres'), N('reduction-n1'), N('reels-suites-n4'), N('reduction-n2'), N('reduction-n3'), Lb('puissances'), Pb('matrice-suite'), N('reels-suites-n1', 'B'), N('reels-suites-n2', 'B')] },
  { titre: 'Les théorèmes qui rapportent', but: 'Polynômes annulateurs, intégrales, séries : les outils que l\'on cite.', el: [
    N('reduction-n4'), N('integration-n3'), Lb('domination'), N('integration-n4'), N('integration-n5'), Pb('annulateurs'), Lb('serie-integrale'), N('series-n1'), N('series-n2'), Lb('determinant'), N('determinants-dualite-n1'), Pb('sinus-itere'), N('series-n3', 'B'), N('integration-n1', 'B'), N('integration-n2', 'B'), N('determinants-dualite-n2', 'B'), Lb('riemann', 'B')] },
  { titre: 'La géométrie des espaces', but: 'Produit scalaire, théorème spectral, topologie.', el: [
    N('quadratique-euclidien-n1'), Lb('projection'), N('quadratique-euclidien-n2'), Pb('moindres-carres'), Lb('normes'), N('topologie-n2'), N('topologie-n4'), N('quadratique-euclidien-n3'), Lb('quadratique'), N('quadratique-euclidien-n4'), Pb('wallis'), N('calcul-differentiel-n1', 'B'), N('geometrie-affine-euclidienne-n1', 'B'), N('topologie-n1', 'B'), N('topologie-n3', 'B'), Lb('convexite', 'B'), Lb('accroissements-finis', 'B'), Pb('point-fixe', 'B')] },
  { titre: 'Les convergences', but: 'Suites et séries de fonctions, Fourier, polynômes.', el: [
    Lb('convergence-uniforme'), N('suites-series-fonctions-n1'), N('suites-series-fonctions-n2'), N('suites-series-fonctions-n3'), N('anneaux-polynomes-n2'), N('fourier-n1'), Lb('fourier'), N('fourier-n2'), Pb('fourier-wirtinger'), N('anneaux-polynomes-n4'), Lb('lagrange'), Lb('taylor', 'B'), N('series-entieres-n1', 'B'), N('series-entieres-n2', 'B'), N('fonctions-n4', 'B'), N('anneaux-polynomes-n1', 'B'), N('anneaux-polynomes-n3', 'B')] },
  { titre: 'Arithmétique, groupes, probabilités', but: 'Des points accessibles dans les premières questions.', el: [
    Lb('applications'), N('logique-ensembles-n2'), Lb('euclide'), N('arithmetique-n1'), N('arithmetique-n2'), Lb('cyclique'), N('groupes-n1'), N('groupes-n2'), Pb('racines-unite'), Lb('grands-nombres'), N('probabilites-n2'), Pb('collectionneur'), N('arithmetique-n3', 'B'), N('logique-ensembles-n3', 'B'), Lb('permutations', 'B'), N('groupes-n5', 'B'), N('groupes-n4', 'B'), N('probabilites-n1', 'B'), N('probabilites-n3', 'B'), Lb('tcl', 'B'), Lb('phase', 'B'), N('equations-differentielles-n1', 'B'), N('equations-differentielles-n2', 'B')] },
  { titre: 'Dernière ligne droite', but: 'Plus de cours nouveau : on rédige en temps limité et on révise.', el: [
    ['blanc', 'blanc-1', 'A', 180], ['blanc', 'blanc-2', 'B', 180]] }];
const TOUS = ETAPES.flatMap((e, i) => e.el.map(([t, id, p, min]) => ({ t, id, p, min, etape: i, cle: t + ':' + id })));
const parCle = Object.fromEntries(TOUS.map(x => [x.cle, x]));
const chapitreDe = x => x.t === 'niv' ? x.id.replace(/-n\d+$/, '') : x.t === 'labo' ? LABOS[x.id].ch : null;
/* Acquis par les cartes : un chapitre bien maîtrisé dispense de ses niveaux de cours. */
const dispense = x => x.t === 'niv' && maitrise(parChapitre[chapitreDe(x)] || []) >= .6;
const valide = x => x.t === 'niv' ? !!(etat.parcours[x.id] && etat.parcours[x.id].e) : x.t === 'labo' ? laboFait(x.id) : x.t === 'pb' ? !!(etat.pb[x.id] && etat.pb[x.id].fini) : !!(etat.pb[x.id] && etat.pb[x.id].rendu);
const fait = x => valide(x) || dispense(x);
const ICONES = { niv: '📘', labo: '🔬', pb: '✍️', blanc: '⏱️', cartes: '⚡', kit: '🧰' };
const GENRE = { niv: 'Cours', labo: 'Labo', pb: 'Problème à rédiger', blanc: 'Épreuve blanche', cartes: 'Cartes', kit: 'Kit de survie' };
function nomDe(x) {
  if (x.t === 'cartes') return 'Session de 10 cartes';
  if (x.t === 'kit') return 'Réflexes du kit de survie';
  if (x.t === 'niv') { const ch = chapitreDe(x), k = Number(x.id.match(/\d+$/)[0]); return (TITRES_NIVEAUX[x.id] || `${chapitres[ch].nom}, niveau ${k}`); }
  if (x.t === 'labo') return LABOS[x.id].titre;
  if (x.t === 'pb') return problemeDe(x.id).titre;
  return BLANCS[x.id].titre;
}
let TITRES_NIVEAUX = {};                                // rempli depuis index.json (champ « titres »)
const sousTitre = x => x.t === 'niv' ? `${chapitres[chapitreDe(x)].nom}` : x.t === 'labo' ? chapitres[LABOS[x.id].ch].nom : x.t === 'pb' ? `Épreuve ${problemeDe(x.id).epreuve}` : '';
function ouvrirElement(x) {
  if (x.t === 'cartes') return lancer(null);
  if (x.t === 'kit') return lancerKit();
  if (x.t === 'niv') return ecranNiveau(chapitreDe(x), Number(x.id.match(/\d+$/)[0]) - 1);
  if (x.t === 'labo') return ecranLabo(x.id);
  if (x.t === 'pb') return ecranProbleme(x.id);
  return ecranBlanc(x.id);
}

/* ---------- Mission du jour ---------- */
const partCartes = 8, partKit = 4;                      // minutes
const MARGE = 5;                                        // jours avant l'écrit : plus de cours nouveau
function resteAFaire(prio) { return TOUS.filter(x => (!prio || x.p === prio) && !fait(x)); }
function fileDuParcours() {
  const j = joursRestants(), a = resteAFaire('A');
  let f = a.length ? a : resteAFaire('B');
  if (j >= 0 && j <= MARGE) f = f.filter(x => x.t !== 'niv' && x.t !== 'pb');
  else if (f.some(x => x.t !== 'blanc') && j > 10) f = f.filter(x => x.t !== 'blanc');
  else if (j <= 10) f = f.filter(x => x.t === 'blanc').concat(f.filter(x => x.t !== 'blanc'));
  return f;
}
function mission() {
  const j = aujourdhui();
  if (etat.mission && etat.mission.j === j && etat.mission.el.every(c => c === 'cartes:' || c === 'kit:' || parCle[c])) return etat.mission;
  const el = ['cartes:']; let reste = parJour() - partCartes;
  if (j % 2 === 0 || joursRestants() <= 7) { el.push('kit:'); reste -= partKit; }
  let pris = 0;
  for (const x of fileDuParcours()) {
    if (pris && pris + x.min > reste + 6) break;
    el.push(x.cle); pris += x.min;
    if (pris >= reste) break;
  }
  etat.mission = { j, el }; sauver();
  return etat.mission;
}
const elementDe = c => c === 'cartes:' ? { t: 'cartes', cle: c, min: partCartes } : c === 'kit:' ? { t: 'kit', cle: c, min: partKit } : parCle[c];
const coche = x => x.t === 'cartes' ? etat.sessionJour === aujourdhui() : x.t === 'kit' ? etat.kitJour === aujourdhui() : fait(x);
function rallonger() {
  const m = mission(), x = fileDuParcours().find(y => !m.el.includes(y.cle));
  if (x) { m.el.push(x.cle); m.fete = 0; sauver(); }
}
/* Bouton affiché à la fin d'une activité : l'élément suivant de la mission. */
function boutonSuite() {
  const x = mission().el.map(elementDe).find(y => !coche(y));
  return x ? `<button class="gros" data-a="element" data-c="${x.cle}">Suite : ${GENRE[x.t]}<small>${x.t === 'cartes' ? '10 cartes' : echapper(nomDe(x)).replace(/\$/g, '')}</small></button>` : `<button class="gros" data-a="accueil">🎉 Mission du jour terminée</button>`;
}
function surProgres() {
  const m = mission();
  if (!m.fete && m.el.map(elementDe).every(coche)) { m.fete = 1; etat.xp += 30; setTimeout(confettis, 500); }
  sauver();
}

/* ---------- Prévision : dates probables et bilan de faisabilité ---------- */
function prevision() {
  const dispo = Math.max(0, joursRestants()) * parJour(), revisions = Math.max(0, joursRestants()) * (partCartes + partKit / 2);
  const somme = l => l.reduce((t, x) => t + x.min, 0), a = somme(resteAFaire('A')), b = somme(resteAFaire('B'));
  const debit = Math.max(1, parJour() - partCartes - partKit / 2), dates = {}; let cumul = 0;
  for (const x of resteAFaire('A').concat(resteAFaire('B'))) { cumul += x.min; dates[x.cle] = aujourdhui() + Math.floor((cumul - 1) / debit); }
  const totA = somme(TOUS.filter(x => x.p === 'A'));
  return { dispo, revisions, a, b, libre: dispo - revisions - a, dates, pc: Math.round(100 * (totA - a) / totA) };
}

/* ---------- Navigation ---------- */
const ONGLETS = [['accueil', '🎯', 'Aujourd\'hui'], ['parcours', '🗺️', 'Parcours'], ['labo', '🔬', 'Labo'], ['ecrit', '✍️', 'Écrit'], ['bilan', '📊', 'Bilan']];
const $onglets = document.getElementById('onglets');
let routeActuelle = null, retourNav = false, profondeur = 0, aRestaurer = null;
const defilements = {};
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function noterRoute(r, remplacer) {
  arreterLabos(); if (!$feuille.hidden) fermer();
  const s = JSON.stringify(r);
  if (routeActuelle && routeActuelle !== s) defilements[routeActuelle] = window.scrollY;
  if (!retourNav && s !== routeActuelle) {
    if (routeActuelle === null || remplacer) history.replaceState({ r, p: profondeur }, '');
    else history.pushState({ r, p: ++profondeur }, '');
  }
  aRestaurer = retourNav ? defilements[s] || 0 : 0;
  routeActuelle = s;
  $onglets.hidden = ['session', 'niveau', 'probleme', 'fin', 'kit', 'blanc'].includes(r.v);
  $onglets.innerHTML = ONGLETS.map(([v, i, t]) => `<button data-a="onglet" data-v="${v}" class="${v === r.v || (v === 'parcours' && r.v === 'chapitre') || (v === 'labo' && r.v === 'un-labo') || (v === 'ecrit' && r.v === 'strategie') ? 'actif' : ''}"><i>${i}</i>${t}</button>`).join('');
}
function poser(h) { $app.innerHTML = h; window.scrollTo(0, aRestaurer || 0); }
function reculer() { if (profondeur > 0) history.back(); else accueil(); }
async function afficherRoute(r) {
  switch (r.v) {
    case 'parcours': return ecranParcours();
    case 'labo': return ecranLabos();
    case 'un-labo': return ecranLabo(r.id);
    case 'ecrit': return ecranEcrit();
    case 'bilan': return ecranBilan();
    case 'strategie': return ecranStrategie();
    case 'chapitre': return ecranChapitre(r.id);
    case 'niveau': return ecranNiveau(r.id, r.k);
    case 'probleme': return ecranProbleme(r.id);
    case 'blanc': return ecranBlanc(r.id);
    case 'session': return reprendreSession() || accueil();
    default: return accueil();
  }
}
window.addEventListener('popstate', ev => {
  if (!$feuille.hidden) { fermer(); history.pushState({ r: JSON.parse(routeActuelle), p: profondeur }, ''); return; }
  const e = ev.state; if (!e || !e.r) return;
  profondeur = e.p; retourNav = true;
  session = null;                                       // la session reste enregistrée, l'accueil propose de la reprendre
  afficherRoute(e.r); retourNav = false;                // noterRoute est appelé dès l'entrée de chaque écran
});

/* ---------- Temps de travail réel ---------- */
let dernierGeste = Date.now();
['pointerdown', 'scroll', 'keydown'].forEach(e => window.addEventListener(e, () => { dernierGeste = Date.now(); }, { passive: true }));
setInterval(() => {
  const papier = routeActuelle && /"v":"(probleme|blanc)"/.test(routeActuelle);   // on écrit sur papier : pas de geste pendant longtemps
  if (document.visibilityState !== 'visible' || Date.now() - dernierGeste > (papier ? 15 : 2) * 60000) return;
  const j = aujourdhui(); etat.temps[j] = (etat.temps[j] || 0) + 15; sauver();
}, 15000);
const minutesJour = j => (etat.temps[j] || 0) / 60;

/* ---------- Écran « Aujourd'hui » ---------- */
const anneau = (pc, contenu) => `<div class="anneau"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c9cff"/><stop offset="1" stop-color="#e88bd0"/></linearGradient></defs>
  <circle cx="60" cy="60" r="52" class="piste"/><circle cx="60" cy="60" r="52" class="arc" pathLength="100" stroke-dasharray="${Math.max(pc, .01)} 100"/></svg><div>${contenu}</div></div>`;
function ligneElement(x, opt = {}) {
  const ok = coche(x), dis = !valideSur(x) && ok, date = opt.dates && !ok ? opt.dates[x.cle] : null;
  return `<button class="ligne-el${ok ? ' ok' : ''}${opt.suivant ? ' suivant' : ''}" data-a="element" data-c="${x.cle}">
    <span class="ico">${ok ? '✓' : ICONES[x.t]}</span><span class="txt"><b>${fmt(nomDe(x))}</b><small>${GENRE[x.t]}${sousTitre(x) ? ' · ' + sousTitre(x) : ''}${dis ? ' · acquis par tes cartes' : ''}${x.p === 'B' ? ' · en plus' : ''}</small></span>
    <span class="min">${ok ? '' : date ? `${heures(x.min)}<br>${date <= jourEcrit() - 1 ? '~ ' + dateDe(date) : 'après l\'écrit'}` : heures(x.min)}</span></button>`;
}
const valideSur = x => x.t === 'cartes' || x.t === 'kit' ? coche(x) : valide(x);
function accueil() {
  noterRoute({ v: 'accueil' });
  session = null; lecon = null;
  const m = mission(), el = m.el.map(elementDe), faits = el.filter(coche).length, suivant = el.find(x => !coche(x));
  const p = prevision(), j = joursRestants(), a = aujourdhui();
  const serie = etat.dernierJour !== null && etat.dernierJour >= a - 1 ? etat.serie : 0;
  const lundi = a - ((a + 3) % 7), semaine = Array.from({ length: 7 }, (_, i) => minutesJour(lundi + i)), tot = semaine.reduce((x, y) => x + y, 0);
  const enSuspens = localStorage.getItem(CLE_SESSION);
  const compte = j > 0 ? `<b>J−${j}</b><small>écrits le ${dateDe(jourEcrit())}</small>` : j >= -1 ? '<b>Jour J</b><small>respire et lis tout le sujet</small>' : '<b>Écrits</b><small>passés</small>';
  let h = `<div class="entete"><h1>Agré<span>gatix</span></h1><button class="roue" data-a="reglages" aria-label="Réglages">⚙</button></div>`;
  if (etat.accueilRefonte) h += carteReprise();
  h += `<section class="hero">${anneau(p.pc, compte)}<div class="hero-txt"><small>Parcours essentiel</small><b class="gd">${p.pc} %</b>
      <p>${j > 0 ? `Il te reste environ <b>${heures(p.dispo)}</b> de travail à ${nb(reglages().heures, reglages().heures % 1 ? 1 : 0)} h par semaine.` : ''}</p></div></section>`;
  if (enSuspens) h += `<button class="bandeau" data-a="reprendre">↩ Reprendre ta session en cours</button>`;
  h += `<section class="mission"><div class="ligne-pc"><h2>Mission du jour</h2><span>${faits}/${el.length} · ${heures(el.filter(x => !coche(x)).reduce((t, x) => t + x.min, 0))}</span></div>
    <div class="barre"><i style="width:${100 * faits / el.length}%"></i></div>
    ${el.map(x => ligneElement(x, { suivant: x === suivant })).join('')}
    ${suivant ? `<button class="gros" data-a="element" data-c="${suivant.cle}">${faits ? 'Continuer' : 'Commencer'}</button>` : `<p class="bravo">🎉 Mission accomplie. Tu peux t'arrêter l'esprit tranquille.</p><button class="gros calme" data-a="rallonger">Sur ma lancée : une activité de plus</button>`}</section>`;
  h += `<section class="partie"><div class="ligne-pc"><h2>Ta semaine</h2><span>${heures(tot)} sur ${heures(reglages().heures * 60)}</span></div>
    <div class="semaine">${semaine.map((x, i) => `<div class="${lundi + i === a ? 'auj' : ''}"><i><u style="height:${Math.min(100, 100 * x / parJour())}%"></u></i>${'LMMJVSD'[i]}</div>`).join('')}</div>
    <p class="intro">🔥 ${serie} jour${serie > 1 ? 's' : ''} de suite · ${etat.xp} XP</p></section>`;
  const conseil = conseilDuJour(a);
  h += `<section class="conseil"><span class="etq">Réflexe du jour</span><b>${fmt(conseil.quand)}</b><p>${fmt(conseil.pense)}</p></section>`;
  poser(h);
}
const conseilDuJour = a => KIT.cartes[a * 7 % KIT.cartes.length];
function carteReprise() {
  const vues = Object.keys(etat.cartes).length, niv = Object.values(etat.parcours).filter(s => s.e).length;
  return `<section class="reprise"><h2>Tout est repris</h2><p>Agrégatix a changé, pas ta progression : <b>${vues} carte${vues > 1 ? 's' : ''}</b> déjà vue${vues > 1 ? 's' : ''}, <b>${niv} niveau${niv > 1 ? 'x' : ''}</b> de cours validé${niv > 1 ? 's' : ''}, <b>${etat.xp} XP</b>. Ce que tu as validé est déjà coché dans le parcours.</p>
    <p>Désormais, ouvre l'appli et suis la mission du jour. Les écrits sont annoncés les 27 et 28 janvier 2027 sur le calendrier officiel. Ta convocation te donnera le lieu.</p><button class="gros calme" data-a="vu-reprise">C'est parti</button></section>`;
}

/* ---------- Écran « Parcours » ---------- */
function ecranParcours() {
  noterRoute({ v: 'parcours' });
  const p = prevision(), courante = (resteAFaire('A')[0] || resteAFaire('B')[0] || { etape: ETAPES.length - 1 }).etape, j = joursRestants();
  const verdict = j <= 0 ? '' : p.libre >= 0 ? `<b class="oui">Ça tient.</b> L'essentiel demande encore ${heures(p.a)}, plus ${heures(p.revisions)} de révision. Marge : ${heures(p.libre)}, pour les contenus « en plus ».`
    : `<b class="non">C'est serré.</b> Il manque ${heures(-p.libre)} pour tout l'essentiel. Avance dans l'ordre : les premières étapes rapportent le plus. ${nb(Math.ceil((p.a + p.revisions) / Math.max(1, j) * 7 / 30) / 2, 1)} h par semaine suffiraient.`;
  let h = `<h1 class="titre-ecran">Ton parcours</h1><section class="partie faisable"><div class="jauge"><i style="width:${Math.min(100, 100 * p.revisions / Math.max(p.dispo, p.a + p.revisions))}%"></i><u style="width:${Math.min(100, 100 * p.a / Math.max(p.dispo, p.a + p.revisions))}%"></u></div>
    <p>${verdict}</p><small><span class="pu r"></span>révision <span class="pu e"></span>essentiel <span class="pu m"></span>marge</small></section><div class="route">`;
  ETAPES.forEach((e, i) => {
    const l = TOUS.filter(x => x.etape === i), a = l.filter(x => x.p === 'A'), f = a.filter(fait).length;
    h += `<details class="etape-route${f === a.length ? ' finie' : ''}"${i === courante ? ' open' : ''}><summary><span class="borne">${f === a.length ? '✓' : i + 1}</span><span class="txt"><b>${e.titre}</b><small>${e.but}</small></span><span class="pc">${f}/${a.length}</span></summary>
      ${a.map(x => ligneElement(x, { dates: p.dates })).join('')}${l.length > a.length ? `<h4>En plus, s'il reste du temps</h4>${l.filter(x => x.p === 'B').map(x => ligneElement(x, { dates: p.dates })).join('')}` : ''}</details>`;
  });
  h += '</div><h2 class="sous-ecran">Tous les chapitres</h2>';
  const parPriorite = etat.tri === 'priorite';
  h += `<div class="tri"><button class="${parPriorite ? 'actif' : ''}" data-a="tri" data-t="priorite">Par priorité</button>
    <button class="${parPriorite ? '' : 'actif'}" data-a="tri" data-t="programme">Par domaine</button>
    <button class="aide" data-a="aide-priorites" aria-label="Comment la priorité est calculée">?</button></div>`;
  if (parPriorite) for (const q of [3, 2, 1]) {
    const lot = Object.values(chapitres).filter(ch => (ch.poids || 1) === q).sort((a, b) => (b.sujets || 0) - (a.sujets || 0));
    h += `<section class="domaine"><h2>${pips(q)} ${FREQ[q]} aux écrits</h2>${lot.map(tuile).join('')}</section>`;
  } else for (const d of programme.domaines) h += `<section class="domaine"><h2 style="color:${d.couleur}">${d.nom}</h2>${d.chapitres.map(tuile).join('')}</section>`;
  poser(h);
}

/* ---------- Écrans du Labo ---------- */
const labosDe = ch => Object.keys(LABOS).filter(id => LABOS[id].ch === ch);
const ligneLabo = id => ligneElement(parCle['labo:' + id] || { t: 'labo', id, min: 5, p: 'A', cle: 'labo:' + id });
function ecranLabos() {
  noterRoute({ v: 'labo' });
  const n = Object.keys(LABOS).length, f = Object.keys(LABOS).filter(laboFait).length;
  let h = `<h1 class="titre-ecran">Le Labo</h1><p class="chapo">Les idées difficiles, à manipuler du doigt. Chaque expérience se termine par ce qu'il faut retenir et comment s'en servir à l'écrit.</p>
    <div class="ligne-pc"><span>${f}/${n} expériences terminées</span></div><div class="barre grande"><i style="width:${100 * f / n}%"></i></div>`;
  for (const [t, ids] of THEMES_LABO) h += `<h2 class="sous-ecran">${t}</h2><div class="grille-labo">${ids.map(id => `<button class="vignette${laboFait(id) ? ' ok' : ''}" data-a="labo" data-id="${id}"><span class="apercu" data-apercu="${id}"></span><b>${LABOS[id].titre}</b>${laboFait(id) ? '<span class="tampon">✓</span>' : ''}</button>`).join('')}</div>`;
  poser(h); apercus();
}
/* Vignettes : chaque labo est dessiné une fois, en petit, dans son état de départ, quand il devient visible. */
function apercus() {
  const voir = new IntersectionObserver(l => l.forEach(e => {
    if (!e.isIntersecting) return; voir.unobserve(e.target);
    const el = e.target, d = LABOS[el.dataset.apercu], c = document.createElement('canvas'), L = 320, H = Math.round(L * .7), r = 1.5;
    c.width = L * r; c.height = H * r; const k = c.getContext('2d'); k.scale(r, r);
    const s = Object.assign(d.etat(), d.apercu || {}); if (s.n !== undefined && s.t === 0) s.n = Math.max(s.n, 12);
    try { d.dessine(new Crayon(k, L, H, d.vue(s)), s); } catch (x) { /* vignette vide */ }
    el.appendChild(c);
  }), { rootMargin: '200px' });
  document.querySelectorAll('[data-apercu]').forEach(e => voir.observe(e));
}
function ecranLabo(id) {
  noterRoute({ v: 'un-labo', id });
  const d = LABOS[id], ordre = THEMES_LABO.flatMap(t => t[1]), suiv = ordre[(ordre.indexOf(id) + 1) % ordre.length];
  poser(`<div class="haut-ch"><button class="retour" data-a="reculer" aria-label="Retour">←</button><div><h1>${d.titre}</h1><small>${chapitres[d.ch].nom}</small></div></div>${htmlLabo(id)}
    <div class="pied-labo">${mission().el.includes('labo:' + id) ? boutonSuite() : ''}<button class="gros calme" data-a="labo" data-id="${suiv}">Expérience suivante<small>${LABOS[suiv].titre}</small></button><button class="gros calme" data-a="chapitre" data-ch="${d.ch}">Le chapitre : ${chapitres[d.ch].nom}</button></div>`);
  animerLabos($app);
}

/* ---------- Écran « Bilan » ---------- */
/* Carte du programme : surface = fréquence aux écrits, couleur = maîtrise. Découpage en bandes équilibrées. */
function carteProgramme() {
  const L = 100, H = 118, l = Object.values(chapitres).filter(c => (parChapitre[c.id] || []).length).map(c => ({ c, v: Math.max(1.6, c.sujets || 0, [0, 1.6, 4, 7][c.poids || 1]) })).sort((a, b) => b.v - a.v);
  const S = l.reduce((t, x) => t + x.v, 0); l.forEach(x => { x.s = x.v * L * H / S; });
  let x = 0, y = 0, w = L, h = H, i = 0, out = '';
  const pire = (r, cote) => { const s = r.reduce((t, a) => t + a.s, 0), e = s / cote; return Math.max(...r.map(a => { const o = a.s / e; return Math.max(e / o, o / e); })); };
  while (i < l.length) {
    const cote = Math.min(w, h), r = [l[i++]]; while (i < l.length && pire(r.concat(l[i]), cote) <= pire(r, cote)) r.push(l[i++]);
    const s = r.reduce((t, a) => t + a.s, 0), e = s / cote; let o = 0;
    for (const a of r) { const t = a.s / e, [X, Y, W, Z] = w <= h ? [x + o, y, t, e] : [x, y + o, e, t]; o += t; out += caseCarte(a.c, X, Y, W, Z, H); }
    if (w <= h) { y += e; h -= e; } else { x += e; w -= e; }
  }
  return `<div class="carte-prog" style="aspect-ratio:${L}/${H}">${out}</div>`;
}
const NOMS_COURTS = { 'arithmetique': 'Arithmétique', 'anneaux-polynomes': 'Polynômes', 'espaces-vectoriels': 'Espaces vectoriels', 'determinants-dualite': 'Déterminants', 'reduction': 'Réduction', 'quadratique-euclidien': 'Euclidien', 'reels-suites': 'Suites', 'series': 'Séries', 'fonctions': 'Fonctions', 'integration': 'Intégration', 'analyse-numerique': 'Num.', 'series-entieres': 'S. entières', 'suites-series-fonctions': 'S. de fonctions', 'calcul-differentiel': 'Diff.', 'equations-differentielles': 'Éq. diff.', 'geometrie-affine-euclidienne': 'Géom.', 'integrales-multiples': '∬', 'probabilites': 'Probas', 'theoremes-limites': 'Lim.', 'logique-ensembles': 'Logique', 'algorithmique': 'Algo', 'topologie': 'Topologie', 'fourier': 'Fourier', 'courbes': 'Crb.', 'coniques': 'Con.', 'groupes': 'Groupes' };
/* Force d'un chapitre : moitié cours validé, moitié cartes (la boîte 3 suffit d'ici l'écrit). */
function force(ch) {
  const l = parChapitre[ch.id] || [], m = l.length ? l.reduce((t, c) => t + Math.min(3, suivi(c.id) ? suivi(c.id).b : 0), 0) / (3 * l.length) : 0;
  return ch.parcours ? Math.max(m, (m + niveauxFaits(ch) / ch.parcours) / 2) : m;
}
function caseCarte(c, x, y, w, h, H) {
  const f = force(c), t = `hsl(${Math.round(225 - 80 * f)}, ${Math.round(24 + 34 * f)}%, ${Math.round(22 + 22 * f)}%)`;
  return `<button data-a="chapitre" data-ch="${c.id}" aria-label="${c.nom} : ${Math.round(100 * f)} %" style="left:${x}%;top:${100 * y / H}%;width:${w}%;height:${100 * h / H}%"><i style="background:${t}"><span style="font-size:${w > 24 ? 13 : w > 17 ? 10 : 9}px">${NOMS_COURTS[c.id] || c.nom}</span>${w > 15 && h > 11 ? `<b>${Math.round(100 * f)} %</b>` : ''}</i></button>`;
}
function ecranBilan() {
  noterRoute({ v: 'bilan' });
  const mg = maitrise(cartes), nv = niveau(mg), vues = cartes.filter(c => suivi(c.id)), solides = vues.filter(c => suivi(c.id).b >= 3).length;
  const niv = Object.values(etat.parcours).filter(s => s.e).length, pbs = PROBLEMES.filter(p => etat.pb[p.id] && etat.pb[p.id].fini).length;
  const faibles = Object.values(chapitres).filter(c => enDifficulte(c.id)), manques = criteresManques();
  let h = `<h1 class="titre-ecran">Bilan</h1><section class="partie"><h2>La carte de l'écrit</h2><p class="intro">Plus une case est grande, plus le chapitre tombe à l'écrit. Plus elle est verte, mieux tu le tiens. Vise d'abord les grandes cases sombres.</p>${carteProgramme()}</section>
    <div class="stats quatre"><div class="stat"><b>${solides}</b><small>cartes solides sur ${vues.length} vues</small></div><div class="stat"><b>${niv}</b><small>niveaux de cours</small></div><div class="stat"><b>${Object.keys(LABOS).filter(laboFait).length}/${Object.keys(LABOS).length}</b><small>expériences du Labo</small></div><div class="stat"><b>${pbs}/${PROBLEMES.length}</b><small>problèmes rédigés</small></div></div>
    <div class="niveau"><div class="ligne"><span>Niveau ${nv.n} · <b>${nv.titre}</b></span><span>${etat.xp} XP</span></div><div class="barre"><i style="width:${100 * (mg - nv.bas) / (nv.haut - nv.bas)}%"></i></div></div>`;
  if (faibles.length) h += `<section class="partie"><h2>À retravailler</h2><p class="intro">Au moins ${ECHECS_ALERTE} erreurs parmi tes ${MEMOIRE} dernières réponses.</p>${faibles.map(tuile).join('')}</section>`;
  if (manques.length) h += `<section class="partie"><h2>Ce que tes copies oublient</h2><p class="intro">Critères non cochés dans tes auto-évaluations.</p><ul class="manques">${manques.slice(0, 8).map(([t, n]) => `<li>${fmt(t)}${n > 1 ? ` <b>× ${n}</b>` : ''}</li>`).join('')}</ul></section>`;
  poser(h);
}

/* ---------- Clics propres à ces écrans ---------- */
function clicAccueil(a, b) {
  switch (a) {
    case 'onglet': ({ accueil, parcours: ecranParcours, labo: ecranLabos, ecrit: ecranEcrit, bilan: ecranBilan })[b.dataset.v](); return true;
    case 'element': ouvrirElement(elementDe(b.dataset.c) || { t: b.dataset.c.split(':')[0], id: b.dataset.c.split(':')[1] }); return true;
    case 'labo': ecranLabo(b.dataset.id); return true;
    case 'rallonger': rallonger(); accueil(); return true;
    case 'reprendre': if (!reprendreSession()) { localStorage.removeItem(CLE_SESSION); accueil(); } return true;
    case 'vu-reprise': delete etat.accueilRefonte; sauver(); accueil(); return true;
  }
  return false;
}
