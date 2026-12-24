import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, fig, vf, qcm } from './_outils.mjs';

// Composée de deux réflexions d'axes sécants : rotation d'angle double.
const c = a => +Math.cos(a * Math.PI / 180).toFixed(4), s = a => +Math.sin(a * Math.PI / 180).toFixed(4);
const REFLEXIONS = {
  x: [-1.7, 2.3], y: [-0.7, 2.1], axes: false,
  legende: r`Les axes $D$ et $D'$ font un angle de $40^\circ$. La réflexion d'axe $D$ envoie $M$ sur $M'$, puis celle d'axe $D'$ envoie $M'$ sur $M''$. Au total, $M$ a tourné de $80^\circ$ autour de $O$, soit le double de l'angle entre les axes.`,
  el: [
    { t: 'droite', a: [0, 0], b: [c(25), s(25)], c: 'd' }, { t: 'droite', a: [0, 0], b: [c(65), s(65)], c: 'd' },
    { t: 'cercle', o: [0, 0], r: 1.5, c: 'd' },
    { t: 'txt', p: [1.95 * c(25), 1.95 * s(25)], s: 'D', pos: 'se' }, { t: 'txt', p: [1.9 * c(65), 1.9 * s(65)], s: 'D′', pos: 'e' },
    { t: 'seg', a: [1.5 * c(10), 1.5 * s(10)], b: [1.5 * c(40), 1.5 * s(40)], tirets: true }, { t: 'seg', a: [1.5 * c(40), 1.5 * s(40)], b: [1.5 * c(90), 1.5 * s(90)], tirets: true },
    { t: 'pt', p: [0, 0], n: 'O', pos: 'so', c: 'm' }, { t: 'pt', p: [1.5 * c(10), 1.5 * s(10)], n: 'M', pos: 'e' },
    { t: 'pt', p: [1.5 * c(40), 1.5 * s(40)], n: 'M′', pos: 'e' }, { t: 'pt', p: [1.5 * c(90), 1.5 * s(90)], n: 'M″', pos: 'no' },
  ],
};

