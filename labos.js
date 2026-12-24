'use strict';
/* Agrégatix : les animations du Labo. Format décrit en tête de labo.js. Textes en String.raw : antislashs LaTeX simples. */
const R = String.raw;
const mat = (a, b, c, d) => `\\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}`;
const tx = (x, d = 2) => nb(x, d).replace('−', '-').replace(',', '{,}');   // nombre dans une formule
const app = (M, v) => [M[0] * v[0] + M[1] * v[1], M[2] * v[0] + M[3] * v[1]];

/* ================= ALGÈBRE LINÉAIRE ================= */
{
  const MATS = [
    { M: [2, 1, 1, 2], propres: [[45, 3], [135, 1]] },
    { M: [1.5, .5, 0, .5], propres: [[0, 1.5], [180 - Math.atan(2) * 180 / Math.PI, .5]] },
    { M: [1, 1, 0, 1], propres: [[0, 1]] },
    { M: [0, -1, 1, 0], propres: [] }];
  const ecart = (a, b) => { const d = Math.abs(((a - b) % 180 + 180) % 180); return Math.min(d, 180 - d); };
  labo('vecteurs-propres', {
    ch: 'reduction', titre: 'Les directions qui ne tournent pas', ratio: .95,
    idee: R`Fais tourner le vecteur bleu $v$. La flèche orange est son image $Av$. Le plus souvent, $Av$ part dans une autre direction. Cherche les positions où les deux flèches sont **alignées**.`,
    vue: () => [-3.5, 3.5],
    etat: () => ({ m: 0, a: 15, vus: [[], [], [], []], tour: new Set() }),
    ctrl: [{ k: 'm', opts: [[0, 'Symétrique'], [1, 'Triangulaire'], [2, 'Cisaillement'], [3, 'Rotation']] }],
    poignees: s => [{ x: Math.cos(s.a * Math.PI / 180), y: Math.sin(s.a * Math.PI / 180), c: 'a', va: (x, y) => {
      let a = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
      for (const [p] of MATS[s.m].propres) if (ecart(a, p) < 3) a = Math.abs(a - p) < 90 || a - p > 270 ? p : p + 180;
      s.a = a; if (s.m === 3) s.tour.add(Math.floor((a % 180) / 15));
    } }],
    dessine(c, s) {
      const { M, propres } = MATS[s.m], t = s.a * Math.PI / 180, v = [Math.cos(t), Math.sin(t)], w = app(M, v);
      c.axes({ noms: false }); c.cercle([0, 0], 1, 'a', { alpha: .6 });
      c.ligne(Array.from({ length: 121 }, (_, i) => app(M, [Math.cos(i * Math.PI / 60), Math.sin(i * Math.PI / 60)])), 'm', { e: 1.5, tirets: true, alpha: .6 });
      s.vus[s.m].forEach(i => { const p = propres[i][0] * Math.PI / 180; c.droite([0, 0], [Math.cos(p), Math.sin(p)], 'b', { e: 1.5, tirets: true }); });
      s.al = propres.findIndex(([p]) => ecart(s.a, p) < .6);
      if (s.al >= 0) { if (!s.vus[s.m].includes(s.al)) s.vus[s.m].push(s.al); c.droite([0, 0], v, 'b', { e: 7, alpha: .35 }); }
      c.fleche([0, 0], w, 'm', { e: 4 }); c.fleche([0, 0], v, 'a', { e: 4 });
      c.texte(w, 'Av', 'm', { dx: 8, dy: -6 }); c.texte(v, 'v', 'a', { dx: -18, dy: -12 });
    },
    lecture(s) {
      const { M, propres } = MATS[s.m], t = s.a * Math.PI / 180, v = [Math.cos(t), Math.sin(t)], w = app(M, v);
      const ang = Math.acos(borner((v[0] * w[0] + v[1] * w[1]) / Math.hypot(...w), -1, 1)) * 180 / Math.PI;
      return `$A = ${mat(...M.map(x => tx(x, x % 1 ? 1 : 0)))}$ ` + (s.al >= 0 ? `**Aligné : $Av = ${tx(propres[s.al][1], propres[s.al][1] % 1 ? 1 : 0)}\\,v$.** Tu as trouvé une direction propre.` : `Angle entre $v$ et $Av$ : ${nb(ang, 0)}°`);
    },
    missions: [
      { t: R`Matrice symétrique : trouve ses **deux** directions propres. Quel angle font-elles ?`, ok: s => s.vus[0].length === 2 },
      { t: R`Triangulaire : trouve les deux directions propres. Sont-elles encore perpendiculaires ?`, ok: s => s.vus[1].length === 2 },
      { t: R`Cisaillement : trouve la seule droite propre.`, ok: s => s.vus[2].length === 1 },
      { t: R`Rotation : fais un demi-tour complet. Trouves-tu un alignement ?`, ok: s => s.tour.size >= 11 }],
    retenir: R`Un vecteur propre reste sur sa droite ; la valeur propre est le facteur d'étirement.

- Une matrice **symétrique réelle** a une base de vecteurs propres deux à deux orthogonaux : c'est le théorème spectral.
- Une matrice diagonalisable quelconque a aussi une base de vecteurs propres, mais ils ne sont pas forcément orthogonaux.
- Le **cisaillement** a une valeur propre double et une seule droite propre. Il n'est donc pas diagonalisable.
- La **rotation** d'angle droit n'a aucune valeur propre réelle. Elle n'est diagonalisable que sur $\mathbb C$.`,
    ecrit: R`Pour montrer que $A$ est diagonalisable, tu cherches une base de vecteurs propres. Pose-toi ces questions dans l'ordre :

- $A$ est-elle symétrique réelle ?
- A-t-elle $n$ valeurs propres distinctes ?
- L'énoncé donne-t-il un polynôme annulateur scindé à racines simples ?

Si la réponse est non trois fois, regarde d'abord si $\chi_A$ est scindé. S'il ne l'est pas, $A$ n'est pas diagonalisable. S'il l'est, compare la multiplicité de chaque valeur propre $\lambda$ avec $\dim\ker(A - \lambda I)$ : $A$ est diagonalisable si et seulement si ces deux nombres sont toujours égaux.`
  });
}

{
  const e1 = [1, .35], e2 = [-.5, 1], det = e1[0] * e2[1] - e1[1] * e2[0];
  const coord = s => [(s.x * e2[1] - s.y * e2[0]) / det, (e1[0] * s.y - e1[1] * s.x) / det];
  labo('puissances', {
    ch: 'reduction', titre: 'Itérer une matrice', ratio: .95,
    idee: R`On part de $X_0$ et on applique $A$ encore et encore : $X_1 = AX_0$, $X_2 = A^2X_0$… Dans la base des vecteurs propres, tout devient simple : la première coordonnée est multipliée par $\lambda_1$, la seconde par $\lambda_2$. Règle les valeurs propres et déplace $X_0$.`,
    vue: () => [-4, 4],
    etat: () => ({ l1: .9, l2: .6, x: 1.5, y: 2.6, n: 0, joue: true, t: 0 }),
    anime(s, dt) { s.t += dt * 7; s.n = Math.min(24, Math.floor(s.t)); return s.n < 24; },
    ctrl: [{ k: 'l1', lib: R`$\lambda_1$ (droite verte)`, min: -1.3, max: 1.3, pas: .05 }, { k: 'l2', lib: R`$\lambda_2$ (droite rose)`, min: -1.3, max: 1.3, pas: .05 },
      { bouton: '▶ Rejouer les itérations', act: s => { s.t = 0; s.n = 0; s.joue = true; } }],
    poignees: s => [{ x: s.x, y: s.y, c: 'a', va: (x, y) => {
      s.x = x; s.y = y; s.n = 24;
      for (const e of [e1, e2]) { const k = (x * e[0] + y * e[1]) / (e[0] ** 2 + e[1] ** 2); if (Math.abs(k) > .4 && Math.hypot(x - k * e[0], y - k * e[1]) < .14) { s.x = k * e[0]; s.y = k * e[1]; } }   // aimanté par les droites propres
    } }],
    dessine(c, s) {
      c.axes({ noms: false }); c.droite([0, 0], e1, 'b', { e: 1.5, tirets: true }); c.droite([0, 0], e2, 'v', { e: 1.5, tirets: true });
      const [a, b] = coord(s), P = k => { const u = a * s.l1 ** k, v = b * s.l2 ** k; return [u * e1[0] + v * e2[0], u * e1[1] + v * e2[1]]; };
      const pts = Array.from({ length: s.n + 1 }, (_, k) => P(k));
      c.ligne(pts, 'm', { e: 1.5, alpha: .5 }); pts.forEach((p, k) => k && c.point(p, 'm', 5, Math.max(.35, 1 - k / 30)));
      c.texte([s.x, s.y], 'X₀', 'a', { dx: 12, dy: -10 });
    },
    lecture(s) { const [a, b] = coord(s); return `$X_n = ${tx(a)}\\,\\lambda_1^n\\,e_1 ${b < 0 ? '-' : '+'} ${tx(Math.abs(b))}\\,\\lambda_2^n\\,e_2$ avec $\\lambda_1 = ${tx(s.l1)}$ et $\\lambda_2 = ${tx(s.l2)}$`; },
    missions: [
      { t: R`Fais converger $X_n$ vers $0$ en partant loin de l'origine, avec $\lambda_1$ **négative**.`, ok: s => s.l1 < 0 && s.l1 > -1 && Math.abs(s.l2) < 1 && Math.hypot(s.x, s.y) > 1.5 && s.n >= 12 },
      { t: R`Choisis les valeurs propres pour que $X_n$ parte à l'infini **en s'alignant** sur la droite verte.`, ok: s => { const [a] = coord(s); return Math.abs(s.l1) > 1 && Math.abs(s.l2) < .85 && Math.abs(a) > .2 && s.n >= 12; } },
      { t: R`Avec $\lambda_1 = 1{,}2$ et $\lambda_2 = 0{,}5$, trouve quand même un $X_0 \neq 0$ dont les itérés tendent vers $0$.`, ok: s => { const [a, b] = coord(s); return Math.abs(s.l1 - 1.2) < .01 && Math.abs(s.l2 - .5) < .01 && Math.abs(a) < .06 && Math.abs(b) > .5; } }],
    retenir: R`Si $A = PDP^{-1}$, alors $A^n = PD^nP^{-1}$ : chaque coordonnée propre évolue seule.

- Si toutes les valeurs propres sont de module strictement inférieur à $1$, alors $A^n \to 0$.
- Si une valeur propre a un module **strictement plus grand** que l'autre, c'est elle qui domine. Dès que la coordonnée de $X_0$ sur sa droite propre n'est pas nulle, $X_n$ s'aligne sur cette droite.
- Si $X_0$ est exactement sur une droite propre, les $X_n$ y restent, et l'autre valeur propre n'intervient plus.`,
    ecrit: R`Tu t'en sers pour les suites récurrentes linéaires, les chaînes de probabilités à deux états et les systèmes $X_{n+1} = AX_n$. Pense à décomposer $X_0$ sur une base de vecteurs propres plutôt qu'à calculer $P^{-1}$ : c'est plus court.`
  });
}

labo('applications', {
  ch: 'logique-ensembles', titre: 'Injective, surjective, bijective', ratio: .85,
  idee: R`Chaque point de $E$ envoie **une** flèche vers $F$. Touche un point de $E$ : sa flèche passe au point suivant de $F$. Tu peux aussi changer le nombre d'éléments de $F$. Les points de $F$ atteints plusieurs fois sont en rouge, et ceux qui ne sont jamais atteints sont en gris.`,
  vue: () => [-3, 3, -2.6, 2.6],
  etat: () => ({ n: 4, f: [0, 1, 1, 3] }),
  ctrl: [{ k: 'n', opts: [[3, R`$F$ a 3 éléments`], [4, '4 éléments'], [5, '5 éléments']], apres: s => { s.f = s.f.map(j => Math.min(j, s.n - 1)); } }],
  touche(s, x, y) { if (x < 0) { const i = borner(Math.round(1.5 - y), 0, 3); s.f[i] = (s.f[i] + 1) % s.n; } },
  compte: s => Array.from({ length: s.n }, (_, j) => s.f.filter(k => k === j).length),
  dessine(c, s) {
    const yE = i => 1.5 - i, yF = j => ((s.n - 1) / 2 - j) * .9, k = LABOS.applications.compte(s);
    const ovale = x => Array.from({ length: 61 }, (_, i) => [x + .8 * Math.cos(i * Math.PI / 30), 2.3 * Math.sin(i * Math.PI / 30)]);
    c.ligne(ovale(-1.9), 'a', { e: 1.5 }); c.ligne(ovale(1.9), 'm', { e: 1.5 });
    s.f.forEach((j, i) => c.fleche([-1.8, yE(i)], [1.75, yF(j)], k[j] > 1 ? 'f' : 'b', { e: 2.5 }));
    for (let i = 0; i < 4; i++) { c.point([-1.9, yE(i)], 'a', 8); c.texte([-1.9, yE(i)], 'abcd'[i], 'a', { dx: -24, dy: 5 }); }
    for (let j = 0; j < s.n; j++) { c.point([1.9, yF(j)], k[j] > 1 ? 'f' : k[j] ? 'b' : 'd', 8); c.texte([1.9, yF(j)], String(j + 1), k[j] ? 'm' : 'd', { dx: 14, dy: 5 }); }
    c.texte([-2.8, 2.1], 'E', 'a'); c.texte([2.6, 2.1], 'F', 'm');
  },
  lecture(s) {
    const k = LABOS.applications.compte(s), deux = k.findIndex(x => x > 1), zero = k.indexOf(0);
    return (deux < 0 ? '**Injective** : aucun point de $F$ ne reçoit deux flèches. ' : `**Pas injective** : $f(${'abcd'[s.f.indexOf(deux)]}) = f(${'abcd'[s.f.lastIndexOf(deux)]}) = ${deux + 1}$. `)
      + (zero < 0 ? '**Surjective** : tous les points de $F$ sont atteints.' : `**Pas surjective** : $${zero + 1}$ n'a pas d'antécédent.`);
  },
  missions: [
    { t: R`Rends $f$ bijective.`, ok: s => new Set(s.f).size === 4 && s.n === 4 },
    { t: R`Trouve une application surjective qui n'est pas injective. Combien d'éléments $F$ peut-il avoir ?`, ok: s => new Set(s.f).size === s.n && s.n < 4 },
    { t: R`Trouve une application injective qui n'est pas surjective.`, ok: s => new Set(s.f).size === 4 && s.n > 4 }],
  retenir: R`Avec $4$ éléments dans $E$, une application ne peut être injective que si $F$ a au moins $4$ éléments, et surjective que si $F$ en a au plus $4$.

Quand $E$ et $F$ sont finis et ont le **même** nombre d'éléments, être injective et être surjective reviennent au même. C'est faux pour des ensembles infinis : l'application $n \mapsto n + 1$ de $\mathbb N$ dans $\mathbb N$ est injective, mais $0$ n'a pas d'antécédent.`,
  ecrit: R`- Pour l'injectivité, écris : « Soient $x$ et $x'$ dans $E$ tels que $f(x) = f(x')$. Montrons que $x = x'$. »
- Pour la surjectivité, écris : « Soit $y$ dans $F$. Cherchons $x$ dans $E$ tel que $f(x) = y$. »`
});

