import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, fig, labo, vf, qcm } from './_outils.mjs';

// f(x) = 0,2 + 2,4x − 2,4x² + 0,7x³ sur [0 ; 2,2] : la droite y = 0,85 est atteinte trois fois.
const TVI = {
  x: [-0.3, 2.5], y: [-0.4, 1.6],
  legende: r`Théorème des valeurs intermédiaires : $f$ est continue sur $[a, b]$, et $k$ est compris entre $f(a)$ et $f(b)$. La courbe doit traverser la droite $y = k$ au moins une fois ; ici, elle le fait trois fois : le $c$ du théorème n'est pas unique.`,
  el: [
    { t: 'f', e: '0.2+2.4*x-2.4*x*x+0.7*x*x*x', de: 0, a: 2.2 },
    { t: 'droite', a: [0, 0.85], b: [1, 0.85], c: 'm', tirets: true },
    { t: 'txt', p: [2.38, 0.85], s: 'y = k', pos: 'n' },
    { t: 'pt', p: [0.439, 0.85], n: 'c₁', pos: 'no', c: 'm' },
    { t: 'pt', p: [1.152, 0.85], n: 'c₂', pos: 'n', c: 'm' },
    { t: 'pt', p: [1.838, 0.85], n: 'c₃', pos: 'no', c: 'm' },
    { t: 'pt', p: [0, 0.2], n: 'f(a)', pos: 'e' },
    { t: 'pt', p: [2.2, 1.3176], n: 'f(b)', pos: 'e' },
  ],
};

// f = √x sur [0,25 ; 4] : pente de la corde 0,4 ; tangente parallèle en c = 1,5625.
const TAF = {
  x: [-0.3, 4.5], y: [-0.3, 2.6],
  legende: r`Accroissements finis : entre $a$ et $b$, il existe un point $c$ où la tangente (orange) est parallèle à la corde (en tirets). Ici $f(x) = \sqrt x$, $a = \frac14$, $b = 4$, et $c = \frac{25}{16}$.`,
  el: [
    { t: 'f', e: 'sqrt(x)', de: 0, a: 4.4 },
    { t: 'seg', a: [0.25, 0.5], b: [4, 2], c: 'd', tirets: true },
    { t: 'seg', a: [0, 0.625], b: [4.3, 2.345], c: 'm' },
    { t: 'pt', p: [0.25, 0.5], n: 'A', pos: 'no' },
    { t: 'pt', p: [4, 2], n: 'B', pos: 'se' },
    { t: 'pt', p: [1.5625, 1.25], n: 'c', pos: 'no', c: 'm' },
  ],
};

// f(x) = 0,3 + 0,35x² : corde entre 0,5 et 2,6, tangente en 1,5.
const CONVEXE = {
  x: [-0.3, 3.2], y: [-0.5, 3.3],
  legende: r`Une fonction convexe : sa courbe est **sous ses cordes** (en tirets) et **au-dessus de ses tangentes** (en orange).`,
  el: [
    { t: 'f', e: '0.3+0.35*x*x', de: -0.3, a: 2.9 },
    { t: 'seg', a: [0.5, 0.3875], b: [2.6, 2.666], c: 'd', tirets: true },
    { t: 'seg', a: [0.45, -0.015], b: [3, 2.6625], c: 'm' },
    { t: 'pt', p: [0.5, 0.3875], c: 'd' }, { t: 'pt', p: [2.6, 2.666], c: 'd' },
    { t: 'pt', p: [1.5, 1.0875], n: 'a', pos: 'se', c: 'm' },
  ],
};

