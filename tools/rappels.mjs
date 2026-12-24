// Cartes « rappel de cours » et figures : node tools/rappels.mjs
// Source unique des cartes de type "cours" (3 par chapitre) et des figures posées sur des cartes existantes.
// Le script réécrit la fin de chaque data/cartes/<chapitre>.json : on peut le relancer sans risque après une modification.
// Le texte est en String.raw : les antislashs LaTeX s'écrivent une seule fois. Ne pas y mettre d'accent grave.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dossier = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'cartes');
const r = String.raw;
const cours = {};      // chapitre -> cartes
// La bonne réponse est toujours écrite en premier : l'appli mélange les choix.
function c(ch, titre, enonce, question, choix, explication, figure) {
  const liste = cours[ch] = cours[ch] || [];
  const carte = { id: `${ch}-cours-${String(liste.length + 1).padStart(2, '0')}`, ch, type: 'cours', titre, enonce };
  if (figure) carte.figure = figure;
  liste.push(Object.assign(carte, { question, choix, bonne: 0, explication }));
}

/* ======================= ALGÈBRE ======================= */
c('arithmetique', r`Bézout et Gauss`,
  r`$a \wedge b = 1$ si et seulement s'il existe $(u, v) \in \mathbb Z^2$ tel que $au + bv = 1$. Lemme de Gauss : si $a \mid bc$ et $a \wedge b = 1$, alors $a \mid c$. **Méthode** pour $ax + by = c$ : on vérifie que $a \wedge b$ divise $c$, on trouve une solution particulière avec l'algorithme d'Euclide étendu, puis on obtient toutes les autres avec le lemme de Gauss.`,
  r`L'ensemble des solutions $(x, y) \in \mathbb Z^2$ de $5x + 3y = 1$ est :`,
  [r`$\{(2 + 3k,\ -3 - 5k),\ k \in \mathbb Z\}$`, r`$\{(2 + 5k,\ -3 - 3k),\ k \in \mathbb Z\}$`, r`$\{(2 + 3k,\ -3 + 5k),\ k \in \mathbb Z\}$`, r`$\{(2k,\ -3k),\ k \in \mathbb Z\}$`],
  r`Le couple $(2, -3)$ est solution, car $10 - 9 = 1$. Si $(x, y)$ est aussi solution, alors $5(x - 2) = -3(y + 3)$. Comme $3 \wedge 5 = 1$, le lemme de Gauss donne $3 \mid x - 2$, d'où $x = 2 + 3k$ puis $y = -3 - 5k$, et tous ces couples conviennent. On ajoute à $x$ un multiple du coefficient de $y$, et inversement, avec des signes opposés.`);
c('arithmetique', r`Fermat et Euler`,
  r`Si $p$ est premier et ne divise pas $a$, alors $a^{p-1} \equiv 1 \pmod p$. Plus généralement, si $a \wedge n = 1$, alors $a^{\varphi(n)} \equiv 1 \pmod n$. **Méthode** : pour calculer $a^k$ modulo $p$ quand $p$ ne divise pas $a$, on réduit l'exposant modulo $p - 1$.`,
  r`Le reste de la division de $3^{100}$ par $7$ est :`,
  [r`$4$`, r`$2$`, r`$1$`, r`$3$`],
  r`Comme $7$ est premier et ne divise pas $3$, on a $3^6 \equiv 1 \pmod 7$. Or $100 = 6 \times 16 + 4$, donc $3^{100} \equiv 3^4 = 81 = 77 + 4 \equiv 4 \pmod 7$.`);
c('arithmetique', r`Théorème chinois`,
  r`Si $m \wedge n = 1$, l'application $x \mapsto (x \bmod m,\ x \bmod n)$ est un isomorphisme d'anneaux de $\mathbb Z/mn\mathbb Z$ sur $\mathbb Z/m\mathbb Z \times \mathbb Z/n\mathbb Z$. Le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ a donc une solution, unique modulo $mn$. **Méthode** : si $mu + nv = 1$, alors $x_0 = a\,nv + b\,mu$ convient, car $nv \equiv 1 \pmod m$ et $mu \equiv 1 \pmod n$.`,
  r`Les entiers $x$ tels que $x \equiv 2 \pmod 3$ et $x \equiv 3 \pmod 5$ sont exactement ceux qui vérifient :`,
  [r`$x \equiv 8 \pmod{15}$`, r`$x \equiv 13 \pmod{15}$`, r`$x \equiv 11 \pmod{15}$`, r`$x \equiv 8 \pmod{30}$`],
  r`La relation de Bézout $3 \times 2 - 5 \times 1 = 1$ donne la solution $x_0 = 2 \times (-5) + 3 \times 6 = 8$, qui est unique modulo $15$. Modulo $30$, on oublierait $23$, qui est aussi solution.`);

c('anneaux-polynomes', r`Racines et multiplicité`,
  r`Sur un corps de caractéristique nulle, $a$ est racine de $P$ de multiplicité exactement $m$ si et seulement si $P(a) = P'(a) = \dots = P^{(m-1)}(a) = 0$ et $P^{(m)}(a) \neq 0$. Un polynôme non nul de degré $n$ a au plus $n$ racines comptées avec multiplicité : un polynôme de degré $\le n$ qui a $n + 1$ racines est nul.`,
  r`La multiplicité de $1$ comme racine de $P = X^4 - 4X + 3$ est :`,
  [r`$2$`, r`$1$`, r`$3$`, r`$4$`],
  r`On calcule $P(1) = 1 - 4 + 3 = 0$. Comme $P' = 4X^3 - 4$, on a $P'(1) = 0$. Enfin $P'' = 12X^2$, donc $P''(1) = 12 \neq 0$. La multiplicité est $2$, et en effet $P = (X - 1)^2(X^2 + 2X + 3)$.`);
c('anneaux-polynomes', r`Polynômes irréductibles`,
  r`Les irréductibles de $\mathbb C[X]$ sont les polynômes de degré $1$. Ceux de $\mathbb R[X]$ sont les polynômes de degré $1$ et ceux de degré $2$ à discriminant $< 0$. Dans $K[X]$, un polynôme de degré $2$ ou $3$ est irréductible si et seulement s'il n'a pas de racine dans $K$ ; c'est **faux dès le degré $4$**. Si un polynôme à coefficients entiers a une racine rationnelle $\frac pq$, écrite sous forme irréductible, alors $p$ divise le coefficient constant et $q$ divise le coefficient dominant.`,
  r`Lequel de ces polynômes est irréductible dans $\mathbb Q[X]$ ?`,
  [r`$X^3 - 2$`, r`$X^4 + 4$`, r`$X^4 + 2X^2 + 1$`, r`$X^3 - 3X + 2$`],
  r`Le polynôme $X^3 - 2$ est de degré $3$ et n'a pas de racine rationnelle, car les seules candidates $\pm 1$ et $\pm 2$ ne conviennent pas : il est irréductible. En revanche, $X^4 + 4 = (X^2 + 2X + 2)(X^2 - 2X + 2)$ est réductible sans avoir de racine réelle, $X^4 + 2X^2 + 1$ est égal à $(X^2 + 1)^2$, et $1$ est racine de $X^3 - 3X + 2$.`);
c('anneaux-polynomes', r`Relations coefficients-racines`,
  r`Si $P = a_n\prod_{i=1}^n (X - x_i)$, les fonctions symétriques élémentaires des racines valent $\sigma_k = (-1)^k \frac{a_{n-k}}{a_n}$ : en particulier $\sum x_i = -\frac{a_{n-1}}{a_n}$ et $\prod x_i = (-1)^n\frac{a_0}{a_n}$. **Méthode** : $\sum x_i^2 = \sigma_1^2 - 2\sigma_2$.`,
  r`Soient $x_1, x_2, x_3$ les racines complexes de $X^3 - 2X^2 + 5X - 1$. Alors $x_1^2 + x_2^2 + x_3^2$ vaut :`,
  [r`$-6$`, r`$14$`, r`$4$`, r`$-1$`],
  r`On lit $\sigma_1 = 2$ et $\sigma_2 = 5$, donc la somme des carrés vaut $2^2 - 2 \times 5 = -6$. Cette somme est négative, ce qui montre que les trois racines ne sont pas toutes réelles.`);

c('groupes', r`Théorème de Lagrange`,
  r`Dans un groupe fini $G$, l'ordre de tout sous-groupe, donc de tout élément, divise $|G|$ ; en particulier $g^{|G|} = e$. Un groupe d'ordre premier est cyclique. La réciproque est fausse : un diviseur de $|G|$ n'est pas toujours l'ordre d'un sous-groupe ($\mathfrak A_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$).`,
  r`Soit $G$ un groupe d'ordre $35$, et $H$, $K$ deux sous-groupes d'ordres $5$ et $7$. Alors $H \cap K$ :`,
  [r`est réduit à l'élément neutre`, r`est d'ordre $5$`, r`est d'ordre $7$`, r`est réduit au neutre seulement si $G$ est abélien`],
  r`$H \cap K$ est un sous-groupe de $H$ et de $K$ : son ordre divise $5$ et $7$, donc vaut $1$. Aucune hypothèse de commutativité n'est nécessaire.`);
c('groupes', r`Groupes cycliques`,
  r`Dans $\mathbb Z/n\mathbb Z$, la classe de $k$ est d'ordre $\frac{n}{n \wedge k}$ : elle engendre le groupe si et seulement si $k \wedge n = 1$. Un groupe cyclique d'ordre $n$ possède, pour chaque diviseur $d$ de $n$, un unique sous-groupe d'ordre $d$ et exactement $\varphi(d)$ éléments d'ordre $d$.`,
  r`Dans $\mathbb Z/12\mathbb Z$, le nombre d'éléments d'ordre $6$ est :`,
  [r`$2$`, r`$6$`, r`$1$`, r`$4$`],
  r`D'après le cours, il y en a $\varphi(6) = 2$. On peut aussi les trouver directement : l'ordre de $\bar k$ vaut $6$ quand $12 \wedge k = 2$, c'est-à-dire pour $k = 2$ ou $k = 10$.`);
c('groupes', r`Permutations : cycles, ordre, signature`,
  r`Toute permutation se décompose, de façon unique à l'ordre près, en produit de cycles à supports disjoints, qui commutent. Son ordre est le ppcm des longueurs des cycles. La signature est un morphisme vers $\{\pm 1\}$ ; un cycle de longueur $\ell$ a pour signature $(-1)^{\ell - 1}$.`,
  r`Dans $\mathfrak S_7$, la permutation $\sigma = (1\ 2\ 3)(4\ 5)(6\ 7)$ a pour ordre et pour signature :`,
  [r`ordre $6$, signature $+1$`, r`ordre $6$, signature $-1$`, r`ordre $12$, signature $+1$`, r`ordre $7$, signature $-1$`],
  r`L'ordre est $\mathrm{ppcm}(3, 2, 2) = 6$. La signature vaut $(+1)(-1)(-1) = +1$ : un $3$-cycle est pair, et les deux transpositions se compensent.`);

c('espaces-vectoriels', r`Théorème du rang`,
  r`Si $u \in \mathcal L(E, F)$ avec $E$ de dimension finie, alors $\dim E = \dim\ker u + \mathrm{rg}\,u$. On en déduit que, si $\dim E = \dim F$ est finie, $u$ injective $\iff$ $u$ surjective $\iff$ $u$ bijective. C'est faux en dimension infinie : la dérivation sur $\mathbb R[X]$ est surjective mais pas injective.`,
  r`Soit $u : \mathbb R_3[X] \to \mathbb R_3[X]$, $P \mapsto P - XP'$. Le rang de $u$ est :`,
  [r`$3$`, r`$4$`, r`$2$`, r`$1$`],
  r`Pour $P = a + bX + cX^2 + dX^3$, $u(P) = a - cX^2 - 2dX^3$. Le noyau est $\mathrm{Vect}(X)$, de dimension $1$, donc $\mathrm{rg}\,u = 4 - 1 = 3$.`);
c('espaces-vectoriels', r`Sommes directes et formule de Grassmann`,
  r`$\dim(F + G) = \dim F + \dim G - \dim(F \cap G)$. En dimension finie, $E = F \oplus G$ dès que deux des trois conditions suivantes sont vraies : $F \cap G = \{0\}$, $F + G = E$, $\dim F + \dim G = \dim E$. Pour trois sous-espaces ou plus, des intersections deux à deux nulles **ne suffisent pas** à avoir une somme directe.`,
  r`Dans $\mathbb R^4$, soient $F \neq G$ deux sous-espaces de dimension $3$. Alors $\dim(F \cap G)$ vaut :`,
  [r`$2$`, r`$1$`, r`$1$ ou $2$ selon les cas`, r`$3$`],
  r`$F + G$ contient strictement $F$ (sinon $G \subset F$ et, par égalité des dimensions, $G = F$), donc $\dim(F + G) = 4$. La formule de Grassmann donne $\dim(F \cap G) = 3 + 3 - 4 = 2$.`);
c('espaces-vectoriels', r`Changement de base et matrices semblables`,
  r`Si $P$ est la matrice de passage de $\mathcal B$ à $\mathcal B'$ (ses colonnes sont les vecteurs de $\mathcal B'$ écrits dans $\mathcal B$), alors $X = PX'$ et, pour un endomorphisme, $A' = P^{-1}AP$. Deux matrices semblables ont même rang, même trace, même déterminant, même polynôme caractéristique. **La réciproque est fausse.**`,
  r`Les matrices $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $I_2$ :`,
  [r`ont le même polynôme caractéristique mais ne sont pas semblables`, r`sont semblables, car elles ont même trace et même déterminant`, r`sont semblables, car elles ont le même polynôme caractéristique`, r`n'ont pas le même rang`],
  r`Les deux ont pour polynôme caractéristique $(X - 1)^2$ et sont de rang $2$. Mais la seule matrice semblable à $I_2$ est $P^{-1}I_2P = I_2$. La dimension de l'espace propre les distingue : $\dim\ker(A - I_2) = 1$, alors que $\dim\ker(I_2 - I_2) = 2$.`);

c('determinants-dualite', r`Règles de calcul du déterminant`,
  r`Le déterminant est multilinéaire et alterné par rapport aux colonnes (et aux lignes) : $C_i \leftarrow C_i + \lambda C_j$ ne le change pas, un échange de colonnes le multiplie par $-1$, et $\det(\lambda A) = \lambda^n\det A$. On a $\det(AB) = \det A\,\det B$ et, par blocs, $\det\begin{pmatrix} A & B \\ 0 & D \end{pmatrix} = \det A\,\det D$.`,
  r`Soit $A \in M_3(\mathbb R)$ avec $\det A = 2$. Alors $\det(-2A^{-1})$ vaut :`,
  [r`$-4$`, r`$-1$`, r`$4$`, r`$-16$`],
  r`$\det(-2A^{-1}) = (-2)^3\det(A^{-1}) = -8 \times \frac12 = -4$. Le piège est d'oublier la puissance $n = 3$ sur le scalaire.`);
c('determinants-dualite', r`Déterminant de Vandermonde`,
  r`$V(a_1, \dots, a_n) = \det\left(a_i^{\,j-1}\right) = \displaystyle\prod_{i < j}(a_j - a_i)$. Il est non nul si et seulement si les $a_i$ sont deux à deux distincts. **Usages types** : existence et unicité du polynôme d'interpolation, liberté de la famille $(x \mapsto e^{a_ix})$, liberté de vecteurs propres associés à des valeurs propres distinctes.`,
  r`Le déterminant $\begin{vmatrix} 1 & 1 & 1 \\ 1 & 2 & 4 \\ 1 & 3 & 9 \end{vmatrix}$ vaut :`,
  [r`$2$`, r`$6$`, r`$0$`, r`$-2$`],
  r`C'est $V(1, 2, 3) = (2 - 1)(3 - 1)(3 - 2) = 2$.`);