labo('determinant', {
  ch: 'determinants-dualite', titre: 'Le déterminant est une aire signée', ratio: .9,
  idee: R`Les colonnes $c_1$ et $c_2$ d'une matrice $2 \times 2$ dessinent un parallélogramme. Déplace-les : le déterminant est son aire, avec un signe qui dit dans quel sens on tourne de $c_1$ vers $c_2$.`,
  vue: () => [-3.6, 3.6],
  etat: () => ({ a: [2, .5], b: [.5, 1.8], t: 0 }),
  ctrl: [{ k: 't', lib: R`Remplacer $c_2$ par $c_2 + t\,c_1$ : $t$`, min: -1.5, max: 1.5, pas: .05 }],
  poignees: s => [{ x: s.a[0], y: s.a[1], c: 'a', va: (x, y) => { s.a = [x, y]; s.t = 0; } }, { x: s.b[0], y: s.b[1], c: 'm', va(x, y) {
    const l = Math.hypot(...s.a) || 1, h = (s.a[0] * y - s.a[1] * x) / l; s.t = 0;
    s.b = Math.abs(h) < .1 ? [x + h * s.a[1] / l, y - h * s.a[0] / l] : [x, y];
  } }],
  dessine(c, s) {
    const d = s.a[0] * s.b[1] - s.a[1] * s.b[0], k = Math.abs(d) < 1e-6 ? 'd' : d > 0 ? 'b' : 'f', b2 = [s.b[0] + s.t * s.a[0], s.b[1] + s.t * s.a[1]];
    c.axes();
    if (s.t) { c.droite(s.b, s.a, 'd', { e: 1, tirets: true }); c.poly([[0, 0], s.a, [s.a[0] + s.b[0], s.a[1] + s.b[1]], s.b], 'd', { plein: .06, tirets: true, e: 1 }); }
    c.poly([[0, 0], s.a, [s.a[0] + b2[0], s.a[1] + b2[1]], b2], k, { plein: .25 });
    c.fleche([0, 0], s.a, 'a', { e: 4 }); c.fleche([0, 0], b2, 'm', { e: 4 });
    c.texte(s.a, 'c₁', 'a', { dx: 12, dy: 18 }); c.texte(b2, s.t ? 'c₂ + t c₁' : 'c₂', 'm', { dx: 12, dy: -10 });
  },
  lecture(s) {
    const d = s.a[0] * s.b[1] - s.a[1] * s.b[0];
    return `$\\det${mat(tx(s.a[0], 1), tx(s.b[0] + s.t * s.a[0], 1), tx(s.a[1], 1), tx(s.b[1] + s.t * s.a[1], 1))} \\approx ${tx(d)}$ ` + (Math.abs(d) < 1e-6 ? '**Les colonnes sont liées : la matrice n\'est pas inversible.**' : d > 0 ? '(sens direct)' : '(sens indirect)');
  },
  missions: [
    { t: R`Annule le déterminant sans qu'aucune colonne soit nulle.`, ok: s => Math.abs(s.a[0] * s.b[1] - s.a[1] * s.b[0]) < 1e-6 && Math.hypot(...s.a) > .5 && Math.hypot(...s.b) > .5 },
    { t: R`Rends le déterminant plus petit que $-2$.`, ok: s => s.a[0] * s.b[1] - s.a[1] * s.b[0] < -2 },
    { t: R`Pousse le curseur $t$ jusqu'à $1$ ou $-1$ au moins : le parallélogramme penche. L'aire change-t-elle ?`, ok: s => Math.abs(s.t) >= 1 && Math.abs(s.a[0] * s.b[1] - s.a[1] * s.b[0]) > .3 }],
  retenir: R`Le déterminant est nul si et seulement si les colonnes sont liées : le parallélogramme est alors aplati.

Ajouter à une colonne un multiple d'une autre ne change ni la base ni la hauteur, donc **pas le déterminant**. Échanger deux colonnes change son signe. Multiplier une colonne par $k$ multiplie le déterminant par $k$, donc $\det(kA) = k^n\det A$.`,
  ecrit: R`Pour calculer un déterminant à paramètre, ne développe pas tout de suite : fais apparaître des zéros ou un facteur commun par des opérations $C_j \leftarrow C_j + kC_i$, puis développe suivant la colonne la plus creuse. Le résultat factorisé donne directement les cas où la matrice n'est pas inversible.`
});

{
  const u = (x, y) => [(x + y) * .8, (x + y) * .4];
  labo('noyau-image', {
    ch: 'espaces-vectoriels', titre: 'Noyau, image et théorème du rang', ratio: .95,
    idee: R`L'application $u(x, y) = (x + y)\,(0{,}8 \,;\, 0{,}4)$ écrase tout le plan sur une droite. Fais glisser le curseur pour voir la grille s'aplatir, puis déplace le vecteur $x$ et regarde où atterrit $u(x)$.`,
    vue: () => [-3.4, 3.4],
    etat: () => ({ t: 0, x: 1.8, y: 1, max: 0 }),
    anime(s, dt) { s.t = Math.min(1, s.t + dt / 2.2); return s.t < 1; },
    ctrl: [{ k: 't', lib: 'Écrasement', min: 0, max: 1, pas: .01, f: v => nb(100 * v, 0) + ' %' }, { bouton: '▶ Écraser le plan', act: s => { s.t = 0; s.joue = true; } }],
    poignees: s => [{ x: s.x, y: s.y, c: 'a', va(x, y) { const h = (x + y) / 2, d = (x + y - 2) / 2; if (Math.abs(x + y) < .16) { x -= h; y -= h; } else if (Math.abs(x + y - 2) < .16) { x -= d; y -= d; } s.x = x; s.y = y; } }],
    dessine(c, s) {
      s.max = Math.max(s.max, s.t); c.axes({ grille: false, noms: false });
      const T = (x, y) => { const v = u(x, y); return [(1 - s.t) * x + s.t * v[0], (1 - s.t) * y + s.t * v[1]]; }, k = x => `hsl(${(x + 6) * 25}, 75%, 65%)`;
      for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) c.point(T(i, j), k(i + j), 4, .85);
      c.droite([0, 0], [1, -1], 'f', { e: 2.5, alpha: 1 - .5 * s.t }); c.droite([0, 0], [2, 1], 'b', { e: 2.5, alpha: .4 + .6 * s.t });
      c.texte([-2.6, 2.6], 'ker u', 'f', { dx: 12, dy: 4 }); c.texte([2.5, 1.25], 'Im u', 'b', { dx: -10, dy: 24 });
      const v = u(s.x, s.y), a = u(1, 1);
      c.droite([s.x, s.y], [1, -1], 'a', { e: 1, tirets: true, alpha: .7 }); c.point(a, 'm', 7); c.texte(a, 'b', 'm', { dx: -4, dy: -14 });
      c.fleche([0, 0], v, 't', { e: 3.5 }); c.texte(v, 'u(x)', 't', { dx: 10, dy: 20 }); c.fleche([0, 0], [s.x, s.y], 'a', { e: 3.5 }); c.texte([s.x, s.y], 'x', 'a', { dx: 14, dy: -10 });
    },
    lecture(s) { const v = u(s.x, s.y); return `$x = (${tx(s.x, 1)}\\,;\\,${tx(s.y, 1)})$ donne $u(x) = (${tx(v[0], 1)}\\,;\\,${tx(v[1], 1)})$. ` + (Math.abs(s.x + s.y) < 1e-6 ? '**$x$ est dans le noyau.**' : Math.abs(s.x + s.y - 2) < 1e-6 ? '**$u(x) = b$.**' : ''); },
    missions: [
      { t: R`Écrase complètement le plan : tous les points d'une même couleur ont la même image.`, ok: s => s.t >= .99 },
      { t: R`Trouve un vecteur $x \neq 0$ dont l'image est nulle.`, ok: s => Math.abs(s.x + s.y) < 1e-6 && Math.hypot(s.x, s.y) > .7 },
      { t: R`On a $u(1, 1) = b$ (point orange). Trouve une **autre** solution de $u(x) = b$, loin de $(1, 1)$.`, ok: s => Math.abs(s.x + s.y - 2) < 1e-6 && Math.hypot(s.x - 1, s.y - 1) > .9 }],
    retenir: R`Le plan est de dimension $2$. L'application écrase une dimension, celle du noyau, et il en reste une, celle de l'image. C'est le théorème du rang, valable quand $E$ est de dimension finie : $$\dim E = \dim\ker u + \mathrm{rg}\,u.$$

Les vecteurs de même image forment une droite parallèle au noyau. Les solutions de $u(x) = b$, quand il y en a, sont donc $x_0 + \ker u$ : une solution particulière plus le noyau.`,
    ecrit: R`Pour un endomorphisme $u$ d'un espace de dimension **finie**, être injectif, être surjectif et être bijectif reviennent au même. Pour montrer que $u$ est bijectif, il suffit donc de montrer que $\ker u = \{0\}$. Attention : le théorème du rang ne dit pas que $\ker u$ et $\mathrm{Im}\,u$ sont supplémentaires.`
  });
}

{
  const X0 = [1.3, .9, 2], pr = p => [p[0] + .5 * p[1], .45 * p[1] + p[2] - .9];
  labo('projection', {
    ch: 'quadratique-euclidien', titre: 'La plus courte distance est à angle droit', ratio: .85,
    idee: R`Le point $x$ flotte au-dessus du plan $F$. Déplace $m$ dans $F$ pour rendre la distance $\|x - m\|$ la plus petite possible, et surveille les deux produits scalaires.`,
    vue: () => [-1.8, 3.6, -1.7, 2.7],
    etat: () => ({ x: -.4, y: -.6 }),
    poignees: s => [{ x: pr([s.x, s.y, 0])[0], y: pr([s.x, s.y, 0])[1], c: 'm', va(X, Y) {
      let y = borner((Y + .9) / .45, -1.5, 2.3), x = borner(X - .5 * y, -1.3, 2.4);
      if (Math.abs(x - X0[0]) < .1) x = X0[0]; if (Math.abs(y - X0[1]) < .16) y = X0[1]; s.x = x; s.y = y;
    } }],
    dessine(c, s) {
      const m = [s.x, s.y, 0], d = Math.hypot(X0[0] - s.x, X0[1] - s.y, X0[2]), bon = d < 2.0001;
      c.poly([[-1.5, -1.7, 0], [2.6, -1.7, 0], [2.6, 2.6, 0], [-1.5, 2.6, 0]].map(pr), 'a', { plein: .13, e: 1.5 });
      for (let i = -1; i <= 2; i++) { c.seg(pr([i, -1.7, 0]), pr([i, 2.6, 0]), 'a', { e: 1, alpha: .25 }); c.seg(pr([-1.5, i, 0]), pr([2.6, i, 0]), 'a', { e: 1, alpha: .25 }); }
      c.fleche(pr([0, 0, 0]), pr([1, 0, 0]), 'b'); c.fleche(pr([0, 0, 0]), pr([0, 1, 0]), 'v'); c.texte(pr([1, 0, 0]), 'e₁', 'b', { dx: -4, dy: 20 }); c.texte(pr([0, 1, 0]), 'e₂', 'v', { dx: -6, dy: -8 });
      c.seg(pr(m), pr(X0), bon ? 'b' : 'm', { e: bon ? 4 : 2.5 }); c.point(pr(X0), 't', 7); c.texte(pr(X0), 'x', 't', { dx: 12 }); c.texte(pr(m), bon ? 'm = p(x)' : 'm', 'm', { dx: 14, dy: 20 }); c.texte(pr([2.6, -1.7, 0]), 'F', 'a', { dx: -22, dy: -6 });
      if (bon) { const q = .22; c.ligne([pr([s.x + q, s.y, 0]), pr([s.x + q, s.y, q]), pr([s.x, s.y, q])], 'b'); c.ligne([pr([s.x, s.y + 1.6 * q, 0]), pr([s.x, s.y + 1.6 * q, q]), pr([s.x, s.y, q])], 'b'); }
    },
    lecture(s) { const a = X0[0] - s.x, b = X0[1] - s.y, d = Math.hypot(a, b, 2); return `$\\|x - m\\| = ${tx(d, 3)}$ ; $\\langle x - m, e_1\\rangle = ${tx(a)}$ et $\\langle x - m, e_2\\rangle = ${tx(b)}$`; },
    missions: [
      { t: R`Annule $\langle x - m, e_1\rangle$ **sans** annuler l'autre produit scalaire. La distance est-elle minimale ?`, ok: s => s.x === X0[0] && Math.abs(s.y - X0[1]) > .4 },
      { t: R`Trouve la position qui rend la distance minimale.`, ok: s => s.x === X0[0] && s.y === X0[1] }],
    retenir: R`Soit $F$ un sous-espace de dimension finie. Le minimum de $\|x - m\|$ pour $m \in F$ est atteint en un seul point, le projeté orthogonal $p(x)$. Il est caractérisé par $x - p(x) \perp F$, c'est-à-dire $\langle x - p(x), e_i\rangle = 0$ pour **chaque** vecteur $e_i$ d'une base de $F$.

Comme $p(x)$ et $x - p(x)$ sont orthogonaux, le théorème de Pythagore donne $d(x, F)^2 = \|x\|^2 - \|p(x)\|^2$.`,
    ecrit: R`« Déterminer $\displaystyle\min_{a, b}\int_0^1 (t^2 - at - b)^2\,\mathrm dt$ » est exactement ce dessin, dans un espace de fonctions. Tu reconnais le carré d'une distance à un sous-espace, tu écris les équations d'orthogonalité, puis tu résous le petit système en $a$ et $b$. Aucune dérivée partielle n'est nécessaire.`
  });
}