export default chapitre(
  r`Continuité, dérivabilité et fonctions usuelles forment la boîte à outils de toute l'analyse : on s'en sert dans presque chaque problème, pour une étude de fonction, une inégalité, une limite par développement limité, ou l'existence d'une solution. On repart des définitions, puis on revoit un à un les grands théorèmes, Taylor, la convexité et les fonctions usuelles.`,

  niveau(r`Limites et continuité`,
    r`Retrouver la définition de la limite d'une fonction et de la continuité, savoir prolonger par continuité, et prouver qu'une limite n'existe pas.`,

    etape(r`Limite d'une fonction en un point`, [
      p(r`L'idée est la même que pour les suites : $f(x)$ tend vers $\ell$ quand $x$ tend vers $a$ si $f(x)$ est aussi proche qu'on veut de $\ell$, pourvu que $x$ soit assez proche de $a$. « Aussi proche qu'on veut » : une tolérance $\varepsilon$. « Assez proche » : une distance $\delta$, qui dépend de $\varepsilon$.`),
      def(r`Limite finie en un point`, r`Soit $a$ un point ou une extrémité d'un intervalle, et $f$ définie sur $I$, qui est cet intervalle, éventuellement privé de $a$. $$f(x) \xrightarrow[x \to a]{} \ell \iff \forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in I,\ |x - a| \le \delta \Rightarrow |f(x) - \ell| \le \varepsilon.$$ En $+\infty$, on remplace « $|x - a| \le \delta$ » par « $x \ge A$ ».`),
      def(r`Limites à droite et à gauche`, r`On parle de limite **à droite** en $a$ (notée $x \to a^+$) si l'on ne regarde que les $x > a$, et **à gauche** ($x \to a^-$) si l'on ne regarde que les $x < a$.`),
      ex(r`La fonction $f(x) = \frac{x}{|x|}$ vaut $1$ pour $x > 0$ et $-1$ pour $x < 0$. Sa limite à droite en $0$ est $1$ et sa limite à gauche est $-1$, donc elle n'a pas de limite en $0$.`),
      thm(r`Outils de calcul`, r`- Opérations et composition : comme pour les suites, avec les mêmes formes indéterminées.
- Croissances comparées : pour $\alpha, \beta > 0$, $\frac{(\ln x)^\beta}{x^\alpha} \to 0$ et $\frac{x^\alpha}{e^{\beta x}} \to 0$ en $+\infty$ ; $x^\alpha|\ln x|^\beta \to 0$ en $0^+$.
- Limite monotone : si $f$ est croissante sur $]a, b[$, elle a une limite en $b^-$, finie si et seulement si $f$ est majorée.`),
    ], [
      qcm(r`$\lim_{x \to 0^+} x\ln x$ vaut :`,
        [r`$0$`, r`$-\infty$`, r`$1$`, r`elle n'existe pas`],
        r`Par croissances comparées, la puissance $x$ l'emporte sur le logarithme. Le leurre $-\infty$ vient de $\ln x \to -\infty$, mais ce logarithme est multiplié par $x$, qui tend vers $0$.`),
      vf(r`$x \mapsto \frac{x}{|x|}$ a une limite en $0$.`, false,
        r`La limite à droite vaut $1$ et la limite à gauche vaut $-1$. Elles sont différentes, donc la fonction n'a pas de limite en $0$.`),
      vf(r`Une fonction croissante et majorée sur $]0, 1[$ a une limite finie en $1^-$.`, true,
        r`C'est le théorème de la limite monotone, comme pour les suites croissantes majorées.`),
    ]),

    etape(r`Continuité et prolongement`, [
      def(r`Continuité`, r`$f$ est **continue en $a$** si $f(x) \to f(a)$ quand $x \to a$. Elle est continue sur $I$ si elle l'est en chaque point de $I$. Sommes, produits, quotients (dénominateur non nul) et composées de fonctions continues sont continues.`),
      def(r`Prolongement par continuité`, r`Si $f$ est définie sur $I$ privé de $a$, et si $f(x)$ a une limite **finie** $\ell$ quand $x \to a$, on prolonge $f$ en posant $f(a) = \ell$. La fonction obtenue est continue en $a$.`),
      ex(r`- $\frac{\sin x}{x}$ se prolonge par $1$ en $0$, car $\sin x \sim x$.
- $x\sin\frac1x$ se prolonge par $0$ en $0$ : c'est une fonction bornée, $\sin\frac1x$, multipliée par $x \to 0$.
- $\sin\frac1x$ ne se prolonge pas : elle oscille entre $-1$ et $1$ de plus en plus vite près de $0$.`),
      att(r`La continuité à droite ne suffit pas. La partie entière est continue à droite en $1$ (elle vaut $1$ sur $[1, 2[$), mais pas à gauche (elle vaut $0$ juste avant) : elle n'est pas continue en $1$.`),
    ], [
      vf(r`$x \mapsto \sin\frac1x$ est prolongeable par continuité en $0$.`, false,
        r`Elle n'a pas de limite en $0$ : elle prend une infinité de fois les valeurs $1$ et $-1$ dans tout voisinage de $0$.`),
      qcm(r`La fonction $x \mapsto x\sin\frac1x$, définie sur $\mathbb R^*$ :`,
        [r`se prolonge par continuité en posant $f(0) = 0$`, r`se prolonge par continuité en posant $f(0) = 1$`, r`ne se prolonge pas par continuité`, r`se prolonge avec n'importe quelle valeur en $0$`],
        r`Comme $\left|\sin\frac1x\right| \le 1$, on a $\left|x\sin\frac1x\right| \le |x| \to 0$ : la limite est $0$. Le leurre $1$ vient d'une confusion avec $\frac{\sin x}{x}$.`),
      vf(r`La partie entière est continue à droite en tout point de $\mathbb R$.`, true,
        r`Sur $[n, n + 1[$, elle est constante égale à $n$ : en chaque point, la valeur est celle qu'on trouve juste à droite.`),
    ]),

    etape(r`La caractérisation séquentielle`, [
      thm(r`Caractérisation séquentielle de la limite`, r`$f(x) \to \ell$ quand $x \to a$ si et seulement si, **pour toute** suite $(x_n)$ d'éléments de $I$ qui tend vers $a$, $f(x_n) \to \ell$.`),
      met(r`Prouver qu'une limite n'existe pas`, r`Trouver deux suites $(x_n)$ et $(y_n)$ qui tendent vers $a$, telles que $f(x_n)$ et $f(y_n)$ aient des limites différentes. Pour $\sin\frac1x$ en $0$ : $x_n = \frac{1}{2n\pi}$ donne $f(x_n) = 0$, et $y_n = \frac{1}{2n\pi + \pi/2}$ donne $f(y_n) = 1$.`),
      p(r`Dans l'autre sens, la caractérisation sert à passer à la limite dans une relation entre suites : si $u_n \to \ell$ et si $f$ est continue en $\ell$, alors $f(u_n) \to f(\ell)$. C'est ce qu'on utilise pour les suites récurrentes $u_{n+1} = f(u_n)$.`),
      att(r`Une seule suite ne suffit pas à prouver qu'une limite existe. $f(x) = \sin\frac\pi x$ vérifie $f\left(\frac1n\right) = \sin(n\pi) = 0$ pour tout $n$, et pourtant $f$ n'a pas de limite en $0$.`),
    ], [
      qcm(r`Pour montrer que $\cos x$ n'a pas de limite en $+\infty$, on peut :`,
        [r`utiliser $x_n = 2n\pi$ et $y_n = 2n\pi + \pi$, qui donnent $1$ et $-1$`, r`remarquer que $\cos$ n'est pas monotone`, r`remarquer que $\cos$ est bornée`, r`utiliser une seule suite $x_n = n$`],
        r`Ces deux suites tendent vers $+\infty$ et leurs images ont des limites différentes : c'est la méthode standard. Ne pas être monotone ne suffit pas ($\frac{\sin x}{x}$ n'est pas monotone et tend vers $0$).`),
      vf(r`Si $f\left(\frac1n\right) \to \ell$, alors $f(x) \to \ell$ quand $x \to 0^+$.`, false,
        r`Il faut que ce soit vrai pour **toutes** les suites qui tendent vers $0$. $\sin\frac\pi x$ est nulle en chaque $\frac1n$ mais n'a pas de limite en $0$.`),
      vf(r`La fonction qui vaut $1$ sur $\mathbb Q$ et $0$ ailleurs est continue en $0$.`, false,
        r`Des irrationnels $\frac{\sqrt2}{n}$ tendent vers $0$ avec des images nulles, alors que $f(0) = 1$. Cette fonction n'est continue nulle part.`),
    ]),
  ),

  niveau(r`Les grands théorèmes de la continuité`,
    r`Utiliser le théorème des valeurs intermédiaires, celui des bornes atteintes, le théorème de la bijection, et connaître la continuité uniforme et le théorème de Weierstrass.`,

    etape(r`Le théorème des valeurs intermédiaires`, [
      p(r`L'image intuitive : une fonction continue sur un intervalle se trace « sans lever le crayon ». Si elle part sous une droite horizontale et arrive au-dessus, elle a dû la traverser.`),
      thm(r`Théorème des valeurs intermédiaires`, r`Si $f$ est continue sur un **intervalle** $I$, si $a, b \in I$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors il existe $c$ entre $a$ et $b$ tel que $f(c) = k$. Autrement dit : **l'image d'un intervalle par une fonction continue est un intervalle**.`),
      fig(TVI),
      met(r`Montrer qu'une équation a une solution`, r`Pour résoudre $f(x) = 0$ sur $[a, b]$ : vérifier que $f$ est continue et que $f(a)$ et $f(b)$ sont de signes contraires. Pour l'**unicité**, montrer en plus que $f$ est strictement monotone.

Exemple : $f(x) = x^n + x - 1$ sur $[0, 1]$ vaut $-1$ en $0$ et $1$ en $1$, et elle est strictement croissante : l'équation $x^n + x = 1$ a une unique solution dans $[0, 1]$.`),
      ex(r`Toute fonction continue $f : [0, 1] \to [0, 1]$ a un point fixe. On pose $g(x) = f(x) - x$ : $g(0) = f(0) \ge 0$ et $g(1) = f(1) - 1 \le 0$, donc $g$ s'annule.`, r`Le point fixe, un classique`),
      att(r`Il faut un intervalle et la continuité. Sur $[0, 1] \cup [2, 3]$, une fonction continue peut passer de $0$ à $1$ sans prendre la valeur $\frac12$. Et la partie entière passe de $0$ à $1$ sans jamais valoir $\frac12$.`),
    ], [
      vf(r`Tout polynôme réel de degré impair a au moins une racine réelle.`, true,
        r`Ses limites en $-\infty$ et $+\infty$ sont infinies et de signes contraires : il change de signe, donc s'annule par le théorème des valeurs intermédiaires.`),
      vf(r`Si $f$ est continue sur $[0, 1]$, avec $f(0) = -1$ et $f(1) = 2$, alors $f$ s'annule exactement une fois.`, false,
        r`Elle s'annule **au moins** une fois. Pour « exactement une fois », il faudrait la stricte monotonie ; la figure montre une courbe qui traverse trois fois.`),
      qcm(r`L'équation $x^5 + x - 1 = 0$, sur $[0, 1]$ :`,
        [r`a exactement une solution`, r`n'a pas de solution`, r`a exactement deux solutions`, r`on ne peut pas savoir sans la résoudre`],
        r`La fonction vaut $-1$ en $0$ et $1$ en $1$ (existence), et elle est strictement croissante comme somme de deux fonctions strictement croissantes (unicité).`),
    ]),

    etape(r`Les bornes atteintes sur un segment`, [
      thm(r`Théorème des bornes atteintes`, r`Une fonction continue sur un **segment** $[a, b]$ est bornée et **atteint** ses bornes : il existe $x_1, x_2 \in [a, b]$ tels que $f(x_1) = \min f$ et $f(x_2) = \max f$. Avec le théorème des valeurs intermédiaires : $f([a, b]) = [m, M]$ est un segment.`),
      p(r`La preuve repose sur le théorème de Bolzano-Weierstrass : on prend une suite $(x_n)$ telle que $f(x_n)$ tend vers le sup, on en extrait une sous-suite convergente, et la continuité fait le reste. C'est là que le segment, fermé et borné, est indispensable.`),
      att(r`Sur un intervalle qui n'est pas un segment, tout peut échouer :
- $\frac1x$ est continue sur $]0, 1]$ mais pas bornée ;
- $x \mapsto x$ est bornée sur $]0, 1[$, mais n'atteint ni $0$ ni $1$ ;
- $e^{-x}$ sur $[0, +\infty[$ s'approche de $0$ sans l'atteindre.`),
      met(r`Se ramener à un segment`, r`Si $f$ est continue sur $\mathbb R$ et tend vers $+\infty$ en $-\infty$ et en $+\infty$, elle a un minimum. En effet, $f$ dépasse $f(0)$ en dehors d'un segment $[-A, A]$ ; sur ce segment, elle a un minimum, qui est au plus $f(0)$, et c'est le minimum global.`),
    ], [
      vf(r`Une fonction continue et bornée sur $]0, 1[$ atteint ses bornes.`, false,
        r`$x \mapsto x$ est bornée sur $]0, 1[$ mais n'atteint ni $0$ ni $1$. Le théorème demande un segment.`),
      vf(r`Si $f$ est continue sur $[a, b]$, alors $f([a, b])$ est un segment.`, true,
        r`En réunissant le théorème des bornes atteintes et celui des valeurs intermédiaires, on obtient $f([a, b]) = [\min f, \max f]$.`),
      qcm(r`Si $f$ est continue sur $\mathbb R$ et tend vers $+\infty$ en $-\infty$ et en $+\infty$, alors $f$ :`,
        [r`admet un minimum`, r`admet un maximum`, r`est bornée`, r`est monotone`],
        r`On se ramène à un segment en dehors duquel $f$ dépasse $f(0)$. Comme $f$ tend vers $+\infty$, elle n'est pas majorée : elle n'a donc pas de maximum et n'est pas bornée. Elle n'est pas monotone non plus, puisqu'elle tend vers $+\infty$ des deux côtés.`),
    ]),

    etape(r`Fonctions réciproques`, [
      thm(r`Théorème de la bijection`, r`Si $f$ est continue et **strictement monotone** sur un intervalle $I$, alors $J = f(I)$ est un intervalle, $f$ est une bijection de $I$ sur $J$, et sa réciproque $f^{-1}$ est **continue** et strictement monotone, de même sens que $f$.`),
      p(r`Le graphe de $f^{-1}$ est le symétrique de celui de $f$ par rapport à la droite $y = x$. C'est ainsi que sont construits $\ln$ (réciproque de $\exp$), $\arcsin$, $\arctan$, ou $\sqrt[n]{x}$.`),
      thm(r`Continue et injective`, r`Sur un **intervalle**, une fonction continue et injective est strictement monotone.`),
      ex(r`$f(x) = x + e^x$ est continue, strictement croissante, tend vers $-\infty$ en $-\infty$ et vers $+\infty$ en $+\infty$ : c'est une bijection de $\mathbb R$ sur $\mathbb R$, de réciproque continue, même si on ne sait pas l'écrire.`),
    ], [
      vf(r`Si $f$ est continue et strictement monotone sur un intervalle, sa réciproque est continue.`, true,
        r`C'est une partie du théorème de la bijection : on n'a pas à le vérifier à la main.`),
      vf(r`Une fonction continue et injective sur $[0, 1] \cup [2, 3]$ est strictement monotone.`, false,
        r`$f(x) = x$ sur $[0, 1]$ et $f(x) = 5 - x$ sur $[2, 3]$ est continue et injective, mais pas monotone. Le résultat demande un intervalle.`),
      qcm(r`$f(x) = x + e^x$ réalise une bijection de $\mathbb R$ sur :`,
        [r`$\mathbb R$`, r`$]0, +\infty[$`, r`$[1, +\infty[$`, r`$]-\infty, 1]$`],
        r`Elle est strictement croissante, de limite $-\infty$ en $-\infty$ (car $e^x \to 0$) et $+\infty$ en $+\infty$.`),
    ]),

    etape(r`Continuité uniforme, Heine, Weierstrass`, [
      p(r`Dans la définition de la continuité en $a$, le $\delta$ dépend de $\varepsilon$, mais aussi du point $a$. Quand on peut choisir **le même $\delta$ pour tous les points**, on parle de continuité uniforme.`),
      def(r`Continuité uniforme`, r`$f$ est uniformément continue sur $I$ si $$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x, y \in I,\ |x - y| \le \delta \Rightarrow |f(x) - f(y)| \le \varepsilon.$$`),
      ex(r`- Une fonction lipschitzienne ($|f(x) - f(y)| \le k|x - y|$) est uniformément continue : $\delta = \frac\varepsilon k$ convient.
- $x \mapsto x^2$ ne l'est pas sur $\mathbb R$ : $\left(n + \frac1n\right)^2 - n^2 = 2 + \frac{1}{n^2} \ge 2$, alors que les points sont aussi proches qu'on veut.
- $\frac1x$ n'est pas uniformément continue sur $]0, 1]$ : elle varie de plus en plus vite près de $0$.`),
      thm(r`Théorème de Heine`, r`Une fonction continue sur un **segment** est uniformément continue.`),
      thm(r`Théorème de Weierstrass`, r`Toute fonction continue sur un **segment** $[a, b]$ est limite uniforme sur $[a, b]$ d'une suite de polynômes. Elle est aussi limite uniforme de fonctions en escalier, et de fonctions affines par morceaux.`),
      att(r`Weierstrass ne vaut que sur un segment. Sur $\mathbb R$, une limite uniforme de polynômes est un polynôme : à partir d'un certain rang, la différence de deux d'entre eux est un polynôme borné sur $\mathbb R$, donc constant. La limite est alors égale à l'un d'eux plus une constante. Ainsi $e^x$ n'est pas limite uniforme de polynômes sur $\mathbb R$.`),
    ], [
      vf(r`Toute fonction continue sur $]0, 1]$ est uniformément continue sur $]0, 1]$.`, false,
        r`La fonction $\frac1x$ est un contre-exemple. Le théorème de Heine demande un segment, et $]0, 1]$ n'en est pas un.`),
      vf(r`Une fonction lipschitzienne est uniformément continue.`, true,
        r`On prend $\delta = \frac\varepsilon k$, qui ne dépend pas du point.`),
      vf(r`La fonction exponentielle est limite uniforme sur $\mathbb R$ d'une suite de polynômes.`, false,
        r`C'est vrai sur tout **segment**, par Weierstrass ou avec les sommes partielles de la série. Mais sur $\mathbb R$ entier, une limite uniforme de polynômes est un polynôme, et $\exp$ n'en est pas un.`),
    ]),
  ),

  niveau(r`Dérivabilité`,
    r`Dériver une composée et une réciproque, utiliser Rolle et les accroissements finis, en tirer sens de variation et inégalités, et manier les dérivées successives.`,

    etape(r`Dérivée en un point`, [
      p(r`Le taux d'accroissement $\frac{f(x) - f(a)}{x - a}$ est la pente de la corde entre les points d'abscisses $a$ et $x$. Quand $x$ se rapproche de $a$, la corde pivote et tend vers la tangente : sa pente limite est la dérivée.`),
      def(r`Dérivabilité`, r`$f$ est dérivable en $a$ si $\frac{f(x) - f(a)}{x - a}$ a une limite **finie** quand $x \to a$, notée $f'(a)$. De façon équivalente : $$f(a + h) = f(a) + f'(a)\,h + o(h) \quad (h \to 0).$$ On définit de même la dérivée à droite, avec $x \to a^+$, et la dérivée à gauche, avec $x \to a^-$.`),
      thm(r`Dérivable entraîne continue`, r`Une fonction dérivable en $a$ est continue en $a$. La réciproque est fausse : $|x|$ est continue en $0$, avec une dérivée à droite $1$ et une dérivée à gauche $-1$ ; elle n'est pas dérivable en $0$.`),
      thm(r`Composée et réciproque`, r`- $(g \circ f)'(a) = f'(a)\,g'(f(a))$.
- Si $f$ est continue, strictement monotone sur un intervalle, dérivable en $a$ avec $f'(a) \ne 0$, alors $f^{-1}$ est dérivable en $b = f(a)$ et $$(f^{-1})'(b) = \frac{1}{f'(a)} = \frac{1}{f'(f^{-1}(b))}.$$`),
      ex(r`$\arcsin$ est la réciproque de $\sin$ sur $\left[-\frac\pi2, \frac\pi2\right]$ : $\arcsin'(x) = \frac{1}{\cos(\arcsin x)} = \frac{1}{\sqrt{1 - x^2}}$ pour $|x| < 1$. Si $f'(a) = 0$, la réciproque a une tangente verticale : $\sqrt[3]{x}$, réciproque de $x^3$, n'est pas dérivable en $0$.`),
    ], [
      vf(r`Une fonction continue en $a$ est dérivable en $a$.`, false,
        r`Le contre-exemple de référence est $|x|$ en $0$ : la courbe y a un point anguleux.`),
      qcm(r`Par la formule de la réciproque, la dérivée de $\arctan$ en $x$ est :`,
        [r`$\frac{1}{1 + x^2}$`, r`$\frac{1}{\cos^2 x}$`, r`$1 + x^2$`, r`$\frac{1}{\sqrt{1 - x^2}}$`],
        r`On sait que $\tan' = 1 + \tan^2$, donc $\arctan'(x) = \frac{1}{1 + \tan^2(\arctan x)} = \frac{1}{1 + x^2}$. Le leurre $\frac{1}{\cos^2 x}$ est la dérivée de $\tan$ en $x$, pas celle de $\arctan$.`),
      vf(r`$x \mapsto \sqrt[3]{x}$ est dérivable en $0$.`, false,
        r`C'est la réciproque de $x^3$, dont la dérivée est nulle en $0$ : sa courbe a donc une tangente verticale. Le taux $\frac{\sqrt[3]{x}}{x} = x^{-2/3}$ tend vers $+\infty$.`),
    ]),

    etape(r`Rolle et les accroissements finis`, [
      thm(r`Théorème de Rolle`, r`Si $f$, à valeurs **réelles**, est continue sur $[a, b]$, dérivable sur $]a, b[$, et si $f(a) = f(b)$, alors il existe $c \in ]a, b[$ tel que $f'(c) = 0$.`),
      p(r`L'idée : $f$ atteint un maximum ou un minimum sur $[a, b]$ (bornes atteintes). Si $f$ n'est pas constante, l'un des deux est atteint à l'intérieur, et la tangente y est horizontale.`),
      thm(r`Égalité des accroissements finis`, r`Si $f$, à valeurs réelles, est continue sur $[a, b]$ et dérivable sur $]a, b[$, il existe $c \in ]a, b[$ tel que $$f(b) - f(a) = f'(c)\,(b - a).$$ Géométriquement : une tangente est parallèle à la corde.`),
      fig(TAF),
      att(r`C'est faux pour les fonctions à valeurs **complexes**. $f(t) = e^{it}$ vérifie $f(0) = f(2\pi)$, mais $f'(t) = ie^{it}$ ne s'annule jamais. Pour les fonctions complexes, il ne reste que l'**inégalité** des accroissements finis (étape suivante).`),
      met(r`Rolle en cascade`, r`Si un polynôme réel $P$ a $n$ racines réelles distinctes, Rolle appliqué entre deux racines consécutives fournit $n - 1$ racines distinctes de $P'$. C'est l'argument clé pour les racines des polynômes de Legendre.`),
      labo('accroissements-finis'),
    ], [
      vf(r`Le théorème de Rolle est vrai pour les fonctions à valeurs complexes.`, false,
        r`$e^{it}$ prend la même valeur en $0$ et en $2\pi$, mais sa dérivée ne s'annule pas.`),
      vf(r`Si un polynôme réel a trois racines réelles distinctes, sa dérivée a au moins deux racines réelles distinctes.`, true,
        r`On applique le théorème de Rolle entre la première et la deuxième racine, puis entre la deuxième et la troisième. On obtient deux points distincts, car ils sont dans des intervalles disjoints.`),
      qcm(r`Les accroissements finis appliqués à $\sin$ entre $0$ et $x > 0$ donnent un $c \in ]0, x[$ tel que :`,
        [r`$\sin x = x\cos c$`, r`$\sin x = \cos c$`, r`$\sin x = x\sin c$`, r`$\sin x = c\cos x$`],
        r`L'égalité s'écrit $\sin x - \sin 0 = \sin'(c)\,(x - 0) = x\cos c$. Comme $\cos c \le 1$, on en tire par exemple $\sin x \le x$.`),
    ]),

    etape(r`Variations, inégalité des accroissements finis`, [
      thm(r`Dérivée et sens de variation`, r`Soit $f$ dérivable sur un **intervalle** $I$.
- $f$ est croissante sur $I$ si et seulement si $f' \ge 0$ sur $I$.
- $f$ est constante sur $I$ si et seulement si $f' = 0$ sur $I$.
- Si $f' > 0$ sur $I$ (sauf peut-être en un nombre fini de points), $f$ est strictement croissante.`),
      att(r`- L'intervalle compte : $\frac{x}{|x|}$ a une dérivée nulle sur $\mathbb R^*$ sans être constante.
- Strictement croissante n'entraîne pas $f' > 0 $ : $x^3$ est strictement croissante et $f'(0) = 0$.`),
      thm(r`Inégalité des accroissements finis`, r`Si $f$ est dérivable sur un intervalle $I$ et si $|f'| \le M$ sur $I$, alors $$|f(x) - f(y)| \le M\,|x - y| \quad \text{pour tous } x, y \in I :$$ $f$ est $M$-lipschitzienne. C'est vrai aussi pour $f$ à **valeurs complexes**.`),
      ex(r`$|\sin x - \sin y| \le |x - y|$, car $|\cos| \le 1$. Et $|e^{ib} - e^{ia}| \le |b - a|$ pour $a, b$ réels, car la dérivée de $t \mapsto e^{it}$ est de module $1$.`),
      thm(r`Limite de la dérivée`, r`Si $f$ est continue sur $[a, b]$, dérivable sur $]a, b]$, et si $f'(x) \to \ell$ (finie) quand $x \to a^+$, alors $f$ est dérivable en $a$ et $f'(a) = \ell$. Pour le prouver, on applique le théorème des accroissements finis sur $[a, x]$, puis on fait tendre $x$ vers $a$.`),
    ], [
      vf(r`Si $f$ est dérivable et strictement croissante sur $\mathbb R$, alors $f' > 0$ sur $\mathbb R$.`, false,
        r`$x^3$ est strictement croissante mais sa dérivée s'annule en $0$. On a seulement $f' \ge 0$.`),
      vf(r`Si $f' = 0$ sur $\mathbb R^*$, alors $f$ est constante sur $\mathbb R^*$.`, false,
        r`$\mathbb R^*$ n'est pas un intervalle : $f$ peut être égale à une constante sur $]-\infty, 0[$ et à une autre sur $]0, +\infty[$.`),
      qcm(r`$f$ est continue sur $[0, 1]$, dérivable sur $]0, 1]$, et $f'(x) \to 2$ quand $x \to 0^+$. Alors :`,
        [r`$f$ est dérivable en $0$ et $f'(0) = 2$`, r`$f$ n'est pas dérivable en $0$`, r`$f$ est dérivable en $0$ et $f'(0) = 0$`, r`on ne peut rien dire sur $f'(0)$`],
        r`C'est le théorème de la limite de la dérivée. La continuité de $f$ en $0$ est indispensable, et elle est donnée.`),
    ]),

    etape(r`Dérivées successives`, [
      def(r`Classe $\mathcal C^k$`, r`$f$ est de classe $\mathcal C^k$ si elle est $k$ fois dérivable et si $f^{(k)}$ est continue. Elle est $\mathcal C^\infty$ si elle est $\mathcal C^k$ pour tout $k$. Sommes, produits et composées de fonctions $\mathcal C^k$ sont $\mathcal C^k$.`),
      thm(r`Formule de Leibniz`, r`Si $f$ et $g$ sont $n$ fois dérivables : $$(fg)^{(n)} = \sum_{k=0}^n \binom nk f^{(k)}\,g^{(n-k)}.$$ C'est la formule du binôme, avec des dérivées à la place des puissances.`),
      ex(r`Pour $(x^2e^x)^{(n)}$ : les dérivées de $x^2$ sont nulles à partir de la troisième, donc seuls trois termes restent : $$(x^2e^x)^{(n)} = \left(x^2 + 2nx + n(n - 1)\right)e^x.$$`),
      att(r`Dérivable n'entraîne pas $\mathcal C^1$. $f(x) = x^2\sin\frac1x$, prolongée par $f(0) = 0$, est dérivable en $0$ avec $f'(0) = 0$, mais $f'(x) = 2x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$ : $f'$ n'est pas continue.`),
    ], [
      vf(r`Toute fonction dérivable sur $\mathbb R$ est de classe $\mathcal C^1$.`, false,
        r`$x^2\sin\frac1x$ (prolongée par $0$) est dérivable partout, mais sa dérivée n'est pas continue en $0$.`),
      qcm(r`La dérivée $n$-ième de $x \mapsto xe^x$ est :`,
        [r`$(x + n)e^x$`, r`$xe^x$`, r`$nxe^x$`, r`$(x + 1)^n e^x$`],
        r`Dans la formule de Leibniz, seuls deux termes restent, car $x$ a une dérivée seconde nulle : ce sont $x\,e^x$ et $\binom n1 \times 1 \times e^x = ne^x$.`),
      vf(r`La composée de deux fonctions de classe $\mathcal C^k$ est de classe $\mathcal C^k$.`, true,
        r`C'est un résultat du programme ; il se démontre par récurrence sur $k$ avec la formule $(g \circ f)' = f' \times g' \circ f$.`),
    ]),
  ),

  niveau(r`Taylor et développements limités`,
    r`Comparer des fonctions au voisinage d'un point, choisir la bonne formule de Taylor, calculer des développements limités simples, et étudier une fonction localement.`,

    etape(r`Comparer des fonctions au voisinage d'un point`, [
      def(r`Négligeable, équivalent`, r`Au voisinage de $a$ (réel ou infini), et pour $g$ qui ne s'annule pas près de $a$ (sauf peut-être en $a$) : $f = o(g)$ si $\frac fg \to 0$ ; $f \sim g$ si $\frac fg \to 1$. Ce sont les mêmes notions que pour les suites, et les mêmes règles : on multiplie et on divise les équivalents, on ne les **additionne** pas, on ne les **compose** pas.`),
      thm(r`Équivalents usuels en $0$`, r`$$\sin x \sim x, \quad \tan x \sim x, \quad \arctan x \sim x, \quad \ln(1 + x) \sim x, \quad e^x - 1 \sim x,$$ $$1 - \cos x \sim \frac{x^2}{2}, \qquad (1 + x)^\alpha - 1 \sim \alpha x \quad (\alpha \ne 0).$$`),
      met(r`En un point $a \ne 0$`, r`On se ramène en $0$ en posant $x = a + h$. Par exemple, en $1$ : $\ln x = \ln(1 + h)$ avec $h = x - 1 \to 0$, donc $\ln x \sim x - 1$.`),
      att(r`Le terme qui domine dépend du point. En $0$, $x + x^2 \sim x$ (le plus petit exposant gagne) ; en $+\infty$, $x + x^2 \sim x^2$ (le plus grand gagne).`),
    ], [
      qcm(r`Un équivalent de $\ln x$ quand $x \to 1$ est :`,
        [r`$x - 1$`, r`$x$`, r`$1$`, r`$\frac1x$`],
        r`On pose $h = x - 1 \to 0$ : $\ln(1 + h) \sim h$. Les autres choix ne tendent pas vers $0$, alors que $\ln x \to 0$.`),
      vf(r`$x + x^2 \sim x$ quand $x \to 0$.`, true,
        r`Le quotient $\frac{x + x^2}{x} = 1 + x$ tend vers $1$ quand $x \to 0$.`),
      vf(r`$x + x^2 \sim x^2$ quand $x \to 0$.`, false,
        r`C'est vrai en $+\infty$. En $0$, le quotient $\frac{x + x^2}{x^2} = \frac1x + 1$ n'est pas borné, donc il ne tend pas vers $1$.`),
    ]),

    etape(r`Les trois formules de Taylor`, [
      p(r`L'idée : près de $a$, on approche $f$ par le polynôme qui a les mêmes dérivées que $f$ en $a$, jusqu'à l'ordre $n$ : $$T_n(x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k.$$ Les trois formules disent toutes que l'erreur $f(x) - T_n(x)$ est petite, mais de trois façons différentes.`),
      thm(r`Taylor-Young : une information locale`, r`Si $f$ est de classe $\mathcal C^n$ (il suffit même $n$ fois dérivable en $a$) : $$f(x) = T_n(x) + o\left((x - a)^n\right) \quad (x \to a).$$ C'est l'outil des **limites** et des **développements limités**. Il ne dit rien sur la taille de l'erreur pour un $x$ donné.`),
      thm(r`Taylor-Lagrange : une majoration`, r`Si $f$ est de classe $\mathcal C^{n+1}$ sur un intervalle $I$ contenant $a$ et $x$, et si $|f^{(n+1)}| \le M$ sur $I$ : $$|f(x) - T_n(x)| \le \frac{M\,|x - a|^{n+1}}{(n + 1)!}.$$ C'est l'outil des **inégalités** et des **erreurs d'approximation**.`),
      thm(r`Reste intégral : une égalité exacte`, r`Si $f$ est de classe $\mathcal C^{n+1}$ sur $I$ : $$f(x) = T_n(x) + \int_a^x \frac{(x - t)^n}{n!}\,f^{(n+1)}(t)\,\mathrm dt.$$ C'est le plus précis : il donne par exemple le **signe** de l'erreur. On le démontre par intégrations par parties successives.`),
      ex(r`$e^x = \lim_n \sum_{k=0}^n \frac{x^k}{k!}$ pour tout réel $x$. On applique Taylor-Lagrange en $a = 0$, avec $M = e^{|x|}$, car toutes les dérivées de $\exp$ valent $\exp$ : $$\left|e^x - \sum_{k=0}^n \frac{x^k}{k!}\right| \le \frac{e^{|x|}\,|x|^{n+1}}{(n + 1)!} \to 0.$$`),
    ], [
      qcm(r`Pour montrer que $e^x = \sum_{k=0}^{+\infty} \frac{x^k}{k!}$ pour **tout** réel $x$, on utilise :`,
        [r`une formule globale : Taylor-Lagrange ou le reste intégral`, r`Taylor-Young`, r`le théorème de Rolle`, r`le théorème des valeurs intermédiaires`],
        r`Il faut contrôler l'erreur pour un $x$ fixé, même loin de $0$, quand $n \to +\infty$. Taylor-Young ne parle que de $x \to 0$, à $n$ fixé.`),
      vf(r`Taylor-Young donne une majoration de l'erreur $|f(x) - T_n(x)|$ sur tout un intervalle.`, false,
        r`Cette formule dit seulement que l'erreur est négligeable devant $(x - a)^n$ quand $x \to a$. Pour une majoration chiffrée, c'est Taylor-Lagrange.`),
      vf(r`Pour tout réel $x$, $|\sin x - x| \le \frac{|x|^3}{6}$.`, true,
        r`On applique Taylor-Lagrange à l'ordre $2$ en $0$. On a $T_2(x) = x$, car $\sin''(0) = 0$, et $|\sin'''| \le 1$, donc l'erreur est au plus $\frac{|x|^3}{3!}$.`),
    ]),

    etape(r`Développements limités usuels et opérations`, [
      thm(r`Développements limités en $0$ à connaître`, r`$$e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + o(x^3) \qquad \frac{1}{1 - x} = 1 + x + x^2 + \dots + x^n + o(x^n)$$ $$\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3) \qquad (1 + x)^\alpha = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}x^2 + o(x^2)$$ $$\sin x = x - \frac{x^3}{6} + o(x^3) \qquad \cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^4)$$ $$\arctan x = x - \frac{x^3}{3} + o(x^3)$$`),
      met(r`Opérations`, r`- Somme et produit : on développe, et on ne garde que les termes jusqu'à l'ordre voulu.
- Composée $g(u(x))$ : il faut $u(x) \to 0$ ; on remplace dans le développement de $g$.
- Quotient : on se ramène à $\frac{1}{1 - u} = 1 + u + u^2 + \dots$

Exemple : $e^{\sin x}$ à l'ordre $3$. Avec $u = \sin x = x - \frac{x^3}{6} + o(x^3)$ : $$e^u = 1 + u + \frac{u^2}{2} + \frac{u^3}{6} + o(u^3) = 1 + x + \frac{x^2}{2} + o(x^3),$$ les termes en $x^3$ se compensant ($-\frac16 + \frac16$).`),
      ex(r`$\lim_{x \to 0}\left(\frac{1}{\sin^2 x} - \frac{1}{x^2}\right) = \frac13$. En effet $\sin^2 x = x^2\left(1 - \frac{x^2}{3} + o(x^2)\right)$, donc $\frac{1}{\sin^2 x} = \frac{1}{x^2}\left(1 + \frac{x^2}{3} + o(x^2)\right) = \frac{1}{x^2} + \frac13 + o(1)$.`),
      att(r`Un développement limité à l'ordre $2$ n'entraîne pas la dérivabilité seconde. $x^3\sin\frac1x$ (prolongée par $0$) vérifie $f(x) = o(x^2)$, donc a un développement limité à l'ordre $2$ (nul), mais $f''(0)$ n'existe pas. L'ordre $1$, en revanche, équivaut à la dérivabilité.`),
      labo('taylor'),
    ], [
      qcm(r`$\lim_{x \to 0} \dfrac{e^x - 1 - x}{x^2}$ vaut :`,
        [r`$\frac12$`, r`$0$`, r`$1$`, r`$+\infty$`],
        r`Le développement limité de $e^x$ donne $e^x - 1 - x = \frac{x^2}{2} + o(x^2)$, et on divise par $x^2$.`),
      qcm(r`$\lim_{x \to 0} \dfrac{\sin x - x}{x^3}$ vaut :`,
        [r`$-\frac16$`, r`$\frac16$`, r`$0$`, r`$-\frac13$`],
        r`$\sin x - x = -\frac{x^3}{6} + o(x^3)$. Le leurre $-\frac13$ vient du développement de $\arctan$.`),
      vf(r`Si $f$ admet un développement limité à l'ordre $2$ en $0$, alors $f$ est deux fois dérivable en $0$.`, false,
        r`Le contre-exemple est $f(x) = x^3\sin\frac1x$, prolongée par $f(0) = 0$ : on a $f(x) = o(x^2)$ en $0$, mais $f'$ n'est pas dérivable en $0$.`),
    ]),

    etape(r`Étude locale et extremums`, [
      thm(r`Condition nécessaire d'extremum`, r`Si $f$ est dérivable en un point $a$ **intérieur** à l'intervalle, et si $f$ a un extremum local en $a$, alors $f'(a) = 0$.`),
      att(r`- La réciproque est fausse : $x^3$ a une dérivée nulle en $0$ sans extremum.
- Au bord, la condition ne vaut pas : $x \mapsto x$ sur $[0, 1]$ a un minimum en $0$, où sa dérivée vaut $1$.`),
      met(r`Décider avec un développement limité`, r`Si $f(x) = f(a) + c\,(x - a)^p + o\left((x - a)^p\right)$ avec $c \ne 0$ :
- $p$ pair : extremum local strict (minimum si $c > 0$, maximum si $c < 0$) ;
- $p$ impair : pas d'extremum, $f(x) - f(a)$ change de signe en $a$.

Cas particulier : $f'(a) = 0$ et $f''(a) > 0$ donnent un minimum local strict. Le même raisonnement, appliqué à $f(x) - f(a) - f'(a)(x - a)$, donne la position de la courbe par rapport à sa tangente.`),
      ex(r`Pour $f(x) = \sin x - x = -\frac{x^3}{6} + o(x^3)$, on a $f'(0) = 0$, mais l'exposant $3$ est impair : il n'y a pas d'extremum en $0$. Au contraire, $\cos x - 1 + \frac{x^2}{2} = \frac{x^4}{24} + o(x^4)$ a un minimum local strict en $0$, car l'exposant $4$ est pair et le coefficient positif.`),
    ], [
      vf(r`Si $f'(a) = 0$, alors $f$ a un extremum local en $a$.`, false,
        r`La fonction $x^3$ a une dérivée nulle en $0$, mais elle change de signe en $0$ : elle n'y a pas d'extremum.`),
      qcm(r`En $0$, la fonction $x \mapsto x^4$ :`,
        [r`a un minimum local strict, bien que $f''(0) = 0$`, r`n'a pas d'extremum, car $f''(0) = 0$`, r`a un maximum local`, r`a un point d'inflexion`],
        r`Le premier terme non nul est $x^4$, d'exposant pair et de coefficient positif. Le critère « $f''(a) > 0$ » est suffisant, pas nécessaire.`),
      vf(r`Si $f$ est dérivable sur $[0, 1]$ et atteint son minimum en $0$, alors $f'(0) = 0$.`, false,
        r`Le point $0$ est une extrémité, pas un point intérieur. On a seulement $f'(0) \ge 0$. Par exemple, $f(x) = x$ atteint son minimum en $0$ et $f'(0) = 1$.`),
    ]),
  ),

  niveau(r`Convexité`,
    r`Reconnaître une fonction convexe par ses cordes, ses tangentes ou ses dérivées, et s'en servir pour démontrer des inégalités.`,

    etape(r`Définition : la courbe sous ses cordes`, [
      p(r`Une fonction convexe a une courbe « en forme de bol » : quand on relie deux points de la courbe par un segment (une corde), la courbe reste en dessous de ce segment entre ces deux points.`),
      labo('convexite'),
      def(r`Fonction convexe`, r`$f$ est convexe sur l'intervalle $I$ si, pour tous $x, y \in I$ et tout $\lambda \in [0, 1]$ : $$f(\lambda x + (1 - \lambda)y) \le \lambda f(x) + (1 - \lambda)f(y).$$ Cela revient à dire que l'**épigraphe** (la région au-dessus de la courbe) est convexe. $f$ est concave si $-f$ est convexe.`),
      thm(r`Inégalité des pentes`, r`$f$ est convexe si et seulement si, pour tout $a \in I$, la pente $x \mapsto \frac{f(x) - f(a)}{x - a}$ est croissante sur $I$ privé de $a$.`),
      fig(CONVEXE),
      ex(r`$x^2$, $|x|$, $e^x$ sont convexes sur $\mathbb R$ ; $\ln$ et $x \mapsto \sqrt x$ sont concaves sur $]0, +\infty[$ ; une fonction affine est à la fois convexe et concave. Une somme de fonctions convexes est convexe.`),
    ], [
      vf(r`$x \mapsto |x|$ est convexe sur $\mathbb R$.`, true,
        r`Sa courbe est un « V » : toute corde reste au-dessus. Elle n'est pas dérivable en $0$, ce qui n'empêche pas la convexité.`),
      vf(r`Le produit de deux fonctions convexes sur $\mathbb R$ est convexe.`, false,
        r`Les fonctions $x$ (affine, donc convexe) et $x^2$ sont convexes, mais leur produit $x^3$ ne l'est pas sur $]-\infty, 0]$. La **somme** de fonctions convexes, elle, est convexe.`),
      qcm(r`Laquelle de ces fonctions est concave sur $]0, +\infty[$ ?`,
        [r`$\ln$`, r`$\exp$`, r`$x \mapsto x^2$`, r`$x \mapsto \frac1x$`],
        r`$\ln'' (x) = -\frac{1}{x^2} < 0$. Les trois autres ont une dérivée seconde positive sur $]0, +\infty[$.`),
    ]),

    etape(r`Convexité et dérivées`, [
      thm(r`Caractérisations par la dérivée`, r`Si $f$ est dérivable sur $I$, les propriétés suivantes sont équivalentes :
- $f$ est convexe ;
- $f'$ est croissante ;
- la courbe est **au-dessus de chacune de ses tangentes** : $f(x) \ge f(a) + f'(a)(x - a)$ pour tous $a, x$.

Si $f$ est deux fois dérivable : $f$ est convexe si et seulement si $f'' \ge 0$.`),
      ex(r`- $\exp'' = \exp > 0$, donc $\exp$ est convexe.
- $\ln''(x) = -\frac1{x^2} < 0$, donc $\ln$ est concave.
- $\sin'' = -\sin \le 0$ sur $[0, \pi]$, donc $\sin$ est concave sur $[0, \pi]$.`),
      ex(r`Une fonction convexe de classe $\mathcal C^1$ et majorée sur $\mathbb R$ est constante. Sinon, il y a un point $a$ où $f'(a) \ne 0$ ; la tangente en $a$ tend vers $+\infty$ d'un côté, et la courbe, qui est au-dessus, aussi. C'est impossible, puisque la fonction est majorée.`, r`Un argument type`),
    ], [
      vf(r`Si $f$ est convexe et dérivable, alors $f(x) \ge f(a) + f'(a)(x - a)$ pour tous $a, x$.`, true,
        r`La fonction $x \mapsto f(a) + f'(a)(x - a)$ a pour courbe la tangente en $a$, et une fonction convexe est au-dessus de ses tangentes.`),
      vf(r`Une fonction convexe de classe $\mathcal C^1$ et majorée sur $\mathbb R$ est constante.`, true,
        r`Une tangente non horizontale part vers $+\infty$ d'un côté, et la courbe reste au-dessus d'elle : la fonction ne serait pas majorée. Donc $f' = 0$ partout.`),
      qcm(r`La fonction $x \mapsto x^3$ :`,
        [r`est convexe sur $[0, +\infty[$ et concave sur $]-\infty, 0]$`, r`est convexe sur $\mathbb R$`, r`est concave sur $\mathbb R$`, r`n'est ni convexe ni concave sur aucun intervalle`],
        r`Sa dérivée seconde $6x$ est positive pour $x \ge 0$ et négative pour $x \le 0$. Le point $0$ est un point d'inflexion.`),
    ]),

    etape(r`Démontrer des inégalités`, [
      met(r`Inégalités de tangente`, r`Une fonction convexe est au-dessus de ses tangentes, une fonction concave en dessous. On obtient ainsi, en $0$ :
- $e^x \ge 1 + x$ pour tout réel $x$ ;
- $\ln(1 + x) \le x$ pour tout $x > -1$ ;
- $\sin x \le x$ pour $x \in [0, \pi]$, où $\sin$ est concave. L'inégalité reste vraie pour $x > \pi$, car alors $\sin x \le 1 < x$.`),
      met(r`Inégalités de corde`, r`Une fonction concave est **au-dessus** de ses cordes. $\sin$ est concave sur $\left[0, \frac\pi2\right]$, et la corde entre $(0, 0)$ et $\left(\frac\pi2, 1\right)$ est la droite $y = \frac2\pi x$, d'où $$\sin x \ge \frac2\pi x \quad \text{sur } \left[0, \tfrac\pi2\right].$$`),
      thm(r`Inégalité de Jensen`, r`Si $f$ est convexe sur $I$, si $x_1, \dots, x_n \in I$ et si $\lambda_1, \dots, \lambda_n \ge 0$ avec $\sum \lambda_i = 1$ : $$f\left(\sum_{i=1}^n \lambda_i x_i\right) \le \sum_{i=1}^n \lambda_i f(x_i).$$`),
      ex(r`Inégalité arithmético-géométrique : $\ln$ est concave, donc Jensen (inversé) avec $\lambda_i = \frac1n$ donne $\ln\frac{x_1 + \dots + x_n}{n} \ge \frac{\ln x_1 + \dots + \ln x_n}{n}$. En passant à l'exponentielle : $$\sqrt[n]{x_1 \cdots x_n} \le \frac{x_1 + \dots + x_n}{n}.$$`),
    ], [
      vf(r`$e^x \ge 1 + x$ pour tout réel $x$.`, true,
        r`La droite $y = 1 + x$ est la tangente en $0$ à la courbe de $\exp$, qui est convexe, donc au-dessus de ses tangentes.`),
      qcm(r`On a $\sin x \ge \frac2\pi x$ sur $\left[0, \frac\pi2\right]$ parce que :`,
        [r`$\sin$ est concave sur cet intervalle, donc au-dessus de sa corde`, r`$\sin$ est convexe sur cet intervalle`, r`$\sin$ est croissante sur cet intervalle`, r`$\sin x \le x$`],
        r`Pour une fonction concave, la courbe est au-dessus des cordes. La croissance ne suffit pas, et $\sin x \le x$ va dans l'autre sens.`),
      vf(r`L'inégalité arithmético-géométrique se déduit de la concavité de $\ln$.`, true,
        r`On applique Jensen à la fonction concave $\ln$, avec des poids égaux à $\frac1n$, puis on passe à l'exponentielle, qui est croissante.`),
    ]),
  ),

  niveau(r`Fonctions usuelles`,
    r`Retrouver les propriétés de l'exponentielle, du logarithme, des puissances, des fonctions hyperboliques et des fonctions circulaires réciproques, avec leurs dérivées et leurs pièges.`,

    etape(r`Exponentielle, logarithme, puissances`, [
      def(r`Logarithme et exponentielle`, r`$\ln$ est l'unique primitive de $x \mapsto \frac1x$ sur $]0, +\infty[$ qui s'annule en $1$. Elle vérifie $\ln(xy) = \ln x + \ln y$. C'est une bijection de $]0, +\infty[$ sur $\mathbb R$, dont la réciproque est $\exp$.`),
      def(r`Puissances`, r`Pour $a > 0$ et $x$ réel, $a^x = e^{x\ln a}$. Pour $x > 0$ et $\alpha$ réel, $x^\alpha = e^{\alpha\ln x}$. On en déduit les dérivées : $(a^x)' = (\ln a)\,a^x$ et $(x^\alpha)' = \alpha x^{\alpha - 1}$.`),
      met(r`Dériver une puissance variable`, r`Pour une fonction de la forme $u(x)^{v(x)}$, on l'écrit **toujours** $e^{v(x)\ln u(x)}$ avant de dériver. Par exemple, $x^x = e^{x\ln x}$ a pour dérivée $(\ln x + 1)\,x^x$.`),
      thm(r`Équations fonctionnelles (parmi les fonctions continues)`, r`- $f(x + y) = f(x) + f(y)$ pour tous $x, y$ : $f(x) = ax$.
- $f(x + y) = f(x)f(y)$ : $f = 0$ ou $f(x) = e^{ax}$.
- $f(xy) = f(x) + f(y)$ sur $]0, +\infty[$ : $f(x) = a\ln x$.`),
      p(r`La méthode pour la première : on montre $f(n) = nf(1)$ pour $n$ entier, puis $f\left(\frac pq\right) = \frac pq f(1)$ pour les rationnels, et on conclut par continuité, car tout réel est limite de rationnels.`),
    ], [
      qcm(r`La dérivée de $x \mapsto x^x$ sur $]0, +\infty[$ est :`,
        [r`$(1 + \ln x)\,x^x$`, r`$x \cdot x^{x-1}$`, r`$x^x\ln x$`, r`$x^x$`],
        r`On écrit $x^x = e^{x\ln x}$ et on dérive l'exposant : $\ln x + 1$. Le leurre $x \cdot x^{x-1}$ applique à tort la formule de $x^\alpha$ avec un exposant qui varie.`),
      vf(r`Une fonction continue $f : \mathbb R \to \mathbb R$ telle que $f(x + y) = f(x) + f(y)$ pour tous $x, y$ est de la forme $x \mapsto ax$.`, true,
        r`On montre d'abord que $f(q) = qf(1)$ pour tout rationnel $q$, puis on conclut pour tous les réels grâce à la continuité de $f$ et à la densité de $\mathbb Q$.`),
      qcm(r`Les fonctions continues $f : \mathbb R \to \mathbb R$ telles que $f(x + y) = f(x)f(y)$ sont :`,
        [r`la fonction nulle et les $x \mapsto e^{ax}$`, r`seulement $\exp$`, r`les $x \mapsto ax$`, r`les fonctions constantes`],
        r`Si $f$ s'annule en un point $x_0$, alors $f(x) = f(x_0)f(x - x_0) = 0$ pour tout $x$. Sinon, $f(x) = f\left(\frac x2\right)^2 > 0$, et $\ln f$ est continue et vérifie l'équation additive, donc $\ln f(x) = ax$.`),
    ]),

    etape(r`Fonctions hyperboliques`, [
      def(r`Cosinus, sinus et tangente hyperboliques`, r`$$\operatorname{ch} x = \frac{e^x + e^{-x}}{2}, \qquad \operatorname{sh} x = \frac{e^x - e^{-x}}{2}, \qquad \operatorname{th} x = \frac{\operatorname{sh} x}{\operatorname{ch} x}.$$ $\operatorname{ch}$ est paire, $\operatorname{sh}$ et $\operatorname{th}$ sont impaires.`),
      thm(r`Formules`, r`- $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$ : c'est l'analogue de $\cos^2 + \sin^2 = 1$, avec une hyperbole à la place du cercle.
- $\operatorname{ch}' = \operatorname{sh}$, $\operatorname{sh}' = \operatorname{ch}$, $\operatorname{th}' = 1 - \operatorname{th}^2 = \frac{1}{\operatorname{ch}^2}$.`),
      def(r`Réciproques`, r`- $\operatorname{sh}$ est une bijection de $\mathbb R$ sur $\mathbb R$ ; sa réciproque est $\operatorname{argsh} x = \ln\left(x + \sqrt{x^2 + 1}\right)$, de dérivée $\frac{1}{\sqrt{x^2 + 1}}$.
- $\operatorname{ch}$ est une bijection de $[0, +\infty[$ sur $[1, +\infty[$ ; sa réciproque est $\operatorname{argch} x = \ln\left(x + \sqrt{x^2 - 1}\right)$, de dérivée $\frac{1}{\sqrt{x^2 - 1}}$ pour $x > 1$.
- $\operatorname{th}$ est une bijection de $\mathbb R$ sur $]-1, 1[$ ; sa réciproque est $\operatorname{argth} x = \frac12\ln\frac{1 + x}{1 - x}$, de dérivée $\frac{1}{1 - x^2}$.`),
    ], [
      vf(r`$\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$ pour tout réel $x$.`, true,
        r`En développant : $\frac{(e^x + e^{-x})^2 - (e^x - e^{-x})^2}{4} = \frac{4}{4} = 1$.`),
      qcm(r`Une primitive de $\dfrac{1}{\sqrt{x^2 + 1}}$ sur $\mathbb R$ est :`,
        [r`$\ln\left(x + \sqrt{x^2 + 1}\right)$`, r`$\arcsin x$`, r`$\arctan x$`, r`$\sqrt{x^2 + 1}$`],
        r`C'est $\operatorname{argsh}$. Le leurre $\arcsin$ correspond à $\frac{1}{\sqrt{1 - x^2}}$, avec le signe inverse sous la racine.`),
      vf(r`$\operatorname{sh}$ réalise une bijection de $\mathbb R$ sur $\mathbb R$.`, true,
        r`Elle est strictement croissante (sa dérivée $\operatorname{ch}$ est $\ge 1$), de limites $-\infty$ et $+\infty$.`),
    ]),

    etape(r`Fonctions circulaires réciproques`, [
      def(r`$\arcsin$, $\arccos$, $\arctan$`, r`- $\arcsin$ est la réciproque de $\sin$ restreinte à $\left[-\frac\pi2, \frac\pi2\right]$. Elle va de $[-1, 1]$ dans $\left[-\frac\pi2, \frac\pi2\right]$.
- $\arccos$ est la réciproque de $\cos$ restreinte à $[0, \pi]$. Elle va de $[-1, 1]$ dans $[0, \pi]$.
- $\arctan$ est la réciproque de $\tan$ restreinte à $\left]-\frac\pi2, \frac\pi2\right[$. Elle va de $\mathbb R$ dans $\left]-\frac\pi2, \frac\pi2\right[$.`),
      thm(r`Dérivées`, r`$$\arcsin'(x) = \frac{1}{\sqrt{1 - x^2}}, \qquad \arccos'(x) = -\frac{1}{\sqrt{1 - x^2}} \quad (|x| < 1), \qquad \arctan'(x) = \frac{1}{1 + x^2}.$$`),
      att(r`$\arcsin(\sin x) = x$ seulement pour $x \in \left[-\frac\pi2, \frac\pi2\right]$. Par exemple, $\arcsin(\sin \pi) = \arcsin 0 = 0$, et non $\pi$. Dans l'autre sens, $\sin(\arcsin y) = y$ est toujours vrai pour $y \in [-1, 1]$.`),
      thm(r`Deux relations à connaître`, r`- $\arcsin x + \arccos x = \frac\pi2$ pour $x \in [-1, 1]$.
- $\arctan x + \arctan\frac1x = \frac\pi2$ si $x > 0$, et $-\frac\pi2$ si $x < 0$.`),
      met(r`Démontrer une relation de ce type`, r`On dérive l'expression : si la dérivée est nulle sur un **intervalle**, l'expression y est constante, et on trouve la constante en évaluant en un point. Sur $\mathbb R^*$, qui n'est pas un intervalle, on travaille séparément sur $]-\infty, 0[$ et $]0, +\infty[$ : c'est ce qui explique les deux constantes pour $\arctan x + \arctan\frac1x$.`),
    ], [
      qcm(r`$\arcsin\left(\sin\frac{3\pi}{4}\right)$ vaut :`,
        [r`$\frac\pi4$`, r`$\frac{3\pi}{4}$`, r`$-\frac\pi4$`, r`$\frac{\sqrt2}{2}$`],
        r`$\sin\frac{3\pi}{4} = \sin\frac\pi4$, et $\frac\pi4$ est dans $\left[-\frac\pi2, \frac\pi2\right]$. Le leurre $\frac{3\pi}{4}$ oublie que $\arcsin$ prend ses valeurs dans cet intervalle.`),
      vf(r`$\arctan x + \arctan\frac1x = \frac\pi2$ pour tout réel $x \ne 0$.`, false,
        r`Pour $x < 0$, la somme vaut $-\frac\pi2$ (les deux termes sont négatifs). La dérivée est nulle sur $\mathbb R^*$, mais $\mathbb R^*$ n'est pas un intervalle.`),
      qcm(r`La dérivée de $\arccos$ sur $]-1, 1[$ est :`,
        [r`$-\frac{1}{\sqrt{1 - x^2}}$`, r`$\frac{1}{\sqrt{1 - x^2}}$`, r`$-\frac{1}{1 + x^2}$`, r`$-\sin x$`],
        r`Comme $\arccos = \frac\pi2 - \arcsin$, sa dérivée est l'opposée de celle d'$\arcsin$. Le leurre $-\sin x$ est la dérivée de $\cos$.`),
    ]),
  ),
);