c('determinants-dualite', r`Formes linéaires et hyperplans`,
  r`En dimension finie $n$, le noyau d'une forme linéaire non nulle est un hyperplan, et deux formes linéaires non nulles ont le même noyau si et seulement si elles sont proportionnelles. Pour des formes $\varphi_1, \dots, \varphi_p$, on a $\dim\bigcap\ker\varphi_i = n - \mathrm{rg}(\varphi_1, \dots, \varphi_p)$. Un système de $p$ équations ne retire donc $p$ dimensions que si elles sont indépendantes.`,
  r`Dans $\mathbb R^4$, soit $F$ l'ensemble des $(x, y, z, t)$ tels que $x + y + z + t = 0$, $x - y + z - t = 0$ et $x + z = 0$. La dimension de $F$ est :`,
  [r`$2$`, r`$1$`, r`$3$`, r`$0$`],
  r`La troisième équation est la demi-somme des deux premières, qui sont indépendantes : le rang du système est $2$, donc $\dim F = 4 - 2 = 2$.`);

c('reduction', r`Critères de diagonalisabilité`,
  r`$u$ est diagonalisable si et seulement si $\chi_u$ est scindé et, pour chaque valeur propre $\lambda$, $\dim E_\lambda$ égale la multiplicité $m(\lambda)$. Autre critère : $u$ est diagonalisable si et seulement s'il existe un polynôme scindé à racines simples qui annule $u$. Il suffit que $u$ ait $n$ valeurs propres distinctes, où $n$ est la dimension de l'espace. On a toujours $1 \le \dim E_\lambda \le m(\lambda)$.`,
  r`La matrice $A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}$ :`,
  [r`n'est pas diagonalisable : $\dim E_2 = 1$ alors que $2$ est valeur propre double`, r`est diagonalisable, car $\chi_A$ est scindé`, r`est diagonalisable, car elle est triangulaire`, r`est diagonalisable sur $\mathbb C$ mais pas sur $\mathbb R$`],
  r`$\chi_A = (X - 2)^2(X - 3)$ est scindé, mais $A - 2I_3$ est de rang $2$, donc $\dim E_2 = 1 < 2$. Un polynôme caractéristique scindé assure seulement que la matrice est trigonalisable. Passer à $\mathbb C$ ne change rien : les dimensions des sous-espaces propres sont les mêmes.`);
c('reduction', r`Polynômes annulateurs`,
  r`Si $P(u) = 0$, toute valeur propre de $u$ est racine de $P$ (l'inclusion peut être stricte). Le polynôme minimal divise tout polynôme annulateur, et ses racines sont exactement les valeurs propres. Cayley-Hamilton : $\chi_u(u) = 0$. Lemme des noyaux : si $P = P_1P_2$ avec $P_1 \wedge P_2 = 1$, alors $\ker P(u) = \ker P_1(u) \oplus \ker P_2(u)$.`,
  r`Soit $A \in M_n(\mathbb R)$ telle que $A^3 = A$. Alors :`,
  [r`$A$ est diagonalisable et $\mathrm{Sp}(A) \subset \{-1, 0, 1\}$`, r`$\mathrm{Sp}(A) = \{-1, 0, 1\}$`, r`$A$ est inversible`, r`$A$ est la matrice d'une projection`],
  r`$X^3 - X = X(X - 1)(X + 1)$ est annulateur, scindé à racines simples : $A$ est diagonalisable et son spectre est inclus dans $\{-1, 0, 1\}$. L'inclusion peut être stricte ($A = I_n$), $A$ peut être nulle, et $A = -I_n$ n'est pas une projection.`);
c('reduction', r`Trace, déterminant et valeurs propres`,
  r`$u$ est trigonalisable si et seulement si $\chi_u$ est scindé, ce qui est toujours vrai sur $\mathbb C$. Alors $\mathrm{tr}\,u$ est la somme et $\det u$ le produit des valeurs propres comptées avec multiplicité, et les valeurs propres de $P(u)$ sont les $P(\lambda)$. **Méthode** pour $A^k$ : diagonaliser, ou diviser $X^k$ par un polynôme annulateur.`,
  r`Soit $A \in M_2(\mathbb R)$ avec $\mathrm{tr}\,A = 5$ et $\det A = 6$. Alors $\mathrm{tr}(A^2)$ vaut :`,
  [r`$13$`, r`$25$`, r`$36$`, r`$11$`],
  r`$\chi_A = X^2 - 5X + 6$ a pour racines $2$ et $3$ : les valeurs propres de $A^2$ sont $4$ et $9$, de somme $13$. Ou bien, par Cayley-Hamilton, $A^2 = 5A - 6I_2$ donc $\mathrm{tr}(A^2) = 5 \times 5 - 6 \times 2 = 13$.`);

c('quadratique-euclidien', r`Théorème spectral`,
  r`Toute matrice symétrique **réelle** est diagonalisable dans une base orthonormée : $A = PDP^{\mathsf T}$ avec $P$ orthogonale ; ses sous-espaces propres sont deux à deux orthogonaux. C'est faux pour une matrice symétrique complexe. On en déduit que, si $\lambda_{\min}$ et $\lambda_{\max}$ sont les valeurs propres extrêmes, alors $\lambda_{\min}\|X\|^2 \le X^{\mathsf T}AX \le \lambda_{\max}\|X\|^2$.`,
  r`Soit $q(x, y) = 2x^2 + 2xy + 2y^2$. Pour tout $(x, y) \in \mathbb R^2$ :`,
  [r`$x^2 + y^2 \le q(x, y) \le 3(x^2 + y^2)$`, r`$2(x^2 + y^2) \le q(x, y) \le 3(x^2 + y^2)$`, r`$0 \le q(x, y) \le 2(x^2 + y^2)$`, r`$q(x, y) \ge 3(x^2 + y^2)$`],
  r`La matrice de $q$ est $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, de valeurs propres $1$ et $3$. Les bornes sont atteintes : $q(1, -1) = 2 = 1 \times 2$ et $q(1, 1) = 6 = 3 \times 2$.`);
c('quadratique-euclidien', r`Projection orthogonale et distance`,
  r`Si $F$ est un sous-espace de dimension finie, de base orthonormée $(e_1, \dots, e_p)$, alors $p_F(x) = \sum \langle x, e_i\rangle e_i$ et $d(x, F) = \|x - p_F(x)\|$, avec $d(x, F)^2 = \|x\|^2 - \|p_F(x)\|^2$. Pour un hyperplan $F = a^\perp$ : $d(x, F) = \frac{|\langle x, a\rangle|}{\|a\|}$. **Réflexe** : un $\inf_{a, b}\int (f(t) - a - bt)^2\,\mathrm dt$ est le carré d'une distance à un sous-espace.`,
  r`Dans $\mathbb R^3$ euclidien usuel, la distance de $(1, 2, 3)$ au plan d'équation $x + y + z = 0$ vaut :`,
  [r`$2\sqrt3$`, r`$6$`, r`$\sqrt3$`, r`$\sqrt{14}$`],
  r`Le plan est l'orthogonal de $a = (1, 1, 1)$ : la distance vaut $\frac{|1 + 2 + 3|}{\sqrt3} = \frac{6}{\sqrt3} = 2\sqrt3$. La valeur $\sqrt{14}$ est la norme du vecteur, c'est-à-dire sa distance à l'origine.`);
c('quadratique-euclidien', r`Réduction de Gauss et signature`,
  r`Toute forme quadratique réelle s'écrit comme combinaison linéaire de carrés de formes linéaires **indépendantes** (réduction de Gauss). Le nombre $p$ de coefficients $> 0$ et le nombre $q$ de coefficients $< 0$ ne dépendent pas de la décomposition (loi d'inertie de Sylvester) : $(p, q)$ est la signature, $p + q$ le rang. Pour un terme rectangle seul : $ab = \frac14\left[(a + b)^2 - (a - b)^2\right]$.`,
  r`La signature de la forme quadratique $q(x, y, z) = xy + yz$ sur $\mathbb R^3$ est :`,
  [r`$(1, 1)$`, r`$(2, 0)$`, r`$(2, 1)$`, r`$(1, 2)$`],
  r`$q = y(x + z) = \frac14\left[(x + y + z)^2 - (x - y + z)^2\right]$, et les deux formes linéaires sont indépendantes, donc la signature est $(1, 1)$ et le rang vaut $2$. La forme est dégénérée : son noyau est la droite dirigée par $(1, 0, -1)$.`);

/* ======================= ANALYSE ======================= */
c('reels-suites', r`Borne supérieure, suites monotones`,
  r`Toute partie non vide et majorée de $\mathbb R$ admet une borne supérieure. $M = \sup A$ si et seulement si $M$ majore $A$ et il existe une suite d'éléments de $A$ qui converge vers $M$. Toute suite croissante majorée converge vers sa borne supérieure. Bolzano-Weierstrass : toute suite réelle bornée admet une sous-suite convergente.`,
  r`Soit $A = \left\{\frac{n}{n+1} - \frac1m\ :\ n, m \in \mathbb N^*\right\}$. Alors :`,
  [r`$\sup A = 1$ n'est pas atteint, et $\min A = -\frac12$`, r`$\max A = 1$ et $\min A = -\frac12$`, r`$\sup A = 1$ et $\inf A = -1$, aucun des deux n'étant atteint`, r`$\sup A = 1$ n'est pas atteint, et $\inf A = 0$`],
  r`Chaque élément est strictement inférieur à $1$, et la suite $\frac{n}{n+1} - \frac1n$, formée d'éléments de $A$, tend vers $1$ : donc $\sup A = 1$, et cette borne n'est pas atteinte. À l'inverse, $\frac{n}{n+1} \ge \frac12$ et $\frac1m \le 1$, donc tout élément est supérieur ou égal à $-\frac12$, et cette valeur est atteinte pour $n = m = 1$.`);
c('reels-suites', r`Suites récurrentes $u_{n+1} = f(u_n)$`,
  r`**Méthode** : trouver un intervalle $I$ stable par $f$ contenant $u_0$. Si $f$ est croissante sur $I$, $(u_n)$ est monotone, de sens donné par le signe de $u_1 - u_0$. Si $f$ est décroissante, $(u_{2n})$ et $(u_{2n+1})$ sont monotones de sens contraires. Si $(u_n)$ converge vers $\ell \in I$ et si $f$ est continue en $\ell$, alors $f(\ell) = \ell$.`,
  r`Soit $u_0 = 1$ et $u_{n+1} = \sqrt{2 + u_n}$. La suite $(u_n)$ :`,
  [r`est croissante et converge vers $2$`, r`est croissante et tend vers $+\infty$`, r`est décroissante et converge vers $2$`, r`n'est pas monotone, mais converge vers $2$`],
  r`$[0, 2]$ est stable par $f : x \mapsto \sqrt{2 + x}$, qui est croissante, et $u_1 = \sqrt3 > u_0$ : la suite croît, majorée par $2$. Sa limite vérifie $\ell^2 = 2 + \ell$ avec $\ell \ge 0$, donc $\ell = 2$.`,
  { x: [-0.3, 3], y: [-0.3, 3], unites: false, legende: r`L'escalier entre la courbe de $f$ et la droite $y = x$.`, el: [
    { t: 'f', e: 'x', c: 'd', tirets: true }, { t: 'f', e: 'sqrt(2+x)', de: -0.3 },
    { t: 'seg', a: [1, 0], b: [1, 1.732], c: 'm' }, { t: 'seg', a: [1, 1.732], b: [1.732, 1.732], c: 'm' },
    { t: 'seg', a: [1.732, 1.732], b: [1.732, 1.932], c: 'm' }, { t: 'seg', a: [1.732, 1.932], b: [1.932, 1.932], c: 'm' },
    { t: 'pt', p: [1, 0], n: 'u₀', pos: 'se', c: 'm' }, { t: 'pt', p: [2, 2], n: 'ℓ', pos: 'se', c: 'b' }] });
c('reels-suites', r`Équivalents et croissances comparées`,
  r`$u_n \sim v_n$ signifie $u_n - v_n = o(v_n)$. On multiplie et on divise des équivalents, mais on **ne les ajoute pas** et on ne les compose pas par $\exp$ ; pour une puissance variable, passer au logarithme avec un développement limité. Croissances comparées, où $a_n \ll b_n$ signifie $a_n = o(b_n)$ : $(\ln n)^a \ll n^b \ll c^n \ll n! \ll n^n$ pour $b > 0$, $c > 1$. Stirling : $n! \sim \sqrt{2\pi n}\left(\frac ne\right)^n$.`,
  r`La suite $u_n = \left(1 + \frac1n\right)^{n^2} e^{-n}$ a pour limite :`,
  [r`$e^{-1/2}$`, r`$1$`, r`$0$`, r`$e^{1/2}$`],
  r`On passe au logarithme : $\ln u_n = n^2\ln\left(1 + \frac1n\right) - n = n^2\left(\frac1n - \frac1{2n^2} + o\left(\frac1{n^2}\right)\right) - n \to -\frac12$. Répondre $1$, c'est élever à la puissance $n$ l'équivalent $\left(1 + \frac1n\right)^n \sim e$, ce qui est interdit car l'exposant varie avec $n$.`);

c('series', r`Comparaison des séries à termes positifs`,
  r`Pour des séries **à termes positifs** : si $u_n \sim v_n$, les séries $\sum u_n$ et $\sum v_n$ sont de même nature ; si $u_n = O(v_n)$ et $\sum v_n$ converge, alors $\sum u_n$ converge. Référence : $\sum\frac1{n^\alpha}$ converge si et seulement si $\alpha > 1$. Avec des termes de signe variable, un équivalent ne suffit plus.`,
  r`Soit $u_n = \frac1n - \ln\left(1 + \frac1n\right)$ pour $n \ge 1$. Alors :`,
  [r`$u_n \sim \frac{1}{2n^2}$ et la série $\sum u_n$ converge`, r`$u_n \sim \frac1n$ et la série $\sum u_n$ diverge`, r`$u_n \sim \frac{1}{n^2}$ et la série $\sum u_n$ converge`, r`$u_n \sim -\frac{1}{2n^2}$ et la série $\sum u_n$ converge`],
  r`Le développement $\ln(1 + x) = x - \frac{x^2}2 + o(x^2)$ donne $u_n \sim \frac1{2n^2} > 0$ : la série converge par comparaison à une série de Riemann. Sa somme est la constante d'Euler $\gamma$.`);
c('series', r`Séries alternées`,
  r`Si $(a_n)$ **décroît** vers $0$, la série $\sum(-1)^na_n$ converge, son reste $R_n$ est du signe de son premier terme et $|R_n| \le a_{n+1}$. La décroissance est indispensable. **Méthode** quand elle manque : faire un développement asymptotique du terme général et étudier chaque morceau.`,
  r`Pour $n \ge 2$, soit $u_n = \dfrac{(-1)^n}{\sqrt n + (-1)^n}$. La série $\sum u_n$ :`,
  [r`diverge, car $u_n = \frac{(-1)^n}{\sqrt n} - \frac1n + O\left(n^{-3/2}\right)$`, r`converge par le critère des séries alternées`, r`converge, car $u_n \sim \frac{(-1)^n}{\sqrt n}$ dont la série converge`, r`converge absolument`],
  r`$u_n = \frac{(-1)^n}{\sqrt n}\left(1 + \frac{(-1)^n}{\sqrt n}\right)^{-1}$ se développe en une série alternée convergente, moins $\frac1n$ (divergente), plus un terme absolument sommable : la série diverge. Le critère des séries alternées ne s'applique pas ($|u_n|$ ne décroît pas), et un équivalent ne permet pas de conclure quand le signe varie.`);