labo('quadratique', {
  ch: 'quadratique-euclidien', titre: 'Signature d\'une forme quadratique', ratio: .9,
  idee: R`On colorie le plan selon le signe de $q(x, y) = ax^2 + 2bxy + cy^2$ : vert si $q > 0$, rouge si $q < 0$. La courbe verte a pour équation $q = 1$ et la courbe rouge $q = -1$. Change $a$, $b$, $c$ et observe la signature.`,
  vue: () => [-2.6, 2.6],
  etat: () => ({ a: 1, b: 0, c: 1 }),
  ctrl: [{ k: 'a', lib: '$a$', min: -2, max: 2, pas: .25 }, { k: 'b', lib: '$b$', min: -2, max: 2, pas: .25 }, { k: 'c', lib: '$c$', min: -2, max: 2, pas: .25 }],
  dessine(c, s) {
    const N = 44, w = (c.x1 - c.x0) / N, q = (x, y) => s.a * x * x + 2 * s.b * x * y + s.c * y * y;
    for (let i = 0; i < N; i++) for (let j = 0; j * w < c.y1 - c.y0; j++) {
      const x = c.x0 + (i + .5) * w, y = c.y0 + (j + .5) * w, v = q(x, y); if (Math.abs(v) < 1e-9) continue;
      c.x.globalAlpha = Math.min(.5, .1 + .07 * Math.abs(v)); c.x.fillStyle = COUL[v > 0 ? 'b' : 'f']; c.x.fillRect(c.X(x - w / 2), c.Y(y + w / 2), c.L / N + .5, c.L / N + .5);
    }
    c.x.globalAlpha = 1; c.axes({ grille: false });
    for (const sg of [1, -1]) c.ligne(Array.from({ length: 1441 }, (_, i) => { const t = i * Math.PI / 720, v = sg * q(Math.cos(t), Math.sin(t)); const r = v > .012 ? 1 / Math.sqrt(v) : NaN; return [r * Math.cos(t), r * Math.sin(t)]; }), sg > 0 ? 'b' : 'f', { e: 2.6 });
    const t = .5 * Math.atan2(2 * s.b, s.a - s.c); for (const k of [0, Math.PI / 2]) c.droite([0, 0], [Math.cos(t + k), Math.sin(t + k)], 't', { e: 1, tirets: true, alpha: .6 });
  },
  lecture(s) {
    const T = s.a + s.c, D = s.a * s.c - s.b * s.b, r = Math.sqrt((s.a - s.c) ** 2 / 4 + s.b * s.b), l = [T / 2 + r, T / 2 - r], p = l.filter(x => x > 1e-9).length, n = l.filter(x => x < -1e-9).length;
    return `$${mat(tx(s.a), tx(s.b), tx(s.b), tx(s.c))}$ a pour valeurs propres $${tx(l[0])}$ et $${tx(l[1])}$. **Signature $(${p}, ${n})$**, rang ${p + n}${p === 2 ? ' : définie positive' : n === 2 ? ' : définie négative' : p + n < 2 ? ' : dégénérée' : ''}. $ac - b^2 = ${tx(D)}$`;
  },
  missions: [
    { t: R`Avec $a > 0$ et $c > 0$, fabrique pourtant une zone rouge. La signature est alors $(1, 1)$.`, ok: s => s.a > 0 && s.c > 0 && s.a * s.c < s.b * s.b },
    { t: R`Obtiens une forme définie positive avec $b \neq 0$. À quoi ressemble la courbe $q = 1$ ?`, ok: s => s.a > 0 && s.b !== 0 && s.a * s.c > s.b * s.b },
    { t: R`Obtiens une forme non nulle mais **dégénérée**, avec $b \neq 0$ : tout un axe où $q$ s'annule sans changer de signe.`, ok: s => s.b !== 0 && Math.abs(s.a * s.c - s.b * s.b) < 1e-9 }],
  retenir: R`Des coefficients diagonaux positifs ne suffisent **pas** pour que $q$ soit positive. En dimension $2$, on regarde d'abord le signe de $ac - b^2$.

- Si $ac - b^2 > 0$ et $a > 0$, $q$ est définie positive et la courbe $q = 1$ est une ellipse. Si $a < 0$, $q$ est définie négative et la courbe $q = 1$ est vide.
- Si $ac - b^2 < 0$, la signature est $(1, 1)$ et la courbe $q = 1$ est une hyperbole.
- Si $ac - b^2 = 0$ et $q \neq 0$, le rang est $1$. La courbe $q = 1$ est formée de deux droites parallèles si $q \ge 0$, et elle est vide si $q \le 0$.

Les axes en pointillés sont des directions propres de la matrice : ils sont orthogonaux, d'après le théorème spectral.`,
  ecrit: R`La signature se lit de deux façons : sur les signes des valeurs propres de la matrice symétrique, ou sur les signes des carrés dans la réduction de Gauss, à condition que les formes linéaires élevées au carré soient indépendantes. La réduction de Gauss évite le polynôme caractéristique.`
});

/* ================= TOPOLOGIE, SUITES ================= */
{
  const P = [.5, .7, 1, 1.2, 1.5, 2, 3, 4, 6, 10, Infinity];
  const N = (p, x, y) => p === Infinity ? Math.max(Math.abs(x), Math.abs(y)) : (Math.abs(x) ** p + Math.abs(y) ** p) ** (1 / p);
  labo('normes', {
    ch: 'topologie', titre: 'La forme de la boule unité', ratio: .95,
    idee: R`Pour $N_p(x, y) = (|x|^p + |y|^p)^{1/p}$, voici l'ensemble des vecteurs tels que $N_p \le 1$. Change $p$ : la « boule » se déforme. Le segment orange relie deux points de la boule.`,
    vue: () => [-1.55, 1.55],
    etat: () => ({ i: 5 }),
    ctrl: [{ k: 'i', lib: '$p$', min: 0, max: 10, pas: 1, f: i => P[i] === Infinity ? '∞' : nb(P[i], P[i] % 1 ? 1 : 0) }],
    dessine(c, s) {
      const p = P[s.i], b = q => Array.from({ length: 361 }, (_, i) => { const t = i * Math.PI / 180, r = 1 / N(q, Math.cos(t), Math.sin(t)); return [r * Math.cos(t), r * Math.sin(t)]; });
      c.axes({ pasX: 1, pasY: 1 }); c.ligne(b(1), 'd', { e: 1, tirets: true }); c.ligne(b(Infinity), 'd', { e: 1, tirets: true });
      c.poly(b(p), p < 1 ? 'f' : 'a', { plein: .22, e: 3 }); c.seg([1, 0], [0, 1], 'm', { e: 3 }); c.point([1, 0], 'm', 6); c.point([0, 1], 'm', 6); c.point([.5, .5], N(p, .5, .5) > 1 + 1e-9 ? 'f' : 'b', 7);
      c.texte([.5, .5], 'milieu', N(p, .5, .5) > 1 + 1e-9 ? 'f' : 'b', { dx: 10, dy: -10 });
    },
    lecture(s) { const p = P[s.i], v = N(p, .5, .5); return `Au milieu : $N_p(\\tfrac12, \\tfrac12) = ${tx(v)}$. ` + (p < 1 ? '**Le milieu sort de la boule : elle n\'est pas convexe, $N_p$ n\'est pas une norme.**' : 'Le milieu reste dans la boule.'); },
    missions: [
      { t: R`Obtiens la boule de $\|\cdot\|_1$, le losange.`, ok: s => P[s.i] === 1 },
      { t: R`Obtiens la boule de $\|\cdot\|_\infty$, le carré.`, ok: s => P[s.i] === Infinity },
      { t: R`Trouve un $p$ pour lequel le milieu sort de la boule. Quel axiome de norme est violé ?`, ok: s => P[s.i] < 1 }],
    retenir: R`L'inégalité triangulaire se **voit** : c'est la convexité de la boule. Si $N(u) \le 1$ et $N(v) \le 1$, alors $N\!\left(\frac{u + v}2\right) \le \frac{N(u) + N(v)}2 \le 1$.

Pour $p \ge 1$, toutes ces boules s'emboîtent entre le losange et le carré. Dans $\mathbb R^2$, on a en effet $$\|x\|_\infty \le \|x\|_2 \le \|x\|_1 \le 2\|x\|_\infty.$$ C'est un exemple de l'équivalence des normes en dimension finie.`,
    ecrit: R`En dimension **finie**, toutes les normes sont équivalentes : le fait qu'une partie soit ouverte, fermée ou bornée, ou qu'une suite converge, ne dépend pas de la norme choisie. En dimension infinie, c'est faux : sur $\mathcal C^0([0, 1])$, $\|\cdot\|_1$ et $\|\cdot\|_\infty$ ne sont pas équivalentes. Dis toujours pour quelle norme tu travailles.`
  });
}

{
  const S = { a: [n => 1 + 2 * (-1) ** n / n, 1], b: [n => 1 + 1 / Math.sqrt(n), 1], c: [n => (-1) ** n, null] };
  const rang = s => { let N = 1; for (let n = 1; n <= 4000; n++) if (Math.abs(S[s.m][0](n) - s.l) > s.e) N = n + 1; return N > 3990 ? null : N; };
  labo('epsilon-n', {
    ch: 'reels-suites', titre: 'Le jeu de ε et N', ratio: .8,
    idee: R`Tu choisis la tolérance $\varepsilon$ : une bande autour de $\ell$. La suite « gagne » si, à partir d'un rang $N$, **tous** ses termes restent dans la bande. Elle converge si elle gagne pour **chaque** $\varepsilon$.`,
    vue: () => [-2, 62, -1.6, 2.9],
    etat: () => ({ m: 'a', e: .8, l: 1 }),
    ctrl: [{ k: 'm', opts: [['a', R`$1 + \frac{2(-1)^n}n$`], ['b', R`$1 + \frac1{\sqrt n}$`], ['c', '$(-1)^n$']], apres: s => { s.l = s.m === 'c' ? 0 : 1; } }, { k: 'e', lib: R`$\varepsilon$`, min: .05, max: 1.6, pas: .05 }],
    poignees: s => [{ x: 0, y: s.l, c: 'b', va: (x, y) => { s.l = Math.round(borner(y, -1.3, 2.2) * 20) / 20; } }],
    dessine(c, s) {
      const N = rang(s); c.style('b', 1, false, .16); c.x.fillRect(0, c.Y(s.l + s.e), c.L, c.Y(s.l - s.e) - c.Y(s.l + s.e)); c.x.globalAlpha = 1;
      c.axes({ grille: false, pasX: 10 }); c.droite([0, s.l], [1, 0], 'b', { e: 1.5, tirets: true });
      if (N && N < 62) { c.seg([N - .5, -1.6], [N - .5, 2.9], 'm', { e: 2, tirets: true }); c.texte([N - .5, 2.6], 'N = ' + N, 'm', { dx: N > 45 ? -58 : 6, police: '600 13px system-ui' }); }
      for (let n = 1; n <= 61; n++) { const u = S[s.m][0](n); c.point([n, u], Math.abs(u - s.l) <= s.e ? 'b' : 'f', 3.4); }
      c.texte([0, s.l], 'ℓ', 'b', { dx: 14, dy: -10 });
    },
    lecture(s) { const N = rang(s); return `$\\ell = ${tx(s.l)}$, $\\varepsilon = ${tx(s.e)}$ : ` + (N ? `gagné, $N = ${N}$ convient.` : '**aucun rang $N$ ne convient** : il reste toujours des termes dehors.'); },
    missions: [
      { t: R`Première suite, $\ell = 1$ : prends $\varepsilon \le 0{,}1$ et lis le rang $N$.`, ok: s => s.m === 'a' && s.l === 1 && s.e <= .1 + 1e-9 },
      { t: R`Première suite : place $\ell$ sur une **mauvaise** valeur, à une distance d'au moins $0{,}2$ de $1$, et trouve un $\varepsilon$ pour lequel elle perd.`, ok: s => s.m === 'a' && Math.abs(s.l - 1) > .15 && !rang(s) },
      { t: R`Suite $(-1)^n$ : trouve un $\varepsilon$ qui la fait perdre pour $\ell = 0$.`, ok: s => s.m === 'c' && s.l === 0 && !rang(s) }],
    retenir: R`$$\forall \varepsilon > 0,\ \exists N,\ \forall n \ge N,\ |u_n - \ell| \le \varepsilon.$$ L'ordre compte : $N$ est choisi **après** $\varepsilon$, donc il en dépend. Pour montrer qu'une suite ne converge pas vers $\ell$, un seul mauvais $\varepsilon$ suffit.`,
    ecrit: R`Reviens aux $\varepsilon$ seulement si aucun théorème du cours ne s'applique. Commence toujours par « Soit $\varepsilon > 0$. ».

L'exemple type est le lemme de Cesàro, où l'on étudie une moyenne $\frac1n\sum v_k$ avec $v_k \to 0$. On coupe la somme en deux. Le début contient un nombre fixé de termes, donc sa somme divisée par $n$ tend vers $0$. Dans la suite de la somme, tous les termes sont plus petits que $\varepsilon$ en valeur absolue.`
  });
}

{
  const F = { r: { f: x => Math.sqrt(Math.max(0, 2 + x)), v: [-2.3, 5.2, -.6, 3.6], b: [-2, 5], u: 4.6 }, c: { f: Math.cos, v: [-.35, 1.75, -.2, 1.3], b: [0, 1.57], u: .1 }, l: { f: (x, s) => s.r * x * (1 - x), v: [-.08, 1.12, -.08, 1.12], b: [0, 1], u: .15 } };
  const it = (s, n) => { let u = s.u; for (let i = 0; i < n; i++) u = F[s.m].f(u, s); return u; };
  labo('cobweb', {
    ch: 'reels-suites', titre: 'Suites récurrentes : l\'escalier et l\'escargot', ratio: .9,
    idee: R`Voici comment construire une suite $u_{n+1} = f(u_n)$ sur un dessin. Depuis $u_n$ sur l'axe, on rejoint la courbe à la verticale : on lit $f(u_n)$. On rejoint ensuite la droite $y = x$ à l'horizontale : son abscisse est $u_{n+1}$. Puis on recommence. Déplace $u_0$ sur l'axe et lance l'itération.`,
    vue: s => F[s.m].v,
    etat: () => ({ m: 'r', u: 4.6, n: 1, r: 2.8, t: 0, hs: new Set() }),
    anime(s, dt) { s.t += dt * 5; s.n = Math.min(40, 1 + Math.floor(s.t)); return s.n < 40; },
    ctrl: [{ k: 'm', opts: [['r', R`$\sqrt{2 + x}$`], ['c', R`$\cos x$`], ['l', '$r\\,x(1 - x)$']], apres: s => { s.u = F[s.m].u; s.n = 1; s.joue = false; } }, { k: 'r', lib: '$r$', min: 1, max: 4, pas: .05, si: s => s.m === 'l' }, { k: 'n', lib: 'Nombre d\'étapes', min: 0, max: 40, pas: 1, apres: s => { s.joue = false; } }, { bouton: '▶ Itérer', act: s => { s.t = 0; s.n = 0; s.joue = true; } }],
    poignees: s => [{ x: s.u, y: 0, c: 'a', va: x => { s.u = borner(x, ...F[s.m].b); } }],
    dessine(c, s) {
      const g = F[s.m]; c.axes({ grille: false }); c.droite([0, 0], [1, 1], 'd', { e: 1.5 }); c.courbe(x => x < g.b[0] - 1e-9 && s.m === 'r' ? NaN : g.f(x, s), 'm', { e: 3 });
      let u = s.u; const p = [[u, 0]]; for (let i = 0; i < s.n; i++) { const v = g.f(u, s); p.push([u, v], [v, v]); u = v; }
      c.ligne(p, 'a', { e: 1.8 }); for (let i = 2; i < p.length; i += 2) c.point([p[i][0], 0], 'a', 2.6, .8);
      c.texte([s.u, 0], 'u₀', 'a', { dx: -6, dy: -20 }); if (s.m === 'r' && s.n >= 5) s.hs.add(s.u > 2.2 ? 'h' : s.u < 1.8 ? 'b' : 'm');
    },
    lecture(s) { const a = it(s, s.n), b = it(s, s.n + 1); return `$u_{${s.n}} \\approx ${tx(a, 4)}$, $u_{${s.n + 1}} \\approx ${tx(b, 4)}$` + (Math.abs(a - b) < 5e-5 ? ' : **stabilisé sur un point fixe.**' : ''); },
    missions: [
      { t: R`$\sqrt{2 + x}$ : itère depuis un $u_0 > 2$, puis depuis un $u_0 < 2$. La suite est monotone dans les deux cas, mais dans quel sens ?`, ok: s => s.hs.has('h') && s.hs.has('b') },
      { t: R`$\cos x$ : $f$ est décroissante près du point fixe. Observe l'escargot sur au moins $12$ étapes.`, ok: s => s.m === 'c' && s.n >= 12 },
      { t: R`$r\,x(1 - x)$ : trouve un $r$ pour lequel la suite ne converge pas et finit par **alterner entre deux valeurs**.`, ok: s => { if (s.m !== 'l' || s.n < 30) return false; const a = it(s, 400), b = it(s, 401), c = it(s, 402); return Math.abs(a - c) < 1e-3 && Math.abs(a - b) > .05; } }],
    retenir: R`On suppose que $u_0$ est dans un intervalle stable par $f$.

- Si $f$ est **croissante** sur cet intervalle, $(u_n)$ est monotone, et le signe de $u_1 - u_0$ donne son sens. Le dessin est un escalier.
- Si $f$ est **décroissante**, $(u_{2n})$ et $(u_{2n+1})$ sont monotones de sens contraires. Le dessin est un escargot.
- Soit $\ell$ un point fixe où $f$ est dérivable. Si $|f'(\ell)| < 1$, il attire les suites qui partent assez près de lui. Si $|f'(\ell)| > 1$, il les repousse.`,
    ecrit: R`La rédaction tient en quatre étapes.

- On trouve un intervalle **fermé** $I$, stable par $f$ et contenant $u_0$.
- On montre par récurrence que la suite est monotone.
- On montre qu'elle est bornée : elle converge donc vers un réel $\ell \in I$.
- Comme $f$ est continue, $\ell$ est un point fixe de $f$.

Si $|f'| \le k < 1$ sur $I$, l'inégalité des accroissements finis donne aussi la vitesse : $|u_n - \ell| \le k^n|u_0 - \ell|$.`
  });
}

