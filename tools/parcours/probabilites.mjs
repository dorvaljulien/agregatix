import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`Les probabilités de l'écrit d'analyse demandent peu de théorèmes, mais beaucoup de soin : nommer les événements, dire ce qui est indépendant, reconnaître une loi. Ce sont des points très rentables si l'on rédige proprement.`,

  niveau(r`Événements, conditionnement, indépendance`,
    r`Traduire un énoncé en événements et utiliser les trois formules : composées, totales, Bayes.`,
    etape(r`Le modèle`, [
      p(r`Un énoncé de probabilités raconte une histoire. La première tâche est de la traduire : quels événements ? Que sait-on d'eux ? Le calcul vient après.`),
      def(r`Espace probabilisé`, r`Un triplet $(\Omega, \mathcal A, P)$ : $\Omega$ est l'ensemble des issues, $\mathcal A$ une tribu (les événements dont on peut parler), $P : \mathcal A \to [0, 1]$ une probabilité, c'est-à-dire $P(\Omega) = 1$ et, pour des événements **deux à deux disjoints**, $P\left(\displaystyle\bigcup_{n}A_n\right) = \sum_nP(A_n)$.`),
      thm(r`Règles de calcul`, r`- $P(\overline A) = 1 - P(A)$.
- $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- **Continuité** : si $(A_n)$ est croissante, $P\left(\bigcup A_n\right) = \lim P(A_n)$ ; si elle est décroissante, $P\left(\bigcap A_n\right) = \lim P(A_n)$.`),
      met(r`Traduire`, r`Certains mots de l'énoncé se traduisent toujours de la même façon :
- « au moins un » invite à passer au **complémentaire**, « aucun » ;
- « tous » correspond à une intersection ;
- « l'un des » correspond à une réunion ;
- « jamais » correspond à une intersection infinie, dont la probabilité est une limite.`),
      ex(r`On lance un dé équilibré indéfiniment. Soit $A_n$ : « aucun $6$ lors des $n$ premiers lancers ». $P(A_n) = \left(\frac56\right)^n$. Les $A_n$ décroissent, donc $P(\text{jamais de }6) = \lim\left(\frac56\right)^n = 0$. L'événement n'est pas vide, mais il est **négligeable**.`),
    ], [
      qcm(r`On lance $4$ fois un dé équilibré. La probabilité d'obtenir au moins un $6$ est :`, [r`$1 - \left(\frac56\right)^4$`, r`$\frac46$`, r`$\left(\frac16\right)^4$`, r`$1 - \left(\frac16\right)^4$`], r`Le contraire est « aucun $6$ », de probabilité $\left(\frac56\right)^4$. Cela fait environ $0{,}52$.`),
      vf(r`Un événement de probabilité nulle est impossible.`, false, r`« Ne jamais obtenir de $6$ » est de probabilité nulle, mais il n'est pas vide.`),
      vf(r`On a toujours $P(A \cup B) \le P(A) + P(B)$.`, true, r`On retire $P(A \cap B) \ge 0$. Cette majoration s'étend aux réunions dénombrables.`),
    ]),
    etape(r`Conditionner`, [
      p(r`Une information change les chances. $P(A \mid B)$, notée aussi $P_B(A)$, est la probabilité de $A$ quand on sait que $B$ est réalisé : on ne regarde plus que l'intérieur de $B$.`),
      def(r`Probabilité conditionnelle`, r`Si $P(B) > 0$, $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.`),
      thm(r`Les trois formules`, r`- **Composées** : $P(A_1 \cap \dots \cap A_n) = P(A_1)P(A_2 \mid A_1)\cdots P(A_n \mid A_1 \cap \dots \cap A_{n-1})$. On suit une branche de l'arbre.
- **Totales** : si $(B_i)$ est un système complet d'événements, $P(A) = \displaystyle\sum_iP(A \mid B_i)P(B_i)$. On additionne les branches qui mènent à $A$.
- **Bayes** : $P(B \mid A) = \dfrac{P(A \mid B)P(B)}{P(A)}$. On remonte l'arbre.`),
      ex(r`Une maladie touche $1\,\%$ des gens. Un test est positif pour $99\,\%$ des malades et $5\,\%$ des bien portants. $P(T) = 0{,}99 \times 0{,}01 + 0{,}05 \times 0{,}99 = 0{,}0594$. Donc $P(M \mid T) = \dfrac{0{,}0099}{0{,}0594} = \dfrac16$. Un test positif ne donne qu'une chance sur six d'être malade : les bien portants sont très nombreux.`),
      met(r`À l'écrit`, r`Écris « les événements $(B_i)$ forment un système complet d'événements, donc par la formule des probabilités totales… ». Cette phrase est notée. Dans une marche aléatoire ou une chaîne, conditionne par l'étape $n$ pour obtenir $p_{n+1}$ en fonction de $p_n$.`),
    ], [
      vf(r`$P(A \mid B) = P(B \mid A)$.`, false, r`Dans l'exemple : $P(T \mid M) = 0{,}99$ et $P(M \mid T) = \frac16$. C'est tout l'objet de la formule de Bayes.`),
      qcm(r`Une urne contient $3$ boules rouges et $2$ noires. On tire deux boules sans remise. La probabilité d'avoir deux rouges est :`, [r`$\frac3{10}$`, r`$\frac9{25}$`, r`$\frac35$`, r`$\frac12$`], r`Probabilités composées : $\frac35 \times \frac24 = \frac3{10}$. Le leurre $\frac9{25}$ est le tirage avec remise.`),
      qcm(r`Un mobile change d'état avec la probabilité $\frac13$ à chaque étape. Si $p_n$ est la probabilité d'être en $A$ (parmi deux états), alors $p_{n+1} =$`, [r`$\frac23p_n + \frac13(1 - p_n)$`, r`$\frac13p_n + \frac23(1 - p_n)$`, r`$\frac23p_n$`, r`$p_n + \frac13$`], r`Probabilités totales : être en $A$ et y rester, ou être en $B$ et changer.`),
    ]),
    etape(r`Indépendance`, [
      def(r`Événements indépendants`, r`$A$ et $B$ sont indépendants si $P(A \cap B) = P(A)P(B)$. Des événements $(A_i)$ sont **mutuellement** indépendants si $P\left(\displaystyle\bigcap_{i \in J}A_i\right) = \prod_{i \in J}P(A_i)$ pour **toute** partie finie $J$.`),
      att(r`Indépendants ne veut pas dire disjoints ! Deux événements disjoints de probabilités non nulles ne sont **jamais** indépendants : si l'un se produit, l'autre est exclu.`),
      ex(r`On lance deux pièces. $A$ : « la première donne pile », $B$ : « la deuxième donne pile », $C$ : « les deux résultats sont identiques ». Ces événements sont indépendants deux à deux, mais $P(A \cap B \cap C) = \frac14 \neq \frac18$ : ils ne sont pas mutuellement indépendants.`, r`Deux à deux ne suffit pas`),
    ], [
      vf(r`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline B$ le sont aussi.`, true, r`$P(A \cap \overline B) = P(A) - P(A)P(B) = P(A)P(\overline B)$.`),
      vf(r`Si $A \cap B = \varnothing$, alors $A$ et $B$ sont indépendants.`, false, r`$P(A \cap B) = 0$, qui n'est égal à $P(A)P(B)$ que si l'un des deux est négligeable.`),
      qcm(r`$A$ et $B$ sont indépendants, $P(A) = \frac12$, $P(B) = \frac13$. $P(A \cup B)$ vaut :`, [r`$\frac23$`, r`$\frac56$`, r`$\frac16$`, r`$\frac12$`], r`$\frac12 + \frac13 - \frac16 = \frac23$. Le leurre $\frac56$ oublie l'intersection.`),
    ]),
  ),

  niveau(r`Variables aléatoires discrètes`,
    r`Reconnaître les lois usuelles, et calculer une espérance et une variance sans se perdre.`,
    etape(r`Reconnaître une loi`, [
      p(r`Une variable aléatoire est un nombre qui dépend du hasard. Sa loi donne les valeurs possibles et leurs probabilités. Reconnaître une loi usuelle évite tout le calcul.`),
      thm(r`Les lois à connaître`, r`- La loi de **Bernoulli** $\mathcal B(p)$ décrit une épreuve à deux issues : $X$ vaut $1$ en cas de succès et $0$ sinon. Son espérance est $p$ et sa variance $p(1 - p)$.
- La loi **binomiale** $\mathcal B(n, p)$ compte les succès en $n$ épreuves indépendantes : $P(X = k) = \binom nkp^k(1 - p)^{n-k}$. Son espérance est $np$ et sa variance $np(1 - p)$.
- La loi **géométrique** $\mathcal G(p)$ donne le rang du premier succès : $P(X = k) = (1 - p)^{k-1}p$ pour $k \ge 1$. Son espérance est $\frac1p$ et sa variance $\frac{1 - p}{p^2}$.
- La loi de **Poisson** $\mathcal P(\lambda)$ compte des événements rares : $P(X = k) = e^{-\lambda}\frac{\lambda^k}{k!}$. Son espérance et sa variance valent toutes deux $\lambda$.`),
      met(r`Rédiger une loi binomiale`, r`« On répète $n$ fois, de façon **indépendante**, une épreuve de Bernoulli dont le succès a pour probabilité $p$. $X$ compte les succès, donc $X$ suit la loi $\mathcal B(n, p)$. » Les trois informations sont attendues.`),
      thm(r`De la binomiale à la loi de Poisson`, r`Si $np_n \to \lambda > 0$ et $X_n \sim \mathcal B(n, p_n)$, alors pour tout $k$, $P(X_n = k) \to e^{-\lambda}\dfrac{\lambda^k}{k!}$.`),
    ], [
      qcm(r`On lance un dé équilibré jusqu'au premier $6$. Le nombre moyen de lancers est :`, [r`$6$`, r`$3$`, r`$3{,}5$`, r`$36$`], r`Loi géométrique de paramètre $\frac16$, d'espérance $\frac1{1/6} = 6$.`),
      vf(r`On tire $3$ boules sans remise dans une urne de $10$ boules dont $4$ rouges. Le nombre de rouges suit une loi binomiale.`, false, r`Les tirages ne sont pas indépendants. C'est une loi hypergéométrique : $P(X = k) = \dfrac{\binom4k\binom6{3-k}}{\binom{10}3}$.`),
      qcm(r`$X$ suit la loi de Poisson de paramètre $2$. $P(X \ge 1)$ vaut :`, [r`$1 - e^{-2}$`, r`$e^{-2}$`, r`$2e^{-2}$`, r`$1 - 2e^{-2}$`], r`$P(X = 0) = e^{-2}$, et on passe au complémentaire.`),
    ]),
    etape(r`L'espérance`, [
      def(r`Espérance`, r`$E(X) = \displaystyle\sum_xx\,P(X = x)$, si cette série converge **absolument**. C'est la moyenne des valeurs, pondérée par leurs probabilités.`),
      thm(r`Transfert et linéarité`, r`- **Transfert** : $E(g(X)) = \displaystyle\sum_xg(x)P(X = x)$, sans calculer la loi de $g(X)$.
- **Linéarité** : $E(aX + bY) = aE(X) + bE(Y)$, **même si $X$ et $Y$ ne sont pas indépendantes**.`),
      met(r`La technique des indicatrices`, r`Pour compter des objets, écris $X = X_1 + \dots + X_n$ où $X_i$ vaut $1$ si le $i$-ème objet convient, $0$ sinon. Alors $E(X) = \displaystyle\sum P(X_i = 1)$. On n'a pas besoin de connaître la loi de $X$.`),
      ex(r`$n$ personnes reprennent au hasard un chapeau parmi leurs $n$ chapeaux. $X_i = 1$ si la $i$-ème retrouve le sien : $P(X_i = 1) = \frac1n$. Donc $E(X) = n \times \frac1n = 1$, quel que soit $n$.`),
      thm(r`Pour une variable à valeurs dans $\mathbb N$`, r`$E(X) = \displaystyle\sum_{n=1}^{+\infty}P(X \ge n)$, que cette somme soit finie ou non.`),
    ], [
      vf(r`$E(X + Y) = E(X) + E(Y)$ exige que $X$ et $Y$ soient indépendantes.`, false, r`La linéarité est toujours vraie (si les espérances existent). C'est $E(XY) = E(X)E(Y)$ qui utilise l'indépendance.`),
      vf(r`Toute variable aléatoire à valeurs dans $\mathbb N$ a une espérance finie.`, false, r`Si $P(X = n) = \dfrac1{n(n + 1)}$ pour $n \ge 1$, la somme $\sum\frac1{n + 1}$ diverge.`),
      qcm(r`On range au hasard et indépendamment $n$ boules dans $n$ urnes. Le nombre moyen d'urnes vides est :`, [r`$n\left(1 - \frac1n\right)^n$`, r`$1$`, r`$\frac n2$`, r`$\left(1 - \frac1n\right)^n$`], r`Indicatrices : une urne donnée est vide avec la probabilité $\left(1 - \frac1n\right)^n$. La moyenne est équivalente à $\frac ne$.`),
    ]),
    etape(r`Variance et indépendance`, [
      def(r`Variance`, r`$V(X) = E\big((X - E(X))^2\big) = E(X^2) - E(X)^2$. Elle mesure l'étalement autour de la moyenne. L'écart type est $\sigma(X) = \sqrt{V(X)}$.`),
      thm(r`Règles`, r`- $V(aX + b) = a^2V(X)$.
- $V(X + Y) = V(X) + V(Y) + 2\operatorname{Cov}(X, Y)$, avec $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y)$.
- Si $X$ et $Y$ sont **indépendantes** : $\operatorname{Cov}(X, Y) = 0$ et $V(X + Y) = V(X) + V(Y)$.`),
      att(r`Covariance nulle n'entraîne pas indépendance. Prends $X$ uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$ : $E(XY) = E(X^3) = 0 = E(X)E(Y)$, mais $Y$ est une fonction de $X$.`),
      met(r`Astuce pour Poisson et la loi géométrique`, r`Calcule $E(X(X - 1))$ plutôt que $E(X^2)$ : le $k(k - 1)$ se simplifie avec $k!$, ou fait apparaître la dérivée seconde d'une série géométrique. Puis $V(X) = E(X(X - 1)) + E(X) - E(X)^2$.`),
    ], [
      qcm(r`Si $V(X) = 3$, alors $V(-2X + 5)$ vaut :`, [r`$12$`, r`$-6$`, r`$17$`, r`$-1$`], r`$(-2)^2 \times 3 = 12$. Une translation ne change pas l'étalement.`),
      qcm(r`$X$ et $Y$ sont indépendantes de même variance $v$. $V(X - Y)$ vaut :`, [r`$2v$`, r`$0$`, r`$v$`, r`$v^2$`], r`$V(X - Y) = V(X) + (-1)^2V(Y)$. Les incertitudes s'ajoutent.`),
      vf(r`Si $V(X) = 0$, alors $X$ est constante presque sûrement.`, true, r`$(X - E(X))^2$ est positive et d'espérance nulle, donc nulle presque sûrement.`),
    ]),
  ),

  niveau(r`Grands nombres, densités et limites`,
    r`Utiliser Markov et Tchebychev, calculer avec une densité et énoncer la loi des grands nombres et le théorème central limite.`,
    etape(r`Des inégalités à la loi des grands nombres`, [
      p(r`Si une moyenne est petite, une variable positive ne peut pas être souvent grande. Cette idée presque évidente suffit à démontrer la loi des grands nombres.`),
      thm(r`Inégalité de Markov`, r`Si $X \ge 0$ et $a > 0$ : $P(X \ge a) \le \dfrac{E(X)}a$. Pour le prouver, on remarque que $X \ge a\,\mathbf 1_{\{X \ge a\}}$, puis on prend l'espérance des deux membres.`),
      thm(r`Inégalité de Bienaymé-Tchebychev`, r`Si $X$ a une variance et $\varepsilon > 0$ : $P\big(|X - E(X)| \ge \varepsilon\big) \le \dfrac{V(X)}{\varepsilon^2}$. C'est Markov appliqué à $(X - E(X))^2$.`),
      labo('grands-nombres'),
      thm(r`Loi faible des grands nombres`, r`Soient $(X_i)$ des variables indépendantes de même loi, d'espérance $m$ et de variance $\sigma^2$, et $M_n = \frac1n(X_1 + \dots + X_n)$. Pour tout $\varepsilon > 0$ : $$P(|M_n - m| \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2} \to 0.$$`),
      p(r`La preuve tient en deux lignes : $E(M_n) = m$ et, par indépendance, $V(M_n) = \frac{\sigma^2}n$. On applique ensuite l'inégalité de Bienaymé-Tchebychev. Cette preuve est à savoir refaire.`),
    ], [
      qcm(r`$X \ge 0$ et $E(X) = 2$. Markov donne $P(X \ge 10) \le$`, [r`$\frac15$`, r`$\frac12$`, r`$5$`, r`$\frac1{50}$`], r`$\frac2{10} = \frac15$.`),
      vf(r`Après dix « pile » de suite avec une pièce équilibrée, « face » est plus probable au lancer suivant.`, false, r`Les lancers sont indépendants. La loi des grands nombres ne compense pas les écarts, elle les dilue dans un grand nombre de lancers.`),
      qcm(r`On lance $n$ fois une pièce équilibrée. Avec Tchebychev, quel $n$ garantit une fréquence de pile à moins de $0{,}1$ de $\frac12$ avec une probabilité d'au moins $0{,}95$ ?`, [r`$n = 500$`, r`$n = 25$`, r`$n = 50$`, r`$n = 100$`], r`$\dfrac{1/4}{n \times 0{,}01} = \dfrac{25}n \le 0{,}05$ donne $n \ge 500$. Tchebychev est grossier : le théorème central limite suggère environ $100$.`),
    ]),
    etape(r`Variables à densité`, [
      def(r`Densité`, r`$X$ a pour densité $f$, positive et d'intégrale $1$ sur $\mathbb R$, si $P(a \le X \le b) = \displaystyle\int_a^bf(t)\,\mathrm dt$. La **fonction de répartition** est $F(x) = P(X \le x) = \displaystyle\int_{-\infty}^xf$. On a $E(X) = \displaystyle\int_{-\infty}^{+\infty}tf(t)\,\mathrm dt$, si l'intégrale converge absolument.`),
      thm(r`Lois à connaître`, r`- La loi **uniforme** sur $[a, b]$ a pour densité $\frac1{b - a}$ sur cet intervalle. Son espérance est $\frac{a + b}2$ et sa variance $\frac{(b - a)^2}{12}$.
- La loi **exponentielle** $\mathcal E(\lambda)$ a pour densité $\lambda e^{-\lambda t}$ sur $[0, +\infty[$, et $P(X > t) = e^{-\lambda t}$ pour $t \ge 0$. Son espérance est $\frac1\lambda$ et sa variance $\frac1{\lambda^2}$. Elle est **sans mémoire** : $P(X > s + t \mid X > s) = P(X > t)$.
- La loi **normale** $\mathcal N(m, \sigma^2)$ a pour densité $\dfrac1{\sigma\sqrt{2\pi}}e^{-\frac{(t - m)^2}{2\sigma^2}}$. Son espérance est $m$ et sa variance $\sigma^2$.`),
      met(r`Trouver la loi de $Y = g(X)$`, r`Passe **toujours** par la fonction de répartition : écris $P(Y \le y)$, ramène-toi à $X$, puis dérive. Pour un maximum : $P(\max(X_1, \dots, X_n) \le x) = F(x)^n$ si les $X_i$ sont indépendantes de même loi. Pour un minimum : passe par $P(\min > x) = (1 - F(x))^n$.`),
      ex(r`$U$ uniforme sur $]0, 1[$ et $Y = -\ln U$. Pour $y \ge 0$ : $P(Y > y) = P(U < e^{-y}) = e^{-y}$. Donc $Y$ suit $\mathcal E(1)$. C'est ainsi qu'un ordinateur simule une loi exponentielle.`),
    ], [
      vf(r`Une densité est toujours majorée par $1$.`, false, r`La loi uniforme sur $\left[0, \frac12\right]$ a pour densité $2$. C'est l'intégrale qui vaut $1$, pas la hauteur.`),
      qcm(r`$X$ et $Y$ sont indépendantes, de loi $\mathcal E(1)$. $\min(X, Y)$ suit :`, [r`$\mathcal E(2)$`, r`$\mathcal E(1)$`, r`$\mathcal E\left(\frac12\right)$`, r`une loi qui n'est pas exponentielle`], r`$P(\min > t) = P(X > t)P(Y > t) = e^{-2t}$.`),
      qcm(r`Si $X$ a une densité, $P(X = 3)$ vaut :`, [r`$0$`, r`$f(3)$`, r`$F(3)$`, r`$1$`], r`$\displaystyle\int_3^3f = 0$. La densité n'est pas une probabilité.`),
    ]),
    etape(r`Le théorème central limite`, [
      p(r`La loi des grands nombres dit que la moyenne tend vers $m$. Le théorème central limite dit **comment** : l'erreur est de l'ordre de $\frac1{\sqrt n}$, et sa forme est toujours la même cloche.`),
      labo('tcl'),
      thm(r`Théorème central limite`, r`Soient $(X_i)$ indépendantes, de même loi, d'espérance $m$ et de variance $\sigma^2 > 0$. Si $S_n = X_1 + \dots + X_n$, alors pour tous $a < b$ : $$P\left(a \le \frac{S_n - nm}{\sigma\sqrt n} \le b\right) \to \frac1{\sqrt{2\pi}}\int_a^be^{-t^2/2}\,\mathrm dt.$$`),
      met(r`Utilisation classique`, r`Interprète une limite comme une probabilité. Exemple : $\displaystyle e^{-n}\sum_{k=0}^n\frac{n^k}{k!} \to \frac12$. En effet, c'est $P(S_n \le n)$ où $S_n$ est une somme de $n$ variables indépendantes de loi $\mathcal P(1)$, donc de loi $\mathcal P(n)$, d'espérance $n$.`),
    ], [
      qcm(r`Pour diviser par $10$ l'incertitude d'une moyenne, il faut multiplier le nombre de mesures par :`, [r`$100$`, r`$10$`, r`$\sqrt{10}$`, r`$20$`], r`L'écart type de la moyenne est $\frac\sigma{\sqrt n}$.`),
      vf(r`Le théorème central limite suppose que les $X_i$ suivent une loi normale.`, false, r`C'est sa force : la loi de départ est quelconque, pourvu qu'elle ait une variance finie et non nulle.`),
      vf(r`Une somme de deux variables de Poisson indépendantes suit une loi de Poisson.`, true, r`$\mathcal P(\lambda) + \mathcal P(\mu)$ donne $\mathcal P(\lambda + \mu)$. Cela se démontre par la formule du binôme ou par les fonctions génératrices.`),
    ]),
  ),
);
