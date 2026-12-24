import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`Quand une suite de fonctions converge, sa limite hérite-t-elle de leurs qualités ? Pas toujours. Ce chapitre explique la différence entre convergence simple et uniforme, puis donne les théorèmes qui permettent d'échanger limite, dérivée, intégrale et somme.`,

  niveau(r`Convergence simple, convergence uniforme`,
    r`Voir la différence entre les deux convergences, et savoir prouver ou réfuter une convergence uniforme.`,
    etape(r`Deux façons de converger`, [
      p(r`Imagine une classe dont chaque élève progresse vers $20$. Convergence simple : chacun finit par approcher $20$, à son rythme. Convergence uniforme : à une date donnée, **toute la classe** est proche de $20$ en même temps.`),
      def(r`Convergence simple`, r`$(f_n)$ converge simplement vers $f$ sur $I$ si, pour chaque $x \in I$ **fixé**, $f_n(x) \to f(x)$.`),
      def(r`Convergence uniforme`, r`$(f_n)$ converge uniformément vers $f$ sur $I$ si $\displaystyle\|f_n - f\|_\infty = \sup_{x \in I}|f_n(x) - f(x)| \to 0$ (cette borne étant finie à partir d'un certain rang). Le rang à partir duquel on est à $\varepsilon$ près est le même pour tous les $x$.`),
      labo('convergence-uniforme'),
      thm(r`Lien`, r`La convergence uniforme entraîne la convergence simple, vers la même limite. La réciproque est fausse, comme le montre $x^n$ sur $[0, 1[$.`),
    ], [
      vf(r`Si $(f_n)$ converge uniformément vers $f$ sur $I$, elle converge simplement vers $f$ sur $I$.`, true, r`Pour chaque $x$, $|f_n(x) - f(x)| \le \|f_n - f\|_\infty$, et ce majorant tend vers $0$.`),
      qcm(r`Sur $\mathbb R$, $f_n(x) = \dfrac xn$ converge vers $0$ :`, [r`simplement, pas uniformément`, r`uniformément`, r`ni simplement ni uniformément`, r`uniformément sur $[0, +\infty[$ seulement`], r`À $x$ fixé, $\frac xn \to 0$. Mais $\sup_{x \in \mathbb R}\left|\frac xn\right| = +\infty$ pour tout $n$.`),
      vf(r`Sur $[-5, 5]$, $f_n(x) = \dfrac xn$ converge uniformément vers $0$.`, true, r`On a $\sup_{[-5, 5]}\left|\frac xn\right| = \frac5n \to 0$, donc la convergence est uniforme. L'intervalle compte autant que la suite.`),
    ]),
    etape(r`Prouver ou réfuter`, [
      met(r`Prouver`, r`1. Trouve d'abord la limite simple : fixe $x$ et calcule $f(x) = \lim f_n(x)$. 2. Majore ensuite $|f_n(x) - f(x)|$ par $\alpha_n$ qui **ne dépend pas de $x$** et tend vers $0$. Si aucune majoration ne saute aux yeux, étudie les variations de $f_n - f$ pour trouver son maximum.`),
      met(r`Réfuter`, r`Un seul de ces trois arguments suffit :
- il existe des points $x_n \in I$ tels que $|f_n(x_n) - f(x_n)|$ ne tende pas vers $0$ (on choisit souvent le point où $f_n$ est maximale) ;
- les $f_n$ sont continues et $f$ ne l'est pas ;
- les $f_n$ sont bornées et $f$ ne l'est pas.`),
      ex(r`Soit $f_n(x) = nxe^{-nx}$ sur $[0, +\infty[$. À $x$ fixé, $f_n(x) \to 0$ : la limite simple est la fonction nulle. Mais $f_n\left(\frac1n\right) = e^{-1}$ pour tout $n$, donc la convergence n'est pas uniforme sur $[0, +\infty[$.

Plaçons-nous maintenant sur $[a, +\infty[$ avec $a > 0$. La fonction $f_n$ est décroissante sur $\left[\frac1n, +\infty\right[$. Dès que $\frac1n \le a$, on a donc $0 \le f_n(x) \le f_n(a)$ pour tout $x \ge a$. Comme $f_n(a) \to 0$, la convergence est uniforme sur $[a, +\infty[$.`),
    ], [
      qcm(r`$f_n(x) = \dfrac{\cos(nx)}{n + 1}$ sur $\mathbb R$ converge vers $0$ :`, [r`uniformément`, r`simplement, pas uniformément`, r`seulement sur les segments, uniformément`, r`pas du tout`], r`On a $|f_n(x)| \le \dfrac1{n + 1}$ pour tout $x$ : ce majorant ne dépend pas de $x$ et tend vers $0$.`),
      vf(r`Si $(f_n)$ converge uniformément sur $[a, 1]$ pour tout $a \in \,]0, 1]$, alors elle converge uniformément sur $]0, 1]$.`, false, r`La suite $nxe^{-nx}$ est un contre-exemple : elle vaut $\frac1e$ en $\frac1n$, et ces points se rapprochent de $0$. La convergence uniforme sur chaque $[a, 1]$ ne donne donc pas la convergence uniforme sur $]0, 1]$.`),
      qcm(r`Pour réfuter la convergence uniforme de $x^n$ sur $[0, 1[$, une bonne suite de points est :`, [r`$x_n = 1 - \frac1n$`, r`$x_n = \frac12$`, r`$x_n = \frac1n$`, r`$x_n = 0$`], r`En ces points, $f_n$ vaut $\left(1 - \frac1n\right)^n$, qui tend vers $\frac1e \neq 0$ : l'écart à la limite nulle ne disparaît pas. Avec un point fixe, on n'observe que la convergence simple.`),
    ]),
  ),

  niveau(r`Ce que transmet la convergence uniforme`,
    r`Utiliser les trois théorèmes de transfert : continuité, intégrale, dérivée.`,
    etape(r`Continuité et limites`, [
      thm(r`Continuité de la limite`, r`Si les $f_n$ sont continues sur $I$ et convergent uniformément vers $f$ sur $I$, ou seulement **sur tout segment** de $I$, alors $f$ est continue sur $I$.`),
      p(r`L'idée de la preuve : $|f(x) - f(a)| \le |f(x) - f_n(x)| + |f_n(x) - f_n(a)| + |f_n(a) - f(a)|$. Les termes extrêmes sont petits, uniformément, si $n$ est grand ; on fixe ce $n$, puis la continuité de $f_n$ rend celui du milieu petit. C'est « l'argument en trois $\varepsilon$ ».`),
      thm(r`Double limite`, r`Si $f_n \to f$ **uniformément** sur $I$, et si $f_n(x) \to \ell_n$ (fini) quand $x \to a$, où $a$ est une borne de $I$ (éventuellement infinie), alors $(\ell_n)$ converge et $\displaystyle\lim_{x \to a}f(x) = \lim_{n \to \infty}\ell_n$.`),
      met(r`Le réflexe à l'écrit`, r`La continuité est une propriété **locale** : la convergence uniforme sur tout segment suffit. Pour une limite au bord (en $0$, en $+\infty$), il faut l'uniformité **jusqu'au bord**.`),
    ], [
      vf(r`Une limite simple de fonctions continues est continue.`, false, r`Sur $[0, 1]$, la limite simple de $x^n$ vaut $0$ sur $[0, 1[$ et $1$ en $1$ : elle est discontinue en $1$.`),
      vf(r`Si une limite simple de fonctions continues est continue, alors la convergence est uniforme.`, false, r`$nxe^{-nx}$ converge simplement vers $0$, qui est continue, sans convergence uniforme sur $[0, +\infty[$. La réciproque du théorème est fausse.`),
      qcm(r`Pour prouver que $f$ est continue sur $]0, +\infty[$, il suffit que les $f_n$ soient continues et que $f_n \to f$ uniformément :`, [r`sur $[a, b]$ pour tous $0 < a < b$`, r`sur $]0, 1[$`, r`en chaque point`, r`sur $[1, +\infty[$`], r`Tout point de $]0, +\infty[$ est à l'intérieur d'un tel segment. « En chaque point » serait la convergence simple.`),
    ]),
    etape(r`Intégrale et dérivée`, [
      thm(r`Intégrale sur un segment`, r`Si les $f_n$ sont continues et convergent uniformément vers $f$ sur le **segment** $[a, b]$, alors $\displaystyle\int_a^bf_n \to \int_a^bf$. En effet $\left|\int_a^b(f_n - f)\right| \le (b - a)\|f_n - f\|_\infty$.`),
      att(r`Sur un intervalle non borné, c'est faux : $f_n = \frac1n$ sur $[0, n]$, prolongée continûment par une fonction positive qui descend vite à $0$, converge uniformément vers $0$, mais son intégrale est au moins $1$. On utilise alors la **convergence dominée**.`),
      thm(r`Dérivation`, r`Si les $f_n$ sont de classe $\mathcal C^1$ sur $I$, si $(f_n)$ converge **simplement** vers $f$ et si $(f_n')$ converge **uniformément** sur tout segment vers $g$, alors $f$ est de classe $\mathcal C^1$ et $f' = g$.`),
      att(r`C'est la suite des **dérivées** qui doit converger uniformément. $f_n(x) = \dfrac{\sin(nx)}{\sqrt n}$ converge uniformément vers $0$, mais $f_n'(x) = \sqrt n\cos(nx)$ ne converge pas, par exemple en $0$.`),
    ], [
      vf(r`Une limite uniforme de fonctions dérivables est dérivable.`, false, r`$\sqrt{x^2 + \frac1n}$ converge uniformément vers $|x|$ sur $\mathbb R$, et $|x|$ n'est pas dérivable en $0$.`),
      qcm(r`$\displaystyle\lim_{n \to \infty}\int_0^1\frac{\mathrm dx}{1 + x^n}$ vaut :`, [r`$1$`, r`$\frac12$`, r`$0$`, r`$\ln2$`], r`La fonction intégrée tend vers $1$ sur $[0, 1[$ et elle est majorée par $1$ sur $[0, 1]$ : par convergence dominée, la limite est $1$. La convergence n'est pas uniforme, car la limite vaut $\frac12$ en $1$ et n'est donc pas continue, mais la domination suffit.`),
      qcm(r`Pour dériver la limite d'une suite de fonctions de classe $\mathcal C^1$, il faut la convergence uniforme sur tout segment :`, [r`de $(f_n')$`, r`de $(f_n)$ seulement`, r`des primitives de $f_n$`, r`de $(f_n^2)$`], r`Pour $(f_n)$ elle-même, la convergence simple suffit.`),
    ]),
  ),

  niveau(r`Séries de fonctions`,
    r`Utiliser la convergence normale pour étudier une fonction définie par une série.`,
    etape(r`La convergence normale`, [
      p(r`Une série de fonctions est la suite de ses sommes partielles : tout ce qui précède s'applique. Mais il existe un outil bien plus maniable, qui ramène tout à une série de nombres.`),
      def(r`Convergence normale`, r`$\sum f_n$ converge **normalement** sur $I$ si la série numérique $\sum\|f_n\|_\infty$ converge, où $\|f_n\|_\infty = \sup_I|f_n|$. En pratique : trouver $\alpha_n$, **indépendant de $x$**, avec $|f_n(x)| \le \alpha_n$ sur $I$ et $\sum\alpha_n$ convergente.`),
      thm(r`Les implications`, r`La convergence normale entraîne la convergence uniforme, qui entraîne la convergence simple. La convergence normale entraîne aussi la convergence absolue en chaque point. Aucune de ces réciproques n'est vraie.`),
      ex(r`Pour la série $\displaystyle\sum_{n \ge 1}\frac{\sin(nx)}{n^2}$, on a $\left|\frac{\sin(nx)}{n^2}\right| \le \frac1{n^2}$ pour tout $x$, et $\sum\frac1{n^2}$ converge. La série converge donc normalement sur $\mathbb R$, et sa somme est continue.`),
      ex(r`$\displaystyle\sum_{n \ge 1}\frac{(-1)^n}{n + x^2}$ ne converge pas normalement sur $\mathbb R$, car la borne supérieure du terme d'indice $n$ vaut $\frac1n$ et $\sum\frac1n$ diverge. Mais elle converge **uniformément**. En effet, à $x$ fixé, le critère des séries alternées s'applique et donne $|R_n(x)| \le \dfrac1{n + 1 + x^2} \le \dfrac1{n + 1}$.`, r`Uniforme sans être normale`),
    ], [
      vf(r`$\displaystyle\sum x^n$ converge normalement sur $]-1, 1[$.`, false, r`Pour tout $n$, $\sup_{]-1, 1[}|x^n| = 1$, et la série $\sum1$ diverge. En revanche, la série converge normalement sur $[-a, a]$ pour tout $a \in [0, 1[$.`),
      vf(r`Si $\sum f_n$ converge uniformément sur $I$, alors $(f_n)$ converge uniformément vers $0$ sur $I$.`, true, r`La fonction $f_n$ est la différence de deux sommes partielles consécutives, qui convergent uniformément vers la même limite. C'est un bon test pour réfuter : $\sum x^n$ ne converge pas uniformément sur $]-1, 1[$, car $\|x^n\|_\infty = 1$.`),
      qcm(r`$\displaystyle\sum_{n \ge 1}\frac{x^n}{n^2}$ converge normalement :`, [r`sur $[-1, 1]$`, r`sur $\mathbb R$`, r`seulement sur $]-1, 1[$`, r`nulle part`], r`Pour $|x| \le 1$, on a $\left|\frac{x^n}{n^2}\right| \le \frac1{n^2}$, et $\sum\frac1{n^2}$ converge. Pour $|x| > 1$, le terme général ne tend pas vers $0$.`),
    ]),
    etape(r`Étudier une somme $S(x) = \sum f_n(x)$`, [
      met(r`Le plan complet`, r`1. **Définition.** On fixe $x$ et on étudie la convergence de la série de nombres $\sum f_n(x)$. 2. **Continuité.** Les $f_n$ sont continues, et on prouve la convergence normale sur tout segment. 3. **Dérivabilité.** Les $f_n$ sont de classe $\mathcal C^1$, et on prouve que $\sum f_n'$ converge normalement sur tout segment. 4. **Limite au bord.** On applique le théorème de la double limite, si la convergence est uniforme jusqu'au bord. 5. **Équivalent.** On compare souvent la série à une intégrale.`),
      thm(r`Intégration terme à terme`, r`Sur un **segment** : si les $f_n$ sont continues et si $\sum f_n$ converge uniformément, $\displaystyle\int_a^b\sum f_n = \sum\int_a^bf_n$. Sur un intervalle quelconque : il suffit que les $f_n$ soient intégrables, que $\sum f_n$ converge simplement vers une fonction continue par morceaux et que $\sum\int|f_n|$ converge.`),
      ex(r`Étudions $S(x) = \displaystyle\sum_{n \ge 1}\frac{e^{-nx}}{n^2}$ sur $[0, +\infty[$. Pour tout $x \ge 0$, $\left|\frac{e^{-nx}}{n^2}\right| \le \frac1{n^2}$. La série converge donc normalement et $S$ est continue sur $[0, +\infty[$.

Soit $a > 0$. Pour $x \ge a$, les dérivées vérifient $\left|\frac{-e^{-nx}}n\right| \le \frac{e^{-na}}n \le (e^{-a})^n$, terme général d'une série géométrique convergente. Donc $S$ est de classe $\mathcal C^1$ sur $[a, +\infty[$ pour tout $a > 0$, c'est-à-dire sur $]0, +\infty[$.

Quand $x \to +\infty$, chaque terme tend vers $0$. Comme la convergence est uniforme sur $[0, +\infty[$, le théorème de la double limite donne $S(x) \to 0$.`),
      att(r`Écris « normalement sur tout segment de $I$ » et pas « normalement sur $I$ » si ce n'est pas vrai. C'est une faute fréquente, facile à éviter.`),
    ], [
      vf(r`Si $\sum f_n$ converge normalement sur tout segment de $I$ et si les $f_n$ sont continues, la somme est continue sur $I$.`, true, r`La continuité est locale : elle est vraie sur chaque segment, donc sur $I$.`),
      qcm(r`Dans l'exemple ci-dessus, pourquoi travailler sur $[a, +\infty[$ avec $a > 0$ pour dériver ?`, [r`En $x = 0$, la série des dérivées $\sum\frac{-1}n$ diverge`, r`$S$ n'est pas définie en $0$`, r`$e^{-nx}$ n'est pas dérivable en $0$`, r`$S$ n'est pas continue en $0$`], r`$S$ est bien définie et continue en $0$, mais les dérivées y valent $\frac{-1}n$ : aucune majoration par une série convergente n'est possible sur un intervalle qui contient $0$.`),
      vf(r`Pour intégrer terme à terme sur $[0, +\infty[$, la convergence normale de $\sum f_n$ suffit.`, false, r`L'intervalle n'est pas borné. Il faut vérifier que $\sum\int_0^{+\infty}|f_n|$ converge, ou utiliser la convergence dominée sur les sommes partielles.`),
    ]),
  ),
);
