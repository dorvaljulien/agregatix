import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`Une série entière est un polynôme de degré infini : $\sum a_nz^n$. Elle a un comportement très simple : tout va bien à l'intérieur d'un disque, tout va mal à l'extérieur. C'est l'outil qui relie suites, fonctions, équations différentielles et dénombrement.`,

  niveau(r`Le rayon de convergence`,
    r`Déterminer un rayon de convergence et savoir ce qui est permis dans le disque ouvert.`,
    etape(r`Un disque, une frontière`, [
      p(r`Pour $\sum z^n$, la frontière est nette : convergence si $|z| < 1$, divergence si $|z| \ge 1$. Le lemme d'Abel dit que toutes les séries entières se comportent ainsi, avec un rayon qui dépend de $(a_n)$.`),
      thm(r`Lemme d'Abel`, r`Si la suite $(a_nz_0^n)$ est **bornée**, alors $\sum a_nz^n$ converge absolument pour tout $z$ tel que $|z| < |z_0|$. Pour le prouver, on écrit $|a_nz^n| = |a_nz_0^n|\left|\dfrac z{z_0}\right|^n \le M\left|\dfrac z{z_0}\right|^n$, qui est le terme général d'une série géométrique convergente.`),
      def(r`Rayon de convergence`, r`$R = \sup\{\rho \ge 0 : (a_n\rho^n)\text{ est bornée}\} \in [0, +\infty]$.
- Si $|z| < R$, la série converge absolument.
- Si $|z| > R$, elle diverge grossièrement.
- Si $|z| = R$, **tout est possible** : il faut étudier ces points à part.`),
      ex(r`$R = 1$ pour les trois séries suivantes, mais sur le cercle : $\sum z^n$ diverge partout ; $\displaystyle\sum\frac{z^n}{n^2}$ converge partout ; $\displaystyle\sum\frac{z^n}n$ diverge en $1$ et converge en $-1$.`),
    ], [
      qcm(r`$\sum a_n3^n$ converge et $\sum a_n5^n$ diverge. On peut affirmer que :`, [r`$3 \le R \le 5$`, r`$R = 3$`, r`$R = 5$`, r`$R = 4$`], r`La convergence en $3$ interdit $R < 3$ et la divergence en $5$ interdit $R > 5$.`),
      vf(r`Si $R = 1$, la série diverge en $z = 1$.`, false, r`$\sum\frac{z^n}{n^2}$ converge en $1$. Il n'y a pas de règle générale pour les points du cercle.`),
      vf(r`Si $\sum a_nz_0^n$ converge sans converger absolument, alors $R = |z_0|$.`, true, r`Si $|z_0| < R$, il y aurait convergence absolue ; si $|z_0| > R$, divergence.`),
    ]),
    etape(r`Calculer $R$`, [
      met(r`Quatre outils`, r`1. **D'Alembert** sur les $a_n$ : si $\left|\dfrac{a_{n+1}}{a_n}\right| \to \ell$, alors $R = \dfrac1\ell$. 2. **Comparaison** : si $|a_n| \le |b_n|$, alors $R_a \ge R_b$. Si $|a_n| \sim |b_n|$, les rayons sont égaux. 3. **Directement** : pour quels $\rho$ la suite $(a_n\rho^n)$ est-elle bornée ? 4. $\sum a_nz^n$ et $\sum na_nz^n$ ont le **même rayon**.`),
      att(r`D'Alembert demande $a_n \neq 0$. Pour une série lacunaire comme $\sum 2^nz^{2n}$, applique la règle au terme complet : $\left|\dfrac{2^{n+1}z^{2n+2}}{2^nz^{2n}}\right| = 2|z|^2 < 1$, donc $R = \dfrac1{\sqrt2}$.`),
      thm(r`Somme et produit`, r`Le rayon de $\sum(a_n + b_n)z^n$ est au moins $\min(R_a, R_b)$, avec égalité si $R_a \neq R_b$. Le produit de Cauchy a aussi un rayon au moins égal à $\min(R_a, R_b)$.`),
      ex(r`$a_n = \cos n$ : la suite est bornée, donc $R \ge 1$ ; $(\cos n)$ ne tend pas vers $0$, donc la série diverge en $1$ et $R \le 1$. Conclusion : $R = 1$. On n'a eu besoin de calculer aucun quotient.`),
    ], [
      qcm(r`Le rayon de $\displaystyle\sum\frac{z^n}{n!}$ est :`, [r`$+\infty$`, r`$0$`, r`$1$`, r`$e$`], r`$\left|\frac{a_{n+1}}{a_n}\right| = \frac1{n + 1} \to 0$, donc $R = +\infty$.`),
      qcm(r`Le rayon de $\sum(2^n + 3^n)z^n$ est :`, [r`$\frac13$`, r`$\frac12$`, r`$3$`, r`$5$`], r`$2^n + 3^n \sim 3^n$, de rayon $\frac13$. C'est le plus petit rayon qui l'emporte.`),
      vf(r`Si $\sum a_nz^n$ a pour rayon $R$, alors $\sum n^3a_nz^n$ a le même rayon.`, true, r`On multiplie trois fois de suite par $n$ : le rayon ne change pas. Un facteur polynomial en $n$ ne change jamais le rayon de convergence.`),
    ]),
    etape(r`Dans le disque, tout est permis`, [
      thm(r`Convergence normale`, r`$\sum a_nz^n$ converge **normalement sur tout disque fermé** de rayon $\rho < R$. Donc la somme est continue sur le disque ouvert.`),
      thm(r`Dériver et intégrer`, r`Pour $x$ réel, la somme $S(x) = \displaystyle\sum_{n=0}^{+\infty}a_nx^n$ est de classe $\mathcal C^\infty$ sur $]-R, R[$, et $$S'(x) = \sum_{n=1}^{+\infty}na_nx^{n-1}, \qquad \int_0^xS = \sum_{n=0}^{+\infty}a_n\frac{x^{n+1}}{n + 1}.$$ De plus $a_n = \dfrac{S^{(n)}(0)}{n!}$ : les coefficients sont **uniques**.`),
      ex(r`En dérivant $\dfrac1{1 - x} = \displaystyle\sum_{n \ge 0}x^n$ : $\dfrac1{(1 - x)^2} = \displaystyle\sum_{n \ge 1}nx^{n-1}$ sur $]-1, 1[$. En intégrant : $-\ln(1 - x) = \displaystyle\sum_{n \ge 1}\frac{x^n}n$.`),
      att(r`N'écris pas « converge normalement sur $]-R, R[$ » : c'est faux en général. La convergence est normale sur tout segment de $]-R, R[$.`),
    ], [
      qcm(r`$\displaystyle\sum_{n=1}^{+\infty}\frac n{2^{n-1}}$ vaut :`, [r`$4$`, r`$2$`, r`$1$`, r`$\frac12$`], r`$\displaystyle\sum_{n \ge 1}nx^{n-1} = \frac1{(1 - x)^2}$ en $x = \frac12$.`),
      vf(r`Si $\displaystyle\sum a_nx^n = \sum b_nx^n$ sur $]-r, r[$ avec $r > 0$, alors $a_n = b_n$ pour tout $n$.`, true, r`Les coefficients s'obtiennent par les dérivées en $0$. C'est ce qui permet d'identifier dans une équation différentielle.`),
      vf(r`La somme d'une série entière est continue sur le disque fermé de rayon $R$.`, false, r`Elle n'y est même pas toujours définie : $\sum x^n$ en $1$. Seul le disque ouvert est garanti.`),
    ]),
  ),

  niveau(r`Développements en série entière`,
    r`Connaître les développements usuels et en fabriquer d'autres : dérivation, produit, équation différentielle.`,
    etape(r`Les développements usuels`, [
      p(r`Un développement limité approche une fonction près de $0$. Un développement en série entière est **égal** à la fonction sur tout un intervalle. Regarde les polynômes de Taylor s'approcher de la courbe, et la frontière qu'ils ne franchissent pas toujours.`),
      labo('taylor'),
      thm(r`À connaître par cœur`, r`- $e^z = \displaystyle\sum\frac{z^n}{n!}$, $R = +\infty$.
- $\cos x = \displaystyle\sum\frac{(-1)^nx^{2n}}{(2n)!}$, $\sin x = \displaystyle\sum\frac{(-1)^nx^{2n+1}}{(2n + 1)!}$, $R = +\infty$.
- $\dfrac1{1 - z} = \displaystyle\sum z^n$, $R = 1$.
- $\ln(1 + x) = \displaystyle\sum_{n \ge 1}\frac{(-1)^{n-1}x^n}n$, $R = 1$.
- $\arctan x = \displaystyle\sum\frac{(-1)^nx^{2n+1}}{2n + 1}$, $R = 1$.
- $(1 + x)^\alpha = 1 + \displaystyle\sum_{n \ge 1}\frac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!}x^n$, $R = 1$ si $\alpha \notin \mathbb N$.`),
      att(r`Être de classe $\mathcal C^\infty$ ne suffit pas. $f(x) = e^{-1/x^2}$, $f(0) = 0$, a toutes ses dérivées nulles en $0$ : sa série de Taylor est nulle, mais pas $f$.`),
    ], [
      qcm(r`Le développement en série entière de $\dfrac1{1 + x^2}$ est :`, [r`$\sum(-1)^nx^{2n}$`, r`$\sum x^{2n}$`, r`$\sum(-1)^nx^n$`, r`$\displaystyle\sum\frac{(-1)^nx^{2n}}{2n}$`], r`On remplace $z$ par $-x^2$ dans $\frac1{1 - z}$. En intégrant, on obtient $\arctan$.`),
      vf(r`Une fonction de classe $\mathcal C^\infty$ sur $\mathbb R$ est égale à sa série de Taylor près de $0$.`, false, r`$e^{-1/x^2}$ est le contre-exemple. Il faut que le reste de Taylor tende vers $0$.`),
      qcm(r`$\displaystyle\sum_{n=0}^{+\infty}\frac{(-1)^n}{n!}2^n$ vaut :`, [r`$e^{-2}$`, r`$e^2$`, r`$-e^2$`, r`$\cos2$`], r`C'est $e^z$ en $z = -2$.`),
    ]),
    etape(r`Fabriquer un développement`, [
      met(r`Quatre techniques`, r`1. **Combiner des développements connus** : on les additionne, on en fait le produit de Cauchy, ou on remplace $x$ par $ax^k$. 2. **Dériver ou intégrer** un développement connu : c'est idéal pour $\ln$, $\arctan$ et $\arcsin$. 3. **Décomposer une fraction rationnelle** en éléments simples, puis utiliser $\dfrac1{a - x} = \dfrac1a \times \dfrac1{1 - x/a}$. 4. **Passer par une équation différentielle** : on trouve une équation linéaire vérifiée par $f$, on y remplace $f(x)$ par $\sum a_nx^n$, et on en déduit une relation de récurrence sur les $a_n$.`),
      ex(r`$f(x) = \dfrac1{(1 - x)(2 - x)} = \dfrac1{1 - x} - \dfrac1{2 - x} = \displaystyle\sum_{n \ge 0}\left(1 - \frac1{2^{n+1}}\right)x^n$, avec $R = 1$ : c'est la distance de $0$ au pôle le plus proche.`),
      ex(r`Trouver $y$ telle que $y' = 2xy$, $y(0) = 1$. On pose $y = \sum a_nx^n$. Alors $y' = \sum na_nx^{n-1}$ et $2xy = \sum2a_nx^{n+1}$. On identifie le terme constant : $a_1 = 0$. On identifie ensuite les coefficients de $x^{n+1}$ : $(n + 2)a_{n+2} = 2a_n$. Les coefficients d'indice impair sont donc tous nuls. Comme $a_0 = 1$, ceux d'indice pair vérifient $a_{2p} = \dfrac{a_{2p-2}}p$, d'où $a_{2p} = \dfrac1{p!}$. On reconnaît $y = \displaystyle\sum\frac{x^{2p}}{p!} = e^{x^2}$.`, r`La méthode de l'équation différentielle`),
      att(r`Dans la méthode 4, conclus proprement : calcule le rayon de la série trouvée, vérifie qu'il est strictement positif, puis dis que la somme est solution sur $]-R, R[$.`),
    ], [
      qcm(r`Le rayon de convergence du développement en $0$ de $\dfrac1{(x - 2)(x + 3)}$ est :`, [r`$2$`, r`$3$`, r`$1$`, r`$6$`], r`Le pôle le plus proche de $0$ est $2$.`),
      qcm(r`Dans $y'' = -y$ avec $y = \sum a_nx^n$, on obtient :`, [r`$(n + 2)(n + 1)a_{n+2} = -a_n$`, r`$a_{n+2} = -a_n$`, r`$n(n - 1)a_n = -a_n$`, r`$(n + 1)a_{n+1} = -a_n$`], r`$y'' = \displaystyle\sum_{n \ge 0}(n + 2)(n + 1)a_{n+2}x^n$. On retrouve $\cos$ et $\sin$.`),
      vf(r`Le coefficient de $x^n$ dans $\dfrac{e^x}{1 - x}$ est $\displaystyle\sum_{k=0}^n\frac1{k!}$.`, true, r`Produit de Cauchy avec $\sum x^n$, dont tous les coefficients valent $1$ : on obtient les sommes partielles.`),
    ]),
  ),
);
