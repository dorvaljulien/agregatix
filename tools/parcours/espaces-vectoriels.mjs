import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`C'est le chapitre le plus présent aux écrits : il sert dans presque toutes les questions d'algèbre, et souvent en analyse (espaces de fonctions, de suites, de polynômes). On reprend les bases dans l'ordre : familles et dimension, applications linéaires et théorème du rang, puis matrices et changement de base.`,

  niveau(r`Familles, bases et dimension`,
    r`Savoir dire si une famille est libre, génératrice ou une base, et utiliser la dimension pour conclure sans calcul.`,

    etape(r`Combinaisons linéaires et sous-espaces`, [
      p(r`Un espace vectoriel sur $K$ ($\mathbb R$ ou $\mathbb C$) est un ensemble où l'on sait additionner deux éléments et les multiplier par un scalaire, avec les règles de calcul habituelles. Les exemples à avoir en tête sont $\mathbb R^n$, les polynômes $K[X]$, les matrices $M_{n,p}(K)$, les fonctions de $\mathbb R$ dans $\mathbb R$, les suites réelles.`),
      def(r`Combinaison linéaire, sous-espace engendré`, r`Une **combinaison linéaire** de $x_1, \dots, x_p$ est un vecteur de la forme $\lambda_1x_1 + \dots + \lambda_px_p$, où les $\lambda_i$ sont des scalaires. L'ensemble de toutes ces combinaisons est le **sous-espace engendré** $\mathrm{Vect}(x_1, \dots, x_p)$ : c'est le plus petit sous-espace vectoriel qui contient tous les $x_i$.`),
      met(r`Montrer qu'une partie $F$ est un sous-espace vectoriel`, r`On vérifie que $0 \in F$ et que $\lambda x + y \in F$ pour tous $x, y \in F$ et tout scalaire $\lambda$. Il est souvent plus rapide d'écrire $F$ comme un noyau (ensemble des solutions d'équations linéaires sans second membre) ou comme un $\mathrm{Vect}$.`),
      ex(r`Le plan $\{(x, y, z) \in \mathbb R^3 : x + y + z = 0\}$ est un sous-espace vectoriel : c'est le noyau de $(x, y, z) \mapsto x + y + z$. Le plan $x + y + z = 1$ n'en est pas un : il ne contient pas $0$.`),
    ], [
      vf(r`L'ensemble des suites réelles convergentes est un sous-espace vectoriel de l'espace des suites réelles.`, true,
        r`La suite nulle converge, et si $u_n \to \ell$ et $v_n \to \ell'$, alors $\lambda u_n + v_n \to \lambda\ell + \ell'$ : une combinaison linéaire de suites convergentes converge.`),
      vf(r`L'ensemble des polynômes de degré exactement $3$ est un sous-espace vectoriel de $\mathbb R[X]$.`, false,
        r`Il ne contient pas le polynôme nul, et il n'est pas stable par somme : $X^3 + (X - X^3) = X$ est de degré $1$. En revanche, les polynômes de degré **au plus** $3$ forment un sous-espace, $\mathbb R_3[X]$.`),
      qcm(r`Dans $\mathbb R^3$, $\mathrm{Vect}\big((1, 0, 0), (0, 1, 0)\big)$ est :`,
        [r`le plan d'équation $z = 0$`, r`la droite dirigée par $(1, 1, 0)$`, r`le plan d'équation $x + y = 0$`, r`l'ensemble à deux éléments $\{(1, 0, 0), (0, 1, 0)\}$`],
        r`Les combinaisons $a(1, 0, 0) + b(0, 1, 0) = (a, b, 0)$ décrivent tous les vecteurs de troisième coordonnée nulle.`),
    ]),

    etape(r`Libre, génératrice, base`, [
      def(r`Famille libre`, r`La famille $(x_1, \dots, x_p)$ est **libre** si la seule combinaison linéaire nulle est la combinaison triviale : $$\lambda_1x_1 + \dots + \lambda_px_p = 0 \implies \lambda_1 = \dots = \lambda_p = 0.$$ Sinon, elle est **liée** : l'un des vecteurs est combinaison linéaire des autres.`),
      def(r`Famille génératrice, base`, r`La famille $(x_1, \dots, x_p)$ est **génératrice** de $E$ si $\mathrm{Vect}(x_1, \dots, x_p) = E$ : tout vecteur de $E$ est une combinaison des $x_i$. Une **base** est une famille libre et génératrice. Tout vecteur s'écrit alors de façon **unique** $\lambda_1x_1 + \dots + \lambda_nx_n$, et les $\lambda_i$ sont ses coordonnées dans cette base.`),
      met(r`Reconnaître vite`, r`- Deux vecteurs sont liés si et seulement s'ils sont colinéaires.
- Une famille qui contient le vecteur nul, ou deux fois le même vecteur, est liée.
- Des polynômes non nuls de degrés deux à deux distincts forment une famille libre (pour le voir, on regarde le terme de plus haut degré dans une combinaison nulle).`),
      ex(r`Dans $\mathbb R_2[X]$, $(1, X, X^2)$ est la base canonique. La famille $(1,\ 1 + X,\ 1 + X + X^2)$ est libre, car les degrés $0$, $1$, $2$ sont distincts ; on verra à l'étape suivante que c'est automatiquement une base.`),
    ], [
      vf(r`La famille $\big((1, 2), (2, 4)\big)$ est libre dans $\mathbb R^2$.`, false,
        r`On a $(2, 4) = 2(1, 2)$ : les deux vecteurs sont colinéaires, donc la famille est liée.`),
      vf(r`La famille $(X^3,\ X^3 + X,\ 2)$ est libre dans $\mathbb R[X]$.`, true,
        r`Les degrés ($3$, $3$, $0$) ne sont pas distincts, donc la règle rapide ne s'applique pas : il faut revenir à la définition. Si $aX^3 + b(X^3 + X) + 2c = 0$, alors $(a + b)X^3 + bX + 2c = 0$, d'où $b = 0$, $c = 0$, puis $a = 0$.`),
      qcm(r`Dans $\mathbb R^3$, la famille $\big((1, 0, 0), (0, 1, 0), (1, 1, 0)\big)$ est :`,
        [r`liée, et elle engendre un plan`, r`libre`, r`une base de $\mathbb R^3$`, r`liée, et elle engendre une droite`],
        r`Le troisième vecteur est la somme des deux premiers : la famille est liée. Les deux premiers, non colinéaires, engendrent le plan $z = 0$.`),
    ]),

    etape(r`La dimension`, [
      thm(r`Dimension`, r`Si $E$ possède une famille génératrice finie, toutes ses bases ont le même nombre d'éléments : c'est la **dimension** de $E$. Trois dimensions à connaître : $\dim K^n = n$, $\dim K_n[X] = n + 1$ et $\dim M_{n,p}(K) = np$.`),
      thm(r`Le compte suffit`, r`Dans un espace de dimension $n$ :
- une famille libre a au plus $n$ vecteurs, une famille génératrice en a au moins $n$ ;
- une famille d'**exactement $n$ vecteurs** est une base dès qu'elle est libre, **ou** dès qu'elle est génératrice : une seule des deux vérifications suffit ;
- si $F$ est un sous-espace de $E$, alors $\dim F \le \dim E$, avec égalité si et seulement si $F = E$.`),
      p(r`Ce dernier point est très utilisé aux écrits pour montrer que deux espaces sont égaux : on montre une inclusion, puis l'égalité des dimensions.`),
      ex(r`$\big(1,\ X - 1,\ (X - 1)^2\big)$ est une famille libre (degrés distincts) de $3$ vecteurs dans $\mathbb R_2[X]$, qui est de dimension $3$. C'est donc une base, sans rien vérifier d'autre.`),
    ], [
      qcm(r`La dimension de $\mathbb R_4[X]$, l'espace des polynômes de degré au plus $4$, est :`,
        [r`$5$`, r`$4$`, r`$3$`, r`infinie`],
        r`Une base est $(1, X, X^2, X^3, X^4)$, qui compte cinq vecteurs. Il ne faut pas oublier le polynôme constant $1$.`),
      vf(r`Dans $\mathbb R^3$, toute famille de $4$ vecteurs est liée.`, true,
        r`Une famille libre de $\mathbb R^3$ a au plus $3$ vecteurs.`),
      vf(r`Dans $\mathbb R^3$, toute famille de $3$ vecteurs est une base.`, false,
        r`Il faut en plus qu'elle soit libre (ou génératrice). $\big((1, 0, 0), (2, 0, 0), (0, 1, 0)\big)$ a trois vecteurs mais n'engendre qu'un plan.`),
      qcm(r`$F$ et $G$ sont deux sous-espaces de $\mathbb R^5$, avec $F \subset G$ et $\dim F = \dim G = 3$. Alors :`,
        [r`$F = G$`, r`$F \neq G$ en général`, r`$G = \mathbb R^5$`, r`$F \cap G = \{0\}$`],
        r`$F$ est un sous-espace de $G$, et il a la même dimension finie que $G$. Il lui est donc égal.`),
    ]),
  ),

  niveau(r`Applications linéaires, noyau, image`,
    r`Calculer un noyau et une image, utiliser le théorème du rang, et savoir qu'en dimension finie un endomorphisme injectif est bijectif.`,

    etape(r`Applications linéaires`, [
      def(r`Application linéaire`, r`$f : E \to F$ est **linéaire** si $f(\lambda x + y) = \lambda f(x) + f(y)$ pour tous $x, y \in E$ et tout scalaire $\lambda$. En particulier, $f(0) = 0$. Quand $F = E$, on parle d'**endomorphisme**.`),
      ex(r`Exemples :
- $(x, y) \mapsto (2x + y,\ x - y)$ sur $\mathbb R^2$ ;
- la dérivation $P \mapsto P'$ sur $K[X]$ ;
- la trace $M \mapsto \mathrm{tr}\,M$, de $M_n(K)$ dans $K$ ;
- $f \mapsto \int_0^1 f(t)\,\mathrm dt$ sur les fonctions continues.

Ne sont pas linéaires : $x \mapsto x + 1$ (elle n'envoie pas $0$ sur $0$), $x \mapsto x^2$, et $M \mapsto \det M$ si $n \ge 2$ (car $\det(2M) = 2^n\det M$, et non $2\det M$).`, r`Exemples à avoir en tête`),
      thm(r`L'image d'une base suffit`, r`Si $(e_1, \dots, e_n)$ est une base de $E$, connaître $f(e_1), \dots, f(e_n)$ suffit à connaître $f$ partout : $f\left(\sum \lambda_ie_i\right) = \sum \lambda_if(e_i)$. Inversement, on peut choisir librement ces images : il existe toujours une unique application linéaire qui les réalise.`),
    ], [
      vf(r`L'application $M \mapsto M^{\mathsf T}$ (transposée) est linéaire sur $M_n(\mathbb R)$.`, true,
        r`On a $(\lambda M + N)^{\mathsf T} = \lambda M^{\mathsf T} + N^{\mathsf T}$, car transposer revient à déplacer les coefficients sans les modifier.`),
      vf(r`L'application $(x, y) \mapsto xy$, de $\mathbb R^2$ dans $\mathbb R$, est linéaire.`, false,
        r`En notant $f$ cette application, on a $f(1, 1) = 1$, mais $f(2, 2) = 4 \neq 2f(1, 1)$.`),
      qcm(r`$f : \mathbb R^2 \to \mathbb R^2$ est linéaire, avec $f(1, 0) = (1, 1)$ et $f(0, 1) = (2, -1)$. Alors $f(3, 1)$ vaut :`,
        [r`$(5, 2)$`, r`$(3, -1)$`, r`$(5, 0)$`, r`$(6, 2)$`],
        r`On décompose $(3, 1) = 3(1, 0) + (0, 1)$. Par linéarité, $f(3, 1) = 3(1, 1) + (2, -1) = (5, 2)$.`),
    ]),

    etape(r`Noyau et image`, [
      def(r`Noyau, image, rang`, r`Pour $f : E \to F$ linéaire : $\ker f = \{x \in E : f(x) = 0\}$ est un sous-espace de $E$, et $\mathrm{Im}\,f = \{f(x) : x \in E\}$ est un sous-espace de $F$. Le **rang** de $f$ est $\mathrm{rg}\,f = \dim \mathrm{Im}\,f$.`),
      thm(r`Injectivité, surjectivité`, r`$f$ est injective si et seulement si $\ker f = \{0\}$. $f$ est surjective si et seulement si $\mathrm{Im}\,f = F$.`),
      p(r`Voici pourquoi le noyau suffit pour l'injectivité. Par linéarité, $f(x) = f(y)$ équivaut à $f(x - y) = 0$, c'est-à-dire à $x - y \in \ker f$. Si le noyau est réduit à $\{0\}$, cela force $x = y$.`),
      met(r`Calculer une image`, r`Si $(e_1, \dots, e_n)$ est une base de $E$, alors $\mathrm{Im}\,f = \mathrm{Vect}\big(f(e_1), \dots, f(e_n)\big)$. Pour une matrice, l'image est engendrée par ses colonnes.`),
      ex(r`Soit $D : P \mapsto P'$ la dérivation sur $\mathbb R_n[X]$, avec $n \ge 1$. Son noyau est formé des constantes, donc il est de dimension $1$. Son image est $\mathbb R_{n-1}[X]$, de dimension $n$. $D$ n'est donc ni injective ni surjective.`),
      labo('noyau-image'),
    ], [
      qcm(r`Le noyau de $f : (x, y, z) \mapsto x + y + z$, de $\mathbb R^3$ dans $\mathbb R$, est :`,
        [r`un plan`, r`une droite`, r`$\{0\}$`, r`$\mathbb R^3$`],
        r`C'est le plan d'équation $x + y + z = 0$. Le théorème du rang de l'étape suivante le confirme : $3 = \dim\ker f + 1$.`),
      qcm(r`L'image de $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ est :`,
        [r`la droite dirigée par $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$`, r`la droite dirigée par $\begin{pmatrix} 2 \\ -1 \end{pmatrix}$`, r`$\mathbb R^2$`, r`$\{0\}$`],
        r`L'image est engendrée par les colonnes, qui sont toutes deux multiples de $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$. La droite dirigée par $\begin{pmatrix} 2 \\ -1 \end{pmatrix}$ est le **noyau**.`),
      vf(r`Sur $\mathbb R[X]$, l'application $P \mapsto XP$ est injective.`, true,
        r`Si $XP = 0$, alors $P = 0$. Le noyau est donc réduit à $\{0\}$.`),
    ]),

    etape(r`Le théorème du rang`, [
      thm(r`Théorème du rang`, r`Si $E$ est de dimension finie et si $f : E \to F$ est linéaire, alors $$\dim E = \dim \ker f + \mathrm{rg}\,f.$$`),
      p(r`Lecture intuitive : la dimension de départ se partage entre ce qui est écrasé (le noyau) et ce qui survit (l'image).`),
      thm(r`Conséquence capitale`, r`Si $\dim E = \dim F$ est finie (en particulier pour un endomorphisme en dimension finie) : $$f \text{ injective} \iff f \text{ surjective} \iff f \text{ bijective}.$$ Pour une matrice carrée : $A$ inversible $\iff$ $\ker A = \{0\}$ $\iff$ $\mathrm{rg}\,A = n$.`),
      att(r`C'est faux en dimension infinie. Sur $\mathbb R[X]$, $P \mapsto XP$ est injective sans être surjective (les constantes non nulles ne sont pas atteintes), et la dérivation est surjective sans être injective.`),
    ], [
      qcm(r`$f : \mathbb R^5 \to \mathbb R^3$ est linéaire et surjective. Alors $\dim \ker f$ vaut :`,
        [r`$2$`, r`$3$`, r`$0$`, r`$5$`],
        r`$f$ est surjective, donc $\mathrm{rg}\,f = 3$. D'après le théorème du rang, $\dim \ker f = 5 - 3 = 2$.`),
      vf(r`Il existe une application linéaire injective de $\mathbb R^4$ dans $\mathbb R^3$.`, false,
        r`Le rang vaut au plus $3$, donc $\dim \ker f \ge 4 - 3 = 1$ : le noyau n'est jamais réduit à $\{0\}$.`),
      vf(r`Si $A \in M_n(\mathbb R)$ et si le système $AX = 0$ n'a que la solution $X = 0$, alors $A$ est inversible.`, true,
        r`L'hypothèse signifie que $\ker A = \{0\}$, donc que l'application $X \mapsto AX$ est injective. Comme $A$ est carrée, cette application est bijective et $A$ est inversible.`),
    ]),
  ),

  niveau(r`Matrices et changement de base`,
    r`Écrire la matrice d'une application linéaire, comprendre la formule $P^{-1}AP$, et connaître ce qui ne change pas d'une base à l'autre.`,

    etape(r`Matrice d'une application linéaire`, [
      def(r`Matrice dans des bases`, r`Soit $f : E \to F$ linéaire, $\mathcal B = (e_1, \dots, e_p)$ une base de $E$ et $\mathcal C$ une base de $F$. La matrice de $f$ dans ces bases a pour $j$-ième colonne **les coordonnées de $f(e_j)$ dans $\mathcal C$**.

Règle à retenir : **les colonnes sont les images des vecteurs de base**.`),
      ex(r`Prenons la dérivation $D$ sur $\mathbb R_2[X]$, dans la base $(1, X, X^2)$. On a $D(1) = 0$, $D(X) = 1$ et $D(X^2) = 2X$, donc sa matrice est $\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}$.`),
      thm(r`Calculs`, r`Soit $A$ la matrice de $f$. Si $X$ est la colonne des coordonnées de $x$, celle de $f(x)$ est $AX$. Si $B$ est la matrice de $g$, celle de $g \circ f$ est le produit $BA$, dans cet ordre : on applique $f$ d'abord, et sa matrice est à droite. Enfin, $f$ est bijective si et seulement si sa matrice (carrée) est inversible.`),
      att(r`Le produit matriciel n'est pas commutatif, et $AB = 0$ n'entraîne pas $A = 0$ ou $B = 0$. Par exemple, $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ vérifie $A^2 = 0$.`),
    ], [
      qcm(r`Dans la base $(e_1, e_2)$, l'endomorphisme $f$ vérifie $f(e_1) = e_1 + e_2$ et $f(e_2) = 2e_2$. Sa matrice est :`,
        [r`$\begin{pmatrix} 1 & 0 \\ 1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$`],
        r`La première colonne contient les coordonnées de $f(e_1)$, soit $(1, 1)$, et la deuxième celles de $f(e_2)$, soit $(0, 2)$. Le piège est d'écrire les images en lignes.`),
      vf(r`Si $A, B \in M_n(\mathbb R)$ vérifient $AB = 0$, alors $A = 0$ ou $B = 0$.`, false,
        r`$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ vérifie $A \times A = 0$ sans être nulle.`),
      qcm(r`Le rang de la dérivation $P \mapsto P'$ sur $\mathbb R_2[X]$ est :`,
        [r`$2$`, r`$3$`, r`$1$`, r`$0$`],
        r`Son image est $\mathbb R_1[X]$, de dimension $2$. On le voit aussi sur la matrice : elle a deux colonnes non nulles, et ces colonnes ne sont pas colinéaires.`),
    ]),

    etape(r`Changement de base`, [
      p(r`Un même endomorphisme a une matrice différente dans chaque base. Le changement de base permet de passer de l'une à l'autre, et surtout de choisir la base où la matrice est la plus simple : c'est tout le but de la réduction.`),
      def(r`Matrice de passage`, r`La matrice de passage $P$ d'une base $\mathcal B$ (l'ancienne) à une base $\mathcal B'$ (la nouvelle) a pour colonnes **les coordonnées des nouveaux vecteurs dans l'ancienne base**. Elle est inversible.`),
      thm(r`Formules de changement de base`, r`Si $X$ et $X'$ sont les coordonnées d'un même vecteur dans $\mathcal B$ et dans $\mathcal B'$, alors $X = PX'$. Si $A$ et $A'$ sont les matrices d'un même endomorphisme dans $\mathcal B$ et dans $\mathcal B'$, alors $$A' = P^{-1}AP.$$`),
      p(r`Pour retenir $A' = P^{-1}AP$, on lit de droite à gauche : $P$ convertit des coordonnées nouvelles en anciennes, $A$ applique $f$ en anciennes coordonnées, et $P^{-1}$ reconvertit le résultat en nouvelles coordonnées.`),
      ex(r`Supposons que $f$ a pour matrice $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ dans la base canonique, et prenons la base $\big((1, 1), (1, -1)\big)$. On calcule $f(1, 1) = (3, 3) = 3\,(1, 1)$ et $f(1, -1) = (-1, 1) = -(1, -1)$. La nouvelle matrice est donc $\mathrm{diag}(3, -1)$. On l'a obtenue sans calculer $P^{-1}$, en lisant directement les images des nouveaux vecteurs.`),
    ], [
      qcm(r`Dans $\mathbb R^2$, la matrice de passage de la base canonique à la base $\big((1, 2), (3, 4)\big)$ est :`,
        [r`$\begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$`, r`l'inverse de $\begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$`, r`$\begin{pmatrix} 4 & 3 \\ 2 & 1 \end{pmatrix}$`],
        r`Les nouveaux vecteurs, écrits dans l'ancienne base, se placent **en colonnes**.`),
      vf(r`Si $f(e_1) = 2e_1$ et $f(e_2) = 5e_2$, la matrice de $f$ dans la base $(e_1, e_2)$ est diagonale.`, true,
        r`Ses colonnes sont $(2, 0)$ et $(0, 5)$, donc c'est $\mathrm{diag}(2, 5)$. Une base de vecteurs propres donne une matrice diagonale.`),
      qcm(r`Dans la base $(e_1, e_2, e_3)$, $f$ vérifie $f(e_1) = 0$, $f(e_2) = e_1$ et $f(e_3) = e_2$. La matrice de $f \circ f$ est :`,
        [r`$\begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$`, r`la matrice nulle`],
        r`On note $f^2 = f \circ f$. On a $f^2(e_1) = f(0) = 0$, $f^2(e_2) = f(e_1) = 0$ et $f^2(e_3) = f(e_2) = e_1$. Seule la troisième colonne est non nulle, et elle vaut $(1, 0, 0)$.`),
    ]),

    etape(r`Ce qui ne dépend pas de la base`, [
      def(r`Matrices semblables`, r`$A$ et $B$ sont **semblables** s'il existe $P$ inversible telle que $B = P^{-1}AP$. Autrement dit, ce sont les matrices d'un même endomorphisme dans deux bases.`),
      thm(r`Invariants de similitude`, r`Deux matrices semblables ont même rang, même trace, même déterminant et même polynôme caractéristique, donc mêmes valeurs propres.`),
      p(r`Pour la trace, on utilise $\mathrm{tr}(MN) = \mathrm{tr}(NM)$ : $\mathrm{tr}(P^{-1}AP) = \mathrm{tr}(APP^{-1}) = \mathrm{tr}\,A$. Pour le déterminant : $\det(P^{-1}AP) = \det(P)^{-1}\det(A)\det(P) = \det A$.`),
      att(r`La réciproque est fausse : avoir mêmes trace, déterminant et rang ne suffit pas. $I_2$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ ont trace $2$, déterminant $1$, rang $2$, mais ne sont pas semblables : la seule matrice semblable à $I_2$ est $P^{-1}I_2P = I_2$.`),
      met(r`Montrer que deux matrices ne sont pas semblables`, r`On cherche un invariant qui diffère : rang, trace, déterminant, valeurs propres, ou encore le rang de $A - \lambda I_n$ pour une valeur propre $\lambda$.`),
    ], [
      vf(r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$ sont semblables.`, true,
        r`Ce sont les matrices du même endomorphisme dans les bases $(e_1, e_2)$ et $(e_2, e_1)$.`),
      qcm(r`Pourquoi $A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$ et $B = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$ ne sont-elles pas semblables ?`,
        [r`Elles n'ont pas le même déterminant`, r`Elles n'ont pas la même trace`, r`Elles n'ont pas le même rang`, r`$A$ n'est pas diagonale`],
        r`On a $\det A = 3$ et $\det B = 4$, alors que deux matrices semblables ont le même déterminant. Les traces sont égales à $4$ et les rangs à $2$, donc ils ne permettent pas de conclure. Et une matrice non diagonale peut très bien être semblable à une matrice diagonale.`),
      vf(r`Si $A$ est semblable à $B$, alors $A^2$ est semblable à $B^2$.`, true,
        r`Si $B = P^{-1}AP$, alors $B^2 = P^{-1}APP^{-1}AP = P^{-1}A^2P$.`),
    ]),
  ),
);