labo('newton', {
  ch: 'analyse-numerique', titre: 'Newton : le nombre de décimales double', ratio: .85,
  idee: R`On remplace la courbe par sa tangente et on prend le point où elle coupe l'axe. Déplace $x_0$ et ajoute des étapes.`,
  vue: s => s.m === 'a' ? [-.4, 4.4, -3, 9] : [-6, 6, -2.4, 2.4],
  etat: () => ({ m: 'a', x: 3.6, n: 1 }),
  ctrl: [{ k: 'm', opts: [['a', '$x^2 - 2$'], ['b', R`$\arctan x$`]], apres: s => { s.x = s.m === 'a' ? 3.6 : 1; s.n = 1; } }, { k: 'n', lib: 'Étapes', min: 0, max: 7, pas: 1 }],
  poignees: s => [{ x: s.x, y: 0, c: 'a', va: x => { s.x = s.m === 'a' ? borner(x, .35, 4.2) : borner(x, -5, 5); } }],
  dessine(c, s) {
    const f = s.m === 'a' ? x => x * x - 2 : Math.atan, d = s.m === 'a' ? x => 2 * x : x => 1 / (1 + x * x); c.axes({ grille: false }); c.courbe(f, 'm', { e: 3 });
    let x = s.x; for (let i = 0; i < s.n && Math.abs(x) < 1e6; i++) { const y = x - f(x) / d(x); c.seg([x, 0], [x, f(x)], 'd', { e: 1.2, tirets: true }); c.seg([x, f(x)], [y, 0], 'a', { e: 2 }); c.point([x, f(x)], 'm', 4); c.point([y, 0], 'b', 4.5); x = y; }
    c.texte([s.x, 0], 'x₀', 'a', { dx: -6, dy: 26 });
  },
  lecture(s) {
    const f = s.m === 'a' ? x => x * x - 2 : Math.atan, d = s.m === 'a' ? x => 2 * x : x => 1 / (1 + x * x), l = s.m === 'a' ? Math.SQRT2 : 0; let x = s.x; const e = [];
    for (let i = 0; i <= s.n; i++) { const v = Math.abs(x - l); e.push(v > 1e4 ? 'énorme' : v < 1e-15 ? '< 10⁻¹⁵' : v >= .01 ? nb(v, 2) : v.toExponential(0).replace('e-', ' × 10^-').replace(/\^-(\d+)/, (_, n) => '⁻' + n.replace(/\d/g, k => '⁰¹²³⁴⁵⁶⁷⁸⁹'[k]))); x = x - f(x) / d(x); }
    return 'Erreurs successives : ' + e.join(' → ');
  },
  missions: [
    { t: R`$x^2 - 2$ : pars d'au moins $x_0 = 3$ et descends sous $10^{-10}$ d'erreur. Combien d'étapes faut-il ?`, ok: s => { if (s.m !== 'a' || s.x < 3) return false; let x = s.x; for (let i = 0; i < s.n; i++) x = (x + 2 / x) / 2; return Math.abs(x - Math.SQRT2) < 1e-10; } },
    { t: R`$\arctan x$ : trouve un $x_0$ pour lequel la méthode **diverge**.`, ok: s => s.m === 'b' && Math.abs(s.x) > 1.3918 && s.n >= 3 }],
  retenir: R`Si $f$ est de classe $\mathcal C^2$, l'erreur près d'une racine simple vérifie $e_{n+1} \approx C\,e_n^2$ : le nombre de décimales exactes double à peu près à chaque étape. Mais partir trop loin peut faire diverger la méthode.`,
  ecrit: R`Pour $f$ de classe $\mathcal C^2$, strictement croissante et **convexe**, partir à droite de la racine garantit une suite décroissante et minorée par la racine. Elle converge donc, et par continuité sa limite est la racine. Démontre d'abord cette convergence. La vitesse quadratique vient ensuite, avec l'inégalité de Taylor-Lagrange.`
});

/* ================= FONCTIONS ================= */
{
  const F = { s: { f: Math.sin, a: k => k % 2 ? (-1) ** ((k - 1) / 2) : 0, n: '\\sin x' }, e: { f: Math.exp, a: () => 1, n: 'e^x' }, l: { f: x => x > -1 ? Math.log(1 + x) : NaN, a: k => k ? (-1) ** (k + 1) / k : 0, n: '\\ln(1 + x)', c: 1 }, i: { f: x => 1 / (1 + x * x), a: k => k % 2 ? 0 : (-1) ** (k / 2), n: '\\frac1{1 + x^2}', c: 1 } };
  const T = (g, x, n) => { let t = 0, p = 1; for (let k = 0; k <= n; k++) { t += F[g].a(k) * p * (F[g].c ? 1 : 1); p *= F[g].c ? x : x / (k + 1); } return t; };
  labo('taylor', {
    ch: 'series-entieres', titre: 'Taylor : approcher, et le mur du rayon', ratio: .85,
    idee: R`La courbe orange est celle de $f$, et la bleue celle de son polynôme de Taylor en $0$ d'ordre $n$. Augmente $n$ et déplace le point pour lire l'erreur.`,
    vue: s => s.g === 'e' ? [-4, 4, -3, 9] : s.g === 's' ? [-7, 7, -3.4, 3.4] : [-2.6, 2.6, -2.4, 2.4],
    etat: () => ({ g: 's', n: 1, x: 1.5 }),
    ctrl: [{ k: 'g', opts: [['s', R`$\sin x$`], ['e', '$e^x$'], ['l', R`$\ln(1 + x)$`], ['i', R`$\frac1{1 + x^2}$`]], apres: s => { s.x = 1.5; } }, { k: 'n', lib: 'Ordre $n$', min: 0, max: 20, pas: 1 }],
    poignees: s => [{ x: s.x, y: 0, c: 't', va: x => { s.x = borner(x, s.g === 'l' ? -.95 : -6.8, s.g === 's' ? 6.8 : s.g === 'e' ? 3.9 : 2.5); } }],
    dessine(c, s) {
      const g = F[s.g]; c.axes({ grille: false }); if (g.c) { c.style('b', 1, false, .1); c.x.fillRect(c.X(-1), 0, c.X(1) - c.X(-1), c.H); c.x.globalAlpha = 1; }
      c.courbe(g.f, 'm', { e: 3.2 }); c.courbe(x => T(s.g, x, s.n), 'a', { e: 2.4 }); c.seg([s.x, g.f(s.x)], [s.x, borner(T(s.g, s.x, s.n), c.y0 - 1, c.y1 + 1)], 'f', { e: 4 });
      if (g.c) c.etiquette(c.X(0), 18, 'zone de convergence', 'b', 'center');
    },
    lecture(s) { const e = Math.abs(F[s.g].f(s.x) - T(s.g, s.x, s.n)); return `En $x = ${tx(s.x)}$ : erreur $|f(x) - P_{${s.n}}(x)| \\approx ${e > 1e5 ? '\\text{énorme}' : tx(e, 4)}$`; },
    missions: [
      { t: R`$\sin$ : place le point au-delà de $x = 3$ et rends l'erreur plus petite que $0{,}1$.`, ok: s => s.g === 's' && s.x >= 3 && Math.abs(Math.sin(s.x) - T('s', s.x, s.n)) < .1 },
      { t: R`$\frac1{1 + x^2}$ : place le point au-delà de $x = 1{,}2$ et monte à l'ordre $12$ ou plus. Que fait l'erreur ?`, ok: s => s.g === 'i' && s.x >= 1.2 && s.n >= 12 },
      { t: R`$\ln(1 + x)$ : place le point dans la zone verte, à une distance de $0$ comprise entre $0{,}3$ et $0{,}7$, et obtiens une erreur inférieure à $0{,}001$.`, ok: s => s.g === 'l' && Math.abs(s.x) <= .7 && Math.abs(s.x) > .3 && Math.abs(F.l.f(s.x) - T('l', s.x, s.n)) < .001 }],
    retenir: R`Pour $\sin$ et $\exp$, le rayon de convergence est infini : à $x$ fixé, l'erreur tend vers $0$ quand $n$ augmente. La fonction $\frac1{1 + x^2}$ est pourtant de classe $\mathcal C^\infty$ sur tout $\mathbb R$, mais augmenter $n$ ne sert à rien dès que $|x| \ge 1$, car la série $\sum(-1)^nx^{2n}$ diverge. L'obstacle se voit dans $\mathbb C$ : le dénominateur $1 + x^2$ s'annule en $x = \pm i$, à distance $1$ de l'origine.`,
    ecrit: R`Ne confonds pas deux notions. Un **développement limité** décrit le comportement près de $0$, à un ordre fixé. Un **développement en série entière** est une égalité exacte sur un intervalle $]-r, r[$. Pour montrer qu'une fonction de classe $\mathcal C^\infty$ est développable en série entière, il faut prouver que, pour chaque $x$ de cet intervalle, le reste de Taylor tend vers $0$ quand $n \to \infty$.`
  });
}

labo('accroissements-finis', {
  ch: 'fonctions', titre: 'Accroissements finis : la tangente parallèle', ratio: .85,
  idee: R`Déplace $a$ et $b$ sur la courbe, puis fais glisser $c$ entre les deux jusqu'à ce que la tangente devienne **parallèle à la corde**.`,
  vue: () => [-2.7, 2.9, -2.4, 2.8],
  etat: () => ({ a: -1.6, b: 1.9, c: .2 }),
  poignees: s => { const f = x => x ** 3 / 3 - x + .3; return [{ x: s.a, y: f(s.a), c: 'a', va: x => { s.a = borner(x, -2.4, s.b - .5); s.c = Math.max(s.c, s.a + .05); } }, { x: s.b, y: f(s.b), c: 'a', va: x => { s.b = borner(x, s.a + .5, 2.5); s.c = Math.min(s.c, s.b - .05); } }, { x: s.c, y: f(s.c), c: 'm', va(x) { const p = (f(s.b) - f(s.a)) / (s.b - s.a), z = Math.sqrt(Math.max(0, p + 1)); for (const r of [z, -z]) if (Math.abs(x - r) < .07) x = r; s.c = borner(x, s.a + .02, s.b - .02); } }]; },
  dessine(c, s) {
    const f = x => x ** 3 / 3 - x + .3, p = (f(s.b) - f(s.a)) / (s.b - s.a), d = s.c * s.c - 1, ok = Math.abs(p - d) < .01;
    c.axes({ noms: false }); c.courbe(f, 't', { e: 2.6 }); c.droite([s.a, f(s.a)], [1, p], 'a', { e: 2 }); c.seg([s.c - 1.1, f(s.c) - 1.1 * d], [s.c + 1.1, f(s.c) + 1.1 * d], ok ? 'b' : 'm', { e: ok ? 5 : 3 });
    for (const k of ['a', 'b', 'c']) c.texte([s[k], f(s[k])], k, k === 'c' ? 'm' : 'a', { dx: -4, dy: -22 });
  },
  lecture(s) { const f = x => x ** 3 / 3 - x + .3, p = (f(s.b) - f(s.a)) / (s.b - s.a), d = s.c * s.c - 1; return `Pente de la corde : $${tx(p)}$. Pente en $c$ : $f'(c) = ${tx(d)}$` + (Math.abs(p - d) < .01 ? ' **Parallèles !**' : ''); },
  missions: [
    { t: R`Trouve un $c$ qui convient.`, ok: s => { const f = x => x ** 3 / 3 - x + .3; return Math.abs((f(s.b) - f(s.a)) / (s.b - s.a) - s.c * s.c + 1) < .01; } },
    { t: R`Cas de Rolle : rends la corde presque horizontale, puis trouve $c$. Que vaut $f'(c)$ ?`, ok: s => { const f = x => x ** 3 / 3 - x + .3, p = (f(s.b) - f(s.a)) / (s.b - s.a); return Math.abs(p) < .12 && Math.abs(p - s.c * s.c + 1) < .01; } }],
  retenir: R`Soit $f$ une fonction à valeurs réelles. Si $f$ est continue sur $[a, b]$ et dérivable sur $]a, b[$, il existe $c \in\,]a, b[$ tel que $f(b) - f(a) = (b - a)f'(c)$. Le théorème donne l'**existence** de $c$, ni sa valeur ni son unicité.`,
  ecrit: R`L'égalité est fausse pour des fonctions à valeurs complexes ou vectorielles : avec $f(t) = e^{it}$ sur $[0, 2\pi]$, on a $f(2\pi) = f(0)$ mais $f'$ ne s'annule jamais. Utilise alors l'**inégalité** $\|f(b) - f(a)\| \le (b - a)\sup\|f'\|$, valable pour $f$ de classe $\mathcal C^1$.`
});

