import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, fig, labo, vf, qcm } from './_outils.mjs';

const ESCALIER = {
  x: [-0.3, 2.6], y: [-0.3, 2.6],
  legende: r`Escalier de $u_{n+1} = \sqrt{2 + u_n}$ : on part de $u_0 = 0$, on monte jusqu'à la courbe, on revient sur la droite $y = x$, et ainsi de suite vers le point fixe $\ell = 2$.`,
  el: [
    { t: 'f', e: 'x', c: 'd', tirets: true },
    { t: 'f', e: 'sqrt(2+x)', de: -0.3, a: 2.6 },
    { t: 'seg', a: [0, 0], b: [0, 1.4142], c: 'm' }, { t: 'seg', a: [0, 1.4142], b: [1.4142, 1.4142], c: 'm' },
    { t: 'seg', a: [1.4142, 1.4142], b: [1.4142, 1.8478], c: 'm' }, { t: 'seg', a: [1.4142, 1.8478], b: [1.8478, 1.8478], c: 'm' },
    { t: 'seg', a: [1.8478, 1.8478], b: [1.8478, 1.9616], c: 'm' }, { t: 'seg', a: [1.8478, 1.9616], b: [1.9616, 1.9616], c: 'm' },
    { t: 'seg', a: [1.4142, 1.4142], b: [1.4142, 0], c: 'd', tirets: true }, { t: 'seg', a: [1.8478, 1.8478], b: [1.8478, 0], c: 'd', tirets: true },
    { t: 'pt', p: [0, 0], n: 'u₀', pos: 'so', c: 'm' }, { t: 'pt', p: [1.4142, 0], n: 'u₁', pos: 's', c: 'm' }, { t: 'pt', p: [1.8478, 0], n: 'u₂', pos: 's', c: 'm' },
    { t: 'pt', p: [2, 2], n: 'ℓ', pos: 'no', c: 'b' },
    { t: 'txt', p: [2.35, 2.05], s: 'y = x', pos: 's' },
  ],
};