c('series', r`Comparaison série-intégrale`,
  r`Si $f$ est continue, positive et décroissante sur $[1, +\infty[$ : $\displaystyle\int_k^{k+1} f \le f(k) \le \int_{k-1}^k f$, l'inégalité de droite valant pour $k \ge 2$. Donc $\sum f(n)$ et $\int_1^{+\infty} f$ sont de même nature. En sommant l'encadrement, on obtient un équivalent des sommes partielles dans le cas divergent, et un encadrement des restes dans le cas convergent, qui donne un équivalent si les deux intégrales sont équivalentes.`,
  r`Un équivalent du reste $R_n = \displaystyle\sum_{k=n+1}^{+\infty}\frac1{k^2}$ est :`,
  [r`$\dfrac1n$`, r`$\dfrac1{n^2}$`, r`$\dfrac1{2n}$`, r`$\dfrac{\pi^2}{6n}$`],
  r`En sommant l'encadrement pour $k \ge n + 1$ : $\frac{1}{n+1} = \int_{n+1}^{+\infty}\frac{\mathrm dt}{t^2} \le R_n \le \int_n^{+\infty}\frac{\mathrm dt}{t^2} = \frac1n$, donc $R_n \sim \frac1n$. Le reste est bien plus gros que son premier terme $\frac{1}{(n+1)^2}$.`,
  { x: [-0.4, 5.6], y: [-0.15, 1.25], h: 0.55, unites: false, legende: r`Le rectangle de base $[k-1, k]$ et de hauteur $f(k)$ tient sous la courbe.`, el: [
    { t: 'poly', pts: [[1, 0], [1, 0.5], [2, 0.5], [2, 0]], plein: true, c: 'm' }, { t: 'poly', pts: [[2, 0], [2, 0.3333], [3, 0.3333], [3, 0]], plein: true, c: 'm' },
    { t: 'poly', pts: [[3, 0], [3, 0.25], [4, 0.25], [4, 0]], plein: true, c: 'm' }, { t: 'poly', pts: [[4, 0], [4, 0.2], [5, 0.2], [5, 0]], plein: true, c: 'm' },
    { t: 'f', e: '1/x', de: 0.8, a: 5.6 }, { t: 'txt', p: [1.5, 0.5], s: 'f(2)', pos: 'n' }, { t: 'txt', p: [2.5, 0.3333], s: 'f(3)', pos: 'n' }] });

c('fonctions', r`Accroissements finis`,
  r`**Égalité** : si $f$, à valeurs **réelles**, est continue sur $[a, b]$ et dérivable sur $]a, b[$, il existe $c \in ]a, b[$ tel que $f(b) - f(a) = f'(c)(b - a)$. **Inégalité**, valable aussi pour des fonctions à valeurs vectorielles : si $\|f'\| \le M$, alors $\|f(b) - f(a)\| \le M|b - a|$. **Limite de la dérivée** : si $f$ est continue sur $I$, dérivable sur $I \setminus \{a\}$ et si $f'(x) \to \ell$ en $a$, alors $f$ est dérivable en $a$ et $f'(a) = \ell$.`,
  r`La plus petite constante $k$ telle que $|\arctan x - \arctan y| \le k|x - y|$ pour tous réels $x, y$ est :`,
  [r`$k = 1$`, r`$k = \frac\pi2$`, r`$k = \frac12$`, r`il n'existe pas de telle constante`],
  r`$|\arctan'(t)| = \frac{1}{1 + t^2} \le 1$, donc $k = 1$ convient par l'inégalité des accroissements finis. On ne peut pas faire mieux : en prenant $y = 0$, $\frac{\arctan x}{x} \to 1$ quand $x \to 0$.`);
c('fonctions', r`Les trois formules de Taylor`,
  r`**Taylor-Young** ($f$ $n$ fois dérivable en $a$) est un résultat local, qui sert aux limites et aux développements limités. La formule avec **reste intégral** ($f$ de classe $\mathcal C^{n+1}$) est globale et exacte : $f(b) = \displaystyle\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(b-a)^k + \int_a^b\frac{(b-t)^n}{n!}f^{(n+1)}(t)\,\mathrm dt$. L'inégalité de **Taylor-Lagrange** s'en déduit : si $|f^{(n+1)}| \le M$ entre $a$ et $b$, le reste est majoré en valeur absolue par $\frac{M|b-a|^{n+1}}{(n+1)!}$. Pour une inégalité valable sur tout un intervalle, on n'utilise jamais Taylor-Young.`,
  r`Quel encadrement est vrai pour tout $x \ge 0$ ?`,
  [r`$x - \frac{x^3}{6} \le \sin x \le x$`, r`$x \le \sin x \le x + \frac{x^3}{6}$`, r`$x - \frac{x^2}{2} \le \sin x \le x - \frac{x^3}{6}$`, r`$1 - \frac{x^2}{2} \le \sin x \le x$`],
  r`L'inégalité de Taylor-Lagrange à l'ordre $2$ en $0$ donne $|\sin x - x| \le \frac{x^3}{6}$ pour $x \ge 0$, d'où la minoration. La majoration $\sin x \le x$ s'obtient en intégrant $\cos t \le 1$ sur $[0, x]$. La majoration par $x - \frac{x^3}{6}$ est fausse près de $0$, car le terme suivant du développement est $+\frac{x^5}{120}$. La minoration par $1 - \frac{x^2}{2}$ est fausse en $x = 0$, où elle donnerait $1 \le 0$.`);
c('fonctions', r`Convexité`,
  r`Une fonction convexe sur un intervalle a son graphe **sous ses cordes** et, si elle est dérivable, **au-dessus de ses tangentes**. Si $f$ est dérivable, elle est convexe si et seulement si $f'$ est croissante. Si elle est deux fois dérivable, elle est convexe si et seulement si $f'' \ge 0$. Inégalité de Jensen, pour $f$ convexe : $f\left(\sum\lambda_ix_i\right) \le \sum\lambda_if(x_i)$ pour des $\lambda_i \ge 0$ de somme $1$. Beaucoup d'inégalités classiques expriment la position d'une courbe par rapport à une tangente ou à une corde.`,
  r`Quel encadrement est vrai pour tout $x \in \left[0, \frac\pi2\right]$ ?`,
  [r`$\frac2\pi x \le \sin x \le x$`, r`$\sin x \le \frac2\pi x \le x$`, r`$\frac x2 \le \sin x \le \frac2\pi x$`, r`$x \le \sin x \le \frac\pi2 x$`],
  r`Sur $\left[0, \frac\pi2\right]$, $\sin'' = -\sin \le 0$ : le sinus est concave, donc au-dessus de sa corde entre $0$ et $\frac\pi2$ (la droite $y = \frac2\pi x$) et sous sa tangente en $0$ (la droite $y = x$).`,
  { x: [-2.2, 1.7], y: [-0.6, 3.9], h: 0.8, legende: r`$\exp$ est convexe : sous sa corde, au-dessus de sa tangente.`, el: [
    { t: 'f', e: 'exp(x)' }, { t: 'droite', a: [0, 1], b: [1, 2], c: 'm', tirets: true }, { t: 'seg', a: [-1.5, 0.2231], b: [1.2, 3.3201], c: 'b' },
    { t: 'pt', p: [0, 1], c: 'm' }, { t: 'pt', p: [-1.5, 0.2231], c: 'b' }, { t: 'pt', p: [1.2, 3.3201], c: 'b' }] });

c('integration', r`Intégrales de référence`,
  r`$\displaystyle\int_1^{+\infty}\frac{\mathrm dt}{t^\alpha}$ converge si et seulement si $\alpha > 1$ ; $\displaystyle\int_0^1\frac{\mathrm dt}{t^\alpha}$ si et seulement si $\alpha < 1$. Pour une fonction **positive**, on conclut par comparaison ($\le$, $O$, $\sim$) avec ces références. **Méthode** : étudier chaque borne impropre séparément ; l'intégrale converge quand elle converge en chacune.`,
  r`L'intégrale $\displaystyle\int_0^{+\infty}\frac{\mathrm dt}{t^\alpha(1 + t)}$ converge si et seulement si :`,
  [r`$0 < \alpha < 1$`, r`$\alpha < 1$`, r`$\alpha > 0$`, r`$\alpha > 1$`],
  r`En $0$, la fonction est équivalente à $\frac1{t^\alpha}$ : il faut $\alpha < 1$. En $+\infty$, elle est équivalente à $\frac{1}{t^{\alpha + 1}}$ : il faut $\alpha + 1 > 1$, c'est-à-dire $\alpha > 0$. Les deux conditions ensemble donnent $0 < \alpha < 1$.`);
c('integration', r`Convergence dominée`,
  r`Si $(f_n)$ converge simplement vers $f$ sur $I$ (fonctions continues par morceaux) et s'il existe $\varphi$ intégrable sur $I$, **indépendante de $n$**, telle que $|f_n| \le \varphi$ pour tout $n$, alors $\displaystyle\int_I f_n \to \int_I f$. La convergence uniforme n'est pas nécessaire ; sur un intervalle non borné, elle ne suffit d'ailleurs pas.`,
  r`La limite de $I_n = \displaystyle\int_0^n\left(1 - \frac tn\right)^n e^{t/2}\,\mathrm dt$ est :`,
  [r`$2$`, r`$1$`, r`$+\infty$`, r`$\frac12$`],
  r`On pose $f_n(t) = \left(1 - \frac tn\right)^n e^{t/2}$ sur $[0, n]$ et $0$ au-delà. Alors $f_n(t) \to e^{-t/2}$, et $\ln(1 - u) \le -u$ donne $0 \le f_n(t) \le e^{-t}e^{t/2} = e^{-t/2}$, intégrable sur $[0, +\infty[$. Par convergence dominée, $I_n \to \int_0^{+\infty}e^{-t/2}\,\mathrm dt = 2$.`);
c('integration', r`Dériver une intégrale à paramètre`,
  r`Soit $F(x) = \displaystyle\int_I f(x, t)\,\mathrm dt$. Si $f(x, \cdot)$ est intégrable pour tout $x$, si $f(\cdot, t)$ est de classe $\mathcal C^1$ sur $J$, si $\frac{\partial f}{\partial x}(x, \cdot)$ est continue par morceaux et si $\left|\frac{\partial f}{\partial x}(x, t)\right| \le \varphi(t)$ avec $\varphi$ intégrable et indépendante de $x$, alors $F$ est $\mathcal C^1$ et $F'(x) = \displaystyle\int_I\frac{\partial f}{\partial x}(x, t)\,\mathrm dt$. La **domination sur tout segment** de $J$ suffit : la dérivabilité est une propriété locale.`,
  r`Pour montrer que $F(x) = \displaystyle\int_0^{+\infty}\frac{e^{-xt}}{1 + t^2}\,\mathrm dt$ est $\mathcal C^1$ sur $]0, +\infty[$, on domine $\left|\frac{\partial f}{\partial x}(x, t)\right| = \frac{t\,e^{-xt}}{1 + t^2}$ par :`,
  [r`$\frac{t\,e^{-at}}{1 + t^2}$ pour $x \ge a$, où $a > 0$ est quelconque`, r`$\frac{t}{1 + t^2}$ pour tout $x > 0$`, r`$\frac{1}{1 + t^2}$ pour tout $x > 0$`, r`$t\,e^{-xt}$, qui est intégrable pour chaque $x > 0$`],
  r`Sur $[a, +\infty[$, $e^{-xt} \le e^{-at}$ et le majorant est intégrable ; tout $x > 0$ est dans un tel intervalle. $\frac{t}{1 + t^2}$ n'est pas intégrable, $\frac1{1 + t^2}$ ne majore pas pour $x$ petit, et $t\,e^{-xt}$ dépend de $x$.`);

c('analyse-numerique', r`Point fixe et méthode de Newton`,
  r`Si $g$ envoie un intervalle fermé $I$ dans lui-même et est $k$-lipschitzienne avec $k < 1$, elle a un unique point fixe $\ell$ et $|u_n - \ell| \le k^n|u_0 - \ell|$. **Méthode de Newton** : pour résoudre $f(x) = 0$, on pose $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$, qui est l'abscisse du point où la tangente en $x_n$ coupe l'axe. Si $f$ est $\mathcal C^2$ et $f'(\ell) \neq 0$, la convergence est quadratique près de $\ell$ : $|x_{n+1} - \ell| \le C|x_n - \ell|^2$.`,
  r`Appliquée à $f(x) = x^2 - 2$, la méthode de Newton donne la récurrence :`,
  [r`$x_{n+1} = \frac12\left(x_n + \frac{2}{x_n}\right)$`, r`$x_{n+1} = x_n - \frac{x_n^2 - 2}{2}$`, r`$x_{n+1} = \frac{2}{x_n}$`, r`$x_{n+1} = x_n + \frac{x_n^2 - 2}{2x_n}$`],
  r`Comme $f'(x) = 2x$, on calcule $x_n - \frac{x_n^2 - 2}{2x_n} = \frac{x_n}2 + \frac1{x_n}$. C'est l'algorithme de Héron pour $\sqrt2$. À chaque étape le nombre de décimales exactes double à peu près.`,
  { x: [-0.3, 2.8], y: [-2.4, 4.2], h: 0.85, unites: false, legende: r`Chaque tangente donne l'itéré suivant.`, el: [
    { t: 'f', e: 'x*x-2', de: 0.2, a: 2.6 },
    { t: 'seg', a: [2.4, 0], b: [2.4, 3.76], c: 'd', tirets: true }, { t: 'seg', a: [2.4, 3.76], b: [1.6167, 0], c: 'm' },
    { t: 'seg', a: [1.6167, 0], b: [1.6167, 0.6136], c: 'd', tirets: true }, { t: 'seg', a: [1.6167, 0.6136], b: [1.4269, 0], c: 'm' },
    { t: 'pt', p: [2.4, 0], n: 'x₀', pos: 's', c: 'm' }, { t: 'pt', p: [1.6167, 0], n: 'x₁', pos: 'se', c: 'm' }, { t: 'pt', p: [1.4269, 0], n: 'x₂', pos: 'so', c: 'm' }] });
c('analyse-numerique', r`Interpolation de Lagrange`,
  r`Pour $x_0, \dots, x_n$ deux à deux distincts, il existe un unique $P \in \mathbb R_n[X]$ tel que $P(x_i) = f(x_i)$ pour tout $i$. Si $f$ est de classe $\mathcal C^{n+1}$ sur un intervalle qui contient les $x_i$ et $x$, il existe $\xi$ dans cet intervalle tel que $f(x) - P(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\displaystyle\prod_{i=0}^n(x - x_i)$. Augmenter le nombre de points équirépartis ne garantit pas la convergence (phénomène de Runge).`,
  r`Le polynôme de degré $\le 2$ qui prend les valeurs $1$, $0$, $1$ en $-1$, $0$, $1$ est :`,
  [r`$X^2$`, r`$1 - X^2$`, r`$\frac{X^2 + X}{2}$`, r`$2X^2 - 1$`],
  r`Le polynôme $X^2$ convient, et l'interpolant est unique dans $\mathbb R_2[X]$ : il est donc inutile de calculer les polynômes de Lagrange. C'est aussi l'interpolant de $|x|$ en ces trois points.`);
c('analyse-numerique', r`Calcul approché d'intégrales`,
  r`On découpe $[a, b]$ en $n$ pas égaux et on note $M_k = \sup|f^{(k)}|$. L'erreur des rectangles à gauche est au plus $\frac{M_1(b-a)^2}{2n}$, celle des trapèzes au plus $\frac{M_2(b-a)^3}{12n^2}$ et celle du point milieu au plus $\frac{M_2(b-a)^3}{24n^2}$. Celle de Simpson est en $O\left(\frac1{n^4}\right)$ si $f$ est de classe $\mathcal C^4$. Une méthode est d'ordre $p$ si elle est exacte sur $\mathbb R_p[X]$, mais pas sur $\mathbb R_{p+1}[X]$.`,
  r`Pour une fonction **convexe** sur $[a, b]$, la méthode des trapèzes donne une valeur :`,
  [r`supérieure ou égale à l'intégrale`, r`inférieure ou égale à l'intégrale`, r`toujours égale à l'intégrale`, r`dont on ne peut pas prévoir la position par rapport à l'intégrale`],
  r`Sur chaque pas, le trapèze est limité par une corde, et une fonction convexe est sous ses cordes : les trapèzes surestiment l'intégrale. À l'inverse, le point milieu la sous-estime, car une fonction convexe est au-dessus de sa tangente au milieu.`,
  { x: [-0.4, 4.5], y: [-0.3, 2.2], unites: false, legende: r`Méthode des trapèzes : la courbe est remplacée par ses cordes.`, el: [
    { t: 'poly', pts: [[0, 0], [0, 1.2], [1, 1.778], [1, 0]], plein: true, c: 'm' }, { t: 'poly', pts: [[1, 0], [1, 1.778], [2, 1.509], [2, 0]], plein: true, c: 'm' },
    { t: 'poly', pts: [[2, 0], [2, 1.509], [3, 0.787], [3, 0]], plein: true, c: 'm' }, { t: 'poly', pts: [[3, 0], [3, 0.787], [4, 0.670], [4, 0]], plein: true, c: 'm' },
    { t: 'f', e: '1.2+0.6*sin(1.3*x)', de: 0, a: 4 }] });