export default chapitre(
  r`D'après une estimation par mots-clés, la géométrie affine et euclidienne ne compte vraiment que dans deux des trente sujets étudiés. Ce niveau unique rassemble ce qui sert le plus souvent en appui : les barycentres, les applications affines et les isométries du plan. Fais-le seulement quand ton parcours essentiel est terminé.`,

  niveau(r`L'essentiel de la géométrie`,
    r`Calculer avec des barycentres, étudier une application affine et reconnaître une isométrie du plan.`,
    etape(r`Barycentres et convexité`, [
      p(r`La moyenne de deux notes, avec des coefficients, donne une nouvelle note. Le barycentre fait la même chose avec des points : on leur attribue des coefficients, et on obtient un point moyen.`),
      def(r`Barycentre`, r`Soient $A_1, \dots, A_n$ des points et $\lambda_1, \dots, \lambda_n$ des réels dont la somme $\Lambda$ est **non nulle**. Il existe un unique point $G$ tel que $\sum \lambda_i \overrightarrow{GA_i} = \vec 0$. Pour tout point $M$, on a alors $\sum \lambda_i \overrightarrow{MA_i} = \Lambda\, \overrightarrow{MG}$.`),
      thm(r`Associativité`, r`On peut remplacer quelques-uns des points par leur barycentre partiel, affecté de la somme de leurs coefficients, à condition que cette somme soit non nulle. C'est l'outil habituel pour montrer que des droites sont concourantes.`),
      ex(r`Soit $G$ l'isobarycentre d'un triangle $ABC$, c'est-à-dire le barycentre avec les coefficients $1, 1, 1$. Le milieu $I$ de $[BC]$ est le barycentre de $(B, 1)$ et $(C, 1)$. Par associativité, $G$ est donc le barycentre de $(A, 1)$ et $(I, 2)$ : il est sur la médiane $(AI)$. Le même raisonnement vaut pour les deux autres médianes, qui sont donc concourantes en $G$.`, r`Les médianes`),
      def(r`Partie convexe`, r`Une partie $C$ est **convexe** si, pour tous points $A$ et $B$ de $C$, le segment $[A, B]$ est contenu dans $C$. Autrement dit, $C$ est stable par barycentres à coefficients **positifs**.`),
    ], [
      vf(r`Trois points affectés des coefficients $1$, $1$ et $-2$ ont un barycentre.`, false, r`La somme des coefficients est nulle, donc le barycentre n'est pas défini.`),
      qcm(r`Le barycentre de $(A, 1)$ et $(B, 3)$ est le point $G$ tel que :`, [r`$\overrightarrow{AG} = \frac34\overrightarrow{AB}$`, r`$\overrightarrow{AG} = \frac14\overrightarrow{AB}$`, r`$\overrightarrow{AG} = \frac13\overrightarrow{AB}$`, r`$\overrightarrow{AG} = 3\overrightarrow{AB}$`], r`En prenant $M = A$ dans la formule, on obtient $3\overrightarrow{AB} = 4\overrightarrow{AG}$. Le point $G$ est plus proche de $B$, qui a le plus grand coefficient.`),
      vf(r`L'intersection de deux parties convexes est convexe.`, true, r`Si $A$ et $B$ sont dans les deux parties, le segment $[A, B]$ est contenu dans chacune, donc dans leur intersection. En revanche, la réunion de deux parties convexes n'est pas toujours convexe.`),
    ]),
    etape(r`Applications affines`, [
      def(r`Application affine`, r`Une application $f$ est affine s'il existe une application linéaire $\vec f$ telle que $\overrightarrow{f(A)f(B)} = \vec f(\overrightarrow{AB})$ pour tous points $A$ et $B$. En coordonnées, elle s'écrit $X \mapsto MX + N$, où $M$ est la matrice de $\vec f$. De façon équivalente, $f$ conserve les barycentres.`),
      thm(r`Points fixes`, r`Si $1$ n'est **pas** valeur propre de $\vec f$, alors $f$ a un point fixe et un seul. En effet, l'équation $MX + N = X$ s'écrit $(I - M)X = N$, et la matrice $I - M$ est inversible.

Si $1$ est valeur propre de $\vec f$, deux cas sont possibles : $f$ n'a aucun point fixe, ou bien elle en a une infinité.`),
      met(r`Étudier une application affine`, r`1. Écris la matrice $M$ de la partie linéaire et reconnais $\vec f$. 2. Cherche les points fixes en résolvant $MX + N = X$. 3. S'il existe un point fixe $\Omega$, prends-le pour origine : $f$ devient une application linéaire. 4. Conclus en donnant la nature de $f$ et ses éléments caractéristiques.`),
      ex(r`Étudions $f : (x, y) \mapsto (2x - 1, 2y + 3)$. La partie linéaire est $2\,\mathrm{id}$. L'équation du point fixe donne $x = 1$ et $y = -3$. L'application $f$ est donc l'homothétie de rapport $2$ et de centre $\Omega = (1, -3)$.`),
    ], [
      vf(r`Une translation de vecteur non nul est une application affine sans point fixe.`, true, r`Sa partie linéaire est l'identité, dont $1$ est valeur propre. L'équation $X + N = X$ n'a pas de solution quand $N \neq 0$.`),
      qcm(r`La composée d'une homothétie de rapport $2$ et d'une homothétie de rapport $\frac12$ est :`, [r`une translation (éventuellement l'identité)`, r`toujours l'identité`, r`une homothétie de rapport $\frac52$`, r`une rotation`], r`Les parties linéaires se composent : on obtient $2 \times \frac12\,\mathrm{id} = \mathrm{id}$. Une application affine dont la partie linéaire est l'identité est une translation. C'est l'identité seulement si les deux centres sont confondus.`),
      vf(r`L'image d'une droite par une application affine est toujours une droite.`, false, r`L'image peut être réduite à un point, si la direction de la droite est contenue dans le noyau de $\vec f$. C'est le cas d'une projection, pour une droite dirigée selon la direction de projection. Si $\vec f$ est bijective, l'image est bien une droite.`),
    ]),
    etape(r`Isométries du plan`, [
      p(r`Une isométrie est une application qui conserve les distances. Elle est automatiquement affine, et sa partie linéaire est une application orthogonale. Dans le plan, son déterminant vaut $1$ ou $-1$, ce qui sépare les isométries en deux familles.`),
      thm(r`Classification`, r`- Les **déplacements** (déterminant $1$) sont les translations et les rotations.
- Les **antidéplacements** (déterminant $-1$) sont les réflexions et les réflexions glissées. Une réflexion glissée est la composée d'une réflexion et d'une translation de vecteur non nul, parallèle à l'axe.`),
      fig(REFLEXIONS),
      thm(r`Composer deux réflexions`, r`- Si les axes $D$ et $D'$ sont sécants en $O$, alors $s_{D'} \circ s_D$ est la rotation de centre $O$ et d'angle **double** de l'angle de $D$ vers $D'$.
- Si les axes sont parallèles, c'est la translation dont le vecteur est le **double** de celui qui mène de $D$ à $D'$ perpendiculairement.`),
      met(r`Avec les nombres complexes`, r`On identifie le plan à $\mathbb C$. Un déplacement s'écrit $z \mapsto az + b$ avec $|a| = 1$. Si $a \neq 1$, c'est la rotation d'angle $\arg a$ dont le centre a pour affixe $\frac{b}{1 - a}$. Si $a = 1$, c'est une translation. Un antidéplacement s'écrit $z \mapsto a\bar z + b$ avec $|a| = 1$.`),
    ], [
      qcm(r`L'application $z \mapsto iz + 1$ est :`, [r`une rotation d'angle $\frac\pi2$`, r`une translation`, r`une réflexion`, r`une homothétie de rapport $i$`], r`On a $|i| = 1$ et $i \neq 1$ : c'est la rotation d'angle $\arg i = \frac\pi2$. Son centre a pour affixe $\frac{1}{1 - i} = \frac{1 + i}{2}$.`),
      vf(r`La composée de deux rotations du plan est toujours une rotation d'angle non nul.`, false, r`Si la somme des angles est un multiple de $2\pi$, la composée est une translation, éventuellement l'identité. Par exemple, les demi-tours $z \mapsto -z$ puis $z \mapsto -z + 2$ ont pour composée $z \mapsto z + 2$.`),
      vf(r`Une isométrie du plan qui a exactement un point fixe est une rotation.`, true, r`Une translation n'a aucun point fixe, sauf l'identité pour laquelle ils sont tous fixes. Une réflexion fixe toute une droite, et une réflexion glissée n'a aucun point fixe. Il ne reste que les rotations d'angle non nul.`),
    ]),
  ),
);
