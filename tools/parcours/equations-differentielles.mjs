import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`Une équation différentielle donne une règle d'évolution ; on cherche les trajectoires. Pour les équations linéaires, tout est de l'algèbre linéaire : l'ensemble des solutions est un espace affine. C'est ce plan qu'il faut avoir en tête.`,

  niveau(r`Équations linéaires d'ordre 1 et 2`,
    r`Résoudre complètement une équation linéaire et traiter les raccords.`,
    etape(r`L'ordre 1`, [
      p(r`La structure est toujours la même : **solution générale = une solution particulière + solutions de l'équation homogène**. C'est la même que pour $AX = B$ ou $ax + by = c$.`),
      thm(r`Équation homogène`, r`Soit $a$ continue sur un **intervalle** $I$. Les solutions de $y' + a(x)y = 0$ sur $I$ sont les fonctions $x \mapsto \lambda e^{-A(x)}$, où $A$ est une primitive de $a$ et $\lambda \in \mathbb R$. Elles forment une droite vectorielle.`),
      met(r`Avec second membre : la variation de la constante`, r`Pour $y' + a(x)y = b(x)$, cherche $y(x) = \lambda(x)e^{-A(x)}$. En reportant dans l'équation, les termes en $\lambda(x)$ se simplifient et il reste $\lambda'(x) = b(x)e^{A(x)}$, qu'on intègre. Avant de te lancer dans ce calcul, cherche s'il existe une solution évidente : une constante, un polynôme, ou une fonction de la même forme que $b$.`),
      ex(r`Résolvons $y' + \dfrac yx = x$ sur $]0, +\infty[$. Ici $A(x) = \ln x$, donc les solutions de l'équation homogène sont les $\dfrac\lambda x$. On cherche une solution particulière de la forme $cx^2$ : on obtient $2cx + cx = x$, donc $c = \frac13$. Les solutions sont les fonctions $x \mapsto \dfrac{x^2}3 + \dfrac\lambda x$ avec $\lambda \in \mathbb R$.`),
      att(r`Pour une équation $\alpha(x)y' + \beta(x)y = \gamma(x)$, on divise par $\alpha(x)$ : il faut donc travailler séparément sur les intervalles où $\alpha$ ne s'annule pas. On étudie ensuite les **raccords** : continuité, puis dérivabilité au point.`),
    ], [
      qcm(r`Les solutions de $y' = 2xy$ sur $\mathbb R$ sont :`, [r`$\lambda e^{x^2}$`, r`$\lambda e^{2x}$`, r`$e^{x^2} + \lambda$`, r`$\lambda x^2$`], r`Une primitive de $2x$ est $x^2$. La constante est multiplicative : l'équation est homogène.`),
      vf(r`Une solution non nulle de $y' + a(x)y = 0$, avec $a$ continue sur l'intervalle $I$, ne s'annule jamais.`, true, r`Elle s'écrit $\lambda e^{-A(x)}$ avec $\lambda \neq 0$, et une exponentielle ne s'annule jamais.`),
      qcm(r`Sur $\mathbb R$, les solutions dérivables de $xy' - y = 0$ sont :`, [r`$x \mapsto \lambda x$`, r`$x \mapsto \lambda|x|$`, r`$x \mapsto \lambda e^x$`, r`la fonction nulle seulement`], r`Sur $]0, +\infty[$, les solutions sont les $\lambda x$. Sur $]-\infty, 0[$, ce sont les $\mu x$. La dérivabilité en $0$ impose que les deux pentes soient égales : $\lambda = \mu$.`),
    ]),
    etape(r`L'ordre 2 à coefficients constants`, [
      thm(r`Équation homogène $y'' + ay' + by = 0$`, r`On résout l'**équation caractéristique** $r^2 + ar + b = 0$, avec $a, b$ réels.
- S'il y a deux racines réelles $r_1 \neq r_2$, les solutions sont $\lambda e^{r_1x} + \mu e^{r_2x}$.
- S'il y a une racine double $r_0$, ce sont $(\lambda x + \mu)e^{r_0x}$.
- S'il y a deux racines conjuguées $\alpha \pm i\omega$, ce sont $e^{\alpha x}(\lambda\cos\omega x + \mu\sin\omega x)$.

Les solutions forment un espace vectoriel de **dimension 2**.`),
      met(r`Second membre $P(x)e^{mx}$`, r`Cherche une solution $x^kQ(x)e^{mx}$ avec $\deg Q = \deg P$, où $k = 0$ si $m$ n'est pas racine de l'équation caractéristique, $k = 1$ si $m$ est racine simple, $k = 2$ si $m$ est racine double. Pour $\cos(\omega x)$, prends $m = i\omega$ et garde la partie réelle.`),
      thm(r`Problème de Cauchy`, r`Pour $x_0 \in I$ et $y_0, y_0' \in \mathbb R$, il existe **une unique** solution telle que $y(x_0) = y_0$ et $y'(x_0) = y_0'$. C'est aussi vrai à coefficients continus.`),
      ex(r`Pour $y'' + y = \cos x$, le nombre $i$ est racine simple de $r^2 + 1$. On cherche donc une solution $y = x(\alpha\cos x + \beta\sin x)$. En reportant, $-2\alpha\sin x + 2\beta\cos x = \cos x$, donc $y = \dfrac{x\sin x}2$. L'amplitude grandit sans limite : c'est la résonance.`),
    ], [
      qcm(r`Les solutions de $y'' - 4y' + 4y = 0$ sont :`, [r`$(\lambda x + \mu)e^{2x}$`, r`$\lambda e^{2x} + \mu e^{-2x}$`, r`$\lambda e^{2x}$`, r`$\lambda\cos2x + \mu\sin2x$`], r`L'équation caractéristique s'écrit $r^2 - 4r + 4 = (r - 2)^2 = 0$ : $2$ est racine double.`),
      vf(r`Toutes les solutions de $y'' + y' + y = 0$ tendent vers $0$ en $+\infty$.`, true, r`L'équation caractéristique a pour racines $\frac{-1 \pm i\sqrt3}2$. Leur partie réelle, $-\frac12$, est strictement négative, donc le facteur $e^{-x/2}$ écrase toutes les solutions.`),
      qcm(r`Pour $y'' - y = e^x$, on cherche une solution particulière de la forme :`, [r`$\alpha xe^x$`, r`$\alpha e^x$`, r`$\alpha x^2e^x$`, r`$\alpha e^{-x}$`], r`$1$ est racine simple de $r^2 - 1$. $\alpha e^x$ est solution de l'équation homogène, donc inutile ici. On trouve $\alpha = \frac12$.`),
    ]),
    etape(r`L'ordre 2 à coefficients variables`, [
      p(r`Il n'existe pas de formule générale pour $y'' + a(x)y' + b(x)y = 0$. Mais dès qu'on connaît **une** solution, on peut trouver l'autre. L'énoncé te guide toujours.`),
      thm(r`Wronskien`, r`Si $y_1, y_2$ sont solutions de l'équation homogène, $W = y_1y_2' - y_1'y_2$ vérifie $W' = -a(x)W$. Donc $W$ est toujours nul, ou ne s'annule jamais. La famille $(y_1, y_2)$ est une base des solutions si et seulement si $W$ ne s'annule pas.`),
      met(r`Trouver une deuxième solution`, r`- Si $y_1$ ne s'annule pas, pose $y = \lambda(x)y_1(x)$ : on obtient une équation d'ordre $1$ en $\lambda'$.
- Pour trouver une première solution : essaie $x^k$, $e^{kx}$, ou une **série entière**.
- Équation d'Euler $x^2y'' + axy' + by = 0$ sur $]0, +\infty[$ : pose $x = e^t$, et tu obtiens une équation à coefficients constants.`),
      ex(r`Résolvons $x^2y'' - 2y = 0$ sur $]0, +\infty[$. On essaie $y = x^k$ : il faut $k(k - 1) = 2$, donc $k = 2$ ou $k = -1$. On a ainsi deux solutions indépendantes, et l'espace des solutions est de dimension $2$ : ce sont les fonctions $\lambda x^2 + \dfrac\mu x$.`),
    ], [
      vf(r`Une solution non nulle de $y'' + b(x)y = 0$, avec $b$ continue sur $I$, peut vérifier $y(x_0) = 0$ et $y'(x_0) = 0$.`, false, r`La fonction nulle vérifie les mêmes conditions. Par unicité, c'est la seule solution à les vérifier.`),
      qcm(r`Pour $y'' + b(x)y = 0$ (sans terme en $y'$), le wronskien de deux solutions est :`, [r`constant`, r`toujours nul`, r`égal à $b$`, r`croissant`], r`On a $W' = -a(x)W$, et ici $a = 0$. Donc $W' = 0$ et $W$ est constant.`),
      qcm(r`Quelle puissance $x^k$ est solution de $x^2y'' + xy' - y = 0$ sur $]0, +\infty[$ ?`, [r`$k = 1$`, r`$k = 2$`, r`$k = 0$`, r`$k = \frac12$`], r`En reportant $y = x^k$, on obtient $k(k - 1) + k - 1 = k^2 - 1 = 0$, donc $k = 1$ ou $k = -1$.`),
    ]),
  ),

  niveau(r`Systèmes et comportement des solutions`,
    r`Résoudre $X' = AX$ par réduction, et raisonner sur les solutions sans les calculer.`,
    etape(r`Systèmes $X' = AX$`, [
      p(r`Deux quantités qui s'influencent donnent un système. Dans le plan, chaque point porte une flèche : la vitesse. Une solution est une trajectoire qui suit les flèches. Les valeurs propres de $A$ décident du paysage.`),
      labo('phase'),
      thm(r`Solution générale`, r`Pour $A \in \mathcal M_n(\mathbb K)$ constante, l'unique solution de $X' = AX$, $X(0) = X_0$ est $X(t) = e^{tA}X_0$. L'ensemble des solutions est un espace vectoriel de dimension $n$.`),
      met(r`En pratique, si $A$ est diagonalisable`, r`Si $(V_1, \dots, V_n)$ est une base de vecteurs propres, pour les valeurs propres $\lambda_i$, les solutions sont $$X(t) = \sum_{i=1}^nc_ie^{\lambda_it}V_i.$$ Inutile de calculer $P^{-1}$ : les $c_i$ viennent de la condition initiale.`),
      ex(r`Le système $x' = x + 2y$, $y' = 2x + y$ a pour matrice $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$. Ses valeurs propres sont $3$, de vecteur propre $(1, 1)$, et $-1$, de vecteur propre $(1, -1)$. Donc $x = c_1e^{3t} + c_2e^{-t}$ et $y = c_1e^{3t} - c_2e^{-t}$.`),
      thm(r`Stabilité`, r`Toutes les solutions de $X' = AX$ tendent vers $0$ en $+\infty$ si et seulement si toutes les valeurs propres complexes de $A$ ont une partie réelle **strictement négative**.`),
    ], [
      qcm(r`$A$ (réelle, $2 \times 2$) a pour valeurs propres $\pm i$. Les trajectoires non nulles de $X' = AX$ sont :`, [r`des ellipses`, r`des spirales`, r`des droites`, r`des hyperboles`], r`La partie réelle des valeurs propres est nulle : rien ne s'amortit et rien n'explose. Les solutions sont $2\pi$-périodiques et parcourent des ellipses.`),
      vf(r`$e^{t(A + B)} = e^{tA}e^{tB}$ pour toutes matrices carrées $A$ et $B$ de même taille.`, false, r`C'est vrai si $A$ et $B$ commutent, mais faux en général.`),
      vf(r`L'équation $y'' + ay' + by = 0$ se ramène à un système $X' = AX$.`, true, r`On pose $X = (y, y')$ et $A = \begin{pmatrix} 0 & 1 \\ -b & -a \end{pmatrix}$. Le polynôme caractéristique de $A$ est $r^2 + ar + b$ : ses valeurs propres sont les racines de l'équation caractéristique.`),
    ]),
    etape(r`Raisonner sans calculer`, [
      thm(r`Cauchy-Lipschitz`, r`Si $f$ est de classe $\mathcal C^1$ sur un ouvert $U$ et $(t_0, y_0) \in U$, le problème $y' = f(t, y)$, $y(t_0) = y_0$ admet une unique solution **maximale**. Conséquence : deux courbes intégrales distinctes **ne se croisent jamais**.`),
      met(r`L'argument de non-croisement`, r`Repère les solutions constantes (là où $f$ s'annule). Une autre solution ne peut pas les traverser : elle reste coincée entre elles. On en tire son signe, sa monotonie, sa limite.`),
      ex(r`Étudions $y' = y(1 - y)$, $y(0) = \frac12$. Les constantes $0$ et $1$ sont solutions, et $y$ ne peut pas les croiser, donc $0 < y < 1$. Alors $y' > 0$ : $y$ est croissante. On admet ici qu'elle est définie sur $\mathbb R$, comme toute solution maximale qui reste bornée.

Croissante et majorée par $1$, $y$ a une limite $\ell$ en $+\infty$, avec $\frac12 \le \ell \le 1$. Alors $y' = y(1 - y)$ tend vers $\ell(1 - \ell)$. Si ce nombre était strictement positif, $y$ tendrait vers $+\infty$, ce qui est exclu. Donc $\ell(1 - \ell) = 0$ et $\ell = 1$.`, r`L'équation logistique`),
      att(r`Pour une équation non linéaire, la solution peut exploser en temps fini : $y' = y^2$, $y(0) = 1$ donne $y = \dfrac1{1 - t}$, définie seulement sur $]-\infty, 1[$. Pour une équation **linéaire** à coefficients continus sur $I$, les solutions sont définies sur tout $I$.`),
      thm(r`Lemme de Gronwall`, r`Si $u$ est continue, positive, et $u(t) \le C + K\displaystyle\int_0^tu(s)\,\mathrm ds$ pour $t \ge 0$, avec $C, K \ge 0$, alors $u(t) \le Ce^{Kt}$.`),
    ], [
      vf(r`Une solution de $y' = y^2 - 1$ telle que $y(0) = 0$ vérifie $-1 < y(t) < 1$ sur tout son intervalle de définition.`, true, r`$y = 1$ et $y = -1$ sont des solutions constantes, qu'on ne peut pas croiser.`),
      qcm(r`La solution de $y' = y^2 - 1$, $y(0) = 0$, est :`, [r`décroissante, de limite $-1$ en $+\infty$`, r`croissante, de limite $1$ en $+\infty$`, r`constante`, r`périodique`], r`Comme $-1 < y < 1$, on a $y' = y^2 - 1 < 0$ : $y$ décroît à partir de $y(0) = 0$. Sa limite en $+\infty$ est négative et annule $y^2 - 1$, donc c'est $-1$. On peut d'ailleurs vérifier que $y = -\operatorname{th}t$.`),
      vf(r`Une solution maximale de $y' = f(t, y)$, avec $f$ de classe $\mathcal C^1$ sur $\mathbb R^2$, est toujours définie sur $\mathbb R$.`, false, r`La solution de $y' = y^2$, $y(0) = 1$ explose en temps fini : elle n'est définie que sur $]-\infty, 1[$.`),
    ]),
  ),
);