c('series-entieres', r`Rayon de convergence`,
  r`$R = \sup\{r \ge 0 : (a_nr^n) \text{ est bornée}\}$. La série converge absolument pour $|z| < R$, diverge grossièrement pour $|z| > R$ ; sur le cercle, tout peut arriver. Règle de d'Alembert : si $a_n \neq 0$ à partir d'un certain rang et si $\left|\frac{a_{n+1}}{a_n}\right| \to \ell$, alors $R = \frac1\ell$ (soit $+\infty$ si $\ell = 0$, et $0$ si $\ell = +\infty$). Si $a_n \sim b_n$, les rayons sont égaux ; $\sum a_nz^n$ et $\sum na_nz^n$ ont le même rayon.`,
  r`Le rayon de convergence de $\displaystyle\sum\binom{2n}{n}z^n$ est :`,
  [r`$\frac14$`, r`$4$`, r`$\frac12$`, r`$1$`],
  r`$\binom{2n+2}{n+1}\Big/\binom{2n}{n} = \frac{(2n+2)(2n+1)}{(n+1)^2} \to 4$, donc $R = \frac14$. Pour $|x| < \frac14$, la somme vaut $\frac{1}{\sqrt{1 - 4x}}$.`);
c('series-entieres', r`Régularité de la somme`,
  r`Sur $]-R, R[$, la somme $f$ d'une série entière est de classe $\mathcal C^\infty$, se dérive et s'intègre **terme à terme** avec le même rayon, et $a_n = \frac{f^{(n)}(0)}{n!}$ : le développement est unique. La convergence est normale sur tout segment de $]-R, R[$, en général pas sur $]-R, R[$ entier.`,
  r`Pour $|x| < 1$, la somme $\displaystyle\sum_{n=1}^{+\infty}nx^n$ vaut :`,
  [r`$\dfrac{x}{(1 - x)^2}$`, r`$\dfrac{1}{(1 - x)^2}$`, r`$\dfrac{x}{1 - x}$`, r`$\dfrac{x}{(1 + x)^2}$`],
  r`On dérive $\frac{1}{1 - x} = \sum_{n \ge 0}x^n$ terme à terme : $\frac{1}{(1 - x)^2} = \sum_{n \ge 1}nx^{n-1}$, puis on multiplie par $x$.`);
c('series-entieres', r`Développements usuels et méthodes`,
  r`$e^x = \sum\frac{x^n}{n!}$ ($R = +\infty$) ; $\frac{1}{1 - x} = \sum x^n$, $\ln(1 + x) = \sum_{n \ge 1}\frac{(-1)^{n-1}x^n}{n}$ et $(1 + x)^\alpha = \sum\binom\alpha nx^n$ ($R = 1$, sauf si $\alpha \in \mathbb N$, où la somme est finie). **Méthodes** pour développer : dériver ou intégrer un développement connu, produit de Cauchy, équation différentielle. Une fonction $\mathcal C^\infty$ n'est pas toujours développable ($x \mapsto e^{-1/x^2}$ prolongée par $0$).`,
  r`Sur $]-1, 1[$, le développement en série entière de $\arctan x$ est :`,
  [r`$\displaystyle\sum_{n \ge 0}\frac{(-1)^nx^{2n+1}}{2n+1}$`, r`$\displaystyle\sum_{n \ge 0}\frac{(-1)^nx^{2n+1}}{(2n+1)!}$`, r`$\displaystyle\sum_{n \ge 0}\frac{x^{2n+1}}{2n+1}$`, r`$\displaystyle\sum_{n \ge 0}(-1)^nx^{2n}$`],
  r`On intègre terme à terme $\arctan'(x) = \frac{1}{1 + x^2} = \sum(-1)^nx^{2n}$, avec $\arctan 0 = 0$. Avec des factorielles, on obtient $\sin x$ ; sans les signes, $\frac12\ln\frac{1+x}{1-x}$.`);

c('topologie', r`Compacité`,
  r`En dimension finie, les compacts sont les fermés bornés ; c'est faux en dimension infinie. Une fonction continue sur un compact est bornée, atteint ses bornes et est uniformément continue (Heine). **Méthode** pour un extremum sur un fermé non borné : utiliser le comportement à l'infini pour se ramener à un compact.`,
  r`Soit $f : \mathbb R^n \to \mathbb R$ continue telle que $f(x) \to +\infty$ quand $\|x\| \to +\infty$. Alors $f$ :`,
  [r`admet un minimum global`, r`admet un maximum global`, r`est uniformément continue`, r`est bornée`],
  r`Il existe $r$ tel que $f(x) > f(0)$ dès que $\|x\| > r$. Sur la boule fermée de rayon $r$, compacte, $f$ atteint un minimum, qui est $\le f(0)$ donc global. La fonction $f(x) = \|x\|^2$ met en défaut les autres choix : elle n'est ni majorée, ni uniformément continue.`);
c('topologie', r`Applications linéaires continues, normes équivalentes`,
  r`Une application linéaire $u$ est continue si et seulement s'il existe $C$ tel que $\|u(x)\| \le C\|x\|$ pour tout $x$. En dimension finie, toutes les normes sont équivalentes et toute application linéaire est continue. Ces deux résultats sont faux en général en dimension infinie. **Méthode** pour montrer que $u$ n'est pas continue : exhiber une suite $(x_n)$ telle que $\frac{\|u(x_n)\|}{\|x_n\|} \to +\infty$.`,
  r`Sur $E = \mathcal C([0, 1], \mathbb R)$, les normes $\|f\|_\infty$ et $\|f\|_1 = \displaystyle\int_0^1|f|$ :`,
  [r`vérifient $\|f\|_1 \le \|f\|_\infty$ mais ne sont pas équivalentes`, r`sont équivalentes`, r`vérifient $\|f\|_\infty \le \|f\|_1$`, r`ne se comparent dans aucun sens`],
  r`$\|f\|_1 \le \|f\|_\infty$ est immédiat. Mais $f_n(x) = x^n$ vérifie $\|f_n\|_\infty = 1$ et $\|f_n\|_1 = \frac{1}{n+1} \to 0$ : aucune constante $C$ ne donne $\|f\|_\infty \le C\|f\|_1$.`);
c('topologie', r`Théorème du point fixe`,
  r`Soit $F$ une partie fermée et **non vide** d'un espace complet, par exemple de $\mathbb R^n$. Toute application **contractante** de $F$ dans $F$, c'est-à-dire $k$-lipschitzienne avec $k < 1$, admet un unique point fixe, limite de toute suite $x_{n+1} = f(x_n)$ avec $x_0 \in F$. L'hypothèse $\|f(x) - f(y)\| < \|x - y\|$ pour $x \neq y$ est **insuffisante**.`,
  r`La fonction $f : x \mapsto \sqrt{1 + x^2}$ vérifie $|f(x) - f(y)| < |x - y|$ pour tous réels $x \neq y$. Alors $f$ :`,
  [r`n'a aucun point fixe : elle n'est pas contractante`, r`a un unique point fixe, par le théorème du point fixe`, r`a un point fixe, car $\mathbb R$ est complet`, r`a une infinité de points fixes`],
  r`On a $\sqrt{1 + x^2} > |x| \ge x$, donc $f$ n'a pas de point fixe. Ici $|f'(x)| = \frac{|x|}{\sqrt{1 + x^2}} < 1$, mais la borne supérieure vaut $1$ : il n'existe aucun $k < 1$ uniforme.`);

c('suites-series-fonctions', r`Convergence uniforme`,
  r`$(f_n)$ converge uniformément vers $f$ sur $A$ si et seulement si $\sup_A|f_n - f| \to 0$. **Méthode** : calculer ou majorer ce sup (étude de fonction, majoration indépendante de $x$). Pour montrer que la convergence n'est pas uniforme, trouver des points $x_n \in A$ tels que $f_n(x_n) - f(x_n)$ ne tende pas vers $0$. Une limite uniforme de fonctions continues est continue.`,
  r`Sur $[0, 1]$, la suite de fonctions $f_n(x) = x^n(1 - x)$ :`,
  [r`converge uniformément vers $0$, car $\|f_n\|_\infty \le \frac{1}{n+1}$`, r`converge simplement vers $0$, mais pas uniformément`, r`ne converge pas simplement en $x = 1$`, r`converge uniformément vers une fonction discontinue`],
  r`$f_n$ est maximale en $\frac{n}{n+1}$, où elle vaut $\left(\frac{n}{n+1}\right)^n\frac{1}{n+1} \le \frac{1}{n+1}$. Le facteur $(1 - x)$ écrase la bosse près de $1$, là où $x^n$ seul pose problème.`,
  { x: [-0.12, 1.2], y: [-0.12, 1.2], legende: r`$x^n$ pour $n = 1, 2, 5, 20$ : limite simple discontinue en $1$, donc pas de convergence uniforme.`, el: [
    { t: 'f', e: 'x', de: 0, a: 1, c: 'd' }, { t: 'f', e: 'pow(x,2)', de: 0, a: 1, c: 'b' }, { t: 'f', e: 'pow(x,5)', de: 0, a: 1, c: 'm' }, { t: 'f', e: 'pow(x,20)', de: 0, a: 1 }, { t: 'pt', p: [1, 1] }] });
c('suites-series-fonctions', r`Convergence normale`,
  r`$\sum f_n$ converge normalement sur $A$ si la série numérique $\sum\|f_n\|_{\infty, A}$ converge. La convergence normale entraîne la convergence uniforme, qui entraîne la convergence simple. Elle entraîne aussi la convergence absolue en tout point. Aucune de ces réciproques n'est vraie. Si la convergence n'est pas normale mais que la série vérifie le critère spécial des séries alternées en chaque $x$, on majore le reste uniformément grâce à $|R_n(x)| \le |f_{n+1}(x)|$.`,
  r`Sur $[0, +\infty[$, la série de fonctions $\displaystyle\sum_{n \ge 1}\frac{(-1)^n}{n + x}$ :`,
  [r`converge uniformément, mais pas normalement`, r`converge normalement`, r`converge simplement, mais pas uniformément`, r`diverge en $x = 0$`],
  r`$\sup_{x \ge 0}\frac{1}{n + x} = \frac1n$ et $\sum\frac1n$ diverge : la convergence n'est pas normale. Mais à $x$ fixé, la série est alternée et la valeur absolue de son terme général décroît vers $0$, donc $|R_n(x)| \le \frac{1}{n + 1 + x} \le \frac{1}{n+1}$ : le reste tend vers $0$ uniformément.`);
c('suites-series-fonctions', r`Intégrer et dériver terme à terme`,
  r`**Intégration sur un segment** : si les $f_n$ sont continues et si $\sum f_n$ converge uniformément sur $[a, b]$, alors $\displaystyle\int_a^b\sum f_n = \sum\int_a^bf_n$. **Dérivation** : si les $f_n$ sont $\mathcal C^1$, si $\sum f_n$ converge simplement et si $\sum f_n'$ converge uniformément sur tout segment, la somme est $\mathcal C^1$ et se dérive terme à terme. **Intervalle quelconque** : si les $f_n$ sont intégrables sur $I$, si $\sum f_n$ converge simplement vers une fonction continue par morceaux et si $\sum\int_I|f_n|$ converge, on peut aussi intégrer terme à terme.`,
  r`Pour dériver terme à terme $S(x) = \displaystyle\sum_{n \ge 1}\frac{\sin(nx)}{n^3}$ sur $\mathbb R$, l'hypothèse décisive est :`,
  [r`la convergence normale de $\sum\frac{\cos(nx)}{n^2}$ sur $\mathbb R$`, r`la convergence normale de $\sum\frac{\sin(nx)}{n^3}$ sur $\mathbb R$`, r`la continuité de chaque terme`, r`la convergence simple de $\sum\frac{\cos(nx)}{n^2}$`],
  r`C'est la série **des dérivées** qui doit converger uniformément : ici $\left|\frac{\cos(nx)}{n^2}\right| \le \frac{1}{n^2}$. Pour la série elle-même, la convergence simple suffit.`);

c('fourier', r`Coefficients et formule de Parseval`,
  r`Pour $f$ $2\pi$-périodique continue par morceaux : $c_n(f) = \frac{1}{2\pi}\displaystyle\int_0^{2\pi}f(t)e^{-int}\,\mathrm dt$. Parseval : $\displaystyle\sum_{n \in \mathbb Z}|c_n|^2 = \frac{1}{2\pi}\int_0^{2\pi}|f|^2$. Avec $a_n = \frac1\pi\int_0^{2\pi}f(t)\cos(nt)\,\mathrm dt$ et $b_n = \frac1\pi\int_0^{2\pi}f(t)\sin(nt)\,\mathrm dt$, pour $f$ réelle : $\frac{a_0^2}{4} + \frac12\displaystyle\sum_{n \ge 1}(a_n^2 + b_n^2) = \frac{1}{2\pi}\int_0^{2\pi}f^2$.`,
  r`Soit $f$ $2\pi$-périodique telle que $f(t) = t$ sur $]-\pi, \pi[$ : on a $a_n = 0$ et $b_n = \frac{2(-1)^{n+1}}{n}$. La formule de Parseval donne :`,
  [r`$\displaystyle\sum_{n \ge 1}\frac1{n^2} = \frac{\pi^2}{6}$`, r`$\displaystyle\sum_{n \ge 1}\frac1{n^2} = \frac{\pi^2}{3}$`, r`$\displaystyle\sum_{n \ge 1}\frac1{n^2} = \frac{\pi^2}{12}$`, r`$\displaystyle\sum_{n \ge 1}\frac1{n^4} = \frac{\pi^4}{90}$`],
  r`$\frac12\sum\frac{4}{n^2} = \frac{1}{2\pi}\int_{-\pi}^{\pi}t^2\,\mathrm dt = \frac{\pi^2}{3}$, d'où $\sum\frac{1}{n^2} = \frac{\pi^2}{6}$. Pour $\sum\frac1{n^4}$, il faudrait des coefficients en $\frac1{n^2}$, par exemple ceux de $t^2$.`,
  { x: [-7, 7], y: [-4, 4], unites: false, legende: r`La fonction $f$ : des dents de scie, discontinues en $\pi + 2k\pi$.`, el: [
    { t: 'seg', a: [-3.1416, -3.1416], b: [3.1416, 3.1416] }, { t: 'seg', a: [3.1416, -3.1416], b: [9.4248, 3.1416] }, { t: 'seg', a: [-9.4248, -3.1416], b: [-3.1416, 3.1416] },
    { t: 'seg', a: [3.1416, -3.1416], b: [3.1416, 3.1416], c: 'd', tirets: true }, { t: 'seg', a: [-3.1416, -3.1416], b: [-3.1416, 3.1416], c: 'd', tirets: true },
    { t: 'txt', p: [3.1416, 0], s: 'π', pos: 'se' }, { t: 'txt', p: [-3.1416, 0], s: '−π', pos: 'so' }] });
