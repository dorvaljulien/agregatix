import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`Réduire un endomorphisme, c'est trouver une base dans laquelle sa matrice est la plus simple possible : diagonale si on peut, triangulaire sinon. Avec les espaces vectoriels, c'est le chapitre le plus présent aux écrits : presque chaque sujet d'algèbre contient un « montrer que $A$ est diagonalisable » ou un « calculer $A^n$ ». On repart de la définition d'une valeur propre.`,

  niveau(r`Valeurs propres et vecteurs propres`,
    r`Savoir ce qu'est un vecteur propre, le reconnaître sur un dessin ou une matrice simple, et trouver les valeurs propres d'une petite matrice.`,

    etape(r`L'idée : des directions qui ne tournent pas`, [
      p(r`Une application linéaire $u$ envoie en général un vecteur sur un vecteur qui pointe dans une autre direction. Mais certaines directions sont privilégiées : un vecteur pris dans l'une d'elles est seulement étiré, rétréci ou retourné. Il reste sur sa droite. Ce sont les vecteurs propres, et le facteur d'étirement est la valeur propre.`),
      labo('vecteurs-propres'),
      def(r`Vecteur propre, valeur propre`, r`Soit $E$ un espace vectoriel sur $K$ ($\mathbb R$ ou $\mathbb C$) et $u$ un endomorphisme de $E$, c'est-à-dire une application linéaire de $E$ dans $E$. Un vecteur $x$ est un **vecteur propre** de $u$ si $x \neq 0$ et s'il existe un scalaire $\lambda$ tel que $u(x) = \lambda x$. On dit alors que $\lambda$ est une **valeur propre** de $u$, et que $x$ est un vecteur propre associé à $\lambda$.

Pour une matrice $A \in M_n(K)$, c'est la même définition avec une colonne $X$ non nulle telle que $AX = \lambda X$.`),
      att(r`La condition $x \neq 0$ est essentielle : on a toujours $u(0) = \lambda \cdot 0$, quel que soit $\lambda$, donc sans elle tout scalaire serait valeur propre. En revanche, la valeur propre $\lambda = 0$ est permise : elle signifie qu'il existe $x \neq 0$ avec $u(x) = 0$, autrement dit que $u$ n'est pas injective.`),
      ex(r`Trois transformations du plan :
- la projection orthogonale $p$ sur l'axe des abscisses : un vecteur de l'axe ne bouge pas ($p(x) = x$, valeur propre $1$), un vecteur vertical est écrasé sur $0$ (valeur propre $0$) ;
- la symétrie $s$ par rapport à l'axe des abscisses : l'axe est fixé (valeur propre $1$), un vecteur vertical est retourné ($s(x) = -x$, valeur propre $-1$) ;
- la rotation d'angle $\frac\pi2$ : aucun vecteur non nul ne reste sur sa droite. Elle n'a **aucune valeur propre réelle**.`),
    ], [
      vf(r`Pour l'homothétie $u = 3\,\mathrm{id}_E$, tout vecteur non nul est un vecteur propre.`, true,
        r`On a $u(x) = 3x$ pour tout $x$ : tout vecteur non nul est propre, associé à l'unique valeur propre $3$.`),
      qcm(r`Soit $A = \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$ et $X = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. Que peut-on dire de $X$ ?`,
        [r`C'est un vecteur propre, associé à $5$`, r`C'est un vecteur propre, associé à $2$`, r`C'est un vecteur propre, associé à $1$`, r`Ce n'est pas un vecteur propre`],
        r`$AX$ est la deuxième colonne de $A$, soit $\begin{pmatrix} 0 \\ 5 \end{pmatrix} = 5X$.`),
      vf(r`$0$ peut être une valeur propre.`, true,
        r`$0$ est valeur propre si et seulement s'il existe $x \neq 0$ avec $u(x) = 0$, c'est-à-dire si $u$ n'est pas injective. C'est le **vecteur** nul qui est interdit, pas la **valeur propre** nulle.`),
    ]),

    etape(r`Trouver les valeurs propres`, [
      p(r`Comment trouver les $\lambda$ ? On réécrit $u(x) = \lambda x$ sous la forme $(u - \lambda\,\mathrm{id})(x) = 0$. Dire que $\lambda$ est valeur propre, c'est dire que cette équation a une solution non nulle, donc que $u - \lambda\,\mathrm{id}$ n'est pas injective. En dimension finie, cela se teste avec un déterminant.`),
      thm(r`Caractérisation`, r`Pour $A \in M_n(K)$ et $\lambda \in K$, les propriétés suivantes sont équivalentes :
- $\lambda$ est valeur propre de $A$ ;
- $\ker(A - \lambda I_n) \neq \{0\}$ ;
- $A - \lambda I_n$ n'est pas inversible ;
- $\det(A - \lambda I_n) = 0$.

L'ensemble des valeurs propres de $A$ s'appelle son **spectre**, noté $\mathrm{Sp}(A)$.`),
      p(r`La dernière condition donne une méthode : on cherche les $\lambda$ qui annulent $\det(A - \lambda I_n)$. Pour une matrice $2 \times 2$, cela donne une équation du second degré.`),
      ex(r`Pour $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$, on a $\det(A - \lambda I_2) = (1 - \lambda)^2 - 4$. Il s'annule quand $1 - \lambda = \pm 2$, soit $\lambda = -1$ ou $\lambda = 3$. Donc $\mathrm{Sp}(A) = \{-1, 3\}$.`),
      met(r`Lecture directe sur une matrice triangulaire`, r`Si $A$ est triangulaire, $A - \lambda I_n$ l'est aussi, et son déterminant est le produit des termes diagonaux : $(a_{11} - \lambda)\cdots(a_{nn} - \lambda)$. Les valeurs propres d'une matrice triangulaire sont donc **ses coefficients diagonaux**, et il n'y a rien à calculer.`),
    ], [
      qcm(r`Les valeurs propres de $\begin{pmatrix} 4 & 7 \\ 0 & -1 \end{pmatrix}$ sont :`,
        [r`$4$ et $-1$`, r`$4$ et $7$`, r`$7$ et $-1$`, r`$3$ et $0$`],
        r`La matrice est triangulaire : ses valeurs propres sont ses coefficients diagonaux. Le $7$ hors de la diagonale ne joue aucun rôle.`),
      vf(r`Si $A$ n'est pas inversible, alors $0$ est valeur propre de $A$.`, true,
        r`La matrice $A - 0 \cdot I_n = A$ n'est pas inversible : c'est exactement la caractérisation précédente avec $\lambda = 0$.`),
      qcm(r`Les valeurs propres de $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ sont :`,
        [r`$1$ et $-1$`, r`$0$ seulement`, r`$0$ et $1$`, r`il n'y en a pas`],
        r`On a $\det(A - \lambda I_2) = \lambda^2 - 1$, qui s'annule pour $\lambda = \pm 1$. Géométriquement, $A$ échange les deux coordonnées : c'est une symétrie, qui fixe $(1, 1)$ et retourne $(1, -1)$.`),
    ]),

    etape(r`Sous-espaces propres`, [
      p(r`Une fois une valeur propre $\lambda$ trouvée, on cherche tous ses vecteurs propres : ce sont les solutions non nulles du système $(A - \lambda I_n)X = 0$. On les regroupe, avec le vecteur nul, dans un sous-espace.`),
      def(r`Sous-espace propre`, r`Pour une valeur propre $\lambda$ de $u$, le **sous-espace propre** associé est $E_\lambda(u) = \ker(u - \lambda\,\mathrm{id}_E)$. C'est un sous-espace vectoriel (c'est un noyau) ; il contient $0$ et tous les vecteurs propres associés à $\lambda$. Sa dimension vaut au moins $1$.`),
      ex(r`Pour $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ et $\lambda = 3$ : $A - 3I_2 = \begin{pmatrix} -2 & 2 \\ 2 & -2 \end{pmatrix}$, dont le noyau est la droite d'équation $x = y$. Donc $E_3 = \mathrm{Vect}\begin{pmatrix} 1 \\ 1 \end{pmatrix}$. De même, $E_{-1}$ est la droite $x + y = 0$, soit $E_{-1} = \mathrm{Vect}\begin{pmatrix} 1 \\ -1 \end{pmatrix}$.`),
      met(r`Raccourci par le rang`, r`D'après le théorème du rang, $\dim E_\lambda = n - \mathrm{rg}(A - \lambda I_n)$. Souvent le rang se voit à l'œil : colonnes proportionnelles, colonne nulle, lignes égales.`),
      thm(r`Valeurs propres distinctes`, r`Des vecteurs propres associés à des valeurs propres **deux à deux distinctes** forment une famille libre. En dimension $n$, il y a donc au plus $n$ valeurs propres distinctes.`),
    ], [
      qcm(r`Soit $A = \begin{pmatrix} 2 & 2 & 2 \\ 2 & 2 & 2 \\ 2 & 2 & 2 \end{pmatrix}$. La dimension de $E_0 = \ker A$ est :`,
        [r`$2$`, r`$1$`, r`$0$`, r`$3$`],
        r`Les trois colonnes sont égales et non nulles, donc $\mathrm{rg}\,A = 1$. D'après le théorème du rang, $\dim \ker A = 3 - 1 = 2$.`),
      vf(r`Une matrice de $M_3(\mathbb R)$ peut avoir $4$ valeurs propres distinctes.`, false,
        r`Quatre vecteurs propres associés à quatre valeurs propres distinctes formeraient une famille libre de $4$ vecteurs dans $\mathbb R^3$, ce qui est impossible.`),
      vf(r`Si $x$ et $y$ sont deux vecteurs propres de $u$, alors $x + y$ est un vecteur propre de $u$.`, false,
        r`C'est vrai seulement s'ils sont associés à la même valeur propre (et si $x + y \neq 0$). Avec $A = \mathrm{diag}(1, 2)$, $e_1$ et $e_2$ sont propres, mais $A(e_1 + e_2) = e_1 + 2e_2$ n'est pas colinéaire à $e_1 + e_2$.`),
    ]),
  ),

  niveau(r`Le polynôme caractéristique`,
    r`Savoir calculer le polynôme caractéristique, y lire la trace, le déterminant et les multiplicités, et connaître l'encadrement $1 \le \dim E_\lambda \le m(\lambda)$.`,

    etape(r`Définition et calcul rapide`, [
      p(r`Au niveau précédent, on a cherché les $\lambda$ qui annulent $\det(A - \lambda I_n)$. En développant ce déterminant, on obtient un polynôme en $\lambda$ : c'est lui qu'on étudie maintenant.`),
      def(r`Polynôme caractéristique`, r`Pour $A \in M_n(K)$, on pose $\chi_A(X) = \det(XI_n - A)$. C'est un polynôme **unitaire** (coefficient dominant $1$) de degré $n$. Ses racines dans $K$ sont exactement les valeurs propres de $A$.`),
      att(r`Certains livres utilisent $\det(A - XI_n)$, qui vaut $(-1)^n\chi_A$. Les racines sont les mêmes, seul le signe change. Le programme utilise $\det(XI_n - A)$, qui est unitaire.`),
      thm(r`Le cas $2 \times 2$, à connaître par cœur`, r`Pour $A \in M_2(K)$, on a $\chi_A = X^2 - \mathrm{tr}(A)\,X + \det A$. Les deux valeurs propres (dans $\mathbb C$) ont donc pour somme la trace et pour produit le déterminant.`),
      ex(r`Pour $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$, on a $\mathrm{tr}\,A = 2$ et $\det A = -3$, donc $\chi_A = X^2 - 2X - 3 = (X - 3)(X + 1)$. On retrouve $\mathrm{Sp}(A) = \{-1, 3\}$ sans développer de déterminant.`),
      thm(r`Invariance par changement de base`, r`Deux matrices semblables ($B = P^{-1}AP$) ont le même polynôme caractéristique, donc les mêmes valeurs propres, la même trace et le même déterminant. On peut donc parler du polynôme caractéristique $\chi_u$ d'un endomorphisme en dimension finie : c'est celui de sa matrice dans n'importe quelle base.`),
    ], [
      qcm(r`Pour $A = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$, le polynôme $\chi_A$ vaut :`,
        [r`$X^2 - 5X + 4$`, r`$X^2 + 5X + 4$`, r`$X^2 - 5X + 6$`, r`$X^2 - 4X + 5$`],
        r`On a $\mathrm{tr}\,A = 5$ et $\det A = 6 - 2 = 4$, donc $\chi_A = X^2 - 5X + 4$. Les valeurs propres sont $1$ et $4$. Le leurre $X^2 - 5X + 6$ oublie les coefficients hors diagonale dans le déterminant.`),
      qcm(r`$A \in M_2(\mathbb R)$ a pour trace $0$ et pour déterminant $-4$. Ses valeurs propres sont :`,
        [r`$2$ et $-2$`, r`$4$ et $-4$`, r`$2i$ et $-2i$`, r`$0$ et $-4$`],
        r`On a $\chi_A = X^2 - 4 = (X - 2)(X + 2)$. Les racines $2$ et $-2$ ont bien pour somme $0$ et pour produit $-4$.`),
      vf(r`Deux matrices de $M_2(\mathbb R)$ qui ont la même trace et le même déterminant sont semblables.`, false,
        r`Elles ont le même polynôme caractéristique, mais cela ne suffit pas. $I_2$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ ont toutes deux trace $2$ et déterminant $1$, mais la seule matrice semblable à $I_2$ est $P^{-1}I_2P = I_2$.`),
    ]),

    etape(r`Multiplicité et dimension des sous-espaces propres`, [
      p(r`Une valeur propre peut être racine simple ou multiple de $\chi_A$. Cette multiplicité dit « combien de fois » elle compte dans le polynôme. Mais le nombre de vecteurs propres indépendants qu'elle fournit est mesuré par une autre grandeur : la dimension du sous-espace propre. Les deux ne coïncident pas toujours, et c'est tout l'enjeu de la diagonalisation.`),
      def(r`Multiplicité`, r`La **multiplicité** $m(\lambda)$ d'une valeur propre $\lambda$ est sa multiplicité comme racine de $\chi_A$ : le plus grand entier $m$ tel que $(X - \lambda)^m$ divise $\chi_A$.`),
      thm(r`Encadrement fondamental`, r`Pour toute valeur propre $\lambda$ : $$1 \le \dim E_\lambda \le m(\lambda).$$ En particulier, une valeur propre **simple** ($m = 1$) a toujours un sous-espace propre de dimension exactement $1$.`),
      ex(r`$J = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ est triangulaire : $\chi_J = (X - 2)^2$, donc $2$ est valeur propre double, $m(2) = 2$. Mais $J - 2I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ est de rang $1$, donc $\dim E_2 = 1 < 2$. Il « manque » un vecteur propre : on verra que $J$ n'est pas diagonalisable.`, r`Le contre-exemple à retenir`),
    ], [
      qcm(r`Pour $A = \begin{pmatrix} 5 & 0 & 0 \\ 0 & 5 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, que valent $m(5)$ et $\dim E_5$ ?`,
        [r`$m(5) = 2$ et $\dim E_5 = 2$`, r`$m(5) = 2$ et $\dim E_5 = 1$`, r`$m(5) = 1$ et $\dim E_5 = 1$`, r`$m(5) = 2$ et $\dim E_5 = 3$`],
        r`On a $\chi_A = (X - 5)^2(X - 1)$, donc $m(5) = 2$. Et $A - 5I_3 = \mathrm{diag}(0, 0, -4)$ est de rang $1$, donc $\dim E_5 = 3 - 1 = 2$.`),
      vf(r`Si $\lambda$ est une valeur propre simple de $A$, alors $\dim E_\lambda = 1$.`, true,
        r`L'encadrement $1 \le \dim E_\lambda \le m(\lambda) = 1$ ne laisse pas le choix.`),
      qcm(r`$A \in M_4(\mathbb R)$ vérifie $\chi_A = (X - 1)^3(X + 2)$. Quelles valeurs peut prendre $\dim E_1$ ?`,
        [r`$1$, $2$ ou $3$`, r`$3$ seulement`, r`$0$, $1$, $2$ ou $3$`, r`$1$ seulement`],
        r`On sait que $1 \le \dim E_1 \le m(1) = 3$, et les trois cas se produisent. La dimension n'est jamais $0$, car une valeur propre a toujours au moins un vecteur propre.`),
    ]),

    etape(r`Trace, déterminant et valeurs propres`, [
      p(r`On dit que $\chi_A$ est **scindé** s'il s'écrit comme produit de facteurs de degré $1$ : $\chi_A = (X - \lambda_1)\cdots(X - \lambda_n)$, où chaque valeur propre est répétée autant de fois que sa multiplicité. Sur $\mathbb C$, c'est toujours le cas (théorème de d'Alembert-Gauss) ; pour une matrice réelle, on peut donc toujours raisonner dans $\mathbb C$.`),
      thm(r`Trace et déterminant`, r`Si $\chi_A$ est scindé, de valeurs propres $\lambda_1, \dots, \lambda_n$ répétées selon leur multiplicité : $$\mathrm{tr}\,A = \lambda_1 + \dots + \lambda_n, \qquad \det A = \lambda_1 \cdots \lambda_n.$$`),
      thm(r`Valeurs propres d'un polynôme en $A$`, r`Si $AX = \lambda X$, alors $A^2X = A(\lambda X) = \lambda^2X$, et plus généralement $P(A)X = P(\lambda)X$ pour tout polynôme $P$. Donc si $\lambda$ est valeur propre de $A$, alors $P(\lambda)$ est valeur propre de $P(A)$. Quand $\chi_A$ est scindé, les valeurs propres de $P(A)$, comptées avec multiplicité, sont exactement les $P(\lambda_i)$.`),
      ex(r`Si $A \in M_3(\mathbb R)$ a pour valeurs propres $1$, $2$ et $3$, alors $\mathrm{tr}\,A = 6$, $\det A = 6$, et $A^2 + A$ a pour valeurs propres $2$, $6$ et $12$.`),
    ], [
      qcm(r`$A \in M_3(\mathbb R)$ a pour valeurs propres $2$ (double) et $-1$ (simple). Que vaut $\det A$ ?`,
        [r`$-4$`, r`$-2$`, r`$4$`, r`$3$`],
        r`Le déterminant est le produit des valeurs propres comptées avec multiplicité : $\det A = 2 \times 2 \times (-1) = -4$. Le leurre $-2$ oublie de compter $2$ deux fois.`),
      qcm(r`$A \in M_3(\mathbb R)$ a pour valeurs propres $2$ (double) et $-1$ (simple). Que vaut $\mathrm{tr}(A^2)$ ?`,
        [r`$9$`, r`$5$`, r`$3$`, r`$1$`],
        r`Les valeurs propres de $A^2$ sont $4$, $4$ et $1$ : leur somme vaut $9$. Le leurre $5$ oublie la multiplicité.`),
      vf(r`Une matrice de $M_3(\mathbb R)$ de trace nulle a forcément $0$ pour valeur propre.`, false,
        r`$\mathrm{diag}(1, 1, -2)$ est de trace nulle et n'a pas $0$ pour valeur propre. C'est un **déterminant** nul qui force la valeur propre $0$.`),
    ]),
  ),

  niveau(r`Diagonaliser`,
    r`Savoir ce que veut dire « diagonalisable », appliquer les critères usuels, et s'en servir pour calculer $A^k$.`,

    etape(r`Ce que diagonaliser veut dire`, [
      p(r`Une matrice diagonale est la plus simple qui soit : elle multiplie chaque coordonnée par un nombre, indépendamment des autres. Diagonaliser $u$, c'est trouver une base dans laquelle $u$ agit ainsi. Or « $u(e_i) = \lambda_i e_i$ » dit exactement que $e_i$ est un vecteur propre. Une base qui diagonalise $u$ est donc une **base de vecteurs propres**.`),
      def(r`Diagonalisable`, r`Un endomorphisme $u$ d'un espace $E$ de dimension finie est **diagonalisable** s'il existe une base de $E$ formée de vecteurs propres de $u$. Une matrice $A \in M_n(K)$ est diagonalisable s'il existe $P$ inversible et $D$ diagonale telles que $A = PDP^{-1}$.`),
      p(r`Voici le lien entre les deux définitions : les colonnes de $P$ sont des vecteurs propres, et les coefficients diagonaux de $D$ sont les valeurs propres correspondantes, **dans le même ordre**.`),
      ex(r`Pour $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ : $\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ est associé à $3$ et $\begin{pmatrix} 1 \\ -1 \end{pmatrix}$ à $-1$. Avec $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ et $D = \begin{pmatrix} 3 & 0 \\ 0 & -1 \end{pmatrix}$, on a $A = PDP^{-1}$.`),
      att(r`Toutes les matrices ne sont pas diagonalisables. La rotation d'angle $\frac\pi2$ n'a aucun vecteur propre réel. La matrice $J = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ en a, mais pas assez : tous ses vecteurs propres sont sur une même droite, donc ils ne forment pas une base du plan.`),
    ], [
      vf(r`Une matrice diagonale est diagonalisable.`, true, r`Si $A$ est diagonale, on prend $P = I_n$ et $D = A$.`),
      qcm(r`On sait que $A = PDP^{-1}$ avec $D = \mathrm{diag}(4, 7)$. Que représente la deuxième colonne de $P$ ?`,
        [r`Un vecteur propre de $A$ associé à $7$`, r`Un vecteur propre de $A$ associé à $4$`, r`La deuxième colonne de $A$, divisée par $7$`, r`Un vecteur du noyau de $A$`],
        r`L'égalité $A = PDP^{-1}$ s'écrit $AP = PD$. La deuxième colonne de $AP$ est $A$ fois la deuxième colonne de $P$, et celle de $PD$ est $7$ fois la deuxième colonne de $P$.`),
      vf(r`Si $A$ est diagonalisable et n'a qu'une seule valeur propre $\lambda$, alors $A = \lambda I_n$.`, true,
        r`Tous les coefficients diagonaux de $D$ valent alors $\lambda$, donc $D = \lambda I_n$ et $A = P(\lambda I_n)P^{-1} = \lambda I_n$. C'est pour cela que $J = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$, de seule valeur propre $2$ mais différente de $2I_2$, ne peut pas être diagonalisable.`),
    ]),

    etape(r`Les critères`, [
      p(r`Pour diagonaliser, il faut trouver $n$ vecteurs propres indépendants. Chaque valeur propre $\lambda$ en fournit au plus $\dim E_\lambda$, et des vecteurs pris dans des sous-espaces propres différents restent indépendants. Il suffit donc d'additionner les dimensions des sous-espaces propres et de comparer le total à $n$.`),
      thm(r`Critère de diagonalisabilité`, r`$u$ est diagonalisable si et seulement si la somme des dimensions de ses sous-espaces propres vaut $n = \dim E$.

De façon équivalente : $\chi_u$ est scindé **et** $\dim E_\lambda = m(\lambda)$ pour chaque valeur propre $\lambda$.`),
      thm(r`Condition suffisante`, r`Si $A \in M_n(K)$ a $n$ valeurs propres **distinctes**, elle est diagonalisable : chaque sous-espace propre est une droite, et il y en a $n$.`),
      att(r`La réciproque est fausse : $I_n$ est diagonale avec une seule valeur propre. Une valeur propre multiple ne permet pas de conclure à elle seule : il faut calculer $\dim E_\lambda$.`),
      met(r`En pratique`, r`- On calcule $\chi_A$ et ses racines. Si $\chi_A$ n'est pas scindé sur $K$, alors $A$ n'est pas diagonalisable sur $K$.
- Les valeurs propres simples ne demandent aucune vérification : chacune donne une droite.
- Pour chaque valeur propre multiple, on vérifie que $n - \mathrm{rg}(A - \lambda I_n) = m(\lambda)$.`),
    ], [
      qcm(r`La matrice $\begin{pmatrix} 1 & 5 & 8 \\ 0 & 2 & 9 \\ 0 & 0 & 3 \end{pmatrix}$ :`,
        [r`est diagonalisable, car elle a trois valeurs propres distinctes`, r`n'est pas diagonalisable, car elle est triangulaire sans être diagonale`, r`n'est diagonalisable que sur $\mathbb C$`, r`ne peut pas être étudiée sans calculer ses sous-espaces propres`],
        r`La matrice est triangulaire, donc ses valeurs propres sont $1$, $2$ et $3$. Elles sont distinctes, et la condition suffisante s'applique, quels que soient les coefficients au-dessus de la diagonale.`),
      qcm(r`La matrice $\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$ :`,
        [r`n'est pas diagonalisable`, r`est diagonalisable, car $\chi_A$ est scindé`, r`est diagonalisable, car elle est triangulaire`, r`est diagonalisable sur $\mathbb C$ seulement`],
        r`$3$ est valeur propre double, mais $A - 3I_2$ est de rang $1$, donc $\dim E_3 = 2 - 1 = 1 < 2$. Passer à $\mathbb C$ ne change pas ce rang.`),
      vf(r`La matrice $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ est diagonalisable dans $M_2(\mathbb C)$.`, true,
        r`Le polynôme $\chi_A = X^2 + 1$ a deux racines distinctes, $i$ et $-i$, dans $\mathbb C$. La matrice n'est pas diagonalisable sur $\mathbb R$ (pas de valeur propre réelle), mais elle l'est sur $\mathbb C$.`),
      qcm(r`$A \in M_3(\mathbb R)$ vérifie $\chi_A = (X - 1)^2(X - 4)$ et $\mathrm{rg}(A - I_3) = 1$. Alors :`,
        [r`$A$ est diagonalisable`, r`$A$ n'est pas diagonalisable`, r`on ne peut pas conclure`, r`$A = I_3$`],
        r`D'après le théorème du rang, $\dim E_1 = 3 - 1 = 2 = m(1)$, et $4$ est valeur propre simple. Le critère est rempli.`),
    ]),

    etape(r`À quoi ça sert : les puissances`, [
      p(r`Aux écrits, diagonaliser sert surtout à calculer $A^k$, à étudier une suite récurrente linéaire ou à résoudre un système différentiel. Tout repose sur une identité très simple.`),
      labo('puissances'),
      thm(r`Puissances d'une matrice diagonalisable`, r`Si $A = PDP^{-1}$, alors $A^k = PD^kP^{-1}$ pour tout $k \in \mathbb N$, et $D^k$ s'obtient en élevant chaque coefficient diagonal à la puissance $k$.`),
      p(r`Voici pourquoi. On a $A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}$, car le $P^{-1}P$ du milieu vaut $I_n$. Par récurrence, cela marche pour tout $k$.`),
      ex(r`Avec $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$, on obtient $A^k = P\begin{pmatrix} 3^k & 0 \\ 0 & (-1)^k \end{pmatrix}P^{-1}$. Sans aucun calcul de plus, on sait déjà que $\mathrm{tr}(A^k) = 3^k + (-1)^k$ et $\det(A^k) = (-3)^k$.`),
      met(r`Application aux suites`, r`Une suite de vecteurs $X_{k+1} = AX_k$ vérifie $X_k = A^kX_0$. En posant $Y_k = P^{-1}X_k$ (les coordonnées dans la base de vecteurs propres), on obtient $Y_{k+1} = DY_k$ : chaque coordonnée est une suite géométrique, indépendante des autres. On dit que le système est **découplé**.`),
    ], [
      qcm(r`$A = PDP^{-1}$ avec $D = \mathrm{diag}(1, -1)$. Que vaut $A^{2026}$ ?`,
        [r`$I_2$`, r`$A$`, r`$-I_2$`, r`$D$`],
        r`Comme $2026$ est pair, $D^{2026} = \mathrm{diag}(1, 1) = I_2$, donc $A^{2026} = PI_2P^{-1} = I_2$.`),
      vf(r`Si $A = PDP^{-1}$ avec $D = \mathrm{diag}\left(\frac12, \frac13\right)$, alors $A^k$ tend vers la matrice nulle quand $k \to +\infty$.`, true,
        r`On a $D^k = \mathrm{diag}(2^{-k}, 3^{-k}) \to 0$, et multiplier à gauche et à droite par les matrices fixes $P$ et $P^{-1}$ conserve cette limite.`),
      qcm(r`$A \in M_2(\mathbb R)$ est diagonalisable, de valeurs propres $2$ et $-2$. Que vaut $A^2$ ?`,
        [r`$4I_2$`, r`$-4I_2$`, r`$2A$`, r`on ne peut pas le savoir sans $P$`],
        r`On écrit $A = PDP^{-1}$ avec $D = \mathrm{diag}(2, -2)$. Alors $D^2 = \mathrm{diag}(4, 4) = 4I_2$, donc $A^2 = P(4I_2)P^{-1} = 4I_2$.`),
    ]),
  ),

  niveau(r`Polynômes annulateurs`,
    r`Savoir exploiter une relation comme $A^2 = A$ ou $A^3 = A$ pour trouver le spectre et prouver la diagonalisabilité, sans calculer $\chi_A$.`,

    etape(r`Polynôme en une matrice`, [
      p(r`Si $P = a_0 + a_1X + \dots + a_dX^d$, on pose $P(A) = a_0I_n + a_1A + \dots + a_dA^d$ : le terme constant devient $a_0I_n$. Par exemple, pour $P = X^2 - 3X + 2$, on a $P(A) = A^2 - 3A + 2I_n$. On dit que $P$ est un **polynôme annulateur** de $A$ si $P(A) = 0$.`),
      thm(r`Valeurs propres et polynôme annulateur`, r`Si $P(A) = 0$ et si $AX = \lambda X$ avec $X \neq 0$, alors $0 = P(A)X = P(\lambda)X$, donc $P(\lambda) = 0$. Autrement dit : **toute valeur propre de $A$ est racine de tout polynôme annulateur**.`),
      att(r`C'est une inclusion, pas une égalité. Le polynôme $X^2 - 1$ annule $I_n$, mais $-1$ n'est pas valeur propre de $I_n$. Un polynôme annulateur fournit des **candidats** valeurs propres, pas les valeurs propres elles-mêmes.`),
      ex(r`Un projecteur vérifie $p^2 = p$, donc $X^2 - X = X(X - 1)$ l'annule : ses valeurs propres sont parmi $0$ et $1$. Une symétrie vérifie $s^2 = \mathrm{id}$ : ses valeurs propres sont parmi $1$ et $-1$.`),
    ], [
      qcm(r`Si $A^2 = 4I_n$, les valeurs propres de $A$ sont :`,
        [r`parmi $2$ et $-2$`, r`exactement $2$ et $-2$`, r`parmi $4$ et $-4$`, r`$4$ seulement`],
        r`Le polynôme $X^2 - 4 = (X - 2)(X + 2)$ annule $A$, donc les valeurs propres sont parmi ses racines. On ne peut pas dire mieux : $A = 2I_n$ convient et n'a pas $-2$ pour valeur propre.`),
      vf(r`Si $A^3 = 0$, alors $0$ est la seule valeur propre possible de $A$.`, true,
        r`Le polynôme $X^3$ annule $A$ et sa seule racine est $0$. D'ailleurs $0$ est bien valeur propre : $(\det A)^3 = \det(A^3) = 0$, donc $A$ n'est pas inversible.`),
      qcm(r`Pour $P = X^2 + 1$ et $A \in M_n(\mathbb R)$, l'expression $P(A)$ désigne :`,
        [r`$A^2 + I_n$`, r`$A^2 + 1$`, r`$A^2 + A$`, r`$(A + I_n)^2$`],
        r`Le terme constant $1$ devient $1 \cdot I_n$. L'écriture $A^2 + 1$ n'a pas de sens : on n'ajoute pas un nombre à une matrice.`),
    ]),

    etape(r`Le critère des racines simples`, [
      p(r`Voici l'outil le plus efficace du chapitre aux écrits : il évite de calculer $\chi_A$ et les sous-espaces propres.`),
      thm(r`Diagonalisabilité par polynôme annulateur`, r`$A \in M_n(K)$ est diagonalisable si et seulement s'il existe un polynôme **scindé à racines simples** sur $K$ qui l'annule, c'est-à-dire un polynôme annulateur de la forme $(X - \alpha_1)\cdots(X - \alpha_r)$ avec des $\alpha_i$ deux à deux distincts dans $K$.`),
      p(r`Voici l'idée de la preuve, dans le sens utile. Si $(A - \alpha_1I_n)\cdots(A - \alpha_rI_n) = 0$ avec des $\alpha_i$ distincts, le **lemme des noyaux** découpe $K^n$ en somme directe des $\ker(A - \alpha_iI_n)$. Ce sont des sous-espaces propres (ou $\{0\}$). En réunissant une base de chacun, on obtient une base de vecteurs propres.`),
      ex(r`Si $A^2 = A$, le polynôme $X(X - 1)$ est scindé à racines simples : tout projecteur est diagonalisable, semblable à $\mathrm{diag}(1, \dots, 1, 0, \dots, 0)$. De même, si $A^2 = I_n$, on utilise $(X - 1)(X + 1)$ : toute symétrie est diagonalisable.`),
      att(r`Les racines doivent être simples **et dans $K$**.
- Si $A \in M_n(\mathbb R)$ vérifie $A^2 = -I_n$, le polynôme $X^2 + 1$ a des racines simples, mais pas réelles : $A$ n'est pas diagonalisable sur $\mathbb R$ (elle l'est sur $\mathbb C$).
- Si $A^2 = 0$, le polynôme $X^2$ a une racine double : on ne peut rien conclure par ce critère, et en fait une telle $A$ non nulle n'est jamais diagonalisable.`),
    ], [
      qcm(r`$A \in M_n(\mathbb R)$ vérifie $A^3 = A$. Alors :`,
        [r`$A$ est diagonalisable`, r`$A$ est inversible`, r`$\mathrm{Sp}(A) = \{-1, 0, 1\}$`, r`$A$ n'est diagonalisable que sur $\mathbb C$`],
        r`Le polynôme $X^3 - X = X(X - 1)(X + 1)$ annule $A$, et il est scindé sur $\mathbb R$ à racines simples. Le spectre est seulement **inclus** dans $\{-1, 0, 1\}$ ($A = 0$ convient), et $A = 0$ n'est pas inversible.`),
      vf(r`Si $A \in M_n(\mathbb R)$ vérifie $A^2 = 0$ et $A \neq 0$, alors $A$ est diagonalisable.`, false,
        r`Sa seule valeur propre possible est $0$. Si elle était diagonalisable, elle serait semblable à la matrice nulle, donc nulle.`),
      vf(r`Si $A \in M_n(\mathbb R)$ vérifie $(A - I_n)(A - 2I_n) = 0$, alors $A$ est diagonalisable.`, true,
        r`Le polynôme $(X - 1)(X - 2)$ annule $A$, et il est scindé sur $\mathbb R$ à racines simples.`),
      qcm(r`$A \in M_n(\mathbb R)$ vérifie $A^2 - 2A + I_n = 0$ et $A \neq I_n$. Alors :`,
        [r`$A$ n'est pas diagonalisable`, r`$A$ est diagonalisable`, r`$A$ a deux valeurs propres distinctes`, r`$A$ n'a aucune valeur propre réelle`],
        r`Le polynôme $(X - 1)^2$ annule $A$, donc sa seule valeur propre possible est $1$. Si $A$ était diagonalisable, elle serait égale à $I_n$, ce qui est exclu.`),
    ]),

    etape(r`Cayley-Hamilton et polynôme minimal`, [
      thm(r`Cayley-Hamilton`, r`Pour toute $A \in M_n(K)$, on a $\chi_A(A) = 0$ : le polynôme caractéristique est toujours annulateur.`),
      ex(r`En taille $2$ : $A^2 - \mathrm{tr}(A)\,A + \det(A)\,I_2 = 0$. Par exemple, si $\mathrm{tr}\,A = 3$ et $\det A = 2$, alors $A^2 = 3A - 2I_2$ : toute puissance de $A$ s'exprime à l'aide de $A$ et $I_2$ seulement.`),
      met(r`Calculer un inverse`, r`Si $\det A \neq 0$, on isole $I_n$ dans la relation de Cayley-Hamilton. En taille $2$ : $A\big(\mathrm{tr}(A)\,I_2 - A\big) = \det(A)\,I_2$, donc $$A^{-1} = \frac{1}{\det A}\big(\mathrm{tr}(A)\,I_2 - A\big).$$`),
      def(r`Polynôme minimal`, r`Les polynômes annulateurs de $A$ sont exactement les multiples d'un unique polynôme unitaire de plus petit degré : le **polynôme minimal** $\pi_A$. Il divise $\chi_A$, ses racines sont exactement les valeurs propres de $A$, et $A$ est diagonalisable si et seulement si $\pi_A$ est scindé à racines simples.`),
      ex(r`On a $\pi_{I_n} = X - 1$. Pour $J = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$, on a $J - 2I_2 \neq 0$ mais $(J - 2I_2)^2 = 0$, donc $\pi_J = (X - 2)^2$, qui a une racine double. On retrouve que $J$ n'est pas diagonalisable.`),
    ], [
      qcm(r`$A \in M_2(\mathbb R)$ a pour trace $1$ et pour déterminant $-1$. Alors $A^2$ vaut :`,
        [r`$A + I_2$`, r`$A - I_2$`, r`$I_2 - A$`, r`$I_2$`],
        r`Le théorème de Cayley-Hamilton donne $A^2 - A - I_2 = 0$, donc $A^2 = A + I_2$.`),
      qcm(r`$A \in M_2(\mathbb R)$ a pour trace $4$ et pour déterminant $2$. Alors $A^{-1}$ vaut :`,
        [r`$\frac12(4I_2 - A)$`, r`$\frac12(A - 4I_2)$`, r`$\frac14(2I_2 - A)$`, r`$2(4I_2 - A)$`],
        r`Le théorème de Cayley-Hamilton donne $A^2 - 4A + 2I_2 = 0$, donc $A(4I_2 - A) = 2I_2$. On divise par $2$ pour lire l'inverse.`),
      vf(r`Si $A \in M_3(\mathbb R)$ est diagonalisable avec $\chi_A = (X - 1)^2(X - 3)$, son polynôme minimal est $(X - 1)(X - 3)$.`, true,
        r`$A$ est semblable à $D = \mathrm{diag}(1, 1, 3)$, et $(D - I_3)(D - 3I_3) = 0$. Le polynôme minimal doit avoir $1$ et $3$ pour racines : c'est donc bien $(X - 1)(X - 3)$.`),
    ]),
  ),
);
