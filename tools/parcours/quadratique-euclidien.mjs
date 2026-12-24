import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, fig, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`Un produit scalaire donne des longueurs, des angles et des projections à n'importe quel espace : des vecteurs, mais aussi des polynômes ou des fonctions. On part de la définition, on apprend à projeter, puis on arrive au théorème spectral et aux formes quadratiques, qui reviennent très souvent en première épreuve.`,

  niveau(r`Produit scalaire et bases orthonormées`,
    r`Reconnaître un produit scalaire, utiliser Cauchy-Schwarz, calculer dans une base orthonormée et en construire une.`,
    etape(r`Ce qu'est un produit scalaire`, [
      p(r`Dans le plan, $\langle x, y\rangle = x_1y_1 + x_2y_2$ suffit à tout retrouver : la longueur ($\sqrt{\langle x, x\rangle}$) et l'angle droit ($\langle x, y\rangle = 0$). On garde les propriétés qui font marcher les calculs et on les prend comme définition, pour pouvoir faire de la géométrie avec des fonctions.`),
      def(r`Produit scalaire`, r`Soit $E$ un espace vectoriel **réel**. Un produit scalaire est une application $\langle\cdot, \cdot\rangle : E \times E \to \mathbb R$ qui est :
- **bilinéaire** : linéaire par rapport à chaque variable ;
- **symétrique** : $\langle x, y\rangle = \langle y, x\rangle$ ;
- **positive** : $\langle x, x\rangle \ge 0$ ;
- **définie** : $\langle x, x\rangle = 0$ entraîne $x = 0$.

La norme associée est $\|x\| = \sqrt{\langle x, x\rangle}$. Un espace **euclidien** est un espace réel de dimension finie muni d'un produit scalaire.`),
      ex(r`- Sur $\mathbb R^n$ : $\langle x, y\rangle = \sum x_iy_i$.
- Sur $M_n(\mathbb R)$ : $\langle A, B\rangle = \mathrm{tr}(A^{\mathsf T}B)$, qui vaut $\sum_{i,j}a_{ij}b_{ij}$.
- Sur $\mathcal C^0([0, 1], \mathbb R)$ : $\langle f, g\rangle = \displaystyle\int_0^1fg$.`),
      att(r`Le caractère **défini** est le point à rédiger. Pour $\int_0^1f^2 = 0$, l'argument est : $f^2$ est continue, positive et d'intégrale nulle, donc $f^2 = 0$. Sans la continuité, c'est faux : une fonction nulle sauf en un point a une intégrale nulle.`),
    ], [
      vf(r`Sur $\mathbb R^2$, $\langle x, y\rangle = x_1y_1 - x_2y_2$ est un produit scalaire.`, false, r`Avec $x = (0, 1)$, $\langle x, x\rangle = -1 < 0$ : la positivité échoue.`),
      vf(r`Sur $\mathbb R^2$, $\langle x, y\rangle = x_1y_1$ est un produit scalaire.`, false, r`Elle est bilinéaire, symétrique et positive, mais pas définie : $x = (0, 1)$ n'est pas nul et $\langle x, x\rangle = 0$.`),
      qcm(r`Sur $\mathbb R_2[X]$, laquelle de ces formules définit un produit scalaire ?`, [r`$P(0)Q(0) + P(1)Q(1) + P(2)Q(2)$`, r`$P(0)Q(0) + P(1)Q(1)$`, r`$P(0)Q(0)$`, r`$P(0)Q(1)$`],
        r`Pour la première, $\langle P, P\rangle = 0$ donne trois racines à un polynôme de degré au plus $2$ : il est nul. Avec deux points seulement, $X(X - 1)$ est non nul et de « norme » nulle.`),
    ]),
    etape(r`Cauchy-Schwarz et orthogonalité`, [
      thm(r`Inégalité de Cauchy-Schwarz`, r`Pour tous $x, y \in E$ : $|\langle x, y\rangle| \le \|x\|\,\|y\|$, avec égalité si et seulement si $x$ et $y$ sont **colinéaires**.`),
      p(r`L'idée de la preuve est à connaître. Si $y \neq 0$, le trinôme $t \mapsto \|x + ty\|^2 = \|y\|^2t^2 + 2t\langle x, y\rangle + \|x\|^2$ est toujours positif, donc son discriminant est négatif ou nul. C'est exactement l'inégalité.`),
      thm(r`Pythagore`, r`Si $\langle x, y\rangle = 0$, alors $\|x + y\|^2 = \|x\|^2 + \|y\|^2$. En général, $\|x + y\|^2 = \|x\|^2 + 2\langle x, y\rangle + \|y\|^2$.`),
      ex(r`Avec $y = (1, \dots, 1)$ dans $\mathbb R^n$ : $\left(\sum x_i\right)^2 \le n\sum x_i^2$. Avec la fonction $g = 1$ sur $[0, 1]$ : $\left(\int_0^1f\right)^2 \le \int_0^1f^2$.`, r`L'astuce du vecteur constant`),
      thm(r`Orthogonal d'une partie`, r`Pour un sous-espace $F$, $F^\perp = \{x \in E \mid \forall y \in F,\ \langle x, y\rangle = 0\}$ est un sous-espace. Si $F$ est de dimension finie, $E = F \oplus F^\perp$. Une famille orthogonale de vecteurs **non nuls** est libre.`),
    ], [
      qcm(r`Si $x_1 + \dots + x_{10} = 10$, la plus petite valeur possible de $\sum x_i^2$ est :`, [r`$10$`, r`$1$`, r`$100$`, r`$0$`], r`L'inégalité de Cauchy-Schwarz donne $100 \le 10\sum x_i^2$. L'égalité a lieu quand tous les $x_i$ sont égaux, donc à $1$.`),
      vf(r`Si $\|x + y\|^2 = \|x\|^2 + \|y\|^2$ dans un espace euclidien, alors $x \perp y$.`, true, r`En développant, il reste $2\langle x, y\rangle = 0$. (Dans le cadre complexe, on n'obtiendrait que la nullité de la partie réelle.)`),
      vf(r`Une famille orthogonale est toujours libre.`, false, r`Il faut que les vecteurs soient non nuls : $(0, x)$ est orthogonale et liée.`),
    ]),
    etape(r`Bases orthonormées et Gram-Schmidt`, [
      p(r`Une base est **orthonormée** quand ses vecteurs sont de norme $1$ et deux à deux orthogonaux. Tous les calculs deviennent alors ceux du lycée.`),
      thm(r`Calculer dans une base orthonormée $(e_1, \dots, e_n)$`, r`$$x = \sum_{i=1}^n\langle x, e_i\rangle e_i, \qquad \|x\|^2 = \sum_{i=1}^n\langle x, e_i\rangle^2.$$ Les coordonnées s'obtiennent par de simples produits scalaires, sans système à résoudre.`),
      met(r`Procédé de Gram-Schmidt`, r`À partir d'une famille libre $(v_1, v_2, \dots)$ :
- on norme : $e_1 = \dfrac{v_1}{\|v_1\|}$ ;
- on retire à $v_2$ sa composante sur $e_1$ : $w_2 = v_2 - \langle v_2, e_1\rangle e_1$, puis on norme ;
- on retire à $v_3$ ses composantes sur $e_1$ **et** $e_2$, puis on norme, etc.

À chaque étape, $\mathrm{Vect}(e_1, \dots, e_k) = \mathrm{Vect}(v_1, \dots, v_k)$.`),
      fig({ x: [-0.4, 3.4], y: [-0.5, 2.4], axes: false, legende: r`On retire à $v_2$ sa projection sur la droite de $v_1$ : il reste $w_2$, orthogonal à $v_1$.`, el: [
        { t: 'seg', a: [0, 0], b: [3, 0], fleche: true }, { t: 'seg', a: [0, 0], b: [2, 1.8], fleche: true, c: 'm' }, { t: 'seg', a: [2, 0], b: [2, 1.8], c: 'd', tirets: true }, { t: 'seg', a: [0, 0], b: [0, 1.8], fleche: true, c: 'b' }, { t: 'seg', a: [0, 1.8], b: [2, 1.8], c: 'd', tirets: true },
        { t: 'txt', p: [2.9, 0], s: 'v₁', pos: 's' }, { t: 'txt', p: [2, 1.8], s: 'v₂', pos: 'ne' }, { t: 'txt', p: [0, 1.8], s: 'w₂', pos: 'ne' }] }),
      ex(r`Dans $\mathbb R^2$, $v_1 = (3, 4)$ et $v_2 = (1, 0)$. La norme de $v_1$ est $5$, donc $e_1 = \left(\frac35, \frac45\right)$. Ensuite $\langle v_2, e_1\rangle = \frac35$, donc $w_2 = (1, 0) - \frac35\left(\frac35, \frac45\right) = \left(\frac{16}{25}, -\frac{12}{25}\right)$, de norme $\frac45$, donc $e_2 = \left(\frac45, -\frac35\right)$.`),
    ], [
      qcm(r`$(e_1, e_2, e_3)$ est orthonormée et $x = 2e_1 - e_2 + 2e_3$. Que vaut $\|x\|$ ?`, [r`$3$`, r`$9$`, r`$5$`, r`$\sqrt3$`], r`$\|x\|^2 = 4 + 1 + 4 = 9$. Le leurre $9$ oublie la racine carrée.`),
      vf(r`Tout espace euclidien possède une base orthonormée.`, true, r`Il est de dimension finie : on applique Gram-Schmidt à une base quelconque.`),
      qcm(r`On applique Gram-Schmidt à $(1, X)$ avec $\langle P, Q\rangle = \int_0^1PQ$. Avant de normer, le deuxième vecteur est :`, [r`$X - \frac12$`, r`$X$`, r`$X - 1$`, r`$X - \frac13$`], r`On retire à $X$ sa composante sur $1$ : $\langle X, 1\rangle = \int_0^1t\,\mathrm dt = \frac12$.`),
    ]),
  ),

  niveau(r`Projection orthogonale et distance`,
    r`Calculer un projeté orthogonal, en déduire une distance, et reconnaître ce problème derrière un minimum d'intégrale.`,
    etape(r`Le projeté est le point le plus proche`, [
      p(r`Tu es au-dessus d'un plan et tu veux le rejoindre au plus court : tu descends à la verticale. En algèbre, « à la verticale » veut dire que le déplacement est orthogonal au plan.`),
      labo('projection'),
      thm(r`Projection orthogonale`, r`Soit $F$ un sous-espace de **dimension finie**. Tout $x \in E$ s'écrit de façon unique $x = p(x) + z$ avec $p(x) \in F$ et $z \in F^\perp$. Pour tout $y \in F$ : $$\|x - y\| \ge \|x - p(x)\|,$$ avec égalité seulement pour $y = p(x)$. La distance de $x$ à $F$ est donc $d(x, F) = \|x - p(x)\|$.`),
    ], [
      qcm(r`Le projeté orthogonal $p(x)$ sur $F$ est caractérisé par :`, [r`$p(x) \in F$ et $x - p(x) \in F^\perp$`, r`$p(x) \in F$ et $p(x) \perp x$`, r`$x - p(x) \in F$`, r`$p(x) \in F$ et $\|p(x)\| = \|x\|$`], r`Il y a deux conditions : le point appartient à $F$, et le reste $x - p(x)$ est orthogonal à $F$ tout entier.`),
      vf(r`Pour vérifier que $x - m \in F^\perp$, il suffit de tester les vecteurs d'une base de $F$.`, true, r`Par linéarité, être orthogonal à chaque vecteur d'une base suffit pour être orthogonal à toutes leurs combinaisons linéaires.`),
      vf(r`Si $x \in F$, alors $p(x) = x$ et $d(x, F) = 0$.`, true, r`$x = x + 0$ est la décomposition, avec $0 \in F^\perp$.`),
    ]),
    etape(r`Calculer un projeté`, [
      met(r`Avec une base orthonormée $(e_1, \dots, e_k)$ de $F$`, r`$p(x) = \displaystyle\sum_{i=1}^k\langle x, e_i\rangle e_i$. Il faut que la base soit **orthonormée**.`),
      met(r`Sans base orthonormée`, r`Écris $p(x) = \sum a_jv_j$ avec $(v_j)$ une base quelconque de $F$, puis résous le système $\langle x - p(x), v_i\rangle = 0$ pour chaque $i$. C'est souvent plus rapide que Gram-Schmidt.`),
      ex(r`Projeté de $x = (1, 2, 3)$ sur la droite dirigée par $v = (1, 1, 1)$ : $p(x) = \dfrac{\langle x, v\rangle}{\|v\|^2}v = \dfrac63v = (2, 2, 2)$. Le reste $x - p(x) = (-1, 0, 1)$ est bien orthogonal à $v$.`),
      met(r`Passer par l'orthogonal`, r`Si $F$ est un **hyperplan** de vecteur normal unitaire $n$, alors $p(x) = x - \langle x, n\rangle n$ et $d(x, F) = |\langle x, n\rangle|$. On n'a ainsi qu'une projection sur une droite à calculer.`),
    ], [
      qcm(r`La distance de $x = (1, 2, 3)$ au plan $x_1 + x_2 + x_3 = 0$ vaut :`, [r`$2\sqrt3$`, r`$6$`, r`$\sqrt{14}$`, r`$\sqrt2$`], r`Le vecteur normal unitaire est $n = \frac1{\sqrt3}(1, 1, 1)$, et $|\langle x, n\rangle| = \frac6{\sqrt3} = 2\sqrt3$. Le leurre $\sqrt2$ est la distance à la droite dirigée par $(1, 1, 1)$.`),
      vf(r`Si $(v_1, v_2)$ est une base quelconque de $F$, alors $p(x) = \langle x, v_1\rangle v_1 + \langle x, v_2\rangle v_2$.`, false, r`Cette formule exige une base **orthonormée**. Déjà pour une droite, il faut diviser par $\|v\|^2$.`),
      qcm(r`$p$ est une projection orthogonale. Alors toujours :`, [r`$\|p(x)\| \le \|x\|$`, r`$\|p(x)\| = \|x\|$`, r`$\|p(x)\| \ge \|x\|$`, r`$p(x) \perp x$`], r`D'après le théorème de Pythagore, $\|x\|^2 = \|p(x)\|^2 + \|x - p(x)\|^2$.`),
    ]),
    etape(r`Reconnaître une distance à l'écrit`, [
      p(r`Une question du type « calculer $\displaystyle\min_{a, b}\int_0^1(t^2 - at - b)^2\,\mathrm dt$ » cache une projection. L'expression à minimiser est $\|f - g\|^2$, où $f(t) = t^2$ et où $g : t \mapsto at + b$ décrit $F = \mathrm{Vect}(1, t)$.`),
      met(r`Rédaction type`, r`1. On munit $E$ du produit scalaire adapté. 2. On reconnaît $d(f, F)^2$ avec $F$ de dimension finie : le minimum existe et il est atteint en un seul point, $p(f)$. 3. On écrit les équations d'orthogonalité et on résout. 4. On calcule $\|f - p(f)\|^2 = \|f\|^2 - \|p(f)\|^2$ ; on a aussi $\|f - p(f)\|^2 = \langle f, f - p(f)\rangle$.`),
      ex(r`Calculons $\displaystyle\min_a\int_0^1(t^2 - at)^2\,\mathrm dt$. Le reste $t^2 - at$ doit être orthogonal à $t$ : $\int_0^1(t^2 - at)t\,\mathrm dt = \frac14 - \frac a3 = 0$, donc $a = \frac34$. Le minimum vaut alors $\left\langle t^2, t^2 - \frac34t\right\rangle = \frac15 - \frac34 \times \frac14 = \frac1{80}$.`),
    ], [
      qcm(r`Pour calculer $\displaystyle\min_{a, b, c}\int_{-1}^1(t^3 - at^2 - bt - c)^2\,\mathrm dt$, on projette $t^3$ sur :`, [r`$\mathbb R_2[X]$`, r`$\mathbb R_3[X]$`, r`$\mathrm{Vect}(t^3)$`, r`$\mathbb R_1[X]$`], r`$at^2 + bt + c$ décrit tous les polynômes de degré au plus $2$.`),
      vf(r`Dans l'exemple précédent, on peut prévoir que $a = c = 0$.`, true, r`Sur $[-1, 1]$, $t^3$ est impair, donc orthogonal aux fonctions paires $1$ et $t^2$. Et $t$ leur est orthogonal aussi : le projeté est un multiple de $t$.`),
      vf(r`La distance $d(f, F)$ est toujours atteinte, même si $F$ est de dimension infinie.`, false, r`Par exemple, les fonctions polynomiales sont denses dans $\mathcal C^0([0, 1])$ pour cette norme : la distance de $\exp$ à ce sous-espace est $0$, mais $\exp$ n'est pas polynomiale.`),
    ]),
  ),

  niveau(r`Matrices orthogonales et théorème spectral`,
    r`Reconnaître une isométrie, connaître les matrices orthogonales $2 \times 2$, et utiliser le théorème spectral.`,
    etape(r`Matrices orthogonales, isométries`, [
      def(r`Matrice orthogonale`, r`$O \in M_n(\mathbb R)$ est orthogonale si $O^{\mathsf T}O = I_n$. De façon équivalente :
- ses colonnes forment une base orthonormée de $\mathbb R^n$ ;
- $\|OX\| = \|X\|$ pour toute colonne $X$ : elle conserve les longueurs.

Alors $O^{-1} = O^{\mathsf T}$. Elles forment un groupe, noté $O_n(\mathbb R)$ ; celles de déterminant $1$ forment $SO_n(\mathbb R)$.`),
      thm(r`Déterminant et valeurs propres`, r`Si $O$ est orthogonale, $\det O = \pm1$, et ses valeurs propres réelles éventuelles sont dans $\{-1, 1\}$. Dans $\mathbb C$, elles sont toutes de module $1$.`),
      thm(r`En dimension $2$`, r`$O_2(\mathbb R)$ contient exactement :
- les **rotations** $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$, de déterminant $1$ ;
- les **réflexions** $\begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}$, de déterminant $-1$, symétriques par rapport à une droite.`),
      thm(r`En dimension $3$`, r`Une matrice de $SO_3(\mathbb R)$ est une rotation autour d'un axe. L'axe est $\ker(O - I_3)$ et l'angle vérifie $\mathrm{tr}\,O = 1 + 2\cos\theta$.`),
      att(r`$\det O = \pm1$ ne suffit pas : $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a pour déterminant $1$ et n'est pas orthogonale.`),
    ], [
      vf(r`Le produit de deux réflexions du plan est une rotation.`, true, r`C'est une matrice orthogonale de déterminant $(-1) \times (-1) = 1$.`),
      qcm(r`Une rotation de $\mathbb R^3$ a pour trace $0$. Son angle (non orienté) est :`, [r`$\frac{2\pi}3$`, r`$\frac\pi2$`, r`$\frac\pi3$`, r`$\pi$`], r`$1 + 2\cos\theta = 0$ donne $\cos\theta = -\frac12$. C'est le cas de la permutation circulaire des trois axes.`),
      vf(r`Une matrice dont les colonnes sont deux à deux orthogonales est orthogonale.`, false, r`Il faut aussi que les colonnes soient de norme $1$. $2I_2$ est un contre-exemple.`),
    ]),
    etape(r`Endomorphismes symétriques`, [
      p(r`Dans un espace euclidien, chaque endomorphisme $u$ a un **adjoint** $u^*$, défini par $\langle u(x), y\rangle = \langle x, u^*(y)\rangle$. Dans une base orthonormée, sa matrice est la transposée de celle de $u$. Les endomorphismes égaux à leur adjoint sont les plus sympathiques.`),
      def(r`Endomorphisme symétrique`, r`$u$ est symétrique (ou autoadjoint) si $\langle u(x), y\rangle = \langle x, u(y)\rangle$ pour tous $x, y$. Cela équivaut à : sa matrice dans une base **orthonormée** est symétrique.`),
      thm(r`Deux faits clés`, r`Soit $u$ symétrique.
- Des vecteurs propres associés à des valeurs propres **distinctes** sont **orthogonaux**.
- Si $F$ est stable par $u$, alors $F^\perp$ aussi.`),
      ex(r`Preuve du premier point : si $u(x) = \lambda x$ et $u(y) = \mu y$, alors $\lambda\langle x, y\rangle = \langle u(x), y\rangle = \langle x, u(y)\rangle = \mu\langle x, y\rangle$. Comme $\lambda \neq \mu$, $\langle x, y\rangle = 0$.`, r`À savoir refaire`),
    ], [
      vf(r`Une projection orthogonale est un endomorphisme symétrique.`, true, r`$\langle p(x), y\rangle = \langle p(x), p(y)\rangle = \langle x, p(y)\rangle$, car $y - p(y)$ et $x - p(x)$ sont orthogonaux à $F$.`),
      vf(r`Si la matrice de $u$ dans une base quelconque est symétrique, alors $u$ est un endomorphisme symétrique.`, false, r`La base doit être orthonormée. Dans une base quelconque, la transposée n'est plus la matrice de l'adjoint.`),
      qcm(r`$A$ est symétrique réelle, $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ est propre pour $3$. Si $A$ a une autre valeur propre, un vecteur propre associé est :`, [r`$\begin{pmatrix} 2 \\ -1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 \\ 1 \end{pmatrix}$`, r`$\begin{pmatrix} -1 \\ -2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 \\ -2 \end{pmatrix}$`], r`Il doit être orthogonal au premier : $1 \times 2 + 2 \times (-1) = 0$.`),
    ]),
    etape(r`Le théorème spectral`, [
      thm(r`Théorème spectral`, r`Tout endomorphisme symétrique d'un espace euclidien est diagonalisable **dans une base orthonormée**. Pour une matrice $A$ symétrique **réelle**, il existe $P$ orthogonale et $D$ diagonale réelle telles que $$A = PDP^{\mathsf T}.$$`),
      p(r`Ce théorème donne trois choses d'un coup : les valeurs propres sont réelles, la matrice est diagonalisable, et on peut choisir des vecteurs propres orthonormés. Pas de $P^{-1}$ à calculer : c'est $P^{\mathsf T}$.`),
      thm(r`Matrices symétriques positives`, r`Pour $A$ symétrique réelle :
- $X^{\mathsf T}AX \ge 0$ pour tout $X$ $\iff$ toutes les valeurs propres sont $\ge 0$ ;
- $X^{\mathsf T}AX > 0$ pour tout $X \neq 0$ $\iff$ toutes les valeurs propres sont $> 0$.

De plus, si $\lambda_{\min}$ et $\lambda_{\max}$ sont les valeurs propres extrêmes : $\lambda_{\min}\|X\|^2 \le X^{\mathsf T}AX \le \lambda_{\max}\|X\|^2$.`),
      met(r`Le réflexe`, r`Dès que tu lis « symétrique réelle », écris : « D'après le théorème spectral, il existe une base orthonormée $(X_1, \dots, X_n)$ de vecteurs propres ». Puis décompose $X = \sum x_iX_i$ : $X^{\mathsf T}AX = \sum\lambda_ix_i^2$ et $\|X\|^2 = \sum x_i^2$.`),
      att(r`Le mot **réelle** est indispensable. $\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique complexe, non nulle et de carré nul : elle n'est pas diagonalisable.`),
    ], [
      vf(r`Une matrice symétrique réelle dont la seule valeur propre est $0$ est nulle.`, true, r`Elle est diagonalisable, donc semblable à la matrice nulle, donc nulle.`),
      qcm(r`$A$ est symétrique réelle de valeurs propres $1$, $2$ et $5$. Le maximum de $X^{\mathsf T}AX$ pour $\|X\| = 1$ vaut :`, [r`$5$`, r`$8$`, r`$25$`, r`$\sqrt{30}$`], r`$X^{\mathsf T}AX = \sum\lambda_ix_i^2 \le 5\sum x_i^2 = 5$, atteint pour $X$ vecteur propre unitaire associé à $5$.`),
      vf(r`Pour toute matrice $M \in M_n(\mathbb R)$, $M^{\mathsf T}M$ est diagonalisable à valeurs propres positives ou nulles.`, true, r`Elle est symétrique réelle, et $X^{\mathsf T}M^{\mathsf T}MX = \|MX\|^2 \ge 0$.`),
    ]),
  ),

  niveau(r`Formes quadratiques`,
    r`Passer d'une forme quadratique à sa matrice, la réduire par la méthode de Gauss et lire sa signature.`,
    etape(r`De la formule à la matrice`, [
      p(r`Une forme quadratique est un polynôme dont tous les termes sont de degré $2$, comme $q(x, y) = x^2 + 4xy + 3y^2$. On la rencontre dans l'étude des extremums, des coniques et des produits scalaires.`),
      def(r`Forme quadratique, forme polaire`, r`$q$ est une forme quadratique sur $E$ réel s'il existe une forme bilinéaire **symétrique** $b$ telle que $q(x) = b(x, x)$. Cette forme $b$, appelée forme polaire, est unique : $$b(x, y) = \frac12\big(q(x + y) - q(x) - q(y)\big).$$ Dans une base, $q(x) = X^{\mathsf T}AX$ avec $A$ symétrique.`),
      met(r`Écrire la matrice`, r`Les coefficients des carrés vont sur la diagonale. Le coefficient de $x_ix_j$ se **partage en deux** entre les positions $(i, j)$ et $(j, i)$. Pour $x^2 + 4xy + 3y^2$ : $\begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}$.`),
      att(r`Changer de base transforme $A$ en $P^{\mathsf T}AP$ (matrices **congruentes**), pas en $P^{-1}AP$. Les valeurs propres ne sont donc pas conservées, sauf si $P$ est orthogonale. Seuls leurs **signes** le sont.`),
    ], [
      qcm(r`La matrice de $q(x, y) = x^2 - 6xy + 2y^2$ est :`, [r`$\begin{pmatrix} 1 & -3 \\ -3 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & -6 \\ -6 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & -6 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 3 \\ 3 & 2 \end{pmatrix}$`], r`Le coefficient $-6$ se partage en deux moitiés $-3$.`),
      vf(r`$q(2x) = 2q(x)$ pour toute forme quadratique.`, false, r`$q(\lambda x) = \lambda^2q(x)$, donc $q(2x) = 4q(x)$.`),
      vf(r`$q(x, y) = xy$ est une forme quadratique.`, true, r`Sa matrice est $\begin{pmatrix} 0 & \frac12 \\ \frac12 & 0 \end{pmatrix}$.`),
    ]),
    etape(r`La réduction de Gauss`, [
      p(r`But : écrire $q$ comme combinaison de carrés de formes linéaires **indépendantes**. C'est la mise sous forme canonique du lycée, répétée variable par variable.`),
      met(r`S'il y a un carré`, r`Regroupe tous les termes contenant $x$ et complète le carré. Exemple :
$$x^2 + 4xy + 3y^2 = (x + 2y)^2 - 4y^2 + 3y^2 = (x + 2y)^2 - y^2.$$`),
      met(r`S'il n'y a aucun carré`, r`Utilise $xy = \frac14\big((x + y)^2 - (x - y)^2\big)$. S'il y a d'autres variables, écris d'abord $xy + xz + yz = (x + z)(y + z) - z^2$, puis applique la formule au produit.`),
      thm(r`Loi d'inertie de Sylvester`, r`Quelle que soit la réduction en carrés de formes linéaires indépendantes, le nombre $s$ de coefficients strictement positifs et le nombre $t$ de coefficients strictement négatifs sont toujours les mêmes. Le couple $(s, t)$ est la **signature** ; le rang est $s + t$.`),
      att(r`L'indépendance des formes linéaires est essentielle. $x^2 + y^2 + (x + y)^2$ comporte trois carrés, mais en dimension $2$ la signature est $(2, 0)$, pas $(3, 0)$.`),
    ], [
      qcm(r`La signature de $q(x, y) = x^2 + 4xy + 3y^2$ est :`, [r`$(1, 1)$`, r`$(2, 0)$`, r`$(0, 2)$`, r`$(1, 0)$`], r`$q = (x + 2y)^2 - y^2$. Tous les coefficients de $q$ sont positifs, et pourtant $q(-2, 1) = -1 < 0$.`),
      qcm(r`La signature de $q(x, y, z) = xy + xz + yz$ est :`, [r`$(1, 2)$`, r`$(2, 1)$`, r`$(3, 0)$`, r`$(1, 1)$`], r`$(x + z)(y + z) - z^2 = \frac14(x + y + 2z)^2 - \frac14(x - y)^2 - z^2$ : un carré positif et deux négatifs, indépendants.`),
      vf(r`La signature d'une forme quadratique peut se lire sur les signes des valeurs propres de sa matrice.`, true, r`Le théorème spectral donne $q = \sum\lambda_ix_i^2$ dans une base orthonormée : c'est une réduction en carrés indépendants.`),
    ]),
    etape(r`Voir la signature`, [
      p(r`En dimension $2$, la signature se voit : les zones où $q$ est positive et négative dessinent le plan.`),
      labo('quadratique'),
      met(r`En dimension $2$, sans calcul long`, r`Pour $A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$ : si $\det A > 0$, les valeurs propres ont le même signe, celui de $a$. Si $\det A < 0$, la signature est $(1, 1)$. C'est ce critère qui sert à classer les points critiques d'une fonction de deux variables, avec la matrice hessienne.`),
    ], [
      qcm(r`$q(x, y) = 2x^2 + 2xy + y^2$ est :`, [r`définie positive`, r`de signature $(1, 1)$`, r`dégénérée`, r`définie négative`], r`$\det\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} = 1 > 0$ et $a = 2 > 0$. On peut aussi écrire $q = x^2 + (x + y)^2$.`),
      vf(r`Une forme quadratique est définie positive si et seulement si c'est le carré de la norme associée à un produit scalaire.`, true, r`Sa forme polaire est bilinéaire, symétrique et définie positive : c'est un produit scalaire $b$, et $q(x) = b(x, x)$.`),
      vf(r`Si une forme quadratique sur $\mathbb R^3$ a pour signature $(2, 0)$, elle est définie positive.`, false, r`Son rang est $2 < 3$ : elle s'annule sur une droite. Par exemple $x^2 + y^2$ s'annule en $(0, 0, 1)$. Elle est positive, mais pas définie.`),
    ]),
  ),
);