c('fourier', r`Théorème de Dirichlet`,
  r`Si $f$ est $2\pi$-périodique et de classe $\mathcal C^1$ **par morceaux**, sa série de Fourier converge en tout point $x$ vers $\frac{f(x^+) + f(x^-)}{2}$. Si de plus $f$ est continue, la série de Fourier converge normalement vers $f$ sur $\mathbb R$.`,
  r`Soit $f$ $2\pi$-périodique telle que $f(t) = e^t$ pour $t \in [0, 2\pi[$. En $x = 0$, sa série de Fourier converge vers :`,
  [r`$\dfrac{1 + e^{2\pi}}{2}$`, r`$1$`, r`$e^{2\pi}$`, r`elle diverge en $0$`],
  r`$f$ est $\mathcal C^1$ par morceaux, avec $f(0^+) = 1$ et, par périodicité, $f(0^-) = \lim_{t \to 2\pi^-}e^t = e^{2\pi}$. La série converge vers la demi-somme, qui n'est pas $f(0)$.`,
  { x: [-0.5, 6.8], y: [-0.35, 1.45], h: 0.5, unites: false, legende: r`Un créneau et une somme partielle de sa série de Fourier : au saut, elle passe par la demi-somme.`, el: [
    { t: 'seg', a: [0, 1], b: [3.1416, 1], c: 'd' }, { t: 'seg', a: [3.1416, 0], b: [6.2832, 0], c: 'd' }, { t: 'seg', a: [3.1416, 0], b: [3.1416, 1], c: 'd', tirets: true },
    { t: 'f', e: '0.5+2/PI*(sin(x)+sin(3*x)/3+sin(5*x)/5+sin(7*x)/7+sin(9*x)/9)', de: 0, a: 6.2832 }, { t: 'pt', p: [3.1416, 0.5], c: 'm' }, { t: 'txt', p: [3.1416, 0], s: 'π', pos: 's' }] });
c('fourier', r`Régularité et décroissance des coefficients`,
  r`Si $f$ est continue et $\mathcal C^1$ par morceaux : $c_n(f') = in\,c_n(f)$. Par récurrence, si $f$ est de classe $\mathcal C^k$, alors $c_n(f) = o\left(\frac{1}{|n|^k}\right)$. Riemann-Lebesgue : $c_n(f) \to 0$ pour toute $f$ continue par morceaux. Deux fonctions continues qui ont les mêmes coefficients de Fourier sont égales.`,
  r`Soit $f$ $2\pi$-périodique, continue, $\mathcal C^1$ par morceaux, d'intégrale nulle sur une période. Alors :`,
  [r`$\displaystyle\int_0^{2\pi}|f|^2 \le \int_0^{2\pi}|f'|^2$`, r`$\displaystyle\int_0^{2\pi}|f'|^2 \le \int_0^{2\pi}|f|^2$`, r`$\displaystyle\int_0^{2\pi}|f|^2 = \int_0^{2\pi}|f'|^2$`, r`$\displaystyle\int_0^{2\pi}|f|^2 \le \frac12\int_0^{2\pi}|f'|^2$`],
  r`Par Parseval, $\frac1{2\pi}\int|f|^2 = \sum_{n \neq 0}|c_n|^2$ (car $c_0 = 0$) et $\frac1{2\pi}\int|f'|^2 = \sum n^2|c_n|^2$. Comme $n^2 \ge 1$ pour $n \neq 0$, on obtient l'inégalité de Wirtinger ; il y a égalité pour $f = \sin$, ce qui exclut le facteur $\frac12$.`);

c('calcul-differentiel', r`Différentiabilité : la chaîne des implications`,
  r`$f$ est différentiable en $a$ si $f(a + h) = f(a) + \mathrm df_a(h) + o(\|h\|)$ avec $\mathrm df_a$ linéaire. Une fonction de classe $\mathcal C^1$ (à dérivées partielles continues) est différentiable. Une fonction différentiable en $a$ est continue en $a$ et y admet une dérivée selon tout vecteur. **Les réciproques sont toutes fausses.** En un point délicat, on majore à l'aide de $|x|, |y| \le \|(x, y)\|$ pour prouver la continuité, ou on teste des chemins comme $y = \lambda x$ ou $y = x^2$ pour la nier.`,
  r`Soit $f(x, y) = \frac{xy}{x^2 + y^2}$ si $(x, y) \neq (0, 0)$ et $f(0, 0) = 0$. En $(0, 0)$, la fonction $f$ :`,
  [r`admet des dérivées partielles, mais n'est pas continue`, r`est continue, mais n'est pas différentiable`, r`est différentiable`, r`n'admet pas de dérivées partielles`],
  r`On a $f(x, 0) = f(0, y) = 0$, donc les deux dérivées partielles en $(0, 0)$ existent et sont nulles. Mais, pour $x \ne 0$, $f(x, x) = \frac12$ ne tend pas vers $f(0, 0) = 0$ : $f$ n'est pas continue, donc pas différentiable.`);
c('calcul-differentiel', r`Règle de la chaîne`,
  r`On a $\mathrm d(g \circ f)_a = \mathrm dg_{f(a)} \circ \mathrm df_a$ : les matrices jacobiennes se multiplient. Dans le cas courant où $\varphi(t) = f(\gamma(t))$ avec $\gamma(t) = (x(t), y(t))$, on obtient $\varphi'(t) = \frac{\partial f}{\partial x}x'(t) + \frac{\partial f}{\partial y}y'(t) = \langle\nabla f(\gamma(t)), \gamma'(t)\rangle$. En conséquence, le gradient est orthogonal aux lignes de niveau : le long d'une telle ligne, $\varphi$ est constante, donc $\varphi' = 0$.`,
  r`Soit $f$ de classe $\mathcal C^1$ sur $\mathbb R^2$ et $g(r, \theta) = f(r\cos\theta, r\sin\theta)$. Alors $\frac{\partial g}{\partial\theta}$ vaut (dérivées de $f$ prises en $(r\cos\theta, r\sin\theta)$) :`,
  [r`$-r\sin\theta\,\frac{\partial f}{\partial x} + r\cos\theta\,\frac{\partial f}{\partial y}$`, r`$\cos\theta\,\frac{\partial f}{\partial x} + \sin\theta\,\frac{\partial f}{\partial y}$`, r`$r\sin\theta\,\frac{\partial f}{\partial x} - r\cos\theta\,\frac{\partial f}{\partial y}$`, r`$-\sin\theta\,\frac{\partial f}{\partial x} + \cos\theta\,\frac{\partial f}{\partial y}$`],
  r`On dérive $x = r\cos\theta$ et $y = r\sin\theta$ par rapport à $\theta$, ce qui donne $-r\sin\theta$ et $r\cos\theta$. L'expression qui commence par $\cos\theta$ est $\frac{\partial g}{\partial r}$, et celle qui commence par $-\sin\theta$ oublie le facteur $r$.`);
c('calcul-differentiel', r`Extrema : points critiques et dérivées secondes`,
  r`Sur un **ouvert**, un extremum local d'une fonction différentiable est un point critique. Pour $f$ de classe $\mathcal C^2$ sur un ouvert de $\mathbb R^2$, avec $r, s, t$ les dérivées secondes au point critique : si $rt - s^2 > 0$, c'est un extremum local (un minimum si $r > 0$, un maximum si $r < 0$) ; si $rt - s^2 < 0$, c'est un point col ; si $rt - s^2 = 0$, on ne peut pas conclure. Sur un compact, il faut aussi étudier le bord.`,
  r`Soit $f(x, y) = x^3 + y^3 - 3xy$. Le point critique $(1, 1)$ est :`,
  [r`un minimum local, qui n'est pas global`, r`un minimum global`, r`un point col`, r`un maximum local`],
  r`En $(1, 1)$, on a $r = t = 6$ et $s = -3$, donc $rt - s^2 = 27 > 0$ avec $r > 0$ : c'est un minimum local. Il n'est pas global, puisque $f(x, 0) = x^3 \to -\infty$ quand $x \to -\infty$. L'autre point critique, $(0, 0)$, est un col.`);

c('equations-differentielles', r`Équation linéaire d'ordre 1`,
  r`Pour $y' = a(x)y + b(x)$ avec $a, b$ continues sur un **intervalle** $I$ : les solutions sont $y = \lambda e^{A(x)} + y_p$, où $A$ est une primitive de $a$ et $y_p$ une solution particulière (variation de la constante). À chaque condition initiale correspond une unique solution, définie sur $I$ entier. Conséquence : une solution de l'équation homogène qui s'annule en un point est nulle.`,
  r`Sur $]0, +\infty[$, les solutions de $xy' - y = x^2$ sont les fonctions :`,
  [r`$x \mapsto x^2 + \lambda x$`, r`$x \mapsto x^2 + \lambda$`, r`$x \mapsto \lambda x^2$`, r`$x \mapsto x^2 + \frac\lambda x$`],
  r`L'équation homogène $y' = \frac yx$ a pour solutions $\lambda x$, et $y_p = x^2$ convient : $x \cdot 2x - x^2 = x^2$. On divise par $x$, d'où l'importance de travailler sur un intervalle où $x \neq 0$.`);
c('equations-differentielles', r`Ordre 2 à coefficients constants`,
  r`Pour $ay'' + by' + cy = 0$, on résout $ar^2 + br + c = 0$. Deux racines réelles distinctes : $\lambda e^{r_1x} + \mu e^{r_2x}$ ; racine double : $(\lambda + \mu x)e^{rx}$ ; racines $\alpha \pm i\beta$ : $e^{\alpha x}(\lambda\cos\beta x + \mu\sin\beta x)$. Second membre $P(x)e^{mx}$ : chercher une solution $Q(x)e^{mx}$ avec $\deg Q = \deg P + $ la multiplicité de $m$ comme racine de l'équation caractéristique.`,
  r`On cherche une solution particulière de $y'' - 2y' + y = e^x$ sous la forme :`,
  [r`$ax^2e^x$`, r`$ae^x$`, r`$axe^x$`, r`$(ax + b)e^x$`],
  r`$1$ est racine **double** de $r^2 - 2r + 1$ : il faut monter de deux degrés. Les fonctions $(ax + b)e^x$ sont les solutions de l'équation homogène, elles donnent $0$. On trouve $y_p = \frac{x^2}{2}e^x$.`);
c('equations-differentielles', r`Cauchy-Lipschitz : linéaire et non linéaire`,
  r`**Linéaire** ($X' = A(t)X + B(t)$, $A$ et $B$ continues sur $I$) : à chaque condition initiale correspond une unique solution, définie sur $I$ entier, et les solutions du système homogène forment un espace de dimension $n$. **Non linéaire** ($y' = f(t, y)$, $f$ de classe $\mathcal C^1$) : à chaque condition initiale correspond une unique solution **maximale**, qui n'est pas toujours définie pour tout $t$. Deux courbes intégrales distinctes ne se coupent pas.`,
  r`La solution maximale du problème $y' = y^2$, $y(0) = 1$ est :`,
  [r`$x \mapsto \frac{1}{1 - x}$ sur $]-\infty, 1[$`, r`$x \mapsto \frac{1}{1 - x}$ sur $\mathbb R \setminus \{1\}$`, r`$x \mapsto \frac{1}{1 + x}$ sur $]-1, +\infty[$`, r`$x \mapsto \tan\left(x + \frac\pi4\right)$ sur $\left]-\frac{3\pi}4, \frac\pi4\right[$`],
  r`$y$ ne s'annule pas (sinon elle coïnciderait avec la solution nulle), donc $\left(\frac1y\right)' = -1$ et $y = \frac{1}{1 - x}$. Une solution est définie sur un **intervalle** : la solution explose en $1$ et s'arrête là. La tangente résout $y' = 1 + y^2$.`);

/* ======================= GÉOMÉTRIE ======================= */
c('geometrie-affine-euclidienne', r`Applications affines`,
  r`Une application est affine si et seulement si elle conserve les barycentres ; elle est déterminée par l'image d'un repère affine. Si $1$ n'est pas valeur propre de la partie linéaire $\vec f$, alors $f$ a un unique point fixe. **Méthode** pour identifier une composée : déterminer la partie linéaire (les rapports d'homothéties se multiplient), puis l'image d'un point bien choisi.`,
  r`Soient $A \neq B$, $h$ l'homothétie de centre $A$ et de rapport $2$, $h'$ l'homothétie de centre $B$ et de rapport $\frac12$. Alors $h' \circ h$ est :`,
  [r`la translation de vecteur $\frac12\overrightarrow{AB}$`, r`l'identité`, r`la translation de vecteur $\overrightarrow{AB}$`, r`une homothétie de centre le milieu de $[AB]$`],
  r`La partie linéaire est $\frac12 \times 2\,\mathrm{id} = \mathrm{id}$, donc $h' \circ h$ est une translation. Son vecteur se lit sur l'image d'un point : $h' \circ h(A) = h'(A)$ est le milieu $I$ de $[AB]$, et $\overrightarrow{AI} = \frac12\overrightarrow{AB}$.`);
c('geometrie-affine-euclidienne', r`Isométries du plan`,
  r`Les déplacements du plan sont les translations et les rotations. Les antidéplacements sont les réflexions et les symétries glissées. La composée $s_{D'} \circ s_D$ de deux réflexions d'axes sécants en $O$ est la rotation de centre $O$ et d'angle $2(D, D')$ ; si les axes sont parallèles, c'est une translation. En complexes, une isométrie s'écrit $z \mapsto az + b$ si elle est directe, $z \mapsto a\bar z + b$ si elle est indirecte, avec $|a| = 1$ dans les deux cas.`,
  r`Dans le plan complexe, l'application $z \mapsto iz + 1 - i$ est :`,
  [r`la rotation de centre $1$ et d'angle $\frac\pi2$`, r`la rotation de centre $1 - i$ et d'angle $\frac\pi2$`, r`la rotation de centre $1$ et d'angle $-\frac\pi2$`, r`une symétrie glissée`],
  r`Ici $a = i = e^{i\pi/2}$ est de module $1$ et différent de $1$ : c'est une rotation d'angle $\frac\pi2$. Son centre est le point fixe : l'équation $z = iz + 1 - i$ donne $z(1 - i) = 1 - i$, soit $z = 1$. Le terme constant $1 - i$ n'est pas l'affixe du centre, mais celle de l'image de l'origine.`,
  { x: [-1.2, 3.2], y: [-1.3, 2.7], axes: false, legende: r`$M_1 = s_D(M)$ puis $M_2 = s_{D'}(M_1)$ : on a tourné de $2\theta$ autour de $O$.`, el: [
    { t: 'droite', a: [0, 0], b: [1, 0], c: 'd' }, { t: 'droite', a: [0, 0], b: [0.819, 0.574], c: 'd' },
    { t: 'seg', a: [0, 0], b: [2, 0.5], tirets: true }, { t: 'seg', a: [0, 0], b: [0.214, 2.05], tirets: true }, { t: 'seg', a: [2, 0.5], b: [2, -0.5], c: 'm', tirets: true }, { t: 'seg', a: [2, -0.5], b: [0.214, 2.05], c: 'm', tirets: true },
    { t: 'pt', p: [0, 0], n: 'O', pos: 'so', c: 't' }, { t: 'pt', p: [2, 0.5], n: 'M', pos: 'ne' }, { t: 'pt', p: [2, -0.5], n: 'M₁', pos: 'se', c: 'm' }, { t: 'pt', p: [0.214, 2.05], n: 'M₂', pos: 'ne' },
    { t: 'txt', p: [3, 0], s: 'D', pos: 'n' }, { t: 'txt', p: [2.5, 1.75], s: "D'", pos: 'so' }] });