{
  const F = { e: { f: Math.exp, v: [-3, 2.4, -.8, 7.5] }, c: { f: x => x ** 3 / 2, v: [-2.6, 2.6, -5, 5] }, a: { f: Math.abs, v: [-3, 3, -.8, 3.6] } };
  const viole = s => { const f = F[s.m].f; for (let i = 1; i < 20; i++) { const t = i / 20; if (f(t * s.a + (1 - t) * s.b) > t * f(s.a) + (1 - t) * f(s.b) + 1e-6) return true; } return false; };
  labo('convexite', {
    ch: 'fonctions', titre: 'Convexité : la corde au-dessus', ratio: .85,
    idee: R`$f$ est convexe si **toute** corde est au-dessus de la courbe. Déplace les deux extrémités, puis fais glisser $t$ pour comparer $f(ta + (1 - t)b)$ et $tf(a) + (1 - t)f(b)$.`,
    vue: s => F[s.m].v,
    etat: () => ({ m: 'e', a: -1.8, b: 1.7, t: .15 }),
    ctrl: [{ k: 'm', opts: [['e', '$e^x$'], ['c', '$x^3$ (à l\'échelle)'], ['a', '$|x|$']], apres: s => { s.a = s.m === 'c' ? .3 : -1.8; s.b = 1.7; } }, { k: 't', lib: '$t$', min: 0, max: 1, pas: .01 }],
    poignees: s => ['a', 'b'].map(k => ({ x: s[k], y: F[s.m].f(s[k]), c: 'a', va: x => { s[k] = borner(x, F[s.m].v[0] + .2, k === 'a' ? s.b - .3 : F[s.m].v[1] - .4); if (k === 'b') s.b = Math.max(s.b, s.a + .3); } })),
    dessine(c, s) {
      const f = F[s.m].f, A = [s.a, f(s.a)], B = [s.b, f(s.b)], x = s.t * s.a + (1 - s.t) * s.b, h = s.t * A[1] + (1 - s.t) * B[1], ko = f(x) > h + 1e-6;
      c.axes({ grille: false }); c.aire(u => A[1] + (B[1] - A[1]) * (u - s.a) / (s.b - s.a), f, s.a, s.b, viole(s) ? 'f' : 'b'); c.courbe(f, 'm', { e: 3 }); c.seg(A, B, 'a', { e: 3 });
      c.seg([x, f(x)], [x, h], ko ? 'f' : 'b', { e: 3 }); c.point([x, h], 'a', 6); c.point([x, f(x)], 'm', 6); c.texte(A, 'a', 'a', { dx: -20, dy: -12 }); c.texte(B, 'b', 'a', { dx: 12, dy: 14 });
    },
    lecture(s) { const f = F[s.m].f, x = s.t * s.a + (1 - s.t) * s.b; return `Courbe : $${tx(f(x))}$. Corde : $${tx(s.t * f(s.a) + (1 - s.t) * f(s.b))}$. ` + (viole(s) ? '**La corde passe sous la courbe : $f$ n\'est pas convexe ici.**' : 'La corde est au-dessus de la courbe.'); },
    missions: [
      { t: R`$e^x$ : place $a$ et $b$ à plus de $2$ d'écart et parcours $t$ autour de $0{,}5$. Peux-tu mettre la corde en défaut ?`, ok: s => s.m === 'e' && s.b - s.a > 2 && Math.abs(s.t - .5) < .2 },
      { t: R`$x^3$ : trouve une corde qui passe sous la courbe.`, ok: s => s.m === 'c' && viole(s) },
      { t: R`$|x|$ n'est pas dérivable en $0$. Est-elle convexe ? Essaie une corde qui enjambe $0$.`, ok: s => s.m === 'a' && s.a < -.5 && s.b > .5 }],
    retenir: R`La courbe d'une fonction convexe est **sous ses cordes** et, si $f$ est dérivable, **au-dessus de ses tangentes**. Une fonction convexe n'est pas forcément dérivable : $|x|$ a un coin en $0$. Si $f$ est deux fois dérivable sur un intervalle, elle y est convexe si et seulement si $f'' \ge 0$.`,
    ecrit: R`La convexité donne beaucoup d'inégalités classiques.

- $e^x \ge 1 + x$ : la courbe est au-dessus de sa tangente en $0$.
- $\ln x \le x - 1$ pour $x > 0$ : $\ln$ est concave, donc sous sa tangente en $1$.
- $\sin x \ge \frac2\pi x$ sur $[0, \frac\pi2]$ : $\sin$ y est concave, donc au-dessus de sa corde.
- $\sqrt{ab} \le \frac{a + b}2$ pour $a, b > 0$ : on utilise la concavité de $\ln$.

Écris « par convexité de… », et précise si tu utilises une corde ou une tangente.`
  });
}

{
  const noeuds = s => Array.from({ length: s.n }, (_, i) => s.t === 'u' ? -5 + 10 * i / (s.n - 1) : 5 * Math.cos((2 * i + 1) * Math.PI / (2 * s.n))), f = x => 1 / (1 + x * x);
  const lag = (X, Y, x) => X.reduce((S, a, i) => S + Y[i] * X.reduce((p, b, j) => j === i ? p : p * (x - b) / (a - b), 1), 0);
  const XB = [-3, -1, 1, 3], err = s => { const X = noeuds(s), Y = X.map(f); let m = 0; for (let i = 0; i <= 400; i++) { const x = -5 + i / 40; m = Math.max(m, Math.abs(f(x) - lag(X, Y, x))); } return m; };
  labo('lagrange', {
    ch: 'anneaux-polynomes', titre: 'Interpolation de Lagrange', ratio: .85,
    idee: R`Par $n$ points d'abscisses distinctes passe un **unique** polynôme de degré au plus $n - 1$. Regarde d'abord les briques $L_i$, assemble-les, puis découvre un piège.`,
    vue: s => s.m === 'r' ? [-5.4, 5.4, -1, 2] : [-4, 4, -3.2, 3.2],
    etat: () => ({ m: 'b', i: 2, Y: [1, -1, 1.5, .5], n: 5, t: 'u' }),
    ctrl: [{ k: 'm', opts: [['b', 'Brique $L_i$'], ['l', 'Assembler'], ['r', 'Le piège de Runge']] }, { k: 'i', lib: 'Indice $i$', min: 1, max: 4, pas: 1, si: s => s.m === 'b', apres: s => { s.vu = (s.vu || new Set()).add(s.i); } }, { k: 't', opts: [['u', 'Points réguliers'], ['c', 'Points de Tchebychev']], si: s => s.m === 'r' }, { k: 'n', lib: 'Nombre de points', min: 3, max: 17, pas: 1, si: s => s.m === 'r' }],
    poignees: s => s.m !== 'l' ? [] : XB.map((x, i) => ({ x, y: s.Y[i], c: 'a', va: (_, y) => { s.Y[i] = borner(y, -3, 3); s.bouge = (s.bouge || new Set()).add(i); } })),
    dessine(c, s) {
      c.axes({ grille: false });
      if (s.m === 'r') { const X = noeuds(s), Y = X.map(f); c.courbe(f, 'm', { e: 3 }); c.courbe(x => lag(X, Y, x), 'a', { de: -5, a: 5 }); X.forEach((x, i) => c.point([x, Y[i]], 't', 4)); return; }
      const e = i => XB.map((_, j) => j === i ? 1 : 0);
      if (s.m === 'b') { c.courbe(x => lag(XB, e(s.i - 1), x), 'a', { e: 3 }); XB.forEach((x, j) => { c.point([x, j === s.i - 1 ? 1 : 0], j === s.i - 1 ? 'b' : 'f', 6); c.texte([x, 0], 'x' + '₁₂₃₄'[j], 'd', { dx: -6, dy: 22 }); }); return; }
      XB.forEach((_, i) => c.courbe(x => s.Y[i] * lag(XB, e(i), x), 'd', { e: 1, alpha: .5 })); c.courbe(x => lag(XB, s.Y, x), 'a', { e: 3.2 });
    },
    lecture: s => s.m === 'b' ? `$L_${s.i}(x_${s.i}) = 1$ et $L_${s.i}$ s'annule en tous les autres points.` : s.m === 'l' ? '$P = y_1L_1 + y_2L_2 + y_3L_3 + y_4L_4$ (briques en gris).' : `${s.n} points : erreur maximale $\\approx ${tx(err(s))}$ sur $[-5, 5]$`,
    missions: [
      { t: R`Fais défiler les quatre briques. En quel point chacune vaut-elle $1$, et en quels points s'annule-t-elle ?`, ok: s => s.vu && s.vu.size >= 3 },
      { t: R`Assemble : déplace au moins deux points. Le polynôme s'adapte par simple combinaison linéaire.`, ok: s => s.bouge && s.bouge.size >= 2 },
      { t: R`Runge : avec des points **réguliers**, fais dépasser $1$ à l'erreur maximale.`, ok: s => s.m === 'r' && s.t === 'u' && err(s) > 1 },
      { t: R`Répare : même fonction, erreur sous $0{,}15$ avec les points de Tchebychev.`, ok: s => s.m === 'r' && s.t === 'c' && err(s) < .15 }],
    retenir: R`$L_i = \displaystyle\prod_{j \neq i}\frac{X - x_j}{x_i - x_j}$ et $P = \displaystyle\sum_i y_iL_i$. La famille $(L_i)$ est une **base** de $K_{n-1}[X]$, et les coordonnées de $P$ y sont ses valeurs $P(x_i)$.

Plus de points ne veut pas dire meilleure approximation : avec des points réguliers, l'erreur peut exploser au bord.`,
    ecrit: R`L'interpolation sert souvent en algèbre.

- Elle prouve que l'application $P \mapsto (P(x_1), \dots, P(x_n))$ est un isomorphisme de $K_{n-1}[X]$ sur $K^n$.
- Elle permet d'inverser une matrice de Vandermonde.
- Elle permet d'écrire un projecteur spectral comme un polynôme en $A$. Si $A$ est diagonalisable et si $x_1, \dots, x_n$ sont ses valeurs propres distinctes, la projection sur $\ker(A - x_iI)$, parallèlement à la somme des autres sous-espaces propres, est $L_i(A)$.`
  });
}

/* ================= INTÉGRATION, SÉRIES ================= */
{
  const f = x => x * x, bornes = (s, i) => i / s.n;
  const somme = s => { let t = 0; for (let i = 0; i < s.n; i++) { const a = i / s.n, b = (i + 1) / s.n; t += (s.m === 'g' ? f(a) : s.m === 'd' ? f(b) : s.m === 'm' ? f((a + b) / 2) : (f(a) + f(b)) / 2) / s.n; } return t; };
  labo('riemann', {
    ch: 'integration', titre: 'Sommes de Riemann', ratio: .85,
    idee: R`On approche $\displaystyle\int_0^1 x^2\,\mathrm dx = \tfrac13$ par $n$ morceaux. Compare les quatre façons de choisir la hauteur.`,
    vue: () => [-.08, 1.08, -.12, 1.08],
    etat: () => ({ m: 'g', n: 5 }),
    ctrl: [{ k: 'm', opts: [['g', 'À gauche'], ['d', 'À droite'], ['m', 'Milieu'], ['t', 'Trapèzes']] }, { k: 'n', lib: '$n$', min: 1, max: 80, pas: 1 }],
    dessine(c, s) {
      c.axes({ pasX: .5, pasY: .5 });
      for (let i = 0; i < s.n; i++) { const a = bornes(s, i), b = bornes(s, i + 1), h = s.m === 'g' ? f(a) : s.m === 'd' ? f(b) : f((a + b) / 2); c.poly(s.m === 't' ? [[a, 0], [a, f(a)], [b, f(b)], [b, 0]] : [[a, 0], [a, h], [b, h], [b, 0]], 'a', { plein: .3, e: s.n > 30 ? .7 : 1.4 }); }
      c.courbe(f, 'm', { e: 3, de: 0, a: 1 });
    },
    lecture(s) { const S = somme(s), e = Math.abs(S - 1 / 3); return `Somme $\\approx ${tx(S, 5)}$, erreur $\\approx ${tx(e, 5)}$. ` + (s.m === 'g' || s.m === 'd' ? `$n \\times$ erreur $\\approx ${tx(s.n * e, 3)}$` : `$n^2 \\times$ erreur $\\approx ${tx(s.n * s.n * e, 3)}$`); },
    missions: [
      { t: R`À gauche : fais descendre l'erreur sous $0{,}01$. Combien de rectangles faut-il ?`, ok: s => s.m === 'g' && Math.abs(somme(s) - 1 / 3) < .01 },
      { t: R`Trapèzes : même précision avec $6$ morceaux ou moins.`, ok: s => s.m === 't' && s.n <= 6 && Math.abs(somme(s) - 1 / 3) < .01 }],
    retenir: R`Pour $f$ continue sur $[0, 1]$ : $\displaystyle\frac1n\sum_{k=1}^n f\!\left(\frac kn\right) \to \int_0^1 f$. Quand $f$ est assez régulière, l'erreur est en général d'ordre $\frac1n$ pour les rectangles à gauche ou à droite, et d'ordre $\frac1{n^2}$ pour le milieu et les trapèzes.`,
    ecrit: R`Devant une limite de somme dont les termes changent avec $n$, factorise $\frac1n$ et cherche $\frac kn$. Exemple : $\displaystyle\sum_{k=1}^n\frac1{n + k} = \frac1n\sum_{k=1}^n\frac1{1 + k/n} \to \int_0^1\frac{\mathrm dx}{1 + x} = \ln 2$. Cite la continuité de $f$ sur le segment.`
  });
}

