import { r, probleme, q, C } from './_outils.mjs';

export default [
probleme('matrice-suite', 1, 45, ['reduction', 'espaces-vectoriels'], r`Une matrice, trois suites`, r`Diagonalisation, puissances, polynôme annulateur`,
  r`Soit $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$ et $J$ la matrice de $M_3(\mathbb R)$ dont tous les coefficients valent $1$. On étudie trois suites définies par $a_0, b_0, c_0 \in \mathbb R$ et
$$\begin{cases} a_{n+1} = 2a_n + b_n + c_n \\ b_{n+1} = a_n + 2b_n + c_n \\ c_{n+1} = a_n + b_n + 2c_n \end{cases}$$`, [
  q(3, r`Justifier sans calcul que $A$ est diagonalisable. Exprimer $A$ à l'aide de $I_3$ et $J$, et vérifier que $J^2 = 3J$.`,
    [r`Regarde $A$ : qu'a-t-elle de particulier par rapport à sa transposée ?`],
    r`La matrice $A$ est symétrique à coefficients **réels**. D'après le théorème spectral, elle est diagonalisable (et même dans une base orthonormée).

Les coefficients de $A$ valent $1$ hors de la diagonale et $1 + 1$ sur la diagonale, donc $A = I_3 + J$. Chaque coefficient de $J^2$ vaut $1 + 1 + 1 = 3$, donc $J^2 = 3J$.`,
    [r`« Symétrique **réelle** » est écrit, pas seulement « symétrique »`, C.nom]),
  q(4, r`Déterminer les valeurs propres de $A$ et une base de chaque sous-espace propre.`,
    [r`Étudie d'abord $J$ : quel est son rang ? Donc quelle est la dimension de son noyau ?`, r`Que vaut $J$ appliquée à la colonne $(1, 1, 1)$ ? Ensuite, $AX = X + JX$.`],
    r`Les trois colonnes de $J$ sont égales et non nulles : $\mathrm{rg}\,J = 1$. Par le théorème du rang, $\dim\ker J = 3 - 1 = 2$, et $\ker J$ est le plan d'équation $x + y + z = 0$. De plus, avec $V = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, on a $JV = 3V$.

Comme $A = I_3 + J$, on en déduit deux valeurs propres de $A$.
- $1$ est valeur propre de $A$, car $A - I_3 = J$, donc $\ker(A - I_3) = \ker J$. Ce plan a pour base $\begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix}, \begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix}$, car ces deux vecteurs vérifient $x + y + z = 0$ et ne sont pas colinéaires.
- $4$ est valeur propre de $A$, car $AV = V + JV = 4V$.

Les sous-espaces propres sont en somme directe, donc la somme de leurs dimensions ne dépasse pas $3$. Or $\ker(A - I_3)$ est de dimension $2$. Donc $\dim\ker(A - 4I_3) = 1$, ce sous-espace est $\mathrm{Vect}(V)$, et il n'y a pas d'autre valeur propre.`,
    [r`Le rang de $J$ est utilisé au lieu de développer un déterminant $3 \times 3$`, r`On explique pourquoi il n'y a pas d'autre valeur propre`, r`Une base de chaque sous-espace propre est donnée`]),
  q(4, r`Montrer que pour tout $n \in \mathbb N$, $A^n = I_3 + \dfrac{4^n - 1}3\,J$.`,
    [r`Tu as le choix entre une récurrence et la formule du binôme.`, r`Si tu choisis le binôme, remarque que $I_3$ et $J$ commutent, et $J^k = 3^{k-1}J$ pour $k \ge 1$.`],
    r`Les matrices $I_3$ et $J$ **commutent** : on peut appliquer la formule du binôme. Montrons par récurrence que $J^k = 3^{k-1}J$ pour tout $k \ge 1$. C'est vrai pour $k = 1$. Si $J^k = 3^{k-1}J$, alors $J^{k+1} = 3^{k-1}J^2 = 3^{k-1} \times 3J = 3^kJ$. Donc pour $n \ge 1$, en isolant le terme $k = 0$, qui vaut $I_3$ :
$$A^n = (I_3 + J)^n = I_3 + \sum_{k=1}^n\binom nk 3^{k-1}J = I_3 + \frac13\left(\sum_{k=1}^n\binom nk3^k\right)J.$$
Or $\displaystyle\sum_{k=1}^n\binom nk3^k = (1 + 3)^n - 1 = 4^n - 1$, d'après la formule du binôme pour les réels. On obtient le résultat pour $n \ge 1$. Il est vrai aussi pour $n = 0$, car $A^0 = I_3$ et $4^0 - 1 = 0$.`,
    [r`« $I_3$ et $J$ commutent » est écrit avant le binôme (ou la récurrence est complète)`, r`Le terme $k = 0$ est traité à part, car $J^0 = I_3 \neq 3^{-1}J$`]),
  q(3, r`En déduire $a_n$, $b_n$, $c_n$, puis leur comportement quand $n \to +\infty$ selon la valeur de $s = a_0 + b_0 + c_0$.`,
    [r`Pose $X_n = (a_n, b_n, c_n)$ en colonne : $X_{n+1} = AX_n$.`],
    r`Avec $X_n = \begin{pmatrix} a_n \\ b_n \\ c_n \end{pmatrix}$, on a $X_{n+1} = AX_n$, donc par récurrence $X_n = A^nX_0 = X_0 + \dfrac{4^n - 1}3JX_0$. Comme $JX_0 = s\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ :
$$a_n = a_0 + \frac{4^n - 1}3s, \quad b_n = b_0 + \frac{4^n - 1}3s, \quad c_n = c_0 + \frac{4^n - 1}3s.$$
- Si $s = 0$, les trois suites sont constantes.
- Si $s \neq 0$, alors $a_n$, $b_n$ et $c_n$ sont tous équivalents à $\dfrac{4^ns}3$. Les trois suites tendent vers $+\infty$ si $s > 0$ et vers $-\infty$ si $s < 0$.`,
    [r`Le cas $s = 0$ est distingué`, C.concl]),
  q(3, r`Trouver un polynôme annulateur de $A$ de degré $2$. En déduire que $A$ est inversible et exprimer $A^{-1}$ en fonction de $A$ et $I_3$.`,
    [r`$A$ est diagonalisable de valeurs propres $1$ et $4$.`],
    r`$A$ est diagonalisable et ses valeurs propres distinctes sont $1$ et $4$. Son polynôme minimal est donc $(X - 1)(X - 4) = X^2 - 5X + 4$, qui annule $A$. On le vérifie directement : $(A - I_3)(A - 4I_3) = J(J - 3I_3) = J^2 - 3J = 0$.

Donc $A^2 - 5A + 4I_3 = 0$, c'est-à-dire $A(5I_3 - A) = 4I_3$, soit $A \times \frac14(5I_3 - A) = I_3$. Ainsi $A$ est inversible et $A^{-1} = \frac14(5I_3 - A)$.`,
    [r`On écrit l'égalité $A \times (\dots) = I_3$ avant de conclure à l'inversibilité`, C.concl]),
  q(3, r`Trouver une matrice $B \in M_3(\mathbb R)$ telle que $B^2 = A$.`,
    [r`Cherche $B$ sous la même forme que $A$ : $B = I_3 + tJ$.`],
    r`Cherchons $B = I_3 + tJ$ avec $t \in \mathbb R$. On calcule $B^2 = I_3 + 2tJ + t^2J^2 = I_3 + (2t + 3t^2)J$. Il suffit donc que $3t^2 + 2t - 1 = 0$, soit $t = \frac13$ ou $t = -1$.

La matrice $B = I_3 + \frac13J$ convient donc : $B^2 = I_3 + \left(\frac23 + \frac39\right)J = I_3 + J = A$. (On remarque que c'est la formule de la question 3 avec $n = \frac12$.)`,
    [r`La vérification $B^2 = A$ est écrite`, r`On a pensé à chercher $B$ parmi les combinaisons de $I_3$ et $J$`])],
  r`Trois outils pour la même matrice : le **rang** pour trouver les sous-espaces propres, le **binôme** pour les puissances, le **polynôme annulateur** pour l'inverse. Dès qu'une matrice s'écrit $\alpha I + \beta J$ avec $J$ de rang $1$, pense à tout exprimer avec $J$.`),

probleme('annulateurs', 1, 45, ['reduction', 'espaces-vectoriels'], r`Les endomorphismes tels que $u^3 = u$`, r`Polynômes annulateurs, sommes directes, trace`,
  r`Soit $E$ un $\mathbb R$-espace vectoriel de dimension finie $n \ge 1$, et $u$ un endomorphisme de $E$ tel que $u^3 = u$ (c'est-à-dire $u \circ u \circ u = u$).`, [
  q(3, r`Montrer que $u$ est diagonalisable et que son spectre est inclus dans $\{-1, 0, 1\}$.`,
    [r`Quel polynôme annule $u$ ? Factorise-le.`],
    r`Le polynôme $P = X^3 - X = X(X - 1)(X + 1)$ annule $u$. Il est **scindé à racines simples** sur $\mathbb R$, car ses racines $0$, $1$ et $-1$ sont distinctes. Comme $E$ est de dimension finie, $u$ est diagonalisable.

Toute valeur propre de $u$ est racine de tout polynôme annulateur de $u$, donc $\mathrm{Sp}(u) \subset \{-1, 0, 1\}$.`,
    [r`« Scindé **à racines simples** » est écrit`, r`On écrit $\subset$ et non $=$ pour le spectre`]),
  q(3, r`En déduire que $E = \ker u \oplus \ker(u - \mathrm{id}) \oplus \ker(u + \mathrm{id})$.`,
    [r`Pense au lemme des noyaux, ou à la caractérisation d'un endomorphisme diagonalisable par ses sous-espaces propres.`],
    r`Les polynômes $X$, $X - 1$ et $X + 1$ sont deux à deux premiers entre eux et leur produit annule $u$. D'après le lemme des noyaux,
$$E = \ker(u^3 - u) = \ker u \oplus \ker(u - \mathrm{id}) \oplus \ker(u + \mathrm{id}).$$
Certains de ces sous-espaces peuvent être réduits à $\{0\}$ ; l'égalité reste vraie.`,
    [r`« Deux à deux premiers entre eux » est écrit`, C.nom]),
  q(3, r`Montrer que $E = \ker u \oplus \mathrm{Im}\,u$.`,
    [r`Commence par $\ker u \cap \mathrm{Im}\,u$ : écris $x = u(y)$ avec $u(x) = 0$.`, r`Termine par les dimensions, grâce au théorème du rang.`],
    r`Soit $x \in \ker u \cap \mathrm{Im}\,u$. Il existe $y \in E$ tel que $x = u(y)$, et $u(x) = 0$, donc $u^2(y) = 0$. En appliquant $u$ : $u^3(y) = 0$. Or $u^3(y) = u(y) = x$. Donc $x = 0$ : la somme est directe.

Comme $E$ est de dimension finie, le théorème du rang donne $\dim\ker u + \dim\mathrm{Im}\,u = \dim E$. La somme directe $\ker u \oplus \mathrm{Im}\,u$ a donc la dimension de $E$ : elle est égale à $E$.`,
    [r`L'intersection est étudiée : le théorème du rang seul ne suffit pas`, C.dim]),
  q(4, r`Montrer que $\mathrm{rg}\,u = \mathrm{tr}(u^2)$. Exprimer $p = \dim\ker(u - \mathrm{id})$ et $q = \dim\ker(u + \mathrm{id})$ en fonction de $\mathrm{tr}\,u$ et $\mathrm{tr}(u^2)$.`,
    [r`Écris la matrice de $u$ dans une base adaptée à la question 2.`],
    r`On réunit une base de $\ker(u - \mathrm{id})$, une base de $\ker(u + \mathrm{id})$ et une base de $\ker u$. D'après la question 2, on obtient une base de $E$. Dans cette base, la matrice de $u$ est diagonale : le coefficient $1$ apparaît $p$ fois, $-1$ apparaît $q$ fois et $0$ apparaît $n - p - q$ fois. La matrice de $u^2$ est le carré de celle-ci : elle est diagonale, avec $p + q$ fois le coefficient $1$ et des $0$ ailleurs.

Le rang d'une matrice diagonale est le nombre de ses coefficients non nuls, donc $\mathrm{rg}\,u = p + q$. La trace ne dépend pas de la base choisie, donc $\mathrm{tr}(u^2) = p + q = \mathrm{rg}\,u$ et $\mathrm{tr}\,u = p - q$. En additionnant et en soustrayant ces égalités, on obtient
$$p = \frac{\mathrm{tr}(u^2) + \mathrm{tr}(u)}2, \qquad q = \frac{\mathrm{tr}(u^2) - \mathrm{tr}(u)}2.$$`,
    [r`La base adaptée est introduite clairement`, r`On utilise que la trace ne dépend pas de la base`]),
  q(3, r`Combien y a-t-il de classes de similitude de matrices $A \in M_n(\mathbb R)$ telles que $A^3 = A$ ?`,
    [r`Dans la question 4, deux entiers décrivaient entièrement la matrice diagonale. Lesquels ?`, r`Compte les couples d'entiers naturels $(p, q)$ tels que $p + q \le n$.`],
    r`D'après ce qui précède, une telle matrice est semblable à $D_{p,q} = \mathrm{diag}(1, \dots, 1, -1, \dots, -1, 0, \dots, 0)$, avec $p$ fois $1$ et $q$ fois $-1$. Réciproquement, chaque $D_{p,q}$ vérifie $D_{p,q}^3 = D_{p,q}$.

Si $D_{p,q}$ et $D_{p',q'}$ sont semblables, leurs carrés le sont aussi. Ces matrices ont donc la même trace, et leurs carrés aussi, d'où $(p, q) = (p', q')$ d'après la question 4. Il y a donc autant de classes que de couples $(p, q) \in \mathbb N^2$ tels que $p + q \le n$. Pour chaque valeur $k$ de la somme $p + q$, il y a $k + 1$ couples, car $p$ prend les valeurs $0, 1, \dots, k$. Le nombre de classes est donc
$$\sum_{k=0}^n(k + 1) = \frac{(n + 1)(n + 2)}2.$$`,
    [r`On montre que des couples différents donnent des classes différentes`, C.recip]),
  q(4, r`On suppose maintenant $u^3 = u^2$. Montrer que $E = \ker(u^2) \oplus \ker(u - \mathrm{id})$. Un tel $u$ est-il toujours diagonalisable ?`,
    [r`$X^3 - X^2 = X^2(X - 1)$. Que peut-on dire de $X^2$ et $X - 1$ ?`, r`Pour un contre-exemple, cherche une matrice $N$ non nulle avec $N^2 = 0$.`],
    r`Le polynôme $X^3 - X^2 = X^2(X - 1)$ annule $u$, et $X^2$ et $X - 1$ sont premiers entre eux. Le lemme des noyaux donne $E = \ker(u^2) \oplus \ker(u - \mathrm{id})$.

En général, $u$ n'est **pas** diagonalisable. Prenons $E = \mathbb R^2$ et l'endomorphisme $u$ dont la matrice dans la base canonique est $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. On a $N^2 = 0$, donc $N^3 = 0 = N^2$. La seule valeur propre de $N$ est $0$, car $N$ est triangulaire et ses coefficients diagonaux sont nuls. Si $N$ était diagonalisable, elle serait semblable à la matrice nulle, donc nulle, ce qui est faux.

La racine double $0$ de $X^2(X - 1)$ empêche d'appliquer le critère de la question 1.`,
    [r`Un contre-exemple explicite est donné et justifié`, r`« Premiers entre eux » est écrit avant d'appliquer le lemme des noyaux`])],
  r`Une relation comme $u^3 = u$ est un **polynôme annulateur** offert par l'énoncé. Factorise-le. S'il est scindé à racines simples, $u$ est diagonalisable. S'il a une racine multiple, il ne suffit pas pour conclure, mais le lemme des noyaux donne encore une décomposition de $E$. Ensuite, la trace permet de calculer les dimensions.`),

probleme('moindres-carres', 1, 45, ['quadratique-euclidien'], r`La meilleure droite`, r`Projection orthogonale, Gram-Schmidt, moindres carrés`,
  r`Soit $E = \mathcal C^0([0, 1], \mathbb R)$. Pour $f, g \in E$, on pose $\langle f, g\rangle = \displaystyle\int_0^1 f(t)g(t)\,\mathrm dt$. On cherche $$m = \min_{(a, b) \in \mathbb R^2}\int_0^1\left(t^2 - at - b\right)^2\mathrm dt.$$`, [
  q(3, r`Montrer que $\langle\cdot, \cdot\rangle$ est un produit scalaire sur $E$.`,
    [r`Vérifie quatre points : la forme est symétrique, bilinéaire, positive et définie. C'est le dernier qui demande un argument précis.`],
    r`Pour $f, g \in E$, la fonction $fg$ est continue sur $[0, 1]$, donc $\langle f, g\rangle$ est bien défini. La symétrie vient de la commutativité du produit. La linéarité par rapport à $f$ vient de la linéarité de l'intégrale, et la linéarité par rapport à $g$ s'en déduit par symétrie. Pour $f \in E$, $\langle f, f\rangle = \displaystyle\int_0^1 f^2 \ge 0$ car $f^2 \ge 0$ et $0 < 1$.

Supposons $\displaystyle\int_0^1 f^2 = 0$. La fonction $f^2$ est **continue, positive et d'intégrale nulle** sur $[0, 1]$, donc elle est nulle, et $f = 0$. La forme est définie positive : c'est un produit scalaire.`,
    [r`« Continue, positive, d'intégrale nulle » : les trois mots y sont`, r`La bilinéarité et la symétrie sont mentionnées`]),
  q(3, r`Soit $F = \mathrm{Vect}(1, t)$, le sous-espace des fonctions affines. Construire une base orthonormée $(e_0, e_1)$ de $F$.`,
    [r`Applique le procédé de Gram-Schmidt : pars de $e_0 = 1$, puis retire à $t$ sa composante sur $e_0$.`, r`$\displaystyle\int_0^1\left(t - \tfrac12\right)^2\mathrm dt = \tfrac1{12}$.`],
    r`La famille $(1, t)$ est libre, car ce sont deux polynômes de degrés différents. On lui applique le procédé de Gram-Schmidt.

On a $\|1\|^2 = \displaystyle\int_0^1 1\,\mathrm dt = 1$, donc on prend $e_0 = 1$. Ensuite, $\langle t, e_0\rangle = \displaystyle\int_0^1 t\,\mathrm dt = \frac12$. On retire à $t$ sa composante sur $e_0$ en posant $h(t) = t - \frac12$. On a $\|h\|^2 = \displaystyle\int_0^1\left(t - \tfrac12\right)^2\mathrm dt = \frac1{12}$. Donc
$$e_1(t) = \sqrt{12}\left(t - \tfrac12\right) = \sqrt3\,(2t - 1).$$`,
    [r`On retire la projection sur $e_0$ avant de normer`, r`La norme de $h$ est calculée`]),
  q(4, r`Déterminer la projection orthogonale de $t \mapsto t^2$ sur $F$.`,
    [r`$p(f) = \langle f, e_0\rangle e_0 + \langle f, e_1\rangle e_1$.`, r`Autre route, sans racines : cherche $at + b$ tel que $t^2 - at - b$ soit orthogonal à $1$ et à $t$.`],
    r`Notons $f(t) = t^2$. Comme $(e_0, e_1)$ est une base **orthonormée** de $F$, $p(f) = \langle f, e_0\rangle e_0 + \langle f, e_1\rangle e_1$. On calcule
$$\langle f, e_0\rangle = \int_0^1 t^2\,\mathrm dt = \frac13, \qquad \langle f, e_1\rangle = \sqrt3\int_0^1(2t^3 - t^2)\,\mathrm dt = \sqrt3\left(\frac12 - \frac13\right) = \frac{\sqrt3}6.$$
Donc $p(f)(t) = \dfrac13 + \dfrac{\sqrt3}6 \times \sqrt3\,(2t - 1) = \dfrac13 + t - \dfrac12 = t - \dfrac16$.

On vérifie que $f - p(f)$ est bien orthogonal à la fonction $1$ : $\displaystyle\int_0^1\left(t^2 - t + \tfrac16\right)\mathrm dt = \tfrac13 - \tfrac12 + \tfrac16 = 0$.`,
    [r`On précise que la base est orthonormée avant d'utiliser la formule`, r`Une vérification rapide du résultat est faite`]),
  q(3, r`Justifier l'existence de $m$ et calculer sa valeur.`,
    [r`$m = d(f, F)^2$.`, r`Pythagore : $\|f - p(f)\|^2 = \|f\|^2 - \|p(f)\|^2$.`],
    r`Quand $(a, b)$ parcourt $\mathbb R^2$, $t \mapsto at + b$ parcourt $F$. Donc $m = \displaystyle\inf_{g \in F}\|f - g\|^2$. Comme $F$ est de **dimension finie**, la projection orthogonale $p(f)$ existe et cet infimum est atteint en ce seul point.

Les vecteurs $p(f)$ et $f - p(f)$ sont orthogonaux. Par le théorème de Pythagore, $m = \|f - p(f)\|^2 = \|f\|^2 - \|p(f)\|^2$, avec $\|f\|^2 = \displaystyle\int_0^1 t^4\,\mathrm dt = \frac15$ et $\|p(f)\|^2 = \left(\frac13\right)^2 + \left(\frac{\sqrt3}6\right)^2 = \frac19 + \frac1{12} = \frac7{36}$. Donc
$$m = \frac15 - \frac7{36} = \frac1{180}.$$
Ce minimum est atteint quand $at + b = t - \frac16$, c'est-à-dire pour $a = 1$ et $b = -\frac16$.`,
    [C.dim, r`Le minimum est interprété comme une distance au carré`]),
  q(4, r`Version discrète. Soient $n \ge 2$ et $(x_1, y_1), \dots, (x_n, y_n)$ des points de $\mathbb R^2$, les $x_i$ n'étant pas tous égaux. Montrer qu'il existe un unique $(a, b)$ minimisant $\displaystyle\sum_{i=1}^n(y_i - ax_i - b)^2$, et exprimer $a$ et $b$ avec les moyennes $\bar x$ et $\bar y$.`,
    [r`Place-toi dans $\mathbb R^n$ avec son produit scalaire usuel, et pose $x = (x_1, \dots, x_n)$, $\mathbf 1 = (1, \dots, 1)$.`, r`Écris que $y - ax - b\mathbf 1$ est orthogonal à $\mathbf 1$, puis à $x$.`],
    r`Dans $\mathbb R^n$ euclidien usuel, posons $x = (x_i)$, $y = (y_i)$ et $\mathbf 1 = (1, \dots, 1)$. La somme vaut $\|y - (ax + b\mathbf 1)\|^2$. Soit $G = \mathrm{Vect}(x, \mathbf 1)$. Comme $G$ est de dimension finie, le minimum est atteint quand $ax + b\mathbf 1$ est le projeté orthogonal de $y$ sur $G$, qui existe et est unique, et seulement dans ce cas. Les $x_i$ ne sont pas tous égaux, donc $x$ n'est pas un multiple de $\mathbf 1$, et la famille $(x, \mathbf 1)$ est **libre**. Le projeté s'écrit donc d'une seule façon sous la forme $ax + b\mathbf 1$ : le couple $(a, b)$ est unique lui aussi.

Ce projeté est caractérisé par le fait que $y - ax - b\mathbf 1$ est orthogonal à $\mathbf 1$ et à $x$. L'orthogonalité à $\mathbf 1$ s'écrit $\sum(y_i - ax_i - b) = 0$. En divisant par $n$, on obtient $b = \bar y - a\bar x$. Le vecteur $y - ax - b\mathbf 1$ est aussi orthogonal à $x$, donc à $x - \bar x\mathbf 1$. Or, en remplaçant $b$ par sa valeur, sa $i$-ème coordonnée est $(y_i - \bar y) - a(x_i - \bar x)$. L'orthogonalité s'écrit donc
$$\sum_i(x_i - \bar x)(y_i - \bar y) - a\sum_i(x_i - \bar x)^2 = 0, \qquad \text{d'où} \qquad a = \frac{\sum_i(x_i - \bar x)(y_i - \bar y)}{\sum_i(x_i - \bar x)^2}.$$
Le dénominateur est non nul, car c'est une somme de carrés dont l'un au moins est non nul : les $x_i$ ne sont pas tous égaux à $\bar x$.`,
    [r`L'unicité de $(a, b)$ vient de la liberté de $(x, \mathbf 1)$`, r`On vérifie que le dénominateur n'est pas nul`]),
  q(3, r`Soit $p$ la projection orthogonale sur un sous-espace $F$ d'un espace euclidien $E$. Montrer que $\langle p(x), y\rangle = \langle x, p(y)\rangle$ pour tous $x, y$, et que $\|p(x)\| \le \|x\|$, avec égalité si et seulement si $x \in F$.`,
    [r`Décompose $x = p(x) + (x - p(x))$, avec $x - p(x) \in F^\perp$.`],
    r`Soient $x, y \in E$. Comme $y - p(y) \in F^\perp$ et $p(x) \in F$, on a $\langle p(x), y\rangle = \langle p(x), p(y)\rangle$. Le même argument avec les rôles échangés donne $\langle x, p(y)\rangle = \langle p(x), p(y)\rangle$. D'où l'égalité : $p$ est un endomorphisme symétrique.

Les vecteurs $p(x) \in F$ et $x - p(x) \in F^\perp$ sont orthogonaux : $\|x\|^2 = \|p(x)\|^2 + \|x - p(x)\|^2 \ge \|p(x)\|^2$. Il y a égalité si et seulement si $x - p(x) = 0$, c'est-à-dire $x = p(x)$, ce qui équivaut à $x \in F$.`,
    [r`Le cas d'égalité est traité dans les deux sens`, C.intro])],
  r`« Minimiser une intégrale ou une somme de carrés » se lit : **distance à un sous-espace de dimension finie**. Existence et unicité viennent de la projection orthogonale ; le calcul vient des équations d'orthogonalité ; la valeur vient de Pythagore.`),

probleme('racines-unite', 1, 50, ['arithmetique', 'groupes', 'anneaux-polynomes', 'reduction'], r`Autour de $X^n - 1$`, r`Groupes cycliques, PGCD de polynômes, matrices d'ordre fini`,
  r`Pour $n \in \mathbb N^*$, on note $\mathbb U_n = \{z \in \mathbb C \mid z^n = 1\}$ et $\omega_n = e^{2i\pi/n}$. On note $n \wedge m$ le PGCD de $n$ et $m$.`, [
  q(3, r`Montrer que $\mathbb U_n$ est un groupe cyclique d'ordre $n$ pour la multiplication, et déterminer ses générateurs.`,
    [r`Montre que $\mathbb U_n = \{\omega_n^k \mid 0 \le k \le n - 1\}$.`, r`$\omega_n^k$ engendre $\mathbb U_n$ si et seulement si $\omega_n$ est une puissance de $\omega_n^k$. Pense à Bézout.`],
    r`$\mathbb U_n$ est le noyau du morphisme $z \mapsto z^n$ de $\mathbb C^*$ dans $\mathbb C^*$ : c'est un sous-groupe de $\mathbb C^*$. Les $\omega_n^k$, pour $0 \le k \le n - 1$, sont $n$ éléments de $\mathbb U_n$. Ils sont deux à deux distincts, car leurs arguments $\frac{2k\pi}n$ sont distincts dans $[0, 2\pi[$. De plus, $X^n - 1$ a au plus $n$ racines. Donc $\mathbb U_n = \{\omega_n^k \mid 0 \le k \le n - 1\} = \langle\omega_n\rangle$ : ce groupe est cyclique d'ordre $n$.

Comme $\omega_n$ engendre $\mathbb U_n$, l'élément $\omega_n^k$ est générateur si et seulement si $\omega_n$ est une puissance de $\omega_n^k$, c'est-à-dire s'il existe $u \in \mathbb Z$ tel que $\omega_n^{ku} = \omega_n$. Or $\omega_n$ est d'ordre $n$, donc cette égalité équivaut à $ku \equiv 1 \pmod n$. La condition est donc qu'il existe $u, v \in \mathbb Z$ avec $ku + nv = 1$. D'après le théorème de Bézout, cela équivaut à $k \wedge n = 1$.`,
    [r`On justifie qu'il n'y a pas plus de $n$ éléments`, r`Bézout est cité pour les générateurs`]),
  q(3, r`Factoriser $X^n - 1$ dans $\mathbb C[X]$. Pour $n \ge 2$, calculer la somme et le produit des éléments de $\mathbb U_n$.`,
    [r`Utilise les relations entre les coefficients et les racines d'un polynôme.`],
    r`Le polynôme $X^n - 1$ est unitaire de degré $n$ et a $n$ racines distinctes, donc $X^n - 1 = \displaystyle\prod_{k=0}^{n-1}(X - \omega_n^k)$.

On utilise les relations entre coefficients et racines. Pour $n \ge 2$, le coefficient de $X^{n-1}$ est nul, et c'est l'opposé de la somme des racines, donc cette somme est $0$. Le terme constant est $-1 = (-1)^n\displaystyle\prod_{k=0}^{n-1}\omega_n^k$, donc le produit des racines vaut $(-1)^{n-1}$.`,
    [r`Les racines sont **distinctes** : c'est dit`, r`Le signe $(-1)^n$ du produit est correct`]),
  q(4, r`Montrer que $\mathbb U_n \cap \mathbb U_m = \mathbb U_{n \wedge m}$. En déduire le PGCD de $X^n - 1$ et $X^m - 1$ dans $\mathbb C[X]$.`,
    [r`Raisonne par double inclusion. Pour le sens difficile, écris $n \wedge m = nu + mv$.`, r`Ces polynômes sont scindés à racines simples : leur PGCD se lit donc sur leurs racines communes.`],
    r`Notons $d = n \wedge m$. Soit $z \in \mathbb U_d$. Comme $d$ divise $n$ et $m$, l'égalité $z^d = 1$ entraîne $z^n = 1$ et $z^m = 1$. Donc $\mathbb U_d \subset \mathbb U_n \cap \mathbb U_m$.

Réciproquement, soit $z \in \mathbb U_n \cap \mathbb U_m$. D'après Bézout, il existe $u, v \in \mathbb Z$ tels que $nu + mv = d$. Alors $z^d = (z^n)^u(z^m)^v = 1$, ce qui a un sens car $z \neq 0$. Donc $z \in \mathbb U_d$.

Dans $\mathbb C[X]$, $X^n - 1$ et $X^m - 1$ sont scindés à racines simples. Leur PGCD unitaire est donc le produit des $X - z$ pour $z$ racine commune, c'est-à-dire pour $z \in \mathbb U_d$ : c'est $X^d - 1$.`,
    [r`Les deux inclusions sont traitées séparément`, r`« À racines simples » justifie le PGCD`]),
  q(3, r`Soit $A \in M_p(\mathbb C)$ telle que $A^n = I_p$. Montrer que $A$ est diagonalisable et que ses valeurs propres sont dans $\mathbb U_n$.`,
    [r`Quel polynôme annule $A$ ?`],
    r`Le polynôme $X^n - 1$ annule $A$, et il est scindé à racines simples dans $\mathbb C[X]$ d'après la question 2. Donc $A$ est diagonalisable dans $M_p(\mathbb C)$. Ses valeurs propres sont racines de tout polynôme annulateur, donc appartiennent à $\mathbb U_n$.`,
    [r`« Scindé à racines simples » est écrit`, r`On précise qu'on travaille sur $\mathbb C$`]),
  q(4, r`On suppose de plus $A^m = I_p$ avec $n \wedge m = 1$. Montrer que $A = I_p$, d'abord avec les valeurs propres, puis sans réduction.`,
    [r`Où sont les valeurs propres de $A$ ?`, r`Sans réduction : $A$ est inversible, et Bézout donne $nu + mv = 1$.`],
    r`**Avec les valeurs propres.** Elles sont dans $\mathbb U_n \cap \mathbb U_m = \mathbb U_1 = \{1\}$. Comme $A$ est diagonalisable et que sa seule valeur propre est $1$, elle est semblable à $I_p$, donc égale à $I_p$.

**Sans réduction.** $A$ est inversible, car $A \times A^{n-1} = I_p$. Soient $u, v \in \mathbb Z$ tels que $nu + mv = 1$. Alors $A = A^{nu + mv} = (A^n)^u(A^m)^v = I_p$.`,
    [r`« Diagonalisable » est utilisé pour passer de « seule valeur propre $1$ » à $A = I_p$`, r`$A$ est inversible : c'est dit avant d'écrire des puissances négatives`]),
  q(3, r`Pour $n \ge 2$, montrer que $\displaystyle\prod_{k=1}^{n-1}(1 - \omega_n^k) = n$.`,
    [r`Simplifie $\dfrac{X^n - 1}{X - 1}$ de deux façons.`],
    r`Dans la factorisation de la question 2, le facteur $X - 1$ correspond à $k = 0$. En divisant par ce facteur, on obtient
$$\prod_{k=1}^{n-1}(X - \omega_n^k) = \frac{X^n - 1}{X - 1} = 1 + X + \dots + X^{n-1}.$$
Les deux membres extrêmes sont des **polynômes** égaux : on peut les évaluer en $1$. Le membre de droite est une somme de $n$ termes égaux à $1$, donc il vaut $n$. Ainsi $\displaystyle\prod_{k=1}^{n-1}(1 - \omega_n^k) = n$.`,
    [r`On n'évalue pas une fraction en $1$ : on passe par l'égalité de polynômes`, C.concl])],
  r`Un même outil a servi partout : le théorème de **Bézout**. Il donne les générateurs du groupe, l'intersection $\mathbb U_n \cap \mathbb U_m$ et $A = I_p$. De plus, comme $X^n - 1$ est scindé à racines simples sur $\mathbb C$, toute matrice complexe d'ordre fini est diagonalisable.`),

probleme('racine-carree', 1, 85, ['quadratique-euclidien', 'reduction'], r`Racine carrée et décomposition polaire`, r`Théorème spectral, matrices symétriques positives`,
  r`On note $S_n^+$ l'ensemble des matrices $S \in M_n(\mathbb R)$ symétriques telles que $X^{\mathsf T}SX \ge 0$ pour toute colonne $X \in \mathbb R^n$, et $S_n^{++}$ celles qui vérifient $X^{\mathsf T}SX > 0$ pour toute colonne $X \neq 0$.`, [
  q(2, r`Soit $S$ symétrique réelle. Montrer que $S \in S_n^+$ si et seulement si toutes ses valeurs propres sont positives ou nulles.`,
    [r`Pour un sens, prends $X$ vecteur propre. Pour l'autre, utilise une base orthonormée de vecteurs propres.`],
    r`$\Rightarrow$ Supposons $S \in S_n^+$. Soit $\lambda$ une valeur propre de $S$ et $X \neq 0$ un vecteur propre associé. Alors $0 \le X^{\mathsf T}SX = \lambda\|X\|^2$ et $\|X\|^2 > 0$, donc $\lambda \ge 0$.

$\Leftarrow$ Supposons que toutes les valeurs propres de $S$ sont positives ou nulles. Comme $S$ est symétrique réelle, le théorème spectral donne une base orthonormée $(X_1, \dots, X_n)$ de $\mathbb R^n$ formée de vecteurs propres de $S$, associés à $\lambda_1, \dots, \lambda_n \ge 0$. Soit $X = \sum x_iX_i$ une colonne quelconque. Alors $SX = \sum\lambda_ix_iX_i$, et comme la base est orthonormée, $X^{\mathsf T}SX = \sum\lambda_ix_i^2 \ge 0$.`,
    [C.nom, C.recip]),
  q(3, r`Soit $M \in M_n(\mathbb R)$. Montrer que $M^{\mathsf T}M \in S_n^+$, et que $M^{\mathsf T}M \in S_n^{++}$ si et seulement si $M$ est inversible.`,
    [r`$X^{\mathsf T}M^{\mathsf T}MX = \|MX\|^2$.`],
    r`On a $(M^{\mathsf T}M)^{\mathsf T} = M^{\mathsf T}M$, donc cette matrice est symétrique. Pour toute colonne $X$, $X^{\mathsf T}M^{\mathsf T}MX = (MX)^{\mathsf T}(MX) = \|MX\|^2 \ge 0$. Donc $M^{\mathsf T}M \in S_n^+$.

Elle est dans $S_n^{++}$ si et seulement si $\|MX\|^2 > 0$ pour tout $X \neq 0$. Cela signifie que $MX \neq 0$ pour tout $X \neq 0$, c'est-à-dire que $\ker M = \{0\}$. Comme $M$ est carrée, cela équivaut à : $M$ est inversible.`,
    [r`La symétrie de $M^{\mathsf T}M$ est vérifiée`, r`Le calcul $\|MX\|^2$ apparaît`]),
  q(3, r`Soit $S \in S_n^+$. Montrer qu'il existe $R \in S_n^+$ telle que $R^2 = S$.`,
    [r`Diagonalise $S$ avec une matrice **orthogonale**, puis prends la racine de chaque valeur propre.`],
    r`D'après le théorème spectral, $S = PDP^{\mathsf T}$ avec $P$ orthogonale et $D = \mathrm{diag}(\lambda_1, \dots, \lambda_n)$, où $\lambda_i \ge 0$ d'après la question 1. Posons $\Delta = \mathrm{diag}(\sqrt{\lambda_1}, \dots, \sqrt{\lambda_n})$ et $R = P\Delta P^{\mathsf T}$.

La matrice $R$ est symétrique, car $R^{\mathsf T} = P\Delta^{\mathsf T}P^{\mathsf T} = R$. Comme $P^{\mathsf T} = P^{-1}$, $R$ est semblable à $\Delta$ : ses valeurs propres sont les $\sqrt{\lambda_i}$, qui sont positives. Donc $R \in S_n^+$ d'après la question 1. Enfin $R^2 = P\Delta P^{\mathsf T}P\Delta P^{\mathsf T} = P\Delta^2P^{\mathsf T} = S$.`,
    [r`$P$ est orthogonale, ce qui garantit que $R$ est symétrique`, r`On vérifie que $R$ est positive, pas seulement que $R^2 = S$`]),
  q(4, r`Montrer que cette matrice $R$ est unique. On la note $\sqrt S$.`,
    [r`Soit $R \in S_n^+$ avec $R^2 = S$. Compare $\ker(R - \mu I_n)$ et $\ker(S - \mu^2I_n)$.`, r`Si $\mu_1, \dots, \mu_k$ sont les valeurs propres distinctes de $R$, les $\mu_i^2$ sont distincts car $\mu_i \ge 0$. Compare les dimensions.`],
    r`Soit $R \in S_n^+$ telle que $R^2 = S$, et $\mu_1, \dots, \mu_k$ ses valeurs propres distinctes. Elles sont positives d'après la question 1, donc les $\mu_i^2$ sont **deux à deux distincts**. Si $RX = \mu_iX$, alors $SX = R^2X = \mu_i^2X$ : ainsi $\ker(R - \mu_iI_n) \subset \ker(S - \mu_i^2I_n)$.

La matrice $R$ est symétrique réelle, donc diagonalisable : la somme des dimensions des $\ker(R - \mu_iI_n)$ vaut $n$. Les $\ker(S - \mu_i^2I_n)$ sont en somme directe, car les $\mu_i^2$ sont distincts, donc la somme de leurs dimensions est au plus $n$. Comme chacun contient $\ker(R - \mu_iI_n)$, les dimensions sont égales deux à deux. Les inclusions sont donc des égalités, et $S$ n'a pas d'autre valeur propre que les $\mu_i^2$.

Ainsi, sur chaque sous-espace propre $\ker(S - \lambda I_n)$, $R$ agit comme la multiplication par $\sqrt\lambda$. Comme $\mathbb R^n$ est la somme de ces sous-espaces, $R$ est entièrement déterminée par $S$.`,
    [r`On utilise que les $\mu_i$ sont positifs pour que les carrés soient distincts`, r`L'égalité des noyaux est prouvée par les dimensions`, C.concl]),
  q(2, r`Calculer $\sqrt S$ pour $S = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$.`,
    [r`Deux vecteurs propres se voient sans calcul : essaie $(1, 1)$ et $(1, -1)$.`],
    r`Posons $U = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ et $V = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$. On calcule $SU = 9U$ et $SV = V$. La matrice $S$ est symétrique et ses valeurs propres $9$ et $1$ sont positives, donc $S \in S_2^+$. D'après la question 4, $R = \sqrt S$ vérifie $RU = 3U$ et $RV = V$.

La première colonne de $R$ est l'image de $\frac12(U + V)$, c'est-à-dire $\frac12(3U + V) = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$. La seconde est l'image de $\frac12(U - V)$, c'est-à-dire $\frac12(3U - V) = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$. Donc $\sqrt S = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$. On vérifie que son carré est bien $\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix} = S$.`,
    [r`Les deux valeurs propres sont trouvées`, r`Le résultat est vérifié par le calcul du carré`]),
  q(4, r`Soit $A \in GL_n(\mathbb R)$. Montrer qu'il existe un unique couple $(O, S)$ avec $O$ orthogonale et $S \in S_n^{++}$ tel que $A = OS$.`,
    [r`Analyse : si $A = OS$, que vaut $A^{\mathsf T}A$ ?`, r`Synthèse : pose $S = \sqrt{A^{\mathsf T}A}$ et $O = AS^{-1}$, puis calcule $O^{\mathsf T}O$.`],
    r`**Remarque préliminaire.** Le raisonnement de la question 1, avec des inégalités strictes, montre qu'une matrice symétrique réelle est dans $S_n^{++}$ si et seulement si toutes ses valeurs propres sont strictement positives. En particulier, une matrice de $S_n^{++}$ est inversible, car $0$ n'est pas valeur propre.

**Analyse (unicité).** Supposons $A = OS$ avec $O$ orthogonale et $S \in S_n^{++}$. Comme $S^{\mathsf T} = S$ et $O^{\mathsf T}O = I_n$, on a $A^{\mathsf T}A = S^{\mathsf T}O^{\mathsf T}OS = S^2$. Comme $S \in S_n^+$, la question 4 impose $S = \sqrt{A^{\mathsf T}A}$. La matrice $S$ est inversible, donc $O = AS^{-1}$ est aussi déterminée.

**Synthèse (existence).** $A$ est inversible, donc $A^{\mathsf T}A \in S_n^{++}$ d'après la question 2. Posons $S = \sqrt{A^{\mathsf T}A}$. Cette matrice est symétrique et ses valeurs propres sont les racines carrées de celles de $A^{\mathsf T}A$, qui sont strictement positives. Donc $S \in S_n^{++}$ et $S$ est inversible. Posons $O = AS^{-1}$. Comme $S^{-1}$ est symétrique,
$$O^{\mathsf T}O = S^{-1}A^{\mathsf T}AS^{-1} = S^{-1}S^2S^{-1} = I_n.$$
Donc $O$ est orthogonale et $A = OS$.`,
    [r`L'existence et l'unicité sont traitées séparément`, r`$S$ est inversible : c'est justifié avant d'écrire $S^{-1}$`, r`$O^{\mathsf T}O = I_n$ est vérifié`]),
  q(2, r`Avec ces notations, exprimer $\det S$ en fonction de $\det A$, et déterminer $(O, S)$ lorsque $A$ est elle-même orthogonale.`,
    [r`$\det O = \pm1$ et $\det S > 0$.`],
    r`On a $\det A = \det O\,\det S$. De plus $\det O = \pm1$, car $O^{\mathsf T}O = I_n$ donne $(\det O)^2 = 1$. Donc $|\det A| = |\det S|$. Comme $\det S > 0$ (produit de valeurs propres strictement positives), $\det S = |\det A|$.

Si $A$ est orthogonale, $A = A \times I_n$ avec $A$ orthogonale et $I_n \in S_n^{++}$. Par unicité, $O = A$ et $S = I_n$.`,
    [r`Le signe de $\det S$ est justifié`, r`L'unicité est invoquée pour conclure`])],
  r`Le **théorème spectral** est la clé : on diagonalise dans une base orthonormée, on agit sur les valeurs propres, puis on revient à la base de départ. Dans le schéma « analyse puis synthèse », l'analyse donne l'unicité et la synthèse donne l'existence. Tu peux retenir une analogie : la décomposition $A = OS$ d'une matrice inversible ressemble à l'écriture $z = e^{i\theta}\rho$ d'un nombre complexe non nul.`),

probleme('ordre-fini', 1, 85, ['groupes', 'reduction', 'arithmetique'], r`Matrices entières d'ordre fini`, r`Groupe $GL_2(\mathbb Z)$, valeurs propres, racines de l'unité`,
  r`On note $GL_2(\mathbb Z)$ l'ensemble des matrices de $M_2(\mathbb Z)$ inversibles dont l'inverse est aussi dans $M_2(\mathbb Z)$ ; c'est un groupe pour la multiplication. On cherche les ordres possibles de ses éléments d'ordre fini. Dans les questions 2 à 5, $A \in M_2(\mathbb Z)$ vérifie $A^m = I_2$ pour un certain $m \ge 1$.`, [
  q(3, r`Soit $M \in M_2(\mathbb Z)$. Montrer que $M \in GL_2(\mathbb Z)$ si et seulement si $\det M = \pm1$.`,
    [r`Dans un sens, prends le déterminant de $MM^{-1} = I_2$. Dans l'autre, écris la formule de l'inverse.`],
    r`$\Rightarrow$ Si $M$ et $M^{-1}$ sont à coefficients entiers, leurs déterminants sont des entiers, et $\det M \times \det M^{-1} = 1$. Donc $\det M \in \{-1, 1\}$.

$\Leftarrow$ Si $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ avec $\det M = \pm1$, alors $M$ est inversible et $M^{-1} = \dfrac1{\det M}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ est à coefficients entiers.`,
    [r`On dit que les déterminants sont des **entiers**`, C.recip]),
  q(3, r`Montrer que $A$ est diagonalisable dans $M_2(\mathbb C)$, que ses valeurs propres sont de module $1$, et que $\mathrm{tr}\,A \in \{-2, -1, 0, 1, 2\}$.`,
    [r`$X^m - 1$ annule $A$.`, r`La trace est un entier, et c'est la somme des deux valeurs propres.`],
    r`Le polynôme $X^m - 1$ annule $A$ et il est scindé à racines simples dans $\mathbb C$ : $A$ est diagonalisable dans $M_2(\mathbb C)$. Ses valeurs propres $\lambda, \mu$ sont des racines $m$-ièmes de l'unité, donc de module $1$.

La trace est la somme des valeurs propres : $\mathrm{tr}\,A = \lambda + \mu$, donc $|\mathrm{tr}\,A| \le |\lambda| + |\mu| = 2$. Comme $A$ est à coefficients entiers, $\mathrm{tr}\,A$ est un entier compris entre $-2$ et $2$.`,
    [r`« Scindé à racines simples » est écrit`, r`Le caractère entier de la trace est utilisé`]),
  q(3, r`On suppose $\det A = 1$ et $\mathrm{tr}\,A = \pm2$. Montrer que $A = I_2$ ou $A = -I_2$.`,
    [r`Quand a-t-on $\lambda + \mu = 2$ avec $|\lambda| = |\mu| = 1$ ? Regarde les parties réelles.`],
    r`Supposons $\mathrm{tr}\,A = 2$. Alors $\mathrm{Re}\,\lambda + \mathrm{Re}\,\mu = 2$, avec $\mathrm{Re}\,\lambda \le 1$ et $\mathrm{Re}\,\mu \le 1$. Donc $\mathrm{Re}\,\lambda = \mathrm{Re}\,\mu = 1$, et comme les modules valent $1$, $\lambda = \mu = 1$. La matrice $A$ est **diagonalisable** avec $1$ pour seule valeur propre, donc $A = I_2$.

Supposons $\mathrm{tr}\,A = -2$. La matrice $-A$ est à coefficients entiers, vérifie $(-A)^{2m} = I_2$, et a pour déterminant $1$ et pour trace $2$. On peut donc lui appliquer ce qui précède : $-A = I_2$, soit $A = -I_2$.`,
    [r`La diagonalisabilité est utilisée pour conclure $A = I_2$`, r`Le cas $-2$ est traité`]),
  q(4, r`On suppose $\det A = 1$ et $\mathrm{tr}\,A \in \{-1, 0, 1\}$. Déterminer l'ordre de $A$ dans chaque cas.`,
    [r`Écris $\chi_A = X^2 - (\mathrm{tr}\,A)X + 1$ et applique Cayley-Hamilton.`, r`$X^3 - 1 = (X - 1)(X^2 + X + 1)$ et $X^3 + 1 = (X + 1)(X^2 - X + 1)$.`],
    r`Comme $\det A = 1$, on a $\chi_A = X^2 - (\mathrm{tr}\,A)X + 1$. D'après le théorème de Cayley-Hamilton, $A^2 - (\mathrm{tr}\,A)A + I_2 = 0$.
- **Cas $\mathrm{tr}\,A = -1$.** On a $A^2 + A + I_2 = 0$, donc $A^3 - I_2 = (A - I_2)(A^2 + A + I_2) = 0$. L'ordre de $A$ divise $3$. Il ne vaut pas $1$, car $A \neq I_2$ (la trace de $I_2$ est $2$). L'ordre est donc $3$.
- **Cas $\mathrm{tr}\,A = 0$.** On a $A^2 = -I_2 \neq I_2$ et $A^4 = I_2$. L'ordre de $A$ divise $4$ mais ne divise pas $2$ : il vaut $4$.
- **Cas $\mathrm{tr}\,A = 1$.** On a $A^2 - A + I_2 = 0$, donc $A^3 + I_2 = (A + I_2)(A^2 - A + I_2) = 0$. Ainsi $A^3 = -I_2$ et $A^6 = I_2$, donc l'ordre de $A$ divise $6$. Il ne divise pas $3$, car $A^3 \neq I_2$. Il ne vaut pas $2$, car $A^2 = I_2$ donnerait $A = A^2 + I_2 = 2I_2$, dont la trace est $4$. L'ordre est donc $6$.`,
    [C.nom, r`On prouve que l'ordre est **exactement** $3$, $4$, $6$, pas seulement qu'il divise`]),
  q(3, r`On suppose $\det A = -1$. Montrer que $A^2 = I_2$.`,
    [r`$A$ est une matrice **réelle** : que peut-on dire de ses valeurs propres si elles ne sont pas réelles ?`],
    r`Le polynôme $\chi_A$ est à coefficients réels. Si ses racines $\lambda, \mu$ n'étaient pas réelles, elles seraient conjuguées, et $\det A = \lambda\overline\lambda = |\lambda|^2 = 1$ : c'est exclu. Donc $\lambda$ et $\mu$ sont réelles de module $1$, avec $\lambda\mu = -1$ : ce sont $1$ et $-1$.

Alors $\chi_A = (X - 1)(X + 1) = X^2 - 1$ et Cayley-Hamilton donne $A^2 = I_2$.`,
    [r`L'argument « racines conjuguées d'un polynôme réel » est écrit`, C.concl]),
  q(4, r`Conclure : quels sont les ordres possibles des éléments d'ordre fini de $GL_2(\mathbb Z)$ ? Donner un exemple pour chacun.`,
    [r`Rassemble les questions 3 à 5.`, r`Pour les exemples, cherche $\begin{pmatrix} 0 & -1 \\ 1 & t \end{pmatrix}$ : déterminant $1$, trace $t$.`],
    r`Soit $A \in GL_2(\mathbb Z)$ d'ordre fini. D'après la question 1, $\det A = \pm1$.
- Si $\det A = 1$, la question 2 donne $\mathrm{tr}\,A \in \{-2, -1, 0, 1, 2\}$. D'après la question 3, l'ordre est $1$ ou $2$ si la trace vaut $\pm2$. D'après la question 4, il est $3$, $4$ ou $6$ dans les autres cas.
- Si $\det A = -1$, alors $A^2 = I_2$ d'après la question 5, et $A \neq I_2$ car $\det I_2 = 1$. L'ordre est donc $2$.

Ainsi, l'ordre de $A$ est $1$, $2$, $3$, $4$ ou $6$.

Réciproquement, chacun de ces ordres est atteint par une matrice entière de déterminant $1$ :
- ordre $1$ : $I_2$ ; ordre $2$ : $-I_2$ ;
- ordre $3$ : $\begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$ (trace $-1$) ;
- ordre $4$ : $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ (trace $0$) ;
- ordre $6$ : $\begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}$ (trace $1$).

Pour les trois dernières, $\chi_A = X^2 - tX + 1$ avec $t \in \{-1, 0, 1\}$ : le calcul de la question 4, qui n'utilise que Cayley-Hamilton, montre qu'elles sont bien d'ordre fini, égal à $3$, $4$ et $6$.`,
    [r`Tous les cas sont récapitulés`, r`Un exemple explicite est donné pour chaque ordre`, C.recip])],
  r`Deux contraintes se rencontrent : les valeurs propres sont de **module 1** et la trace est un **entier**. Il ne reste que cinq valeurs possibles pour la trace. C'est aussi pour cette raison qu'un pavage **périodique** du plan ne peut pas avoir de symétrie de rotation d'ordre $5$ : dans une base bien choisie, la matrice d'une telle rotation serait à coefficients entiers.`),
];