export default chapitre(
  r`Les suites sont partout aux écrits d'analyse : suites récurrentes, encadrements, équivalents. Elles servent aussi d'outil dans les séries, l'intégration ou les probabilités. On repart de la définition de la limite, puis on monte jusqu'aux suites récurrentes et aux équivalents.`,

  niveau(r`Limite d'une suite`,
    r`Comprendre la définition de la limite, connaître les limites de référence, et savoir lever les formes indéterminées simples.`,

    etape(r`La définition, en mots puis en symboles`, [
      p(r`Dire que $(u_n)$ tend vers $\ell$, c'est dire que $u_n$ finit par être aussi proche de $\ell$ qu'on veut. « Aussi proche qu'on veut » : on se donne une tolérance $\varepsilon > 0$, aussi petite qu'on veut. « Finit par » : à partir d'un certain rang $N$, qui a le droit de dépendre de $\varepsilon$.`),
      labo('epsilon-n'),
      def(r`Suite convergente`, r`$(u_n)$ converge vers $\ell \in \mathbb R$ si $$\forall \varepsilon > 0,\ \exists N \in \mathbb N,\ \forall n \ge N,\ |u_n - \ell| \le \varepsilon.$$ La limite, quand elle existe, est unique. Une suite qui ne converge pas est dite divergente.`),
      def(r`Limite infinie`, r`$u_n \to +\infty$ si $\forall A \in \mathbb R,\ \exists N,\ \forall n \ge N,\ u_n \ge A$ : la suite finit par dépasser définitivement n'importe quel seuil.`),
      att(r`L'ordre des quantificateurs compte : $N$ vient **après** $\varepsilon$. Et « tendre vers $+\infty$ » n'est pas « ne pas être majorée » : la suite $0, 1, 0, 2, 0, 3, \dots$ n'est pas majorée, mais ne tend pas vers $+\infty$, car elle revient sans cesse à $0$.`),
      thm(r`Premières conséquences`, r`- Une suite convergente est bornée.
- Si $u_n \to \ell > 0$, alors $u_n > 0$ à partir d'un certain rang.
- Passage à la limite dans les inégalités **larges** : si $u_n \le v_n$ pour tout $n$ et si les deux suites convergent, alors $\lim u_n \le \lim v_n$.`),
    ], [
      vf(r`Une suite bornée est convergente.`, false,
        r`La suite $((-1)^n)$ est bornée et diverge. C'est la réciproque qui est vraie : toute suite convergente est bornée.`),
      vf(r`Si $u_n < 1$ pour tout $n$ et si $u_n \to \ell$, alors $\ell < 1$.`, false,
        r`$u_n = 1 - \frac1n$ vérifie $u_n < 1$ et tend vers $1$. Les inégalités strictes deviennent larges à la limite : on peut seulement dire $\ell \le 1$.`),
      qcm(r`La suite $u_n = (-1)^n + \frac1n$ :`,
        [r`est bornée et diverge`, r`converge vers $0$`, r`converge vers $1$`, r`tend vers $+\infty$`],
        r`Elle reste entre $-1$ et $2$. Ses termes pairs tendent vers $1$ et ses termes impairs vers $-1$ : elle n'a donc pas de limite.`),
    ]),

    etape(r`Limites de référence et opérations`, [
      thm(r`Suites de référence`, r`- $q^n \to 0$ si $|q| < 1$ ; $q^n \to +\infty$ si $q > 1$ ; $q^n$ n'a pas de limite si $q \le -1$.
- $n^\alpha \to +\infty$ si $\alpha > 0$, et $n^\alpha \to 0$ si $\alpha < 0$.
- Croissances comparées : pour $\alpha > 0$ et $q > 1$, $$\ln n \ll n^\alpha \ll q^n \ll n!$$ où $a_n \ll b_n$ signifie $\frac{a_n}{b_n} \to 0$.`),
      thm(r`Opérations`, r`Somme, produit et quotient (si la limite du dénominateur n'est pas nulle) de suites convergentes convergent vers la somme, le produit, le quotient des limites. Les cas où l'on ne peut pas conclure directement sont les **formes indéterminées** : $\infty - \infty$, $0 \times \infty$, $\frac\infty\infty$, $\frac00$, et aussi $1^\infty$.`),
      met(r`Lever une indétermination`, r`On met en facteur le terme dominant. Par exemple : $$\frac{3n^2 + n}{2n^2 - 5} = \frac{n^2(3 + 1/n)}{n^2(2 - 5/n^2)} \to \frac32.$$`),
      att(r`La forme $1^\infty$ est un piège classique : $\left(1 + \frac1n\right)^n \to e$, et non $1$. On l'écrit $\exp\left(n\ln\left(1 + \frac1n\right)\right)$, et on utilise $\ln(1 + x) \sim x$ quand $x \to 0$.`),
    ], [
      qcm(r`La limite de $\dfrac{2^n + n^{10}}{3^n}$ est :`,
        [r`$0$`, r`$+\infty$`, r`$\frac23$`, r`$1$`],
        r`On sépare la fraction en deux : $\frac{2^n}{3^n} = \left(\frac23\right)^n \to 0$, et $\frac{n^{10}}{3^n} \to 0$ par croissances comparées.`),
      qcm(r`La limite de $\dfrac{n^2 + \ln n}{2n^2 + 1}$ est :`,
        [r`$\frac12$`, r`$0$`, r`$1$`, r`$+\infty$`],
        r`On factorise par $n^2$ en haut et en bas : $\frac{1 + \ln(n)/n^2}{2 + 1/n^2} \to \frac12$.`),
      vf(r`$\left(1 + \frac1n\right)^n \to 1$, puisque $1 + \frac1n \to 1$.`, false,
        r`C'est la forme indéterminée $1^\infty$. On passe au logarithme : $n\ln\left(1 + \frac1n\right) \to 1$, donc la limite est $e^1 = e$.`),
      qcm(r`La suite $n^3 \times (0{,}9)^n$ tend vers :`,
        [r`$0$`, r`$+\infty$`, r`$1$`, r`elle n'a pas de limite`],
        r`Une suite géométrique de raison $0{,}9 < 1$ l'emporte sur toute puissance de $n$.`),
    ]),

    etape(r`Gendarmes et comparaison`, [
      thm(r`Théorème des gendarmes`, r`Si $v_n \le u_n \le w_n$ à partir d'un certain rang, et si $(v_n)$ et $(w_n)$ convergent vers la **même** limite $\ell$, alors $(u_n)$ converge vers $\ell$.`),
      thm(r`Comparaison avec l'infini`, r`Si $u_n \ge v_n$ à partir d'un certain rang et si $v_n \to +\infty$, alors $u_n \to +\infty$.`),
      met(r`Le réflexe « bornée fois tend vers $0$ »`, r`Si $(a_n)$ est bornée et si $b_n \to 0$, alors $a_nb_n \to 0$ : on encadre $|a_nb_n| \le M|b_n|$. Par exemple, $\frac{\sin n}{n} \to 0$, sans avoir à chercher la limite de $\sin n$ (qui n'existe pas).`),
      ex(r`$u_n = \frac{n + \cos n}{n}$ : on a $\frac{n - 1}{n} \le u_n \le \frac{n + 1}{n}$, et les deux bornes tendent vers $1$, donc $u_n \to 1$.`),
    ], [
      qcm(r`La suite $\dfrac{(-1)^n}{\sqrt n}$ :`,
        [r`converge vers $0$`, r`n'a pas de limite, car $(-1)^n$ n'en a pas`, r`tend vers $+\infty$`, r`converge vers $1$`],
        r`$(-1)^n$ est bornée et $\frac{1}{\sqrt n} \to 0$ : le produit tend vers $0$.`),
      vf(r`Si $0 \le u_n \le 1$ pour tout $n$, alors $(u_n)$ converge.`, false,
        r`La suite $0, 1, 0, 1, \dots$ est encadrée mais diverge. Pour les gendarmes, il faut que les deux bornes aient la **même** limite.`),
      vf(r`Si $u_n \ge \sqrt n$ pour tout $n \ge 1$, alors $u_n \to +\infty$.`, true,
        r`On sait que $\sqrt n \to +\infty$, et $u_n$ reste au-dessus de $\sqrt n$ : on conclut par comparaison.`),
    ]),
  ),

  niveau(r`Monotonie, borne supérieure, sous-suites`,
    r`Savoir prouver qu'une suite converge sans connaître sa limite : monotonie, suites adjacentes, et le théorème de Bolzano-Weierstrass.`,

    etape(r`La borne supérieure`, [
      p(r`Une partie de $\mathbb R$ majorée n'a pas toujours de plus grand élément : $[0, 1[$ n'en a pas. Mais elle a toujours un « plafond optimal » : le plus petit de ses majorants.`),
      thm(r`Propriété de la borne supérieure`, r`Toute partie $A$ de $\mathbb R$ **non vide et majorée** admet une borne supérieure $\sup A$ : c'est le plus petit des majorants de $A$. C'est la propriété qui distingue $\mathbb R$ de $\mathbb Q$.`),
      met(r`Caractérisation à savoir manier`, r`$M = \sup A$ si et seulement si :
- $M$ majore $A$ ;
- pour tout $\varepsilon > 0$, il existe $a \in A$ tel que $a > M - \varepsilon$ : on ne peut pas abaisser le plafond.

Version avec les suites : $M$ majore $A$, et il existe une suite d'éléments de $A$ qui tend vers $M$.`),
      ex(r`$\sup\,[0, 1[ = 1$, qui n'appartient pas à l'ensemble : ce n'est pas un maximum. De même $\sup\left\{1 - \frac1n : n \ge 1\right\} = 1$. Quand $\sup A$ appartient à $A$, c'est le plus grand élément de $A$.`),
    ], [
      qcm(r`La borne supérieure de $\left\{\frac{n}{n + 1} : n \in \mathbb N\right\}$ est :`,
        [r`$1$, et ce n'est pas un maximum`, r`$1$, et c'est un maximum`, r`$\frac12$`, r`elle n'existe pas`],
        r`$\frac{n}{n + 1} < 1$ pour tout $n$, et $\frac{n}{n + 1} \to 1$ : $1$ est le plus petit majorant, sans être atteint.`),
      vf(r`Toute partie non vide et majorée de $\mathbb R$ admet un plus grand élément.`, false,
        r`$[0, 1[$ n'a pas de plus grand élément. Elle a une borne supérieure, $1$, qui n'est pas dans l'ensemble.`),
      qcm(r`La borne inférieure de $\left\{\frac1n : n \ge 1\right\}$ est :`,
        [r`$0$`, r`$1$`, r`elle n'existe pas`, r`$\frac12$`],
        r`$0$ minore l'ensemble, et $\frac1n \to 0$ : on ne peut pas trouver de minorant plus grand. Cette borne n'est pas atteinte, car $\frac1n > 0$ pour tout $n$.`),
    ]),

    etape(r`Suites monotones et suites adjacentes`, [
      thm(r`Théorème de la limite monotone`, r`Une suite croissante et majorée converge (vers la borne supérieure de ses termes). Une suite croissante non majorée tend vers $+\infty$. De même, une suite décroissante et minorée converge, et une suite décroissante non minorée tend vers $-\infty$.`),
      p(r`C'est l'outil principal pour prouver une convergence **sans connaître la limite**. On identifie la limite ensuite, souvent en passant à la limite dans une relation que vérifie la suite.`),
      def(r`Suites adjacentes`, r`$(u_n)$ et $(v_n)$ sont adjacentes si l'une est croissante, l'autre décroissante, et si $v_n - u_n \to 0$.`),
      thm(r`Théorème des suites adjacentes`, r`Deux suites adjacentes convergent vers la même limite $\ell$. Si $(u_n)$ croît et $(v_n)$ décroît, on a de plus $u_n \le \ell \le v_n$ pour tout $n$.`),
      ex(r`$u_n = \sum_{k=0}^n \frac{1}{k!}$ et $v_n = u_n + \frac{1}{n \cdot n!}$ sont adjacentes, de limite commune $e$. Le théorème fournit l'encadrement $u_n \le e \le v_n$, très utile pour une valeur approchée.`),
      att(r`Une suite majorée mais non monotone peut diverger, et une suite monotone mais non bornée diverge : il faut les deux hypothèses. De plus, une suite croissante majorée par $2$ ne tend pas forcément vers $2$ : elle tend vers un nombre inférieur ou égal à $2$.`),
    ], [
      vf(r`Une suite croissante et majorée par $5$ converge vers $5$.`, false,
        r`Elle converge, mais vers un réel $\le 5$. Par exemple, la suite $1 - \frac1n$ est croissante, majorée par $5$, et tend vers $1$.`),
      vf(r`Une suite décroissante de réels positifs converge.`, true,
        r`Elle est décroissante et minorée par $0$ : le théorème de la limite monotone s'applique.`),
      qcm(r`$(u_n)$ est croissante, $(v_n)$ est décroissante, et $v_n - u_n = \frac1n$ pour tout $n \ge 1$. Alors :`,
        [r`elles convergent vers la même limite`, r`elles convergent, vers des limites qui peuvent être différentes`, r`on ne peut rien dire sans savoir si elles sont bornées`, r`$(u_n)$ tend vers $+\infty$`],
        r`Ce sont exactement des suites adjacentes. Le théorème donne la convergence et la limite commune. Il n'y a pas besoin de supposer les suites bornées : cela découle de $u_1 \le u_n \le v_n \le v_1$.`),
    ]),

    etape(r`Sous-suites et Bolzano-Weierstrass`, [
      def(r`Suite extraite`, r`Une **suite extraite** (ou sous-suite) de $(u_n)$ est une suite $(u_{\varphi(n)})$, où $\varphi : \mathbb N \to \mathbb N$ est strictement croissante. Exemples : $(u_{2n})$ (les termes de rang pair), $(u_{2n+1})$, $(u_{n^2})$.`),
      thm(r`Extraction et limite`, r`Si $u_n \to \ell$, toute suite extraite tend aussi vers $\ell$. Par contraposée, c'est un outil pour prouver une **divergence** : si deux sous-suites ont des limites différentes, la suite diverge.`),
      thm(r`Rangs pairs et impairs`, r`Si $u_{2n} \to \ell$ et $u_{2n+1} \to \ell$, avec la **même** limite, alors $u_n \to \ell$.`),
      thm(r`Bolzano-Weierstrass`, r`De toute suite réelle **bornée**, on peut extraire une sous-suite convergente.`),
      ex(r`$u_n = (-1)^n$ : $u_{2n} = 1$ et $u_{2n+1} = -1$, donc la suite diverge. La suite $(\cos n)$ est bornée : on peut en extraire une sous-suite convergente, même si on ne sait pas l'écrire explicitement.`),
    ], [
      vf(r`Si $(u_{2n})$ et $(u_{2n+1})$ convergent, alors $(u_n)$ converge.`, false,
        r`Il faut qu'elles aient la même limite. Avec $(-1)^n$, elles convergent vers $1$ et $-1$, et la suite diverge.`),
      qcm(r`La suite $u_n = \cos\left(\frac{n\pi}{2}\right)$ :`,
        [r`diverge : $u_{4n} = 1$ et $u_{2n+1} = 0$`, r`converge vers $0$`, r`converge vers $1$`, r`tend vers $+\infty$`],
        r`On a $\cos(2n\pi) = 1$ et $\cos\left((2n + 1)\frac\pi2\right) = 0$ : ces deux sous-suites ont des limites différentes, donc la suite diverge.`),
      vf(r`Une suite non bornée n'a aucune sous-suite convergente.`, false,
        r`$0, 1, 0, 2, 0, 3, \dots$ n'est pas bornée, mais ses termes de rang pair sont tous nuls. Bolzano-Weierstrass donne une condition suffisante, pas nécessaire.`),
    ]),
  ),

  niveau(r`Suites récurrentes $u_{n+1} = f(u_n)$`,
    r`Savoir étudier une suite récurrente : intervalle stable, limites possibles, monotonie, vitesse de convergence.`,

    etape(r`Le cadre et les limites possibles`, [
      p(r`On se donne une fonction $f$ et un premier terme $u_0$, et on définit $u_{n+1} = f(u_n)$. Première question, souvent oubliée : la suite est-elle bien définie ? Il faut que chaque $u_n$ reste dans le domaine de définition de $f$.`),
      labo('cobweb'),
      def(r`Intervalle stable`, r`Un intervalle $I$ est **stable** par $f$ si $f(I) \subset I$. Si $u_0 \in I$ et si $I$ est stable, une récurrence immédiate montre que tous les $u_n$ sont dans $I$ : la suite est bien définie, et on sait où elle se trouve.`),
      thm(r`Une limite est un point fixe`, r`Si $u_n \to \ell$, si $\ell \in I$ et si $f$ est **continue** en $\ell$, alors $f(\ell) = \ell$ : la limite est un **point fixe** de $f$. On l'obtient en passant à la limite dans $u_{n+1} = f(u_n)$.`),
      att(r`Ce résultat ne prouve pas la convergence. Il dit seulement : « si la suite converge, c'est vers un point fixe ». Il sert à identifier la limite, ou à prouver une divergence quand $f$ est continue sur un intervalle stable **fermé** où elle n'a aucun point fixe.`),
      ex(r`$u_{n+1} = \sqrt{2 + u_n}$, avec $u_0 = 0$. La fonction $f(x) = \sqrt{2 + x}$ est croissante, $f(0) = \sqrt2$ et $f(2) = 2$, donc $[0, 2]$ est stable. Les points fixes vérifient $\ell^2 = 2 + \ell$ avec $\ell \ge 0$, soit $\ell = 2$. Si la suite converge, c'est donc vers $2$.`),
    ], [
      qcm(r`On pose $u_{n+1} = u_n^2$. Quelles sont les limites finies possibles, selon la valeur de $u_0$ ?`,
        [r`$0$ ou $1$`, r`$0$ seulement`, r`$1$ seulement`, r`n'importe quel réel de $[0, 1]$`],
        r`Une limite finie est un point fixe de $x \mapsto x^2$ : $0$ ou $1$. Les deux arrivent : $u_0 = \frac12$ donne une suite qui tend vers $0$, et $u_0 = 1$ la suite constante égale à $1$.`),
      vf(r`La suite définie par $u_{n+1} = u_n + 1$ a une limite finie.`, false,
        r`Si elle convergeait vers $\ell$, on aurait $\ell = \ell + 1$. La fonction $x \mapsto x + 1$ n'a pas de point fixe.`),
      vf(r`Si $f$ est continue et admet un point fixe, alors la suite $u_{n+1} = f(u_n)$ converge.`, false,
        r`$f(x) = 2x$ a pour point fixe $0$, mais avec $u_0 = 1$, on obtient $u_n = 2^n \to +\infty$.`),
    ]),

    etape(r`Monotonie quand $f$ est croissante`, [
      thm(r`Si $f$ est croissante sur l'intervalle stable $I$`, r`La suite $(u_n)$ est monotone, et son sens est donné par les deux premiers termes : si $u_1 \ge u_0$, elle est croissante ; si $u_1 \le u_0$, elle est décroissante.`),
      p(r`La preuve tient en une ligne, par récurrence : si $u_{n+1} \ge u_n$, on applique $f$, qui est croissante, et on obtient $u_{n+2} = f(u_{n+1}) \ge f(u_n) = u_{n+1}$.`),
      met(r`Plan type quand $f$ est croissante`, r`- Trouver un intervalle stable $I$ qui contient $u_0$.
- Comparer $u_0$ et $u_1$ (ou étudier le signe de $f(x) - x$) pour obtenir le sens de variation.
- Si $I$ est borné, la suite est monotone et bornée : elle converge.
- Si de plus $I$ est fermé et $f$ continue, la limite est dans $I$ et c'est un point fixe de $f$. S'il n'y en a qu'un, c'est fini.`),
      ex(r`Pour $u_{n+1} = \sqrt{2 + u_n}$ et $u_0 = 0$ : $f$ est croissante, $[0, 2]$ est stable, et $u_1 = \sqrt2 > u_0$. La suite est croissante et majorée par $2$, donc elle converge, et sa limite est le seul point fixe de $[0, 2]$, qui est $2$.`),
      fig(ESCALIER),
      att(r`$f$ croissante donne une suite **monotone**, pas forcément croissante. Si $f$ est **décroissante**, la suite n'est en général pas monotone : elle oscille autour du point fixe. On étudie alors les deux sous-suites $(u_{2n})$ et $(u_{2n+1})$, qui sont monotones car $f \circ f$ est croissante.`),
    ], [
      qcm(r`$u_{n+1} = \frac{u_n}{2} + 1$, avec $u_0 = 0$. La suite :`,
        [r`est croissante et converge vers $2$`, r`est décroissante et converge vers $2$`, r`est croissante et tend vers $+\infty$`, r`converge vers $1$`],
        r`$f(x) = \frac x2 + 1$ est croissante et laisse $[0, 2]$ stable. Comme $u_1 = 1 > u_0$, la suite est croissante ; elle est majorée par $2$, donc elle converge. Le seul point fixe vérifie $\ell = \frac\ell2 + 1$, soit $\ell = 2$.`),
      vf(r`Si $f$ est croissante, la suite $u_{n+1} = f(u_n)$ est croissante.`, false,
        r`Elle est monotone, mais peut être décroissante : c'est la comparaison de $u_0$ et $u_1$ qui décide. La question suivante en donne un exemple.`),
      qcm(r`$u_{n+1} = \frac{u_n}{2} + 1$, avec $u_0 = 10$. La suite :`,
        [r`est décroissante et converge vers $2$`, r`est croissante et converge vers $2$`, r`est décroissante et tend vers $-\infty$`, r`n'est pas monotone`],
        r`La fonction $x \mapsto \frac x2 + 1$ est croissante et $u_1 = 6 < u_0$, donc la suite est décroissante. L'intervalle $[2, +\infty[$ est stable, donc elle est minorée par $2$ ; elle converge vers le point fixe $2$.`),
    ]),

    etape(r`Vitesse de convergence`, [
      thm(r`Point fixe attractif`, r`Supposons $f$ dérivable sur un intervalle stable $I$, avec $|f'(x)| \le k < 1$ pour tout $x \in I$, et $\ell \in I$ un point fixe. Alors $$|u_{n+1} - \ell| = |f(u_n) - f(\ell)| \le k\,|u_n - \ell|,$$ donc $|u_n - \ell| \le k^n\,|u_0 - \ell|$. La suite converge vers $\ell$, au moins aussi vite qu'une suite géométrique de raison $k$.`),
      p(r`L'outil est l'**inégalité des accroissements finis** : si $|f'| \le k$ sur un intervalle, alors $|f(x) - f(y)| \le k|x - y|$ pour $x, y$ dans cet intervalle. On obtient la convergence, mais aussi une **majoration de l'erreur**, ce que les écrits demandent souvent : « à partir de quel rang $u_n$ est-il une valeur approchée de $\ell$ à $10^{-3}$ près ? ».`),
      att(r`Si $|f'(\ell)| > 1$, le point fixe est **répulsif** : la suite ne peut pas converger vers $\ell$, sauf si elle tombe exactement dessus.`),
      labo('newton'),
    ], [
      qcm(r`Pour $u_{n+1} = \frac{u_n}{2} + 1$ et $u_0 = 0$, l'écart $|u_n - 2|$ vaut :`,
        [r`$\frac{2}{2^n}$`, r`$\frac{1}{2^n}$`, r`$\frac2n$`, r`$\frac{1}{2^{n+1}}$`],
        r`$u_{n+1} - 2 = \frac{u_n}{2} - 1 = \frac{u_n - 2}{2}$ : l'écart est divisé par $2$ à chaque étape, en partant de $|u_0 - 2| = 2$.`),
      vf(r`Si $|f'| \le \frac13$ sur un intervalle stable contenant $u_0$ et un point fixe $\ell$, alors $|u_{10} - \ell| \le 3^{-10}\,|u_0 - \ell|$.`, true,
        r`C'est l'inégalité $|u_n - \ell| \le k^n|u_0 - \ell|$ avec $k = \frac13$ et $n = 10$.`),
      vf(r`Pour $f(x) = 3x$ et $u_0 = 0{,}001$, la suite $u_{n+1} = f(u_n)$ converge vers le point fixe $0$.`, false,
        r`On a $u_n = 3^n \times 0{,}001$, qui tend vers $+\infty$. Ici $|f'(0)| = 3 > 1$ : le point fixe $0$ est répulsif.`),
    ]),
  ),

  niveau(r`Comparer des suites : $o$, $O$, $\sim$`,
    r`Manipuler les équivalents et les petits $o$ sans tomber dans les pièges classiques.`,

    etape(r`Les définitions`, [
      def(r`Négligeable, dominée`, r`Soit $(v_n)$ une suite qui ne s'annule pas à partir d'un certain rang. On note $u_n = o(v_n)$ (« $u_n$ est négligeable devant $v_n$ ») si $\frac{u_n}{v_n} \to 0$, et $u_n = O(v_n)$ (« $u_n$ est dominée par $v_n$ ») si $\frac{u_n}{v_n}$ est bornée.`),
      def(r`Suites équivalentes`, r`$u_n \sim v_n$ si $\frac{u_n}{v_n} \to 1$, autrement dit si $u_n = v_n + o(v_n)$. Deux suites équivalentes se comportent pareil : même limite (si l'une en a une), et même signe à partir d'un certain rang.`),
      ex(r`$n^2 + 3n \sim n^2$ ; $\ln n = o(n)$ ; $\sin n = O(1)$ ; $\frac{1}{n^2} = o\left(\frac1n\right)$.`),
      att(r`« $u_n \sim 0$ » n'a pas de sens utile : cela voudrait dire que $u_n$ est nulle à partir d'un certain rang. Et deux suites de même limite ne sont pas forcément équivalentes : $n$ et $2n$ tendent toutes deux vers $+\infty$, mais leur quotient vaut $2$.`),
    ], [
      vf(r`$n + \sqrt n \sim n$.`, true,
        r`Le quotient vaut $\frac{n + \sqrt n}{n} = 1 + \frac{1}{\sqrt n}$, et il tend vers $1$.`),
      vf(r`Si $u_n \to +\infty$ et $v_n \to +\infty$, alors $u_n \sim v_n$.`, false,
        r`$u_n = n$ et $v_n = n^2$ tendent vers $+\infty$, mais $\frac{u_n}{v_n} \to 0$.`),
      qcm(r`Laquelle de ces affirmations est vraie ?`,
        [r`$n^{10} = o(2^n)$`, r`$2^n = o(n^{10})$`, r`$e^{2n} \sim e^n$`, r`$n = O(\ln n)$`],
        r`Par croissances comparées, $2^n$ l'emporte sur toute puissance de $n$, et $n$ l'emporte sur $\ln n$. Enfin, $\frac{e^{2n}}{e^n} = e^n$ tend vers $+\infty$, et non vers $1$.`),
    ]),

    etape(r`Équivalents usuels`, [
      thm(r`Équivalents en $0$`, r`À appliquer avec $x = u_n$, quand $u_n \to 0$ : $$\sin x \sim x, \quad \ln(1 + x) \sim x, \quad e^x - 1 \sim x, \quad \tan x \sim x,$$ $$1 - \cos x \sim \frac{x^2}{2}, \qquad (1 + x)^\alpha - 1 \sim \alpha x \quad (\alpha \ne 0).$$ Ils viennent tous du développement limité à l'ordre $1$ (à l'ordre $2$ pour le cosinus).`),
      thm(r`Polynômes et fractions`, r`Un polynôme en $n$ est équivalent à son terme de plus haut degré. Une fraction rationnelle en $n$ est équivalente au quotient des termes de plus haut degré.`),
      thm(r`Ce qui est permis`, r`On peut **multiplier**, **diviser**, et élever à une puissance **fixe** des équivalents : si $u_n \sim a_n$ et $v_n \sim b_n$, alors $u_nv_n \sim a_nb_n$ et $\frac{u_n}{v_n} \sim \frac{a_n}{b_n}$.`),
      ex(r`$\sin\frac1n \sim \frac1n$, donc $n\sin\frac1n \to 1$. Et $$\frac{\ln\left(1 + \frac2n\right)}{1 - \cos\frac1n} \sim \frac{2/n}{1/(2n^2)} = 4n.$$`),
    ], [
      qcm(r`Un équivalent de $e^{1/n} - 1$ est :`,
        [r`$\frac1n$`, r`$e^{1/n}$`, r`$1$`, r`$\frac{1}{n^2}$`],
        r`On applique $e^x - 1 \sim x$ avec $x = \frac1n$, qui tend bien vers $0$.`),
      qcm(r`La limite de $n^2\left(1 - \cos\frac1n\right)$ est :`,
        [r`$\frac12$`, r`$0$`, r`$1$`, r`$+\infty$`],
        r`$1 - \cos\frac1n \sim \frac{1}{2n^2}$, donc le produit tend vers $\frac12$.`),
      qcm(r`Un équivalent de $\dfrac{3n^3 - n}{n^2 + 1}$ est :`,
        [r`$3n$`, r`$3n^3$`, r`$3$`, r`$-n$`],
        r`On garde le terme dominant en haut et en bas : le quotient est équivalent à $\frac{3n^3}{n^2} = 3n$.`),
    ]),

    etape(r`Les pièges : somme et composition`, [
      att(r`**On n'additionne pas les équivalents.** $n + 1 \sim n$ et $-n \sim -n$, mais $(n + 1) + (-n) = 1$, alors que $n - n = 0$. Pour une somme, on revient aux petits $o$ : on écrit chaque terme sous la forme « terme principal $+\ o(\dots)$ », puis on regroupe.`),
      att(r`**On ne compose pas les équivalents par une fonction**, en général. $n + 1 \sim n$, mais $e^{n+1} = e \cdot e^n$ n'est pas équivalent à $e^n$. Pour l'exponentielle, ce qu'il faut, c'est $u_n - v_n \to 0$, pas $\frac{u_n}{v_n} \to 1$.`),
      met(r`Ce qu'il faut faire à la place`, r`Passer par les développements limités. Par exemple : $$\sqrt{n + 1} - \sqrt n = \sqrt n\left(\sqrt{1 + \tfrac1n} - 1\right) \sim \sqrt n \cdot \frac{1}{2n} = \frac{1}{2\sqrt n},$$ en utilisant $(1 + x)^{1/2} - 1 \sim \frac x2$.`),
      p(r`Le logarithme est plus tolérant : si $u_n \sim v_n$ et si $v_n \to +\infty$ (ou vers $0$ par valeurs positives), alors $\ln u_n \sim \ln v_n$. Mais c'est faux si $v_n \to 1$ : $1 + \frac1n \sim 1 + \frac2n$, alors que $\ln\left(1 + \frac1n\right) \sim \frac1n$ et $\ln\left(1 + \frac2n\right) \sim \frac2n$.`),
    ], [
      vf(r`Comme $n^2 + n \sim n^2$ et $-n^2 \sim -n^2$, on a $(n^2 + n) - n^2 \sim 0$.`, false,
        r`On n'additionne pas les équivalents. Ici, la somme $(n^2 + n) - n^2$ vaut $n$, qui tend vers $+\infty$.`),
      qcm(r`La limite de $\sqrt{n^2 + n} - n$ est :`,
        [r`$\frac12$`, r`$0$`, r`$1$`, r`$+\infty$`],
        r`On met $n$ en facteur, puis on utilise $(1 + x)^{1/2} - 1 \sim \frac x2$ : $\sqrt{n^2 + n} - n = n\left(\sqrt{1 + \frac1n} - 1\right) \sim n \cdot \frac{1}{2n} = \frac12$.`),
      vf(r`Si $u_n \sim v_n$, alors $e^{u_n} \sim e^{v_n}$.`, false,
        r`$n + 1 \sim n$, mais $\frac{e^{n+1}}{e^n} = e$, qui ne tend pas vers $1$.`),
      vf(r`$\ln(n^2 + 1) \sim 2\ln n$.`, true,
        r`$n^2 + 1 \sim n^2 \to +\infty$, donc $\ln(n^2 + 1) \sim \ln(n^2) = 2\ln n$. On peut aussi écrire $\ln(n^2 + 1) = 2\ln n + \ln\left(1 + \frac{1}{n^2}\right)$.`),
    ]),
  ),
);
