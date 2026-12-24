import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`Toute fonction périodique raisonnable est une somme de sinus et de cosinus. Les séries de Fourier relient l'analyse (convergence) et la géométrie euclidienne (projection orthogonale). À l'écrit, on attend le calcul de coefficients, le bon théorème de convergence et la formule de Parseval.`,

  niveau(r`Coefficients et formule de Parseval`,
    r`Calculer des coefficients de Fourier, exploiter la parité, et utiliser Parseval pour calculer des sommes.`,
    etape(r`Décomposer un signal`, [
      p(r`Un son est une superposition de vibrations simples. Le coefficient de Fourier $c_n$ dit quelle dose de la vibration $e^{inx}$ se trouve dans la fonction $f$. C'est un produit scalaire : on projette $f$ sur $e^{inx}$.`),
      labo('fourier'),
      def(r`Coefficients de Fourier`, r`Soit $f$ continue par morceaux et $2\pi$-périodique. Pour $n \in \mathbb Z$ : $$c_n(f) = \frac1{2\pi}\int_{-\pi}^\pi f(x)e^{-inx}\,\mathrm dx.$$ Pour une écriture réelle, on utilise $a_n = \displaystyle\frac1\pi\int_{-\pi}^\pi f(x)\cos(nx)\,\mathrm dx$ et $b_n = \displaystyle\frac1\pi\int_{-\pi}^\pi f(x)\sin(nx)\,\mathrm dx$. La somme partielle est $$S_N(f)(x) = \sum_{n=-N}^Nc_ne^{inx} = \frac{a_0}2 + \sum_{n=1}^N\big(a_n\cos(nx) + b_n\sin(nx)\big).$$`),
      met(r`Avant de calculer`, r`- Si $f$ est **paire**, $b_n = 0$ et $a_n = \displaystyle\frac2\pi\int_0^\pi f(x)\cos(nx)\,\mathrm dx$.
- Si $f$ est **impaire**, $a_n = 0$ et $b_n = \displaystyle\frac2\pi\int_0^\pi f(x)\sin(nx)\,\mathrm dx$.
- On peut intégrer sur n'importe quel intervalle de longueur $2\pi$.
- $\cos(n\pi) = (-1)^n$ et $\sin(n\pi) = 0$.`),
      ex(r`Le créneau est défini par $f(x) = 1$ sur $]0, \pi[$ et $f(x) = -1$ sur $]-\pi, 0[$. Cette fonction est impaire, donc $a_n = 0$, et $b_n = \displaystyle\frac2\pi\int_0^\pi\sin(nx)\,\mathrm dx = \frac{2(1 - (-1)^n)}{\pi n}$. Donc $b_n = \dfrac4{\pi n}$ si $n$ est impair, et $b_n = 0$ si $n$ est pair.`),
    ], [
      qcm(r`$f$ est $2\pi$-périodique, impaire et continue par morceaux. Son coefficient $a_0$ vaut :`, [r`$0$`, r`$f(0)$`, r`$2$`, r`cela dépend de $f$`], r`$a_0 = \displaystyle\frac1\pi\int_{-\pi}^\pi f = 0$, par imparité.`),
      qcm(r`Le terme constant de la série de Fourier, $\frac{a_0}2 = c_0$, est :`, [r`la valeur moyenne de $f$ sur une période`, r`$f(0)$`, r`le maximum de $f$`, r`l'intégrale de $f$ sur une période`], r`On a $c_0 = \displaystyle\frac1{2\pi}\int_{-\pi}^\pi f$ : c'est l'intégrale de $f$ sur une période, divisée par la longueur de cette période.`),
      vf(r`Les coefficients de Fourier de $f(x) = 3\cos(2x) - \sin(5x)$ se lisent sans calcul.`, true, r`On lit $a_2 = 3$ et $b_5 = -1$, et tous les autres coefficients sont nuls. En effet, $f$ est déjà un polynôme trigonométrique, et la décomposition est unique.`),
    ]),
    etape(r`Parseval : l'énergie se conserve`, [
      p(r`Pour le produit scalaire $\langle f, g\rangle = \displaystyle\frac1{2\pi}\int_{-\pi}^\pi\overline{f}g$, les fonctions $e_n : x \mapsto e^{inx}$ sont orthonormées, et $c_n(f) = \langle e_n, f\rangle$. La somme partielle $S_N(f)$ est la **projection orthogonale** de $f$ sur les polynômes trigonométriques de degré au plus $N$ : c'est la meilleure approximation en moyenne quadratique.`),
      thm(r`Formule de Parseval`, r`Si $f$ est $2\pi$-périodique et continue par morceaux, $\displaystyle\frac1{2\pi}\int_{-\pi}^\pi|f - S_N(f)|^2 \to 0$ et $$\frac1{2\pi}\int_{-\pi}^\pi|f|^2 = \sum_{n \in \mathbb Z}|c_n|^2 = \frac{|a_0|^2}4 + \frac12\sum_{n=1}^{+\infty}\big(|a_n|^2 + |b_n|^2\big).$$`),
      ex(r`Appliquons Parseval au créneau. Le carré de $f$ vaut $1$ (sauf en des points isolés), et les seuls coefficients non nuls sont $b_{2k+1} = \frac4{\pi(2k + 1)}$. Donc $1 = \displaystyle\frac12\sum_{k \ge 0}\frac{16}{\pi^2(2k + 1)^2}$, d'où $\displaystyle\sum_{k=0}^{+\infty}\frac1{(2k + 1)^2} = \frac{\pi^2}8$. On en tire $\displaystyle\sum_{n=1}^{+\infty}\frac1{n^2}$ : si $S$ est cette somme, la somme des termes d'indice pair est $\sum\frac1{(2k)^2} = \frac S4$. Les termes d'indice impair donnent donc $\frac34S = \frac{\pi^2}8$, et $S = \frac{\pi^2}6$.`),
      met(r`Quand y penser`, r`- Quand la somme à calculer est faite de **carrés** de coefficients, applique Parseval.
- « $f$ est continue et tous ses $c_n$ sont nuls » : alors $\int|f|^2 = 0$, donc $f = 0$.
- Toujours vrai : $c_n(f) \to 0$, car $\sum|c_n|^2$ converge.`),
    ], [
      qcm(r`$f$ a pour coefficients $b_n = \frac1{n^2}$ et $a_n = 0$. Alors $\displaystyle\frac1{2\pi}\int_{-\pi}^\pi f^2$ vaut :`, [r`$\displaystyle\frac12\sum_{n \ge 1}\frac1{n^4}$`, r`$\displaystyle\sum_{n \ge 1}\frac1{n^4}$`, r`$\displaystyle\frac12\sum_{n \ge 1}\frac1{n^2}$`, r`$\displaystyle\left(\sum_{n \ge 1}\frac1{n^2}\right)^2$`], r`Il ne faut pas oublier le facteur $\frac12$ devant $\sum(a_n^2 + b_n^2)$ : il vient de ce que la moyenne de $\sin^2(nx)$ est $\frac12$.`),
      vf(r`Deux fonctions continues et $2\pi$-périodiques qui ont les mêmes coefficients de Fourier sont égales.`, true, r`Leur différence $g$ est continue et a tous ses coefficients nuls. Parseval donne $\int|g|^2 = 0$, donc $g = 0$ puisque $|g|^2$ est continue et positive.`),
      vf(r`Parseval exige que $f$ soit continue.`, false, r`Il suffit que $f$ soit continue par morceaux : on l'a utilisé avec le créneau, qui n'est pas continu.`),
    ]),
  ),

  niveau(r`Convergence ponctuelle et applications`,
    r`Choisir le bon théorème de convergence, et relier la régularité de $f$ à la décroissance de ses coefficients.`,
    etape(r`Quel théorème pour quelle convergence ?`, [
      thm(r`Dirichlet`, r`Si $f$ est $2\pi$-périodique et de classe $\mathcal C^1$ **par morceaux**, alors pour tout $x$ : $$S_N(f)(x) \to \frac{f(x^+) + f(x^-)}2,$$ la demi-somme des limites à droite et à gauche. En un point de continuité, c'est $f(x)$.`),
      thm(r`Convergence normale`, r`Si $f$ est $2\pi$-périodique, **continue** et de classe $\mathcal C^1$ par morceaux, sa série de Fourier converge **normalement** vers $f$ sur $\mathbb R$.`),
      met(r`Choisir`, r`- Pour calculer $\sum\frac1{n^2}$ à partir d'une valeur de $f$, utilise le théorème de Dirichlet ou la convergence normale.
- Pour calculer $\sum\frac1{n^4}$ avec des coefficients en $\frac1{n^2}$, utilise Parseval.
- Pour intégrer terme à terme ou échanger des limites, il te faut la convergence normale.`),
      att(r`Vérifie la continuité **au raccord** : la fonction $2\pi$-périodique égale à $x$ sur $]-\pi, \pi]$ n'est pas continue en $\pi$. Et si $f$ n'est pas continue, sa série de Fourier ne peut pas converger uniformément vers $f$ : une limite uniforme de fonctions continues est continue.`),
    ], [
      qcm(r`$f$ est $2\pi$-périodique et $f(x) = x$ sur $]-\pi, \pi]$. En $x = \pi$, sa série de Fourier converge vers :`, [r`$0$`, r`$\pi$`, r`$-\pi$`, r`elle diverge`], r`Le théorème de Dirichlet donne la demi-somme des limites à gauche et à droite : $\frac{\pi + (-\pi)}2 = 0$.`),
      vf(r`La série de Fourier du créneau converge uniformément.`, false, r`Les sommes partielles sont continues et la limite ne l'est pas, alors qu'une limite uniforme de fonctions continues est continue. Le phénomène de Gibbs montre ce défaut près du saut.`),
      qcm(r`$f$ est paire, $2\pi$-périodique, $f(x) = x$ sur $[0, \pi]$. Sa série de Fourier :`, [r`converge normalement vers $f$`, r`converge simplement vers $f$, sans convergence uniforme`, r`converge vers $f$ sauf en $\pi$`, r`diverge en $0$`], r`On a $f(x) = |x|$ sur $[-\pi, \pi]$. Le raccord en $\pi$ est continu et $f$ est $\mathcal C^1$ par morceaux : le théorème de convergence normale s'applique.`),
    ]),
    etape(r`Régularité et décroissance`, [
      thm(r`Coefficients de la dérivée`, r`Si $f$ est continue et de classe $\mathcal C^1$ par morceaux, $2\pi$-périodique : $c_n(f') = in\,c_n(f)$. Si $f$ est de classe $\mathcal C^k$ : $c_n(f^{(k)}) = (in)^kc_n(f)$. Comme $c_n(f^{(k)}) \to 0$, on en déduit $c_n(f) = o\left(\dfrac1{|n|^k}\right)$.`),
      p(r`La preuve est une intégration par parties où le crochet s'annule parce que $f$ est continue et périodique. Le message : plus $f$ est lisse, plus ses coefficients s'éteignent vite. Un saut donne du $\frac1n$, un coin donne du $\frac1{n^2}$.`),
      met(r`Résoudre une équation avec Fourier`, r`Pour trouver les solutions $2\pi$-périodiques de $y'' + ky = f$, on prend les coefficients de chaque côté : $(k - n^2)c_n(y) = c_n(f)$. On en déduit $c_n(y)$ si $k \neq n^2$. Si $k = n^2$ pour un certain entier $n$, il faut $c_n(f) = c_{-n}(f) = 0$, sinon il n'y a aucune solution $2\pi$-périodique : c'est le phénomène de **résonance**.`),
      ex(r`Pour $y'' - y = \cos(2x)$, on cherche $y = \alpha\cos(2x)$. En reportant, $-4\alpha - \alpha = 1$, donc $\alpha = -\frac15$. Ici $k = -1$ n'est jamais égal à $n^2$, donc tous les $c_n(y)$ sont imposés : l'unique solution $2\pi$-périodique est $y = -\frac15\cos(2x)$.`),
    ], [
      qcm(r`Si les coefficients de $f$ sont de l'ordre de $\frac1n$, exactement, alors $f$ :`, [r`n'est pas à la fois continue et $\mathcal C^1$ par morceaux`, r`est de classe $\mathcal C^1$`, r`est nulle`, r`est un polynôme trigonométrique`], r`Si $f$ était continue et $\mathcal C^1$ par morceaux, on aurait $c_n(f) = \frac{c_n(f')}{in} = o\left(\frac1n\right)$, car $c_n(f') \to 0$.`),
      vf(r`Si $\sum|c_n|$ converge et si $f$ est continue, alors $f$ est la somme de sa série de Fourier.`, true, r`La série converge normalement vers une fonction continue $g$ qui a les mêmes coefficients que $f$, donc $g = f$ par Parseval.`),
      vf(r`L'équation $y'' + 4y = \cos(2x)$ a une solution $2\pi$-périodique.`, false, r`Pour $n = 2$, $(4 - n^2)c_2(y) = 0 \neq c_2(\cos(2x)) = \frac12$. C'est la résonance : les solutions contiennent $x\sin(2x)$ et ne sont pas bornées.`),
    ]),
  ),
);