c('geometrie-affine-euclidienne', r`Angle inscrit et points cocycliques`,
  r`Le théorème de l'angle inscrit dit que si $A$, $B$, $M$ sont trois points distincts d'un cercle de centre $O$, alors $(\overrightarrow{OA}, \overrightarrow{OB}) = 2(\overrightarrow{MA}, \overrightarrow{MB}) \pmod{2\pi}$. Quatre points distincts $A, B, C, D$, trois à trois non alignés, sont cocycliques si et seulement si les angles de **droites** vérifient $(CA, CB) = (DA, DB) \pmod\pi$. En complexes, cela revient à dire que leur birapport $\frac{(a - c)(b - d)}{(b - c)(a - d)}$ est réel.`,
  r`Sur un cercle de centre $O$, soient $A$ et $B$ tels que l'angle géométrique $\widehat{AOB}$ mesure $100^\circ$, et $M$ un point du **petit** arc $AB$. L'angle $\widehat{AMB}$ mesure :`,
  [r`$130^\circ$`, r`$50^\circ$`, r`$100^\circ$`, r`$80^\circ$`],
  r`Depuis le grand arc, on voit $[AB]$ sous l'angle $50^\circ$, moitié de l'angle au centre. Depuis le petit arc, l'angle au centre à considérer est $260^\circ$ : on trouve $130^\circ = 180^\circ - 50^\circ$. Les deux angles sont supplémentaires et non égaux : c'est pourquoi le critère de cocyclicité s'énonce modulo $\pi$.`,
  { x: [-2.7, 2.7], y: [-2.6, 2.8], axes: false, legende: r`Depuis le grand arc : l'angle en $M$ est la moitié de l'angle au centre.`, el: [
    { t: 'cercle', o: [0, 0], r: 2, c: 'd' }, { t: 'seg', a: [0, 0], b: [-1.532, -1.286], c: 'm' }, { t: 'seg', a: [0, 0], b: [1.532, -1.286], c: 'm' },
    { t: 'seg', a: [0.347, 1.97], b: [-1.532, -1.286] }, { t: 'seg', a: [0.347, 1.97], b: [1.532, -1.286] },
    { t: 'pt', p: [0, 0], n: 'O', pos: 'n', c: 'm' }, { t: 'pt', p: [-1.532, -1.286], n: 'A', pos: 'so', c: 't' }, { t: 'pt', p: [1.532, -1.286], n: 'B', pos: 'se', c: 't' }, { t: 'pt', p: [0.347, 1.97], n: 'M', pos: 'ne' }] });

c('coniques', r`Foyer, directrice, excentricité`,
  r`Pour un point $F$, une droite $D$ ne contenant pas $F$ et $e > 0$, l'ensemble des $M$ tels que $MF = e\,d(M, D)$ est une ellipse si $e < 1$, une parabole si $e = 1$, une hyperbole si $e > 1$. Pour l'ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ avec $a > b > 0$, on pose $c = \sqrt{a^2 - b^2}$. Son excentricité est $e = \frac ca$, ses foyers sont $(\pm c, 0)$ et ses directrices ont pour équations $x = \pm\frac{a^2}{c}$.`,
  r`L'excentricité de l'ellipse d'équation $\frac{x^2}{25} + \frac{y^2}{9} = 1$ est :`,
  [r`$\frac45$`, r`$\frac35$`, r`$\frac{16}{25}$`, r`$\frac54$`],
  r`On a $a = 5$ et $b = 3$, donc $c = \sqrt{25 - 9} = 4$ et $e = \frac ca = \frac45$. La valeur $\frac35$ est $\frac ba$, $\frac{16}{25}$ est $e^2$, et $\frac54 > 1$ serait l'excentricité d'une hyperbole.`,
  { x: [-1.3, 3.6], y: [-2.4, 2.9], axes: false, legende: r`Parabole ($e = 1$) : $MF = MH$.`, el: [
    { t: 'param', x: 't*t/2', y: 't', de: -2.7, a: 2.7 }, { t: 'droite', a: [-0.5, 0], b: [-0.5, 1], c: 'd' },
    { t: 'seg', a: [2, 2], b: [0.5, 0], c: 'm' }, { t: 'seg', a: [2, 2], b: [-0.5, 2], c: 'm' },
    { t: 'pt', p: [0.5, 0], n: 'F', pos: 'se', c: 't' }, { t: 'pt', p: [2, 2], n: 'M', pos: 'no' }, { t: 'pt', p: [-0.5, 2], n: 'H', pos: 'no', c: 't' }, { t: 'txt', p: [-0.5, -2], s: 'D', pos: 'o' }] });
c('coniques', r`Définition bifocale`,
  r`L'ellipse de foyers $F, F'$ est l'ensemble des $M$ tels que $MF + MF' = 2a$, avec $2a > FF' = 2c$ ; on pose alors $b^2 = a^2 - c^2$. L'hyperbole de foyers $F, F'$ est l'ensemble des $M$ tels que $|MF - MF'| = 2a$, avec $0 < 2a < FF' = 2c$ ; on pose cette fois $b^2 = c^2 - a^2$. Son équation réduite est $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ et ses asymptotes sont $y = \pm\frac bax$.`,
  r`L'hyperbole de foyers $(\pm 5, 0)$ formée des points $M$ tels que $|MF - MF'| = 6$ a pour équation :`,
  [r`$\frac{x^2}{9} - \frac{y^2}{16} = 1$`, r`$\frac{x^2}{9} - \frac{y^2}{25} = 1$`, r`$\frac{x^2}{16} - \frac{y^2}{9} = 1$`, r`$\frac{x^2}{36} - \frac{y^2}{25} = 1$`],
  r`L'égalité $2a = 6$ donne $a = 3$, et les foyers donnent $c = 5$, donc $b^2 = c^2 - a^2 = 16$. Pour une hyperbole, $c$ est le plus grand des trois nombres, car $c^2 = a^2 + b^2$.`,
  { x: [-2.7, 2.7], y: [-1.7, 1.9], axes: false, legende: r`Ellipse : $MF + MF' = 2a$.`, el: [
    { t: 'param', x: '2*cos(t)', y: '1.2*sin(t)', de: 0, a: 6.2832 }, { t: 'seg', a: [1.081, 1.01], b: [1.6, 0], c: 'm' }, { t: 'seg', a: [1.081, 1.01], b: [-1.6, 0], c: 'm' },
    { t: 'pt', p: [1.6, 0], n: 'F', pos: 's', c: 't' }, { t: 'pt', p: [-1.6, 0], n: "F'", pos: 's', c: 't' }, { t: 'pt', p: [1.081, 1.01], n: 'M', pos: 'ne' }] });
c('coniques', r`Réduire une équation du second degré`,
  r`Pour $ax^2 + 2bxy + cy^2 + \dots = 0$ en repère orthonormé, le signe de $ac - b^2$ donne le genre : une ellipse si $ac - b^2 > 0$, une parabole si $ac - b^2 = 0$, une hyperbole si $ac - b^2 < 0$. Attention aux **cas dégénérés**, où l'on obtient l'ensemble vide, un point ou des droites. Les axes sont dirigés par les vecteurs propres de $\begin{pmatrix} a & b \\ b & c \end{pmatrix}$ ; dans une base orthonormée propre, une conique à centre s'écrit $\lambda X^2 + \mu Y^2 = k$.`,
  r`Dans un repère orthonormé, la courbe d'équation $3x^2 + 2xy + 3y^2 = 8$ est une ellipse de demi-axes :`,
  [r`$2$ et $\sqrt2$`, r`$4$ et $2$`, r`$\frac12$ et $\frac14$`, r`$2\sqrt2$ et $2$`],
  r`La matrice $\begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$ a pour valeurs propres $2$ et $4$ : l'équation devient $2X^2 + 4Y^2 = 8$, soit $\frac{X^2}{4} + \frac{Y^2}{2} = 1$, et les demi-axes sont $\sqrt4 = 2$ et $\sqrt2$. Le grand axe correspond à la **petite** valeur propre.`);

c('courbes', r`Tangente et points singuliers`,
  r`En un point régulier ($f'(t_0) \neq 0$), la tangente est dirigée par $f'(t_0)$. En général, elle est dirigée par le premier vecteur dérivé non nul $f^{(p)}(t_0)$. On note $q$ le premier ordre $> p$ tel que $f^{(q)}(t_0)$ ne soit pas colinéaire à $f^{(p)}(t_0)$. Les parités de $p$ et $q$ donnent alors l'allure de la courbe :
- si $p$ est impair et $q$ pair, le point est ordinaire ;
- si $p$ et $q$ sont impairs, c'est un point d'inflexion ;
- si $p$ est pair et $q$ impair, c'est un rebroussement de première espèce ;
- si $p$ et $q$ sont pairs, c'est un rebroussement de seconde espèce.`,
  r`L'arc $f(t) = (t^2 + t^3,\ t^4)$ présente en $t = 0$ :`,
  [r`un rebroussement de seconde espèce`, r`un rebroussement de première espèce`, r`un point d'inflexion`, r`un point ordinaire`],
  r`On a $f'(0) = 0$ et $f''(0) = (2, 0)$, donc $p = 2$. Puis $f'''(0) = (6, 0)$ est colinéaire à $f''(0)$, et $f^{(4)}(0) = (0, 24)$ ne l'est pas : $q = 4$. Les deux sont pairs : c'est un rebroussement de seconde espèce, où les deux branches arrivent du même côté de la tangente.`,
  { x: [-0.9, 1.9], y: [-1.4, 1.4], legende: r`$(t^2, t^3)$ : $p = 2$, $q = 3$, rebroussement de première espèce.`, el: [
    { t: 'param', x: 't*t', y: 't*t*t', de: -1.15, a: 1.15 }, { t: 'pt', p: [0, 0], c: 'm' }] });
c('courbes', r`Longueur d'un arc`,
  r`La longueur d'un arc de classe $\mathcal C^1$ est $L = \displaystyle\int_a^b\|f'(t)\|\,\mathrm dt$ ; elle ne dépend pas du paramétrage. En polaires, $\|f'(\theta)\| = \sqrt{\rho^2 + \rho'^2}$. L'abscisse curviligne vérifie $s' = \|f'\|$. **Piège** : $\sqrt{u^2} = |u|$, il faut donc garder la valeur absolue.`,
  r`La longueur de la spirale d'équation polaire $\rho = e^\theta$, $\theta \in [0, 2\pi]$, vaut :`,
  [r`$\sqrt2\,(e^{2\pi} - 1)$`, r`$e^{2\pi} - 1$`, r`$2(e^{2\pi} - 1)$`, r`$\sqrt2\,e^{2\pi}$`],
  r`Ici $\rho' = \rho = e^\theta$, donc $\sqrt{\rho^2 + \rho'^2} = \sqrt2\,e^\theta$ et $L = \sqrt2\int_0^{2\pi}e^\theta\,\mathrm d\theta = \sqrt2\,(e^{2\pi} - 1)$. Oublier $\rho'^2$ donne $e^{2\pi} - 1$.`);
c('courbes', r`Courbure`,
  r`Pour un arc plan birégulier, la courbure signée est $\gamma = \dfrac{\det(f', f'')}{\|f'\|^3} = \dfrac{x'y'' - y'x''}{(x'^2 + y'^2)^{3/2}}$, et le rayon de courbure est $R = \frac1{|\gamma|}$. Les formules de Frenet s'écrivent $\frac{\mathrm dT}{\mathrm ds} = \gamma N$ et $\frac{\mathrm dN}{\mathrm ds} = -\gamma T$. Pour un graphe $y = g(x)$, on a $\gamma = \frac{g''}{(1 + g'^2)^{3/2}}$. Un cercle de rayon $R$ a une courbure constante $\pm\frac1R$.`,
  r`Le rayon de courbure de la parabole $y = x^2$ en son sommet vaut :`,
  [r`$\frac12$`, r`$2$`, r`$1$`, r`$\frac14$`],
  r`Avec $g(x) = x^2$, on a $g'(0) = 0$ et $g''(0) = 2$, donc $\gamma = 2$ et $R = \frac12$. Le centre de courbure est $\left(0, \frac12\right)$, à ne pas confondre avec le foyer $\left(0, \frac14\right)$.`,
  { x: [-2.3, 2.3], y: [-0.5, 2.7], unites: false, legende: r`La parabole $y = \frac{x^2}{2}$ et son cercle osculateur au sommet.`, el: [
    { t: 'f', e: 'x*x/2' }, { t: 'cercle', o: [0, 1], r: 1, c: 'm' }, { t: 'pt', p: [0, 1], c: 'm' }] });

/* ======================= PROBABILITÉS, CALCUL INTÉGRAL ======================= */
c('integrales-multiples', r`Fubini sur un domaine simple`,
  r`Pour $f$ continue sur $D = \{a \le x \le b,\ \varphi(x) \le y \le \psi(x)\}$, avec $\varphi \le \psi$ continues, on a $\displaystyle\iint_Df = \int_a^b\left(\int_{\varphi(x)}^{\psi(x)}f(x, y)\,\mathrm dy\right)\mathrm dx$. Pour intervertir l'ordre, il faut **redessiner le domaine** et le décrire par tranches horizontales : les bornes intérieures changent.`,
  r`Pour $f$ continue, $\displaystyle\int_0^1\left(\int_y^1f(x, y)\,\mathrm dx\right)\mathrm dy$ est égale à :`,
  [r`$\displaystyle\int_0^1\left(\int_0^xf(x, y)\,\mathrm dy\right)\mathrm dx$`, r`$\displaystyle\int_0^1\left(\int_x^1f(x, y)\,\mathrm dy\right)\mathrm dx$`, r`$\displaystyle\int_0^1\left(\int_0^1f(x, y)\,\mathrm dy\right)\mathrm dx$`, r`$\displaystyle\int_0^1\left(\int_0^yf(x, y)\,\mathrm dy\right)\mathrm dx$`],
  r`Le domaine est le triangle $0 \le y \le x \le 1$. À $x$ fixé dans $[0, 1]$, $y$ varie de $0$ à $x$. Les bornes d'une intégrale extérieure ne dépendent jamais de la variable intérieure.`,
  { x: [-0.2, 1.4], y: [-0.2, 1.4], legende: r`Tranche verticale : $0 \le y \le x$. Tranche horizontale : $y \le x \le 1$.`, el: [
    { t: 'poly', pts: [[0, 0], [1, 0], [1, 1]], plein: true }, { t: 'seg', a: [0.7, 0], b: [0.7, 0.7], c: 'm' }, { t: 'seg', a: [0.35, 0.35], b: [1, 0.35], c: 'b' }, { t: 'txt', p: [0.55, 0.62], s: 'y = x', pos: 'no' }] });
c('integrales-multiples', r`Changement de variables, coordonnées polaires`,
  r`Si $\varphi$ est un $\mathcal C^1$-difféomorphisme de $U$ sur $V$ et $f$ une fonction continue intégrable sur $V$, alors $\displaystyle\iint_Vf = \iint_Uf \circ \varphi\,|J_\varphi|$. En coordonnées polaires, $\mathrm dx\,\mathrm dy$ devient $r\,\mathrm dr\,\mathrm d\theta$. En coordonnées sphériques, où $\varphi$ désigne la colatitude (l'angle avec l'axe $Oz$), $\mathrm dx\,\mathrm dy\,\mathrm dz$ devient $r^2\sin\varphi\,\mathrm dr\,\mathrm d\varphi\,\mathrm d\theta$. **L'oubli du jacobien** est l'erreur la plus fréquente.`,
  r`L'intégrale $\displaystyle\iint_{x^2 + y^2 \le 1}(x^2 + y^2)\,\mathrm dx\,\mathrm dy$ vaut :`,
  [r`$\frac\pi2$`, r`$\frac{2\pi}3$`, r`$\pi$`, r`$\frac\pi4$`],
  r`En coordonnées polaires, l'intégrale vaut $\int_0^{2\pi}\int_0^1r^2 \cdot r\,\mathrm dr\,\mathrm d\theta = 2\pi \times \frac14 = \frac\pi2$. Sans le jacobien $r$, on trouverait $\frac{2\pi}{3}$.`);