{
  const F = { p: { f: (x, n) => x ** n, lim: () => 0, n: 'x^n' }, b: { f: (x, n) => n * x / (1 + n * n * x * x), lim: () => 0, n: '\\frac{nx}{1 + n^2x^2}' }, s: { f: (x, n) => Math.sin(n * x * 3) / Math.sqrt(n), lim: () => 0, n: '\\frac{\\sin(3nx)}{\\sqrt n}' } };
  const sup = s => { if (s.m === 'p') return s.a ** s.n; let m = 0; const N = 1500; for (let i = 0; i <= N; i++) m = Math.max(m, Math.abs(F[s.m].f(s.a * i / N, s.n))); return m; };
  labo('convergence-uniforme', {
    ch: 'suites-series-fonctions', titre: 'Convergence uniforme : entrer dans le tube', ratio: .9,
    idee: R`La limite simple est ici la fonction nulle (sauf au point $1$ pour $x^n$). La convergence est **uniforme** si, pour chaque $\varepsilon$, il existe un rang à partir duquel la courbe **entière** tient dans le tube vert.`,
    vue: s => [-.04, 1.06, s.m === 's' ? -1.15 : -.35, 1.15],
    etat: () => ({ m: 'p', n: 3, e: .2, a: 1 }),
    anime(s, dt) { s.t = (s.t || s.n) + dt * 14; s.n = Math.min(80, Math.floor(s.t)); return s.n < 80; },
    ctrl: [{ k: 'm', opts: [['p', '$x^n$'], ['b', R`$\frac{nx}{1 + n^2x^2}$`], ['s', R`$\frac{\sin(3nx)}{\sqrt n}$`]], apres: s => { s.n = 3; s.joue = false; } }, { k: 'n', lib: '$n$', min: 1, max: 80, pas: 1, apres: s => { s.joue = false; } }, { k: 'e', lib: R`Tube $\varepsilon$`, min: .05, max: .6, pas: .05 }, { k: 'a', lib: 'On travaille sur $[0, a]$ : $a$', min: .5, max: 1, pas: .01, f: v => v === 1 ? '1 exclu' : nb(v) }, { bouton: '▶ Faire grandir n', act: s => { s.n = s.t = 1; s.joue = true; } }],
    dessine(c, s) {
      const g = x => F[s.m].f(x, s.n), a = s.a; c.aire(() => s.e, () => -s.e, 0, a, 'b', .2); c.axes({ grille: false, pasX: .5, pasY: .5 });
      for (let k = 1; k < s.n; k *= 2) c.courbe(x => F[s.m].f(x, k), 'd', { de: 0, a, e: 1, alpha: .35 });
      c.courbe(x => Math.abs(g(x)) <= s.e ? g(x) : NaN, 'b', { de: 0, a, e: 3.4, n: 700 }); c.courbe(x => Math.abs(g(x)) > s.e ? g(x) : NaN, 'f', { de: 0, a, e: 3.4, n: 700 });
      if (a < 1) c.seg([a, c.y0], [a, c.y1], 'd', { e: 1.5, tirets: true });
    },
    lecture(s) { const m = sup(s); return `$\\sup|f_{${s.n}} - f| ${s.m === 'p' && s.a === 1 ? '= 1' : `\\approx ${tx(m, 3)}`}$ : ` + (m <= s.e ? '**toute la courbe est dans le tube.**' : 'une partie (en rouge) dépasse.'); },
    missions: [
      { t: R`$x^n$ sur $[0, 1[$ : monte $n$ à $80$. La courbe entre-t-elle dans le tube ?`, ok: s => s.m === 'p' && s.a === 1 && s.n >= 80 },
      { t: R`$x^n$ : réduis l'intervalle à $[0, a]$ avec $0{,}8 \le a \le 0{,}95$ et fais entrer toute la courbe dans un tube $\varepsilon \le 0{,}1$.`, ok: s => s.m === 'p' && s.a >= .8 && s.a <= .95 && s.e <= .1 + 1e-9 && sup(s) <= s.e },
      { t: R`Deuxième suite : la bosse glisse vers $0$ sans jamais baisser. Vérifie la valeur du sup pour $n \ge 40$.`, ok: s => s.m === 'b' && s.n >= 40 },
      { t: R`Troisième suite : malgré les oscillations, fais entrer la courbe dans un tube $\varepsilon \le 0{,}2$.`, ok: s => s.m === 's' && s.e <= .2 + 1e-9 && sup(s) <= s.e }],
    retenir: R`La convergence est simple si, pour chaque $x$ fixé, $f_n(x) \to f(x)$. Elle est uniforme si $\|f_n - f\|_\infty \to 0$, c'est-à-dire si la **pire** erreur tend vers $0$.

- Sur $[0, 1[$, la suite $x^n$ converge simplement, mais pas uniformément, car le sup vaut toujours $1$. Sur $[0, a]$ avec $a < 1$, elle converge uniformément, car le sup vaut $a^n$.
- Pour $\frac{nx}{1 + n^2x^2}$, le sup reste égal à $\frac12$, atteint en $x = \frac1n$. La convergence n'est donc pas uniforme.`,
    ecrit: R`Pour montrer la convergence uniforme, majore $|f_n(x) - f(x)|$ par une suite **indépendante de $x$** qui tend vers $0$. Pour montrer qu'elle n'est pas uniforme, trouve une suite $(x_n)$ telle que $|f_n(x_n) - f(x_n)|$ ne tende pas vers $0$.

Si la convergence n'est pas uniforme sur $I$, regarde si elle l'est sur tout segment de $I$ : quand les $f_n$ sont continues, cela suffit pour que la limite soit continue sur $I$.`
  });
}

{
  const G = {
    g: { f: (x, n) => Math.exp(-Math.PI * (x - n) ** 2), i: () => 1, env: x => x > .5 ? 1 : NaN, v: [-.3, 13, -.18, 1.35], n: 13, txt: 'Une fonction qui domine toutes ces bosses reste au-dessus de 0,45 jusqu\'à l\'infini : son aire est forcément infinie.' },
    p: { f: (x, n) => n * n * x * Math.exp(-n * x), i: () => 1, env: x => x > .01 ? 4 * Math.exp(-2) / x : NaN, v: [-.05, 2.2, -.9, 7], n: 18, txt: 'Une fonction qui domine tous ces pics est au moins de l\'ordre de 1/x près de 0 : son aire est forcément infinie.' },
    d: { f: (x, n) => Math.exp(-x) * Math.cos(x) ** (2 * n), i: n => { let t = 0; for (let i = 0; i < 6000; i++) t += Math.exp(-(i + .5) / 300) * Math.cos((i + .5) / 300) ** (2 * n) / 300; return t; }, env: x => x >= 0 ? Math.exp(-x) : NaN, v: [-.2, 7, -.16, 1.2], n: 60, txt: 'Toutes les courbes restent sous φ(x) = e⁻ˣ, d\'aire finie.' } };
  labo('domination', {
    ch: 'integration', titre: 'Convergence dominée : où part l\'aire ?', ratio: .9,
    idee: R`Dans les trois cas, $f_n(x) \to 0$ pour chaque $x$, sauf en quelques points isolés du troisième cas. L'aire sous la courbe tend-elle vers $0$ ? Augmente $n$, puis affiche l'enveloppe : une courbe qui passe au-dessus de **toutes** les $f_n$ à la fois.`,
    vue: s => G[s.m].v,
    etat: () => ({ m: 'g', n: 1, e: 0 }),
    anime(s, dt) { s.t += dt * (s.m === 'd' ? 16 : 4); s.n = Math.min(G[s.m].n, 1 + Math.floor(s.t)); return s.n < G[s.m].n; },
    ctrl: [{ k: 'm', opts: [['g', 'Bosse glissante'], ['p', 'Pic au bord'], ['d', 'Cas dominé']], apres: s => { s.n = 1; s.joue = false; } }, { k: 'n', lib: '$n$', min: 1, max: 60, pas: 1, apres: s => { s.n = Math.min(s.n, G[s.m].n); s.joue = false; } }, { k: 'e', opts: [[0, 'Sans enveloppe'], [1, 'Avec enveloppe']] }, { bouton: '▶ Faire grandir n', act: s => { s.t = 0; s.n = 1; s.joue = true; } }],
    dessine(c, s) {
      const g = G[s.m]; c.axes({ grille: false });
      if (s.e) { c.courbe(g.env, s.m === 'd' ? 'b' : 'f', { e: 2.4, tirets: true }); c.style(s.m === 'd' ? 'b' : 'f', 1, false, .1); const p = c.points(g.env, Math.max(0, c.x0), c.x1).filter(q => isFinite(q[1])); if (p.length) { c.chemin([[p[0][0], 0], ...p, [p[p.length - 1][0], 0]]); c.x.fill(); } c.x.globalAlpha = 1; }
      for (const k of [1, 2, 3, 5, 8]) if (k < s.n) c.courbe(x => x < 0 ? NaN : g.f(x, k), 'd', { e: 1, alpha: .35, n: 500 });
      c.aire(x => g.f(x, s.n), () => 0, 0, c.x1, 'a', .35); c.courbe(x => x < 0 ? NaN : g.f(x, s.n), 'a', { e: 3, n: 900 });
    },
    lecture(s) { const g = G[s.m]; return `$n = ${s.n}$ : aire sous $f_n \\approx ${tx(g.i(s.n), 3)}$, aire sous la limite $= 0$. ` + (s.e ? g.txt : ''); },
    missions: [
      { t: R`Bosse glissante : monte $n$ au-delà de $8$ avec l'enveloppe. L'aire s'échappe à l'infini.`, ok: s => s.m === 'g' && s.n > 8 && s.e === 1 },
      { t: R`Pic au bord : monte $n$ au-delà de $10$ avec l'enveloppe. L'aire se concentre en $0$.`, ok: s => s.m === 'p' && s.n > 10 && s.e === 1 },
      { t: R`Cas dominé : monte $n$ au-delà de $40$ avec l'enveloppe. Cette fois, l'aire disparaît vraiment.`, ok: s => s.m === 'd' && s.n > 40 && s.e === 1 }],
    retenir: R`Voici le théorème de convergence dominée. Soient $f_n$ et $f$ des fonctions continues par morceaux sur un intervalle, telles que $f_n \to f$ simplement. Si $|f_n(x)| \le \varphi(x)$ pour tout $n$ et tout $x$, avec $\varphi$ **intégrable et indépendante de $n$**, alors $\displaystyle\int f_n \to \int f$.

La domination empêche l'aire de s'échapper à l'infini ou de se concentrer en un point.`,
    ecrit: R`Rédige toujours ces trois points.

- La convergence simple : tu fixes $x$ et tu calcules la limite de $f_n(x)$.
- La régularité : les $f_n$ et $f$ sont continues par morceaux.
- La domination : $|f_n(x)| \le \varphi(x)$, « où $\varphi$ ne dépend pas de $n$ et est intégrable, car… ».

Le troisième point est le cœur de la preuve. N'oublie pas d'y dire pourquoi $\varphi$ est intégrable.`
  });
}

labo('serie-integrale', {
  ch: 'series', titre: 'Comparer une série et une intégrale', ratio: .85,
  idee: R`Chaque rectangle a pour aire $\frac1{k^\alpha}$. Il dépasse la courbe $\frac1{x^\alpha}$ sur $[k, k + 1]$. Change $\alpha$ et regarde la somme grandir… ou se stabiliser.`,
  vue: s => [.4, s.n + 1.6, -.14, 1.12],
  etat: () => ({ a: 1, n: 8 }),
  ctrl: [{ k: 'a', lib: R`$\alpha$`, min: .5, max: 3, pas: .1 }, { k: 'n', lib: '$n$', min: 3, max: 40, pas: 1 }],
  dessine(c, s) { for (let k = 1; k <= s.n; k++) c.poly([[k, 0], [k, k ** -s.a], [k + 1, k ** -s.a], [k + 1, 0]], 'a', { plein: .3, e: 1.2 }); c.axes({ grille: false, pasY: .5 }); c.courbe(x => x < 1 ? NaN : x ** -s.a, 'm', { e: 3 }); },
  lecture(s) {
    const S = N => { let t = 0; for (let k = 1; k <= Math.min(N, 2000); k++) t += k ** -s.a; if (N > 2000) { const I = (a, b) => Math.abs(s.a - 1) < 1e-9 ? Math.log(b / a) : (b ** (1 - s.a) - a ** (1 - s.a)) / (1 - s.a); t += I(2000.5, N + .5); } return t; };
    return `$S_{10} \\approx ${tx(S(10))}$, $S_{1000} \\approx ${tx(S(1000))}$, $S_{100\\,000} \\approx ${tx(S(1e5))}$. ` + (s.a > 1 ? `La somme infinie est au plus $1 + \\frac1{\\alpha - 1} = ${tx(1 + 1 / (s.a - 1))}$.` : '**La somme tend vers $+\\infty$.**');
  },
  missions: [
    { t: R`$\alpha = 1$ : pousse $n$ à $30$ ou plus. $S_n$ grandit, mais à quelle vitesse ?`, ok: s => Math.abs(s.a - 1) < .01 && s.n >= 30 },
    { t: R`Trouve la plus petite valeur du curseur $\alpha$ pour laquelle la série **converge**.`, ok: s => Math.abs(s.a - 1.1) < .01 }],
  retenir: R`Si $f$ est continue, positive et **décroissante** sur $[1, +\infty[$, alors $\displaystyle f(k + 1) \le \int_k^{k+1}f \le f(k)$. En sommant, on voit que la série $\sum f(k)$ et l'intégrale de $f$ sur $[1, +\infty[$ sont de même nature.

- $\sum\frac1{n^\alpha}$ converge si et seulement si $\alpha > 1$.
- $H_n = \sum_{k=1}^n\frac1k \sim \ln n$.`,
  ecrit: R`Cette comparaison donne souvent aussi des **équivalents** : celui des sommes partielles si la série diverge, celui des restes si elle converge. Par exemple, $\displaystyle\sum_{k > n}\frac1{k^2} \sim \frac1n$. Fais le dessin au brouillon pour ne pas inverser les inégalités, et écris « car $f$ est décroissante ».`
});

