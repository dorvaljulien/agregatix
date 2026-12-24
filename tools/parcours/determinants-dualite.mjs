import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`Le déterminant dit en un nombre si une matrice est inversible. La dualité, elle, étudie les équations : une forme linéaire est une équation, un hyperplan est l'ensemble de ses solutions. Deux niveaux suffisent pour l'essentiel.`,

  niveau(r`Calculer et utiliser un déterminant`,
    r`Comprendre ce que mesure un déterminant, le calculer sans se noyer, et connaître celui de Vandermonde.`,
    etape(r`Ce que mesure un déterminant`, [
      p(r`En dimension $2$, le déterminant est l'aire signée du parallélogramme construit sur les colonnes. En dimension $3$, c'est le volume signé du parallélépipède. Il est nul exactement quand les colonnes sont liées, c'est-à-dire quand la figure est aplatie.`),
      labo('determinant'),
      thm(r`Ce qu'il faut savoir`, r`Pour $A, B \in M_n(K)$ :
- $A$ est inversible $\iff \det A \neq 0$ ;
- $\det(AB) = \det A\,\det B$ et $\det(A^{-1}) = \dfrac1{\det A}$ ;
- $\det(A^{\mathsf T}) = \det A$ : tout ce qui vaut pour les colonnes vaut pour les lignes ;
- $\det(kA) = k^n\det A$ ;
- deux matrices semblables ont le même déterminant.`),
      att(r`$\det(A + B) \neq \det A + \det B$ en général. Avec $A = I_2$ et $B = -I_2$, on a $\det(A + B) = 0$, mais $\det A + \det B = 2$.`),
    ], [
      qcm(r`$A \in M_3(\mathbb R)$ et $\det A = 5$. Que vaut $\det(2A)$ ?`, [r`$40$`, r`$10$`, r`$30$`, r`$20$`], r`Chacune des trois colonnes est multipliée par $2$, donc le déterminant est multiplié par $2^3$ : il vaut $8 \times 5 = 40$.`),
      vf(r`Si $A^2 = A$, alors $\det A \in \{0, 1\}$.`, true, r`En prenant les déterminants, $(\det A)^2 = \det A$, donc $\det A$ vaut $0$ ou $1$.`),
      vf(r`Si $A \in M_3(\mathbb R)$ est antisymétrique ($A^{\mathsf T} = -A$), alors $A$ n'est pas inversible.`, true, r`On a $\det A = \det(A^{\mathsf T}) = \det(-A) = (-1)^3\det A = -\det A$, donc $\det A = 0$. En dimension paire, le signe vaut $+1$ et l'argument ne donne plus rien.`),
    ]),
    etape(r`Calculer sans se noyer`, [
      thm(r`Opérations`, r`- $C_i \leftarrow C_i + kC_j$ ($j \neq i$) : le déterminant ne change pas.
- $C_i \leftrightarrow C_j$ : il change de signe.
- $C_i \leftarrow kC_i$ : il est multiplié par $k$.
- Si la matrice est triangulaire, son déterminant est le produit des coefficients diagonaux. Si elle est triangulaire par blocs, c'est le produit des déterminants des blocs diagonaux.`),
      met(r`La stratégie`, r`1. Regarde si la somme des coefficients est la même sur chaque ligne. Si oui, ajoute toutes les colonnes à la première : tu peux alors mettre ce nombre en facteur. 2. Fais apparaître des zéros par soustraction. 3. Seulement ensuite, développe selon la ligne ou la colonne la plus creuse.`),
      ex(r`Calculons $D = \begin{vmatrix} a & b & b \\ b & a & b \\ b & b & a \end{vmatrix}$. Chaque ligne a pour somme $a + 2b$. Avec $C_1 \leftarrow C_1 + C_2 + C_3$, on factorise : $D = (a + 2b)\begin{vmatrix} 1 & b & b \\ 1 & a & b \\ 1 & b & a \end{vmatrix}$. On effectue ensuite $L_2 \leftarrow L_2 - L_1$ et $L_3 \leftarrow L_3 - L_1$ : la matrice devient triangulaire, avec $1$, $a - b$ et $a - b$ sur la diagonale. Donc $D = (a + 2b)(a - b)^2$.`, r`Le grand classique`),
    ], [
      qcm(r`$\begin{vmatrix} 3 & 1 & 1 \\ 1 & 3 & 1 \\ 1 & 1 & 3 \end{vmatrix}$ vaut :`, [r`$20$`, r`$27$`, r`$16$`, r`$8$`], r`On applique la formule $(a + 2b)(a - b)^2$ avec $a = 3$ et $b = 1$, ce qui donne $5 \times 4 = 20$.`),
      vf(r`L'opération $C_1 \leftarrow 2C_1 + C_2$ ne change pas le déterminant.`, false, r`Elle le multiplie par $2$. Seul l'ajout d'un multiple d'une **autre** colonne à la colonne inchangée conserve le déterminant.`),
      qcm(r`$\begin{vmatrix} 2 & 5 & 7 \\ 0 & 3 & 1 \\ 0 & 1 & 1 \end{vmatrix}$ vaut :`, [r`$4$`, r`$6$`, r`$8$`, r`$2$`], r`La matrice est triangulaire par blocs, donc le déterminant vaut $2 \times (3 \times 1 - 1 \times 1) = 4$. Le leurre $6$ multiplie la diagonale, comme si la matrice était triangulaire.`),
    ]),
    etape(r`Le déterminant de Vandermonde`, [
      thm(r`Vandermonde`, r`$$\begin{vmatrix} 1 & x_1 & \cdots & x_1^{n-1} \\ \vdots & \vdots & & \vdots \\ 1 & x_n & \cdots & x_n^{n-1} \end{vmatrix} = \prod_{1 \le i < j \le n}(x_j - x_i).$$ Il est non nul si et seulement si les $x_i$ sont **deux à deux distincts**.`),
      p(r`Ce résultat est naturel. Dans les bases canoniques, cette matrice est celle de l'application $P \mapsto (P(x_1), \dots, P(x_n))$, définie sur les polynômes de degré au plus $n - 1$ et à valeurs dans $K^n$. Si les $x_i$ sont distincts, un polynôme non nul de degré au plus $n - 1$ ne peut pas s'annuler en $n$ points : l'application est injective, donc bijective puisque les deux espaces sont de dimension $n$.`),
      met(r`Quand y penser`, r`Dès que des **puissances** successives de scalaires distincts apparaissent en système : $\sum_ic_i\lambda_i^k = 0$ pour $k = 0, \dots, n - 1$ entraîne $c_i = 0$ pour tout $i$. On s'en sert pour montrer que des suites géométriques ou des exponentielles sont indépendantes.`),
    ], [
      qcm(r`$\begin{vmatrix} 1 & 1 & 1 \\ 1 & 2 & 4 \\ 1 & 3 & 9 \end{vmatrix}$ vaut :`, [r`$2$`, r`$6$`, r`$0$`, r`$1$`], r`C'est un déterminant de Vandermonde avec $1$, $2$ et $3$ : il vaut $(2 - 1)(3 - 1)(3 - 2) = 2$.`),
      vf(r`Si $a + b + c = 0$, $a + 2b + 3c = 0$ et $a + 4b + 9c = 0$, alors $a = b = c = 0$.`, true, r`C'est un système de Vandermonde pour les nombres distincts $1$, $2$, $3$ : son déterminant est non nul.`),
      vf(r`Si deux des $x_i$ sont égaux, le déterminant de Vandermonde est nul.`, true, r`La matrice a alors deux lignes égales. On le voit aussi sur la formule, où un facteur $x_j - x_i$ est nul.`),
    ]),
  ),

  niveau(r`Formes linéaires et hyperplans`,
    r`Voir un hyperplan comme une équation, compter les dimensions, et comprendre la base duale.`,
    etape(r`Une forme linéaire est une équation`, [
      def(r`Forme linéaire, espace dual`, r`Une **forme linéaire** sur $E$ est une application linéaire $\varphi : E \to K$. Leur ensemble est l'espace **dual** $E^*$. Si $\dim E = n$, alors $\dim E^* = n$.`),
      ex(r`- Sur $\mathbb R^3$ : $\varphi(x, y, z) = 2x - y + 5z$. Toutes les formes linéaires sont de ce type.
- Sur $\mathbb R[X]$ : $P \mapsto P(1)$, $P \mapsto P'(0)$, $P \mapsto \int_0^1P$.
- Sur $M_n(K)$ : la trace.`),
      def(r`Hyperplan`, r`Un **hyperplan** est le noyau d'une forme linéaire **non nulle**. En dimension $n$, ce sont exactement les sous-espaces de dimension $n - 1$. Une **seule** équation suffit donc à décrire un hyperplan.`),
      thm(r`Une seule équation, à un facteur près`, r`Deux formes linéaires non nulles ont le même noyau si et seulement si elles sont proportionnelles.`),
    ], [
      vf(r`Une forme linéaire non nulle est toujours surjective.`, true, r`Son image est un sous-espace non nul de $K$, qui est de dimension $1$ : c'est $K$ tout entier.`),
      qcm(r`La dimension de $\{M \in M_3(\mathbb R) \mid \mathrm{tr}\,M = 0\}$ est :`, [r`$8$`, r`$6$`, r`$9$`, r`$2$`], r`C'est le noyau de la trace, qui est une forme linéaire non nulle sur un espace de dimension $9$. C'est donc un hyperplan, de dimension $9 - 1 = 8$.`),
      vf(r`$\{P \in \mathbb R_4[X] \mid P(2) = 0\}$ est de dimension $4$.`, true, r`C'est le noyau de $P \mapsto P(2)$, qui est une forme linéaire non nulle sur un espace de dimension $5$. Sa dimension est donc $5 - 1 = 4$.`),
    ]),
    etape(r`Intersections d'hyperplans`, [
      p(r`Un système de $p$ équations linéaires décrit une intersection de $p$ hyperplans. Chaque nouvelle équation fait perdre **au plus** une dimension : exactement une si elle est indépendante des précédentes.`),
      thm(r`Compter les dimensions`, r`En dimension $n$, soient $\varphi_1, \dots, \varphi_p \in E^*$ de rang $r$. Alors $\displaystyle\dim\bigcap_{i=1}^p\ker\varphi_i = n - r$. Réciproquement, tout sous-espace de dimension $n - r$ est l'intersection de $r$ hyperplans bien choisis.`),
      thm(r`Dépendance`, r`$\varphi$ est combinaison linéaire de $\varphi_1, \dots, \varphi_p$ si et seulement si $\displaystyle\bigcap_{i=1}^p\ker\varphi_i \subset \ker\varphi$.`),
      met(r`Trouver les équations d'un sous-espace`, r`Pour $F = \mathrm{Vect}(v_1, \dots, v_k)$ dans $\mathbb R^n$, cherche les coefficients $(a_1, \dots, a_n)$ tels que chaque $v_i$ vérifie l'équation $a_1x_1 + \dots + a_nx_n = 0$. C'est un système linéaire d'inconnues $a_1, \dots, a_n$. Tu dois trouver $n - \dim F$ équations indépendantes.`),
    ], [
      qcm(r`Dans $\mathbb R^5$, l'intersection de deux hyperplans distincts est de dimension :`, [r`$3$`, r`$4$`, r`$2$`, r`$3$ ou $4$ selon le cas`], r`Comme les hyperplans sont distincts, les deux formes ne sont pas proportionnelles. Elles sont donc de rang $2$, et l'intersection est de dimension $5 - 2 = 3$.`),
      vf(r`Trois hyperplans de $\mathbb R^3$ se coupent toujours seulement en $\{0\}$.`, false, r`C'est vrai seulement si les trois formes sont indépendantes. Les plans $x = 0$, $y = 0$ et $x + y = 0$ contiennent tous l'axe des $z$.`),
      qcm(r`Combien faut-il d'équations indépendantes pour décrire une droite de $\mathbb R^4$ ?`, [r`$3$`, r`$1$`, r`$2$`, r`$4$`], r`Il faut $n - \dim F$ équations, soit $4 - 1 = 3$.`),
    ]),
    etape(r`La base duale`, [
      p(r`Quand tu lis la deuxième coordonnée d'un vecteur, tu appliques une forme linéaire. Les formes « $i$-ième coordonnée » constituent la base duale.`),
      def(r`Base duale`, r`Soit $(e_1, \dots, e_n)$ une base de $E$. La base duale $(e_1^*, \dots, e_n^*)$ est définie par $e_i^*(e_j) = 1$ si $i = j$ et $0$ sinon. Pour tout $x \in E$ et tout $\varphi \in E^*$ :
$$x = \sum_ie_i^*(x)\,e_i, \qquad \varphi = \sum_i\varphi(e_i)\,e_i^*.$$`),
      ex(r`Sur $\mathbb R_n[X]$, avec $x_0, \dots, x_n$ distincts, les évaluations $\varphi_i : P \mapsto P(x_i)$ forment une base du dual. Elle est duale de la base de **Lagrange** $(L_0, \dots, L_n)$, car $L_j(x_i) = 1$ si $i = j$ et $0$ sinon.`, r`L'exemple qui tombe`),
      ex(r`Toujours sur $\mathbb R_n[X]$, la base duale de $\big(1, (X - a), \dots, (X - a)^n\big)$ est formée des $P \mapsto \dfrac{P^{(k)}(a)}{k!}$ : c'est la formule de Taylor.`),
    ], [
      qcm(r`Dans $\mathbb R^2$ avec la base $e_1 = (1, 0)$, $e_2 = (1, 1)$, que vaut $e_1^*(x, y)$ ?`, [r`$x - y$`, r`$x$`, r`$x + y$`, r`$y$`], r`On décompose $(x, y) = (x - y)e_1 + y\,e_2$, et $e_1^*(x, y)$ est le coefficient de $e_1$. Le leurre $x$ oublie que $e_1^*$ dépend de **toute** la base, pas seulement de $e_1$.`),
      vf(r`Il existe des réels $a_0, a_1, a_2$ tels que $\displaystyle\int_0^1P = a_0P(0) + a_1P\!\left(\tfrac12\right) + a_2P(1)$ pour tout $P \in \mathbb R_2[X]$.`, true, r`Les trois évaluations en des points distincts forment une base du dual, et l'intégrale est une forme linéaire : elle s'écrit dans cette base. On obtient la formule de Simpson $\left(\frac16, \frac46, \frac16\right)$.`),
      vf(r`Soit $L_0 \in \mathbb R_2[X]$ le polynôme de Lagrange qui vaut $1$ en $0$, et $0$ en $\frac12$ et en $1$. Si $\displaystyle\int_0^1P = a_0P(0) + a_1P\!\left(\tfrac12\right) + a_2P(1)$ pour tout $P \in \mathbb R_2[X]$, alors $a_0 = \displaystyle\int_0^1L_0$.`, true, r`On applique la formule à $P = L_0$. Comme $L_0$ vaut $1$ en $0$ et $0$ aux deux autres points, il ne reste que $a_0$ à droite.`),
    ]),
  ),
);