c('integrales-multiples', r`Tonelli puis Fubini`,
  r`Pour $f$ continue **positive**, les deux intégrales itérées sont égales dans $[0, +\infty]$ (Tonelli). Pour $f$ de signe quelconque : on vérifie d'abord, par Tonelli appliqué à $|f|$, que $f$ est intégrable ; alors on peut intervertir (Fubini). Sans intégrabilité, les deux intégrales itérées peuvent exister et être différentes.`,
  r`Pour intervertir les intégrales de $f(x, y) = \dfrac{\sin(xy)}{1 + x^2}e^{-y}$ sur $[0, +\infty[^2$, il suffit de vérifier que :`,
  [r`$\displaystyle\int_0^{+\infty}\left(\int_0^{+\infty}|f(x, y)|\,\mathrm dy\right)\mathrm dx < +\infty$`, r`les deux intégrales itérées de $f$ convergent`, r`$f$ est continue et bornée`, r`$f(x, y) \to 0$ quand $\|(x, y)\| \to +\infty$`],
  r`Cette condition dit, d'après Tonelli, que $|f|$ est intégrable, et le théorème de Fubini s'applique alors. Elle est vérifiée ici, car $|f(x, y)| \le \frac{e^{-y}}{1 + x^2}$, dont l'intégrale vaut $\frac\pi2$. L'existence des deux intégrales itérées de $f$ ne garantit pas leur égalité.`);

c('probabilites', r`Espérance et variance`,
  r`L'espérance est linéaire, **sans hypothèse d'indépendance**. $V(X) = E(X^2) - E(X)^2$ et $V(aX + b) = a^2V(X)$. $V(X + Y) = V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$ ; si $X$ et $Y$ sont indépendantes, $E(XY) = E(X)E(Y)$ et les variances s'ajoutent. Une covariance nulle n'implique pas l'indépendance. **Méthode** : pour compter des objets, écris leur nombre comme une somme d'indicatrices.`,
  r`On glisse au hasard $n$ lettres dans $n$ enveloppes déjà adressées, une par enveloppe. Le nombre moyen de lettres dans la bonne enveloppe est :`,
  [r`$1$`, r`$\frac1n$`, r`$\frac n2$`, r`$1 - \frac1e$`],
  r`Soit $X_i$ l'indicatrice de « la lettre $i$ est bien placée » : $E(X_i) = \frac1n$, donc $E\left(\sum X_i\right) = n \times \frac1n = 1$, sans avoir besoin de l'indépendance (qui est fausse). La valeur $1 - \frac1e$ est la limite de la probabilité d'avoir au moins une lettre bien placée.`);
c('probabilites', r`Lois usuelles`,
  r`La loi binomiale $\mathcal B(n, p)$ a pour espérance $np$ et pour variance $np(1 - p)$. La loi géométrique $\mathcal G(p)$ sur $\mathbb N^*$, donnée par $P(X = k) = p(1 - p)^{k-1}$, a pour espérance $\frac1p$ et pour variance $\frac{1 - p}{p^2}$ ; elle est sans mémoire. La loi de Poisson $\mathcal P(\lambda)$ a pour espérance et pour variance $\lambda$. La fonction génératrice est $G_X(t) = E(t^X)$. Si $X$ et $Y$ sont indépendantes, $G_{X+Y} = G_XG_Y$ ; ainsi, la somme de deux variables indépendantes de lois $\mathcal P(\lambda)$ et $\mathcal P(\mu)$ suit la loi $\mathcal P(\lambda + \mu)$.`,
  r`Soient $X \sim \mathcal P(\lambda)$ et $Y \sim \mathcal P(\mu)$ indépendantes. La loi de $X$ sachant $X + Y = n$ est :`,
  [r`$\mathcal B\left(n, \frac{\lambda}{\lambda + \mu}\right)$`, r`$\mathcal P(\lambda)$`, r`la loi uniforme sur $\{0, \dots, n\}$`, r`$\mathcal B\left(n, \frac{\mu}{\lambda + \mu}\right)$`],
  r`Par définition et par indépendance, $P(X = k \mid X + Y = n) = \frac{P(X = k)P(Y = n - k)}{P(X + Y = n)}$. Comme $X + Y$ suit la loi $\mathcal P(\lambda + \mu)$, on obtient après simplification $\binom nk\left(\frac{\lambda}{\lambda+\mu}\right)^k\left(\frac{\mu}{\lambda+\mu}\right)^{n-k}$.`);
c('probabilites', r`Probabilités totales et formule de Bayes`,
  r`Soit $(A_i)$ un système complet d'événements de probabilités non nulles. Les probabilités totales donnent $P(B) = \sum P(B \mid A_i)P(A_i)$ et, si $P(B) > 0$, la formule de Bayes donne $P(A_i \mid B) = \dfrac{P(B \mid A_i)P(A_i)}{P(B)}$. Il ne faut pas confondre $P(A \mid B)$ et $P(B \mid A)$. L'indépendance mutuelle entraîne l'indépendance deux à deux, mais la réciproque est fausse.`,
  r`Une maladie touche $1\,\%$ d'une population. Un test est positif chez $99\,\%$ des malades et chez $5\,\%$ des non-malades. La probabilité d'être malade sachant que le test est positif est proche de :`,
  [r`$17\,\%$`, r`$99\,\%$`, r`$95\,\%$`, r`$50\,\%$`],
  r`Les probabilités totales donnent $P(T) = 0{,}01 \times 0{,}99 + 0{,}99 \times 0{,}05 = 0{,}0594$. Donc $P(M \mid T) = \frac{0{,}0099}{0{,}0594} = \frac16 \approx 17\,\%$. La plupart des tests positifs sont de faux positifs, car les personnes saines sont très nombreuses.`);

c('theoremes-limites', r`Markov, Bienaymé-Tchebychev, loi faible`,
  r`Markov : si $X \ge 0$ et $a > 0$, $P(X \ge a) \le \frac{E(X)}{a}$. Bienaymé-Tchebychev : $P(|X - E(X)| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$. Loi faible des grands nombres : pour des $X_i$ indépendantes de même loi, d'espérance $m$ et de variance $\sigma^2$, $P\left(\left|\overline{X_n} - m\right| \ge \varepsilon\right) \le \frac{\sigma^2}{n\varepsilon^2} \to 0$.`,
  r`On lance $n$ fois une pièce équilibrée ; $F_n$ est la fréquence des piles. Le plus petit $n$ pour lequel Bienaymé-Tchebychev garantit $P\left(\left|F_n - \frac12\right| \ge 0{,}05\right) \le 0{,}01$ est :`,
  [r`$10\,000$`, r`$1\,000$`, r`$400$`, r`$40\,000$`],
  r`On a $V(F_n) = \frac{1}{4n}$, donc la majoration vaut $\frac{1}{4n \times 0{,}0025} = \frac{100}{n}$, inférieure à $0{,}01$ dès que $n \ge 10\,000$. L'inégalité est très prudente : l'approximation normale donnerait un $n$ bien plus petit.`);
c('theoremes-limites', r`Théorème central limite`,
  r`Pour des $X_i$ indépendantes de même loi, d'espérance $m$ et d'écart-type $\sigma > 0$, avec $S_n = X_1 + \dots + X_n$ : $\dfrac{S_n - nm}{\sigma\sqrt n}$ converge en loi vers $\mathcal N(0, 1)$. Ce théorème sert à approcher $P(a \le S_n \le b)$ et à construire des intervalles de confiance asymptotiques. Retiens ce repère : si $Z \sim \mathcal N(0, 1)$, $P(|Z| \le 1{,}96) \approx 0{,}95$.`,
  r`On lance $400$ fois une pièce équilibrée. D'après l'approximation normale, le nombre de piles est, avec une probabilité d'environ $0{,}95$, dans l'intervalle :`,
  [r`$[180, 220]$`, r`$[190, 210]$`, r`$[160, 240]$`, r`$[196, 204]$`],
  r`Le nombre de piles $S_{400}$ a pour espérance $200$ et pour écart-type $\sqrt{400 \times \frac14} = 10$. L'intervalle est $200 \pm 1{,}96 \times 10$, soit environ $[180, 220]$. L'écart-type croît comme $\sqrt n$, pas comme $n$.`,
  { x: [-3.6, 3.6], y: [-0.07, 0.47], h: 0.5, unites: false, legende: r`Densité de $\mathcal N(0, 1)$ : $95\,\%$ de l'aire entre $-1{,}96$ et $1{,}96$.`, el: [
    { t: 'zone', e: 'exp(-x*x/2)/sqrt(2*PI)', de: -1.96, a: 1.96 }, { t: 'f', e: 'exp(-x*x/2)/sqrt(2*PI)' },
    { t: 'txt', p: [-1.96, 0], s: '−1,96', pos: 's' }, { t: 'txt', p: [1.96, 0], s: '1,96', pos: 's' }] });
c('theoremes-limites', r`Estimateurs`,
  r`Un estimateur $T_n$ de $\theta$ est **sans biais** si $E(T_n) = \theta$, et **convergent** si $T_n \to \theta$ en probabilité. Il suffit pour cela que le risque quadratique $E\left((T_n - \theta)^2\right) = V(T_n) + (E(T_n) - \theta)^2$ tende vers $0$. La moyenne empirique $\overline{X_n}$ est un estimateur sans biais et convergent de l'espérance.`,
  r`Soient $X_1, \dots, X_n$ indépendantes de même loi, de variance $\sigma^2$. L'estimateur $\frac1n\displaystyle\sum_{i=1}^n\left(X_i - \overline{X_n}\right)^2$ de $\sigma^2$ :`,
  [r`est biaisé : son espérance vaut $\frac{n-1}{n}\sigma^2$`, r`est sans biais`, r`est biaisé : son espérance vaut $\frac{n}{n-1}\sigma^2$`, r`est sans biais dès que les $X_i$ sont centrées`],
  r`Avec $m = E(X_i)$, on a $\sum(X_i - \overline{X_n})^2 = \sum(X_i - m)^2 - n(\overline{X_n} - m)^2$. L'espérance de cette somme est donc $n\sigma^2 - n \times \frac{\sigma^2}{n} = (n - 1)\sigma^2$. C'est pour cela que l'on divise par $n - 1$ dans la variance empirique corrigée. Le biais ne dépend pas de la valeur de $m$.`);

/* ======================= TRANSVERSAL ======================= */
c('logique-ensembles', r`Quantificateurs et négation`,
  r`Pour nier une phrase quantifiée, on échange $\forall$ et $\exists$, puis on nie la propriété finale. La négation de $P \Rightarrow Q$ est « $P$ et non $Q$ ». L'ordre de deux quantificateurs différents compte : dans $\forall x\ \exists y$, le $y$ dépend de $x$. La contraposée « non $Q \Rightarrow$ non $P$ » équivaut à $P \Rightarrow Q$. La réciproque $Q \Rightarrow P$, elle, n'est pas équivalente à $P \Rightarrow Q$.`,
  r`La négation de « $f$ est uniformément continue sur $I$ » s'écrit :`,
  [r`$\exists\varepsilon > 0$, $\forall\eta > 0$, $\exists(x, y) \in I^2$ : $|x - y| \le \eta$ et $|f(x) - f(y)| > \varepsilon$`, r`$\forall\varepsilon > 0$, $\exists\eta > 0$, $\exists(x, y) \in I^2$ : $|x - y| \le \eta$ et $|f(x) - f(y)| > \varepsilon$`, r`$\exists\varepsilon > 0$, $\forall\eta > 0$, $\exists(x, y) \in I^2$ : $|x - y| \le \eta \Rightarrow |f(x) - f(y)| > \varepsilon$`, r`$\exists\varepsilon > 0$, $\forall\eta > 0$, $\forall(x, y) \in I^2$ : $|x - y| \le \eta$ et $|f(x) - f(y)| > \varepsilon$`],
  r`On part de $\forall\varepsilon > 0$, $\exists\eta > 0$, $\forall(x, y) \in I^2$ : $|x - y| \le \eta \Rightarrow |f(x) - f(y)| \le \varepsilon$. Les trois quantificateurs s'échangent et l'implication devient un « et ». En pratique, on cherche un $\varepsilon > 0$ et deux suites $(x_n)$ et $(y_n)$ de $I$ telles que $x_n - y_n \to 0$ et $|f(x_n) - f(y_n)| > \varepsilon$ pour tout $n$.`);
c('logique-ensembles', r`Injections, surjections, dénombrement`,
  r`Entre deux ensembles finis de même cardinal, une application est injective si et seulement si elle est surjective, donc si et seulement si elle est bijective. Si $g \circ f$ est injective, $f$ l'est aussi ; si $g \circ f$ est surjective, $g$ l'est aussi. D'un ensemble à $p$ éléments vers un ensemble à $n$ éléments, il y a $n^p$ applications et, si $p \le n$, $\frac{n!}{(n-p)!}$ injections. Un ensemble à $n$ éléments a $2^n$ parties, dont $\binom np$ à $p$ éléments.`,
  r`Le nombre de surjections d'un ensemble à $4$ éléments sur un ensemble à $3$ éléments est :`,
  [r`$36$`, r`$24$`, r`$81$`, r`$64$`],
  r`Une telle surjection envoie exactement deux éléments sur une même image. Il y a $\binom42 = 6$ choix pour cette paire, puis $3! = 6$ façons d'attribuer les trois images, donc $6 \times 6 = 36$ surjections. La formule du crible le confirme : $3^4 - 3 \times 2^4 + 3 = 36$.`);
c('logique-ensembles', r`Relations d'équivalence et lemme des bergers`,
  r`Une relation d'équivalence est réflexive, symétrique et transitive ; ses classes forment une partition. **Lemme des bergers** : si toutes les classes ont le même cardinal $k$, il y a $\frac{|E|}{k}$ classes. On s'en sert pour dénombrer : on compte des objets ordonnés, puis on divise par le nombre d'ordres qui donnent le même objet.`,
  r`Le nombre de façons de répartir $6$ personnes en $3$ équipes de $2$, les équipes n'étant pas numérotées, est :`,
  [r`$15$`, r`$90$`, r`$45$`, r`$20$`],
  r`On range les $6$ personnes en ligne, ce qui se fait de $6!$ façons, puis on les groupe par deux. Chaque répartition est obtenue $(2!)^3 \times 3! = 48$ fois : on peut changer l'ordre dans chacune des trois équipes, et l'ordre des équipes. Il y a donc $\frac{720}{48} = 15$ répartitions. La valeur $90$ correspond à des équipes numérotées.`);

c('algorithmique', r`Ordres de grandeur de complexité`,
  r`Une recherche dichotomique dans un tableau trié coûte $O(\log n)$. Un tri par insertion ou par sélection coûte $O(n^2)$ dans le pire des cas. Un tri fusion coûte $O(n\log n)$, d'après la récurrence $T(n) = 2T(n/2) + O(n)$. L'exponentiation rapide demande $O(\log n)$ multiplications. L'algorithme d'Euclide demande $O(\log\min(a, b))$ divisions.`,
  r`Par exponentiation rapide (élévations au carré successives), le calcul de $a^{1000}$ demande un nombre de multiplications de l'ordre de :`,
  [r`une quinzaine`, r`un millier`, r`cinq cents`, r`une centaine`],
  r`$1000$ s'écrit $1111101000$ en base $2$ : il y a $10$ chiffres, dont $6$ égaux à $1$. Il faut donc $9$ élévations au carré et $5$ multiplications supplémentaires, soit $14$ multiplications. En général, il en faut au plus $2\log_2 n$ environ.`);
c('algorithmique', r`Invariant et variant de boucle`,
  r`Pour prouver la **correction** d'une boucle, on exhibe un invariant : c'est une propriété vraie avant la boucle et conservée par chaque tour. Joint à la condition de sortie, il donne le résultat. Pour prouver la **terminaison**, on exhibe un variant : c'est une quantité entière positive qui décroît strictement à chaque tour.`,
  r`Dans l'algorithme d'Euclide (tant que $b \neq 0$, remplacer $(a, b)$ par $(b,\ a \bmod b)$), un invariant et un variant sont :`,
  [r`invariant : $\mathrm{pgcd}(a, b)$ ; variant : $b$`, r`invariant : $a + b$ ; variant : $b$`, r`invariant : $\mathrm{pgcd}(a, b)$ ; variant : $a - b$`, r`invariant : $b$ ; variant : $\mathrm{pgcd}(a, b)$`],
  r`Comme $\mathrm{pgcd}(a, b) = \mathrm{pgcd}(b, a \bmod b)$, le pgcd est conservé. Comme $0 \le a \bmod b < b$, le second terme du couple est un entier naturel qui décroît strictement, donc la boucle termine. À la sortie, $b = 0$, et le pgcd, qui n'a pas changé, vaut $a$.`);