{
  const S = {
    c: { n: 'Créneau', f: x => { x = ((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return x > 0 ? 1 : -1; }, k: k => k % 2 ? [4 / (Math.PI * k), 0] : [0, 0], E: 1, a0: 0 },
    d: { n: 'Dents de scie', f: x => ((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) / Math.PI - 1, k: k => [2 * (-1) ** (k + 1) / (k * Math.PI), 0], E: 1 / 3, a0: 0 },
    t: { n: 'Triangle', f: x => 2 * Math.abs(((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI) / Math.PI - 1, k: k => k % 2 ? [0, -8 / (Math.PI ** 2 * k * k)] : [0, 0], E: 1 / 3, a0: 0 } };
  const en = s => { let e = 0; for (let k = 1; k <= s.n; k++) { const [b, a] = S[s.m].k(k); e += (a * a + b * b) / 2; } return e / S[s.m].E; };
  const som = (s, x) => { let t = 0; for (let k = 1; k <= s.n; k++) { const [b, a] = S[s.m].k(k); t += b * Math.sin(k * x) + a * Math.cos(k * x); } return t; };
  labo('fourier', {
    ch: 'fourier', titre: 'Fourier : reconstruire un signal avec des cercles', ratio: .92,
    idee: R`Chaque cercle tourne $k$ fois plus vite que le premier, avec un rayon égal au coefficient de Fourier. Leur somme trace la courbe. Ajoute des harmoniques.`,
    vue: () => [-1, 1],
    etat: () => ({ m: 'c', n: 1, t: 0, joue: true }),
    anime(s, dt) { s.t += dt * 1.5; return true; },
    ctrl: [{ k: 'm', opts: [['c', 'Créneau'], ['d', 'Dents de scie'], ['t', 'Triangle']] }, { k: 'n', lib: 'Harmoniques jusqu\'à $N$', min: 1, max: 41, pas: 1 }, { bouton: '⏯ Pause / lecture', act: s => { s.joue = !s.joue; } }],
    dessine(c, s) {
      const L = c.L, H = c.H, h1 = H * .5, R0 = L * .13, k = c.x, g = S[s.m];
      let x = L * .24, y = h1 / 2; k.setLineDash([]);
      for (let j = 1; j <= s.n; j++) { const [b, a] = g.k(j), r = Math.hypot(a, b); if (r < 1e-9) continue; const ph = Math.atan2(a, b), X = x + r * R0 * Math.cos(j * s.t + ph), Y = y - r * R0 * Math.sin(j * s.t + ph); c.style('a', 1, false, .55); k.beginPath(); k.arc(x, y, r * R0, 0, 7); k.stroke(); c.style('t', 1.6); k.beginPath(); k.moveTo(x, y); k.lineTo(X, Y); k.stroke(); x = X; y = Y; }
      const x0 = L * .5, lg = L * .48; c.style('m', 1, true, .7); k.beginPath(); k.moveTo(x, y); k.lineTo(x0, y); k.stroke(); c.style('m', 2.5); k.beginPath();
      for (let i = 0; i <= 160; i++) { const Y = h1 / 2 - R0 * som(s, s.t - i / 160 * 2 * Math.PI); if (i) k.lineTo(x0 + i / 160 * lg, Y); else k.moveTo(x0, Y); } k.stroke();
      k.globalAlpha = 1; k.fillStyle = COUL.m; k.beginPath(); k.arc(x, y, 4, 0, 7); k.fill();
      c.cadre([-Math.PI * 1.15, Math.PI * 1.15, -1.45, 1.45], [0, h1 + 6, L, H - h1 - 6]); c.axes({ grille: false, noms: false });
      c.courbe(x => { const e = .012; return Math.abs(g.f(x + e) - g.f(x - e)) > .5 ? NaN : g.f(x); }, 'd', { e: 2, n: 700 }); c.courbe(x => som(s, x), 'm', { e: 2.4, n: 900 });
      c.etiquette(10, 18, 'Les cercles', 'a'); c.etiquette(10, h1 + 22, 'Somme partielle et signal', 'm');
    },
    lecture(s) { let m = 0; for (let i = 0; i <= 1500; i++) m = Math.max(m, som(s, Math.PI * i / 1500)); return `Énergie captée (Parseval) : **${nb(100 * en(s), 1)} %**. Maximum de la somme partielle : $${tx(m, 3)}$ (signal : $1$)`; },
    missions: [
      { t: R`Créneau : capte au moins $95\,\%$ de l'énergie. Jusqu'à quel $N$ faut-il aller ?`, ok: s => s.m === 'c' && en(s) >= .95 },
      { t: R`Triangle : dépasse $99\,\%$ avec $N \le 3$. Pourquoi est-ce si rapide ?`, ok: s => s.m === 't' && s.n <= 3 && en(s) >= .99 },
      { t: R`Créneau : monte $N$ au maximum. Le dépassement près du saut disparaît-il ?`, ok: s => s.m === 'c' && s.n >= 39 }],
    retenir: R`- **Formule de Parseval.** La somme des carrés des coefficients, avec les bons facteurs, redonne l'énergie du signal. Pour une fonction $2\pi$-périodique et continue par morceaux, l'erreur quadratique tend donc toujours vers $0$.
- **Régularité.** Plus la fonction est régulière, plus les coefficients décroissent vite. Ils sont en $\frac1k$ pour le créneau, qui a un saut, et en $\frac1{k^2}$ pour le triangle, qui est continu et $\mathcal C^1$ par morceaux.
- **Phénomène de Gibbs.** Près d'un saut, le dépassement ne disparaît pas : il reste d'environ $9\,\%$ du saut, mais il se resserre autour du saut. La convergence n'est donc pas uniforme.`,
    ecrit: R`Choisis ton théorème d'après les hypothèses que tu as. Dans les trois cas, $f$ est $2\pi$-périodique.

- Si $f$ est $\mathcal C^1$ par morceaux, le théorème de **Dirichlet** donne la somme de la série en chaque point : c'est la demi-somme des limites à gauche et à droite.
- Si $f$ est de plus **continue**, la série converge normalement vers $f$.
- Si $f$ est seulement continue par morceaux, la formule de **Parseval** donne la somme des carrés des coefficients.

La somme $\sum\frac1{n^2}$ se calcule aussi bien avec Dirichlet qu'avec Parseval.`
  });
}

labo('phase', {
  ch: 'equations-differentielles', titre: 'Systèmes différentiels : le portrait de phase', ratio: .98,
  idee: R`Voici $X' = AX$, où $A$ a pour trace $T$ et déterminant $D$. Touche le dessin pour lâcher une goutte et suivre sa trajectoire.`,
  vue: () => [-3, 3],
  etat: () => ({ T: -.6, D: 1.4, g: [[2, 1], [-1.5, 2]] }),
  ctrl: [{ k: 'T', lib: 'Trace $T$', min: -3, max: 3, pas: .1 }, { k: 'D', lib: 'Déterminant $D$', min: -2, max: 3, pas: .1 }, { bouton: 'Effacer les trajectoires', act: s => { s.g = []; } }],
  touche(s, x, y) { s.g.push([x, y]); if (s.g.length > 8) s.g.shift(); },
  dessine(c, s) {
    const V = (x, y) => [y, -s.D * x + s.T * y], w = .5;
    c.axes({ grille: false, noms: false });
    for (let x = -3; x <= 3; x += w) for (let y = -3; y <= 3; y += w) { const [a, b] = V(x, y), n = Math.hypot(a, b); if (n < 1e-6) continue; const l = .3 * Math.min(1, .45 + n / 5); c.fleche([x - a / n * l / 2, y - b / n * l / 2], [x + a / n * l / 2, y + b / n * l / 2], 'd', { e: 1.2, alpha: .55 }); }
    const d = s.T * s.T / 4 - s.D; if (d >= 0) for (const l of [s.T / 2 + Math.sqrt(d), s.T / 2 - Math.sqrt(d)]) c.droite([0, 0], [1, l], 'b', { e: 1.6, tirets: true });
    s.g.forEach((p, i) => { for (const sg of [1, -1]) { let [x, y] = p; const q = [[x, y]]; for (let k = 0; k < 1400 && Math.hypot(x, y) < 9; k++) { const h = .01 * sg, [a, b] = V(x, y), [e, f] = V(x + h / 2 * a, y + h / 2 * b); x += h * e; y += h * f; q.push([x, y]); } c.ligne(q, sg > 0 ? 'm' : 'a', { e: sg > 0 ? 2.6 : 1.3, alpha: sg > 0 ? 1 : .6 }); } c.point(p, 't', 5); });
  },
  lecture(s) {
    const d = s.T * s.T - 4 * s.D, z = x => Math.abs(x) < 1e-9; let n;
    if (z(s.D)) n = 'cas dégénéré : $0$ est valeur propre'; else if (s.D < 0) n = 'col (selle)'; else if (z(s.T)) n = 'centre : trajectoires fermées'; else n = (d < -1e-9 ? 'foyer' : 'nœud') + (s.T < 0 ? ' stable' : ' instable');
    const v = d >= -1e-9 ? `$${tx((s.T + Math.sqrt(Math.max(0, d))) / 2)}$ et $${tx((s.T - Math.sqrt(Math.max(0, d))) / 2)}$` : `$${tx(s.T / 2)} \\pm ${tx(Math.sqrt(-d) / 2)}\\,i$`;
    return `Valeurs propres : ${v}. **${n}**`;
  },
  missions: [
    { t: R`Fabrique un **centre** : des trajectoires fermées.`, ok: s => Math.abs(s.T) < 1e-9 && s.D > 0 },
    { t: R`Fabrique un **col** : deux valeurs propres réelles de signes contraires.`, ok: s => s.D < -1e-9 },
    { t: R`Fabrique un système où tout tend vers $0$ **sans tourner** : deux valeurs propres réelles strictement négatives.`, ok: s => s.D > 1e-9 && s.T < 0 && s.T * s.T >= 4 * s.D - 1e-9 }],
  retenir: R`Les valeurs propres de $A$ décident de l'allure des trajectoires. Si leurs parties réelles sont strictement négatives, on revient vers $0$. Si leurs parties imaginaires sont non nulles, on tourne autour de $0$. Toutes les solutions tendent vers $0$ si et seulement si toutes les valeurs propres ont une partie réelle **strictement négative**.`,
  ecrit: R`Si $A = PDP^{-1}$, les solutions de $X' = AX$ sont $X(t) = \sum c_ie^{\lambda_it}V_i$, où $V_i$ est propre pour $\lambda_i$. Écris directement cette forme : il est inutile de calculer $P^{-1}$. Par ailleurs, deux trajectoires distinctes ne se croisent jamais, d'après l'unicité dans le théorème de Cauchy-Lipschitz.`
});

/* ================= ARITHMÉTIQUE, GROUPES ================= */
{
  const etapes = (a, b) => { const l = []; while (b) { l.push([a, b, Math.floor(a / b), a % b]); [a, b] = [b, a % b]; } return l; };
  const bez = (a, b) => { let [r, u, v, r2, u2, v2] = [a, 1, 0, b, 0, 1]; while (r2) { const q = Math.floor(r / r2); [r, u, v, r2, u2, v2] = [r2, u2, v2, r - q * r2, u - q * u2, v - q * v2]; } return [r, u, v]; };
  labo('euclide', {
    ch: 'arithmetique', titre: 'L\'algorithme d\'Euclide en carrés', ratio: .72,
    idee: R`On remplit un rectangle $a \times b$ avec les plus grands carrés possibles, puis on recommence dans ce qui reste. Le côté du dernier carré est le PGCD.`,
    vue: s => { const m = Math.max(s.a, s.b * 1.45); return [-.04 * m, 1.04 * m]; },
    etat: () => ({ a: 45, b: 30 }),
    ctrl: [{ k: 'a', lib: '$a$', min: 2, max: 60, pas: 1, apres: s => { s.b = Math.min(s.b, s.a); } }, { k: 'b', lib: '$b$', min: 1, max: 60, pas: 1, apres: s => { s.a = Math.max(s.a, s.b); } }],
    dessine(c, s) {
      const cs = ['a', 'm', 'b', 'v', 'f', 'd']; let x = 0, y = -s.b / 2, L = s.a, H = s.b, i = 0;
      while (L > 0 && H > 0) { const k = Math.min(L, H), fin = Math.max(L, H) % k === 0 && k === pgcd(s.a, s.b); const n = Math.floor(Math.max(L, H) / k), hor = L >= H; for (let j = 0; j < n; j++) { c.poly([[x, y], [x + k, y], [x + k, y + k], [x, y + k]], cs[i % 6], { plein: fin ? .75 : .3, e: 1.5 }); if (hor) { x += k; L -= k; } else { y += k; H -= k; } } i++; }
    },
    lecture(s) { const [d, u, v] = bez(s.a, s.b); return etapes(s.a, s.b).map(([a, b, q, r]) => `$${a} = ${q} \\times ${b} + ${r}$`).join(' ; ') + `. **$${s.a} \\wedge ${s.b} = ${d}$** et $${d} = ${s.a} \\times (${u}) + ${s.b} \\times (${v})$`; },
    missions: [
      { t: R`Trouve $a$ et $b$ premiers entre eux, tous deux au moins égaux à $20$ et différents.`, ok: s => s.a !== s.b && s.b >= 20 && pgcd(s.a, s.b) === 1 },
      { t: R`Obtiens un PGCD égal à $6$ avec au moins $3$ divisions.`, ok: s => pgcd(s.a, s.b) === 6 && etapes(s.a, s.b).length >= 3 },
      { t: R`Trouve un couple qui demande au moins $7$ divisions. Indice : deux termes consécutifs d'une suite célèbre.`, ok: s => etapes(s.a, s.b).length >= 7 }],
    retenir: R`Tout l'algorithme repose sur une égalité : si $a = bq + r$, alors $a \wedge b = b \wedge r$. En remontant les divisions, on obtient des entiers $u, v$ tels que $au + bv = a \wedge b$ : c'est une relation de Bézout.

Dans l'autre sens, une égalité $au + bv = d$ prouve seulement que $a \wedge b$ divise $d$. Si $d = 1$, on peut donc conclure que $a \wedge b = 1$.`,
    ecrit: R`Le même algorithme marche dans $K[X]$, où $K$ est un corps. Les relations de Bézout qu'il fournit servent à inverser un élément de $\mathbb Z/n\mathbb Z$, à résoudre $ax + by = c$, à résoudre un système de congruences et à prouver le lemme des noyaux. Pour montrer que deux entiers sont premiers entre eux, écris une relation de Bézout : c'est souvent la preuve la plus courte.`
  });
}

labo('cyclique', {
  ch: 'groupes', titre: 'Tourner dans Z/nZ', ratio: .95,
  idee: R`On part de $0$ et on ajoute $k$ sans arrêt, modulo $n$. Le nombre de points visités avant de revenir en $0$ est l'**ordre** de $k$.`,
  vue: () => [-1.3, 1.3],
  etat: () => ({ n: 12, k: 5, t: 99, vus: new Set() }),
  anime(s, dt) { s.t += dt * 6; return s.t < s.n + 1; },
  ctrl: [{ k: 'n', lib: '$n$', min: 3, max: 24, pas: 1, apres: s => { s.k = Math.min(s.k, s.n - 1); s.t = 99; } }, { k: 'k', lib: '$k$', min: 1, max: 23, pas: 1, apres: s => { s.k = Math.min(s.k, s.n - 1); s.t = 99; } }, { bouton: '▶ Parcourir', act: s => { s.t = 0; s.joue = true; } }],
  dessine(c, s) {
    const P = i => [Math.sin(2 * Math.PI * i / s.n), Math.cos(2 * Math.PI * i / s.n)], o = s.n / pgcd(s.n, s.k), m = Math.min(o, Math.floor(s.t)); c.cercle([0, 0], 1, 'g');
    for (let i = 0; i < m; i++) c.fleche(P(i * s.k), P((i + 1) * s.k), 'a', { e: 2 });
    const v = new Set(Array.from({ length: m + 1 }, (_, i) => i * s.k % s.n));
    for (let i = 0; i < s.n; i++) { c.point(P(i), v.has(i) ? 'm' : 'g', v.has(i) ? 7 : 5); const p = P(i); c.texte([p[0] * 1.16, p[1] * 1.16], String(i), v.has(i) ? 'm' : 'd', { al: 'center', dy: 5, police: '600 13px system-ui' }); }
    if (s.t >= o && [5, 7, 11, 13, 17, 19, 23].includes(s.n)) s.vus.add(s.n + ':' + s.k);
  },
  lecture(s) { const d = pgcd(s.n, s.k), o = s.n / d; return `$${s.k} \\wedge ${s.n} = ${d}$, donc $${s.k}$ est d'ordre $\\frac{${s.n}}{${d}} = ${o}$` + (o === s.n ? ` : **il engendre $\\mathbb Z/${s.n}\\mathbb Z$.**` : ` : il engendre un sous-groupe à ${o} éléments.`); },
  missions: [
    { t: R`$n = 12$ : trouve un générateur autre que $1$, $5$ et $11$.`, ok: s => s.n === 12 && s.k === 7 },
    { t: R`$n = 12$ : trouve un élément d'ordre $4$.`, ok: s => s.n === 12 && 12 / pgcd(12, s.k) === 4 },
    { t: R`Choisis $n$ premier ($n \ge 5$) et essaie trois valeurs de $k$. Que remarques-tu ?`, ok: s => { const m = {}; s.vus.forEach(v => { const n = v.split(':')[0]; m[n] = (m[n] || 0) + 1; }); return Object.values(m).some(x => x >= 3); } }],
  retenir: R`Dans $\mathbb Z/n\mathbb Z$, l'ordre de $\overline k$ est $\dfrac n{n \wedge k}$. Les générateurs sont les $\overline k$ avec $k \wedge n = 1$ ; il y en a $\varphi(n)$. Si $n$ est premier, tout élément non nul est donc un générateur. Pour chaque diviseur $d$ de $n$, il y a un **unique** sous-groupe d'ordre $d$.`,
  ecrit: R`Ce dessin est aussi celui des racines $n$-ièmes de l'unité : dans $\mathbb C^*$, $e^{2ik\pi/n}$ est d'ordre $\frac n{n \wedge k}$.

Pense aussi au théorème de Lagrange : dans un groupe fini $G$, l'ordre d'un élément $x$ divise l'ordre du groupe, donc $x^{|G|} = e$. Appliqué au groupe des inversibles de $\mathbb Z/n\mathbb Z$, ce résultat donne le théorème d'Euler et, quand $n$ est premier, le petit théorème de Fermat.`
});

{
  const cyc = p => { const v = p.map(() => 0), r = []; p.forEach((_, i) => { if (v[i]) return; const c = []; let j = i; while (!v[j]) { v[j] = 1; c.push(j); j = p[j]; } r.push(c); }); return r; };
  const ordre = p => cyc(p).reduce((m, c) => m * c.length / pgcd(m, c.length), 1), sig = p => cyc(p).reduce((m, c) => m * (-1) ** (c.length - 1), 1);
  labo('permutations', {
    ch: 'groupes', titre: 'Permutations : cycles, ordre, signature', ratio: .95,
    idee: R`Chaque flèche va de $i$ vers $\sigma(i)$. **Touche deux points** $i$ et $j$ pour composer avec la transposition $(i\ j)$ : $\sigma$ devient $(i\ j) \circ \sigma$.`,
    vue: () => [-1.35, 1.35],
    etat: () => ({ p: [0, 1, 2, 3, 4, 5], sel: null, n: 0 }),
    ctrl: [{ bouton: 'Revenir à l\'identité', act: s => { s.p = [0, 1, 2, 3, 4, 5]; s.n = 0; s.sel = null; } }],
    touche(s, x, y) {
      let m = null; for (let i = 0; i < 6; i++) if (Math.hypot(Math.sin(i * Math.PI / 3) - x, Math.cos(i * Math.PI / 3) - y) < .36) m = i;
      if (m === null) return; if (s.sel === null) { s.sel = m; return; } if (s.sel !== m) { const [a, b] = [s.sel, m]; s.p = s.p.map(v => v === a ? b : v === b ? a : v); s.n++; } s.sel = null;
    },
    dessine(c, s) {
      const P = i => [Math.sin(i * Math.PI / 3), Math.cos(i * Math.PI / 3)], cs = ['a', 'm', 'b', 'v', 'f', 't'];
      cyc(s.p).forEach((cy, n) => cy.forEach(i => {
        const a = P(i), k = cy.length > 1 ? cs[n] : 'd';
        if (s.p[i] !== i) { const b = P(s.p[i]), d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], o = [-u[1] * .05, u[0] * .05]; c.fleche([a[0] + u[0] * .15 + o[0], a[1] + u[1] * .15 + o[1]], [b[0] - u[0] * .16 + o[0], b[1] - u[1] * .16 + o[1]], k, { e: 3 }); }
        if (s.sel === i) c.point(a, 't', 25, .5); c.point(a, k, 18); c.texte(a, String(i + 1), 'fond', { al: 'center', dy: 6, police: '700 17px system-ui' });
      }));
    },
    lecture(s) { const cy = cyc(s.p).filter(c => c.length > 1); return `$\\sigma = ${cy.length ? cy.map(c => '(' + c.map(i => i + 1).join('\\ ') + ')').join('') : '\\mathrm{id}'}$, ordre $${ordre(s.p)}$, signature $${sig(s.p) > 0 ? '+1' : '-1'}$, ${s.n} transposition${s.n > 1 ? 's' : ''} composée${s.n > 1 ? 's' : ''}`; },
    missions: [
      { t: R`Fabrique un $3$-cycle avec exactement deux transpositions.`, ok: s => s.n === 2 && cyc(s.p).filter(c => c.length > 1).map(c => c.length).join() === '3' },
      { t: R`Fabrique une permutation d'ordre $6$ qui n'est **pas** un $6$-cycle.`, ok: s => ordre(s.p) === 6 && !cyc(s.p).some(c => c.length === 6) },
      { t: R`Fabrique une permutation **paire** (signature $+1$) d'ordre $4$.`, ok: s => ordre(s.p) === 4 && sig(s.p) === 1 }],
    retenir: R`Toute permutation se décompose en cycles à supports disjoints, de façon unique à l'ordre près.

- L'**ordre** d'une permutation est le PPCM des longueurs de ses cycles.
- La **signature** d'un cycle de longueur $\ell$ est $(-1)^{\ell - 1}$. Celle d'une permutation est le produit des signatures de ses cycles. Composer avec une transposition change le signe.
- Un cycle de longueur **paire** est donc une permutation **impaire**.`,
    ecrit: R`Commence toujours par la décomposition en cycles disjoints : elle donne l'ordre, la signature et la classe de conjugaison. En effet, deux permutations sont conjuguées dans $S_n$ si et seulement si leurs cycles ont les mêmes longueurs. Fais attention à l'ordre de composition : pour calculer $\sigma\tau$, on applique d'abord $\tau$, puis $\sigma$.`
  });
}

/* ================= PROBABILITÉS ================= */
{
  const L = { d: { n: 'Dé', p: [0, 1, 1, 1, 1, 1, 1].map(x => x / 6) }, b: { n: 'Pièce', p: [.5, .5] }, r: { n: 'Loi très asymétrique', p: [.85, .05, 0, 0, 0, 0, .1] } }, cache = {};
  const loi = (m, n) => { const k = m + n; if (cache[k]) return cache[k]; let r = [1]; const p = L[m].p; for (let i = 0; i < n; i++) { const t = new Array(r.length + p.length - 1).fill(0); r.forEach((a, x) => p.forEach((b, y) => { t[x + y] += a * b; })); r = t; } return cache[k] = r; };
  const mom = p => { const m = p.reduce((t, q, x) => t + q * x, 0); return [m, p.reduce((t, q, x) => t + q * (x - m) ** 2, 0)]; };
  const phi = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989423 * Math.exp(-z * z / 2) * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - d : d; };
  const ecart = s => { const p = loi(s.m, s.n), [m, v] = mom(p); let c = 0, e = 0; p.forEach((q, x) => { if (!q) return; const a = phi((x - .5 - m) / Math.sqrt(v)); e = Math.max(e, Math.abs(c - a)); c += q; e = Math.max(e, Math.abs(c - phi((x + .5 - m) / Math.sqrt(v)))); }); return e; };
  labo('tcl', {
    ch: 'theoremes-limites', titre: 'Pourquoi la cloche apparaît toujours', ratio: .8,
    idee: R`On additionne $n$ variables indépendantes de même loi, puis on centre et on réduit : $\displaystyle\frac{S_n - n\mu}{\sigma\sqrt n}$. L'histogramme bleu est la loi **exacte**, la courbe orange est la densité de $\mathcal N(0, 1)$.`,
    vue: () => [-4, 4.6, -.06, .56],
    etat: () => ({ m: 'd', n: 1 }),
    anime(s, dt) { s.t += dt * 9; s.n = Math.min(60, 1 + Math.floor(s.t)); return s.n < 60; },
    ctrl: [{ k: 'm', opts: [['d', 'Dé'], ['b', 'Pièce'], ['r', 'Très asymétrique']] }, { k: 'n', lib: '$n$', min: 1, max: 60, pas: 1, apres: s => { s.joue = false; } }, { bouton: '▶ Additionner', act: s => { s.t = 0; s.n = 1; s.joue = true; } }],
    dessine(c, s) { const p = loi(s.m, s.n), [m, v] = mom(p), d = Math.sqrt(v); c.axes({ grille: false, pasX: 1, noms: true, pasY: 1 }); p.forEach((q, x) => { const a = (x - .5 - m) / d, b = (x + .5 - m) / d; if (q > 1e-7 && b > -4 && a < 4.6) c.poly([[a, 0], [a, q * d], [b, q * d], [b, 0]], 'a', { plein: .35, e: s.n > 25 ? .8 : 1.4 }); }); c.courbe(x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), 'm', { e: 3 }); },
    lecture: s => `$n = ${s.n}$. Écart maximal entre les fonctions de répartition (avec correction de continuité) : **${nb(100 * ecart(s), 1)} %**`,
    missions: [
      { t: R`Dé : rends l'écart inférieur à $1\,\%$. Faut-il un grand $n$ ?`, ok: s => s.m === 'd' && ecart(s) < .01 },
      { t: R`Loi très asymétrique : monte jusqu'à $n = 50$. La cloche finit-elle par gagner ?`, ok: s => s.m === 'r' && s.n >= 50 }],
    retenir: R`Voici le théorème central limite. Si les $X_i$ sont **indépendantes, de même loi, avec une variance finie $\sigma^2 > 0$**, alors $\displaystyle\frac{S_n - n\mu}{\sigma\sqrt n}$ converge **en loi** vers $\mathcal N(0, 1)$. La forme de départ s'efface ; seuls comptent $\mu$ et $\sigma$. En revanche, la vitesse dépend de la loi de départ : elle est plus lente quand cette loi est très asymétrique.`,
    ecrit: R`La loi des grands nombres dit que la moyenne $\frac{S_n}n$ tend vers $\mu$. Le théorème central limite précise la taille de l'écart qui reste : il est de l'ordre de $\frac\sigma{\sqrt n}$. Quand $\sigma$ est connu, on en déduit un intervalle de confiance asymptotique pour $\mu$ au niveau $95\,\%$, en notant $\overline X_n = \frac{S_n}n$ : $\left[\overline X_n \pm 1{,}96\,\frac\sigma{\sqrt n}\right]$.`
  });
}

{
  const tirer = () => Array.from({ length: 24 }, () => { let t = 0; const r = []; for (let n = 1; n <= 1000; n++) { t += Math.random() < .5 ? 1 : 0; if (n % 5 === 0) r.push(t / n); } return r; });
  const dehors = s => s.tr.filter(t => Math.abs(t[s.n / 5 - 1] - .5) >= s.e).length;
  labo('grands-nombres', {
    ch: 'probabilites', titre: 'Loi des grands nombres et Tchebychev', ratio: .8,
    idee: R`Chacun des $24$ joueurs lance une pièce équilibrée : la probabilité de « pile » est $p = 0{,}5$. Chaque ligne montre la fréquence $F_n$ de « pile » d'un joueur. Combien sont encore hors de la bande après $n$ lancers ? L'inégalité de Tchebychev donne une garantie.`,
    vue: () => [-30, 1030, .1, .9],
    etat: () => ({ e: .1, n: 100, tr: tirer(), vus: 0 }),
    ctrl: [{ k: 'n', lib: 'Nombre de lancers $n$', min: 10, max: 1000, pas: 10 }, { k: 'e', lib: R`$\varepsilon$`, min: .02, max: .2, pas: .01 }, { bouton: '🎲 Relancer les 24 joueurs', act: s => { s.tr = tirer(); s.vus++; } }],
    dessine(c, s) {
      c.style('b', 1, false, .16); c.x.fillRect(0, c.Y(.5 + s.e), c.L, c.Y(.5 - s.e) - c.Y(.5 + s.e)); c.x.globalAlpha = 1; c.axes({ grille: false, pasX: 250, pasY: .2 });
      for (const t of s.tr) { const h = Math.abs(t[s.n / 5 - 1] - .5) >= s.e; c.ligne(t.slice(0, s.n / 5).map((y, i) => [5 * (i + 1), y]), h ? 'f' : 'a', { e: 1.2, alpha: h ? .9 : .5 }); c.point([s.n, t[s.n / 5 - 1]], h ? 'f' : 'b', 3.5); }
      c.seg([s.n, .1], [s.n, .9], 'm', { e: 1.5, tirets: true });
    },
    lecture(s) { const b = Math.min(1, .25 / (s.n * s.e * s.e)); return `Hors de la bande : **${dehors(s)} sur 24**, soit ${nb(100 * dehors(s) / 24, 0)} %. Garantie de Tchebychev : $\\mathbb P(|F_n - p| \\ge \\varepsilon) \\le \\frac{p(1 - p)}{n\\varepsilon^2} ${.25 / (s.n * s.e * s.e) >= 1 ? '\\text{, ici au moins égal à } 1 \\text{ : inutile}' : '= ' + tx(100 * b, 1) + '\\,\\%'}$`; },
    missions: [
      { t: R`Avec $\varepsilon = 0{,}1$, trouve un $n$ pour lequel Tchebychev garantit que chaque joueur a une probabilité inférieure à $5\,\%$ d'être dehors.`, ok: s => Math.abs(s.e - .1) < 1e-9 && s.n > 500 },
      { t: R`Relance trois fois les joueurs : la majoration est-elle proche de la réalité, ou très prudente ?`, ok: s => s.vus >= 3 }],
    retenir: R`Si $X$ admet une variance, l'inégalité de Bienaymé-Tchebychev s'écrit $\displaystyle\mathbb P(|X - \mathbb E(X)| \ge \varepsilon) \le \frac{\mathbb V(X)}{\varepsilon^2}$ pour tout $\varepsilon > 0$. Prenons pour $X$ la moyenne de $n$ variables indépendantes, de même loi et de variance $\sigma^2$. Alors $\mathbb V(X) = \frac{\sigma^2}n$, donc la probabilité tend vers $0$ quand $n \to +\infty$ : c'est la loi faible des grands nombres.

La majoration est toujours vraie, mais souvent très prudente.`,
    ecrit: R`Le raisonnement est toujours le même. Tu calcules $\mathbb E(X)$, puis $\mathbb V(X)$, en citant l'**indépendance** pour additionner les variances. Tu appliques enfin l'inégalité de Bienaymé-Tchebychev et tu conclus. Pour l'espérance d'une somme, l'indépendance est inutile : la linéarité suffit.`
  });
}

/* Ordre d'affichage dans le Labo, par thème. */
const THEMES_LABO = [
  ['Algèbre linéaire', ['vecteurs-propres', 'puissances', 'noyau-image', 'determinant', 'projection', 'quadratique', 'lagrange']],
  ['Suites, fonctions, topologie', ['epsilon-n', 'cobweb', 'accroissements-finis', 'convexite', 'normes', 'newton']],
  ['Séries et intégrales', ['serie-integrale', 'riemann', 'convergence-uniforme', 'domination', 'taylor', 'fourier', 'phase']],
  ['Groupes et arithmétique', ['cyclique', 'permutations', 'euclide']],
  ['Probabilités', ['grands-nombres', 'tcl']]];