c('algorithmique', r`Récursivité`,
  r`Une fonction récursive a un ou plusieurs **cas de base**, et des appels sur des données strictement plus petites, ce qui assure la terminaison. Son coût s'obtient en résolvant une récurrence. Si les mêmes sous-problèmes sont recalculés, le coût explose : on y remédie par mémoïsation ou par une version itérative.`,
  'Une fonction récursive `fib(n)` renvoie `n` si `n < 2`, et sinon `fib(n - 1) + fib(n - 2)`. Le nombre d\'appels effectués pour calculer `fib(n)` croît :',
  [r`exponentiellement en $n$`, r`linéairement en $n$`, r`quadratiquement en $n$`, r`logarithmiquement en $n$`],
  r`Le nombre d'appels $A_n$ vérifie $A_n = 1 + A_{n-1} + A_{n-2}$ : il croît comme la suite de Fibonacci elle-même, en $\varphi^n$ avec $\varphi = \frac{1 + \sqrt5}{2}$. En mémorisant les valeurs déjà calculées, on tombe à $O(n)$ additions.`);

/* ======================= FIGURES SUR DES CARTES EXISTANTES ======================= */
const ELLIPSE = { t: 'param', x: '2*cos(t)', y: '1.2*sin(t)', de: 0, a: 6.2832 };
const M = [1.081, 1.01], TG = [[1.081, 1.01], [-0.602, 1.658]];           // point de paramètre 1 et sa tangente
const TRIANGLE = [[1, 3], [0, 0], [4, 0]];                                 // A, B, C : O = (2, 1), G = (5/3, 1), H = (1, 1)
const SOMMETS = [{ t: 'pt', p: [1, 3], n: 'A', pos: 'n', c: 't' }, { t: 'pt', p: [0, 0], n: 'B', pos: 'so', c: 't' }, { t: 'pt', p: [4, 0], n: 'C', pos: 'se', c: 't' }];
const CYCLOIDE = { x: [-0.5, 6.8], y: [-0.5, 2.6], unites: false, legende: r`Une arche de cycloïde, pour $R = 1$.`, el: [{ t: 'param', x: 't-sin(t)', y: '1-cos(t)', de: 0, a: 6.2832 }] };
const figures = {
  'coniques-vf-08': { x: [-2.7, 2.7], y: [-1.7, 2.3], axes: false, el: [ELLIPSE,
    { t: 'seg', a: M, b: [1.6, 0], c: 'd', tirets: true }, { t: 'seg', a: M, b: [-1.6, 0], c: 'd', tirets: true }, { t: 'droite', a: TG[0], b: TG[1], c: 'm' },
    { t: 'pt', p: [1.6, 0], n: 'F', pos: 's', c: 't' }, { t: 'pt', p: [-1.6, 0], n: "F'", pos: 's', c: 't' }, { t: 'pt', p: M, n: 'M', pos: 'ne' }] },
  'coniques-piste-01': { quand: 'apres', x: [-2.2, 2.2], y: [-2.2, 2.2], legende: r`Grand axe sur $y = x$ (demi-axe $2$), petit axe sur $y = -x$ (demi-axe $1$).`, el: [
    { t: 'f', e: 'x', c: 'd', tirets: true }, { t: 'f', e: '-x', c: 'd', tirets: true }, { t: 'param', x: '1.4142*cos(t)-0.7071*sin(t)', y: '1.4142*cos(t)+0.7071*sin(t)', de: 0, a: 6.2832 }] },
  'coniques-piste-03': { x: [-1.3, 3.6], y: [-2.2, 3.1], axes: false, el: [
    { t: 'param', x: 't*t/2', y: 't', de: -2.7, a: 2.7 }, { t: 'droite', a: [-0.5, 0], b: [-0.5, 1], c: 'd' },
    { t: 'seg', a: [2, 2], b: [0.5, 0], c: 'd', tirets: true }, { t: 'seg', a: [2, 2], b: [-0.5, 2], c: 'd', tirets: true }, { t: 'seg', a: [0.5, 0], b: [-0.5, 2], c: 'd', tirets: true },
    { t: 'droite', a: [2, 2], b: [0, 1], c: 'm' },
    { t: 'pt', p: [0.5, 0], n: 'F', pos: 'se', c: 't' }, { t: 'pt', p: [2, 2], n: 'M', pos: 'no' }, { t: 'pt', p: [-0.5, 2], n: 'H', pos: 'no', c: 't' }, { t: 'txt', p: [-0.5, -1.8], s: 'D', pos: 'o' }] },
  'coniques-piste-07': { quand: 'apres', x: [-4, 4], y: [-4, 4], legende: r`Axe focal $y = x$, foyers $(\pm\sqrt2, \pm\sqrt2)$, asymptotes : les axes.`, el: [
    { t: 'f', e: 'x', c: 'd', tirets: true }, { t: 'f', e: '1/x', de: 0.2, a: 4 }, { t: 'f', e: '1/x', de: -4, a: -0.2 },
    { t: 'pt', p: [1.4142, 1.4142], n: 'F', pos: 'se', c: 'm' }, { t: 'pt', p: [-1.4142, -1.4142], n: "F'", pos: 'no', c: 'm' }] },
  'coniques-piste-09': { x: [-2.7, 2.9], y: [-1.7, 2.3], axes: false, el: [ELLIPSE, { t: 'droite', a: TG[0], b: TG[1], c: 'd' },
    { t: 'seg', a: [1.6, 0], b: [1.872, 0.705], c: 'd', tirets: true }, { t: 'seg', a: [0, 0], b: [1.872, 0.705], c: 'm' },
    { t: 'pt', p: [1.6, 0], n: 'F', pos: 's', c: 't' }, { t: 'pt', p: [-1.6, 0], n: "F'", pos: 's', c: 't' }, { t: 'pt', p: [0, 0], n: 'O', pos: 's', c: 't' },
    { t: 'pt', p: M, n: 'M', pos: 'n' }, { t: 'pt', p: [1.872, 0.705], n: 'H', pos: 'e', c: 'm' }] },
  'courbes-vf-05': { x: [-1.35, 1.35], y: [-1.35, 1.35], el: [{ t: 'param', x: 'pow(cos(t),3)', y: 'pow(sin(t),3)', de: 0, a: 6.2832 }] },
  'courbes-qcm-04': { x: [-0.9, 2.5], y: [-1.7, 1.7], legende: r`La cardioïde, pour $a = 1$.`, el: [{ t: 'polaire', r: '1+cos(t)', de: -3.1416, a: 3.1416 }] },
  'courbes-qcm-05': CYCLOIDE,
  'courbes-piste-02': CYCLOIDE,
  'courbes-qcm-06': { x: [-0.5, 1.5], y: [-0.35, 1.4], axes: false, legende: r`Le polygone de contrôle.`, el: [
    { t: 'seg', a: [0, 0], b: [0, 1], c: 'd', tirets: true }, { t: 'seg', a: [0, 1], b: [1, 1], c: 'd', tirets: true }, { t: 'seg', a: [1, 1], b: [1, 0], c: 'd', tirets: true },
    { t: 'pt', p: [0, 0], n: 'P₀', pos: 'so' }, { t: 'pt', p: [0, 1], n: 'P₁', pos: 'no' }, { t: 'pt', p: [1, 1], n: 'P₂', pos: 'ne' }, { t: 'pt', p: [1, 0], n: 'P₃', pos: 'se' }] },
  'courbes-piste-01': { quand: 'apres', x: [-0.12, 0.8], y: [-0.12, 0.8], unites: false, legende: r`Les deux branches sont du même côté de la tangente $(Ox)$.`, el: [
    { t: 'param', x: 't*t', y: 'pow(t,4)+pow(t,5)', de: -0.88, a: 0 }, { t: 'param', x: 't*t', y: 'pow(t,4)+pow(t,5)', de: 0, a: 0.8, c: 'm' }, { t: 'pt', p: [0, 0], c: 't' }] },
  'courbes-piste-05': { quand: 'apres', x: [-3, 3], y: [-3, 3], legende: r`Le folium et son asymptote $x + y + 1 = 0$.`, el: [
    { t: 'droite', a: [0, -1], b: [-1, 0], c: 'm', tirets: true }, { t: 'param', x: '3*t/(1+t*t*t)', y: '3*t*t/(1+t*t*t)', de: -0.985, a: 12 },
    { t: 'param', x: '3*t/(1+t*t*t)', y: '3*t*t/(1+t*t*t)', de: -40, a: -1.015 }] },
  'integrales-multiples-qcm-05': { x: [-0.2, 1.4], y: [-0.2, 1.4], el: [
    { t: 'zone', e: 'x', e2: 'x*x', de: 0, a: 1 }, { t: 'f', e: 'x', de: -0.2, a: 1.4, c: 'd' }, { t: 'f', e: 'x*x', de: -0.2, a: 1.2, c: 'd' },
    { t: 'txt', p: [0.8, 0.8], s: 'y = x', pos: 'no' }, { t: 'txt', p: [1.05, 1.1], s: 'y = x²', pos: 'se' }] },
  'integrales-multiples-vf-10': { quand: 'apres', x: [-0.2, 1.4], y: [-0.2, 1.4], legende: r`À gauche on intègre sur le triangle $y \le x$ (bleu), à droite sur le triangle $x \le y$ (orange).`, el: [
    { t: 'poly', pts: [[0, 0], [1, 0], [1, 1]], plein: true }, { t: 'poly', pts: [[0, 0], [0, 1], [1, 1]], plein: true, c: 'm' }] },
  'integrales-multiples-piste-08': { x: [-0.2, 1.4], y: [-0.2, 1.4], el: [
    { t: 'poly', pts: [[0, 0], [1, 0], [0, 1]], plein: true }, { t: 'txt', p: [0.5, 0.5], s: 'x + y = 1', pos: 'ne' }, { t: 'txt', p: [0.3, 0.25], s: 'T', pos: 'n' }] },
  'geometrie-affine-euclidienne-vf-15': { quand: 'apres', x: [-0.9, 4.9], y: [-1.7, 3.7], axes: false, legende: r`$O$, $G$, $H$ sont alignés sur la droite d'Euler, avec $OH = 3\,OG$.`, el: [
    { t: 'cercle', o: [2, 1], r: 2.2361, c: 'd' }, { t: 'poly', pts: TRIANGLE }, { t: 'droite', a: [2, 1], b: [1, 1], c: 'm', tirets: true }, ...SOMMETS,
    { t: 'pt', p: [2, 1], n: 'O', pos: 'se', c: 'm' }, { t: 'pt', p: [1.6667, 1], n: 'G', pos: 'n', c: 'm' }, { t: 'pt', p: [1, 1], n: 'H', pos: 'no', c: 'm' }] },
  'geometrie-affine-euclidienne-qcm-06': { quand: 'apres', x: [-2, 4.4], y: [-2.4, 2.4], axes: false, legende: r`L'axe radical : perpendiculaire à $(O_1O_2)$, même pour des cercles disjoints.`, el: [
    { t: 'cercle', o: [0, 0], r: 1.5 }, { t: 'cercle', o: [3, 0], r: 1 }, { t: 'droite', a: [0, 0], b: [3, 0], c: 'd', tirets: true }, { t: 'droite', a: [1.7083, 0], b: [1.7083, 1], c: 'm' },
    { t: 'pt', p: [0, 0], n: 'O₁', pos: 'so', c: 't' }, { t: 'pt', p: [3, 0], n: 'O₂', pos: 'se', c: 't' }] },
  'geometrie-affine-euclidienne-piste-11': { x: [-0.9, 4.9], y: [-1.9, 3.7], axes: false, el: [
    { t: 'cercle', o: [2, 1], r: 2.2361, c: 'd' }, { t: 'poly', pts: TRIANGLE }, { t: 'seg', a: [1, 3], b: [1, -1], c: 'm', tirets: true }, { t: 'seg', a: [0, 0], b: [2.5, 2.5], c: 'd', tirets: true }, ...SOMMETS,
    { t: 'pt', p: [1, 1], n: 'H', pos: 'no', c: 'm' }, { t: 'pt', p: [1, -1], n: "H'", pos: 'so', c: 'm' }] },
  'geometrie-affine-euclidienne-piste-13': { x: [-0.6, 6.6], y: [-0.8, 5.2], axes: false, el: [
    { t: 'poly', pts: [[1.9286, 0.6429], [3.8571, 1.2857], [1.7143, 2.5714]], plein: true, c: 'm' }, { t: 'poly', pts: [[1.5, 4.5], [0, 0], [6, 0]] },
    { t: 'seg', a: [1.5, 4.5], b: [2, 0], c: 'd' }, { t: 'seg', a: [0, 0], b: [4.5, 1.5], c: 'd' }, { t: 'seg', a: [6, 0], b: [1, 3], c: 'd' },
    { t: 'pt', p: [1.5, 4.5], n: 'A', pos: 'n', c: 't' }, { t: 'pt', p: [0, 0], n: 'B', pos: 'so', c: 't' }, { t: 'pt', p: [6, 0], n: 'C', pos: 'se', c: 't' },
    { t: 'pt', p: [2, 0], n: "A'", pos: 's', c: 't' }, { t: 'pt', p: [4.5, 1.5], n: "B'", pos: 'ne', c: 't' }, { t: 'pt', p: [1, 3], n: "C'", pos: 'no', c: 't' }] },
};

/* ======================= ÉCRITURE ======================= */
const champs = c => Object.entries(c).filter(([k]) => !['id', 'ch', 'type'].includes(k)).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n');
const texteCarte = c => `  {\n    "id": "${c.id}", "ch": "${c.ch}", "type": "cours",\n${champs(c)}\n  }`;
let nbCours = 0, nbFigures = 0;
const chapitresAFigures = new Set(Object.keys(figures).map(id => id.replace(/-(vf|qcm|err|piste)-\d+$/, '')));
for (const ch of new Set([...Object.keys(cours), ...chapitresAFigures])) {
  const fichier = join(dossier, ch + '.json');
  let texte = readFileSync(fichier, 'utf8');
  const avant = JSON.parse(texte);
  // 1. Retirer les cartes de cours déjà écrites (toujours en fin de fichier) et les figures déjà posées.
  texte = texte.replace(new RegExp(`,\\s*\\{\\s*"id": "${ch}-cours-01"[\\s\\S]*$`), '\n]\n');
  for (const carte of avant) if (carte.figure && figures[carte.id]) texte = texte.replace(`"id": "${carte.id}", "figure": ${JSON.stringify(carte.figure)},`, `"id": "${carte.id}",`);
  // 2. Poser les figures, juste après l'identifiant.
  for (const [id, fig] of Object.entries(figures)) {
    if (!avant.some(carte => carte.id === id)) continue;
    const cle = `"id": "${id}",`;
    if (!texte.includes(cle)) throw new Error('identifiant introuvable : ' + id);
    texte = texte.replace(cle, () => `${cle} "figure": ${JSON.stringify(fig)},`);   // fonction : aucun motif $ interprété
    nbFigures++;
  }
  // 3. Ajouter les cartes de cours à la fin.
  if (cours[ch]) {
    texte = texte.replace(/\s*\]\s*$/, () => ',\n' + cours[ch].map(texteCarte).join(',\n') + '\n]\n');
    nbCours += cours[ch].length;
  }
  const apres = JSON.parse(texte);                       // garde-fou : le fichier reste du JSON, sans carte perdue
  if (apres.filter(x => x.type !== 'cours').length !== avant.filter(x => x.type !== 'cours').length) throw new Error('cartes perdues dans ' + ch);
  writeFileSync(fichier, texte);
}
console.log(`${nbCours} cartes de cours et ${nbFigures} figures écrites dans ${Object.keys(cours).length} chapitres.`);
