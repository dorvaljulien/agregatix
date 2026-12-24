import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, fig, labo, vf, qcm } from './_outils.mjs';

// Lignes de niveau de x² + 2y² et gradient, orthogonal à ces lignes.
const NIVEAUX = {
  x: [-2.4, 2.6], y: [-1.7, 1.9], axes: true,
  legende: r`Trois lignes de niveau de $f(x, y) = x^2 + 2y^2$, qui sont des ellipses. Au point $M = (1, 0{,}7)$, le gradient $(2\,; 2{,}8)$ est orthogonal à la ligne de niveau. Il indique la direction dans laquelle $f$ augmente le plus vite. La flèche est dessinée à l'échelle $\frac14$.`,
  el: [
    ...[0.6, Math.sqrt(1.98), 1.98].map((R, i) => ({ t: 'param', x: `${R}*cos(t)`, y: `${(R / Math.SQRT2).toFixed(4)}*sin(t)`, de: 0, a: 6.2832, ...(i === 1 ? {} : { c: 'd' }) })),
    { t: 'seg', a: [1, 0.7], b: [1.5, 1.4], fleche: true, c: 'm' },
    { t: 'pt', p: [1, 0.7], n: 'M', pos: 'no', c: 'm' },
  ],
};

export default chapitre(
  r`D'après une estimation par mots-clés, le calcul différentiel ne compte vraiment que dans un seul des trente sujets étudiés. Ce niveau unique rassemble l'essentiel : dériver une fonction de plusieurs variables, la composer, et chercher ses extremums. Fais-le seulement quand ton parcours essentiel est terminé.`,

  niveau(r`L'essentiel du calcul différentiel`,
    r`Calculer une différentielle et un gradient, dériver une composée, chercher les extremums d'une fonction de deux variables.`,
    etape(r`Approcher une fonction par une application linéaire`, [
      p(r`Pour une fonction d'une variable, dériver en $a$, c'est remplacer la courbe par sa tangente : $f(a + h) \approx f(a) + f'(a)h$. Avec plusieurs variables, l'idée est la même. L'accroissement $h$ est maintenant un vecteur, et la quantité $f'(a)h$ devient une application linéaire de $h$.`),
      def(r`Différentielle`, r`Soit $U$ un ouvert de $\mathbb R^n$, $f : U \to \mathbb R^p$ et $a \in U$. La fonction $f$ est **différentiable** en $a$ s'il existe une application linéaire $\mathrm df_a$ telle que
$$f(a + h) = f(a) + \mathrm df_a(h) + o(\|h\|) \quad \text{quand } h \to 0.$$
Sa matrice dans les bases canoniques est la **matrice jacobienne**, formée des dérivées partielles $\frac{\partial f_i}{\partial x_j}(a)$.

Si $f$ est à valeurs réelles, on a $\mathrm df_a(h) = \langle \nabla f(a), h\rangle$, où $\nabla f(a)$ est le **gradient**, c'est-à-dire le vecteur des dérivées partielles.`),
      thm(r`Le critère à citer`, r`Si toutes les dérivées partielles de $f$ existent et sont **continues** sur $U$, alors $f$ est de classe $\mathcal C^1$ sur $U$, donc différentiable en tout point de $U$.`),
      fig(NIVEAUX),
      att(r`L'existence des dérivées partielles ne suffit pas. La fonction définie par $f(x, y) = \frac{xy}{x^2 + y^2}$ et $f(0, 0) = 0$ a deux dérivées partielles nulles en $(0, 0)$, car elle est nulle sur les axes. Pourtant $f(t, t) = \frac12$ pour $t \neq 0$ : elle n'est même pas continue en $(0, 0)$.`),
    ], [
      qcm(r`Le gradient de $f(x, y) = x^2y$ au point $(1, 2)$ est :`, [r`$(4, 1)$`, r`$(1, 4)$`, r`$(2, 2)$`, r`$(4, 2)$`], r`On a $\frac{\partial f}{\partial x} = 2xy$, qui vaut $4$, et $\frac{\partial f}{\partial y} = x^2$, qui vaut $1$.`),
      vf(r`Si $f : \mathbb R^2 \to \mathbb R$ est différentiable en $a$, alors elle est continue en $a$.`, true, r`Quand $h \to 0$, on a $\mathrm df_a(h) \to 0$, car une application linéaire est continue en dimension finie. Donc $f(a + h) \to f(a)$.`),
      vf(r`Si $u : \mathbb R^n \to \mathbb R^p$ est linéaire, alors $\mathrm du_a = u$ pour tout $a$.`, true, r`On a exactement $u(a + h) = u(a) + u(h)$, sans aucun reste. La meilleure approximation linéaire de $u$ est donc $u$ elle-même.`),
    ]),
    etape(r`Dériver une composée`, [
      thm(r`Règle de la chaîne`, r`Si $f$ est différentiable en $a$ et $g$ en $f(a)$, alors $g \circ f$ est différentiable en $a$ et $\mathrm d(g \circ f)_a = \mathrm dg_{f(a)} \circ \mathrm df_a$. Les matrices jacobiennes se multiplient donc dans le même ordre.`),
      met(r`Le cas le plus fréquent aux écrits`, r`Soit $f$ de classe $\mathcal C^1$ sur $\mathbb R^2$, et $\varphi(t) = f(x(t), y(t))$ avec $x$ et $y$ dérivables. Alors
$$\varphi'(t) = x'(t)\,\frac{\partial f}{\partial x}(x(t), y(t)) + y'(t)\,\frac{\partial f}{\partial y}(x(t), y(t)).$$
On l'utilise souvent avec $\varphi(t) = f(a + th)$, qui ramène l'étude de $f$ entre $a$ et $a + h$ à celle d'une fonction d'une variable.`),
      ex(r`Soit $f$ de classe $\mathcal C^1$ sur un ouvert **convexe** $U$, telle que $\|\nabla f\| \le k$ sur $U$. Pour $a, b \in U$, posons $\varphi(t) = f(a + t(b - a))$ sur $[0, 1]$. Alors $\varphi'(t) = \langle \nabla f(a + t(b - a)), b - a\rangle$, donc $|\varphi'(t)| \le k\|b - a\|$ d'après l'inégalité de Cauchy-Schwarz. L'inégalité des accroissements finis donne $|f(b) - f(a)| \le k\|b - a\|$. La convexité sert à garantir que le segment $[a, b]$ reste dans $U$.`, r`Se ramener à une variable`),
      thm(r`Théorème de Schwarz`, r`Si $f$ est de classe $\mathcal C^2$, l'ordre des dérivations ne compte pas : $\frac{\partial^2 f}{\partial x \partial y} = \frac{\partial^2 f}{\partial y \partial x}$.`),
    ], [
      qcm(r`Soit $f$ de classe $\mathcal C^1$ sur $\mathbb R^2$ et $\varphi(t) = f(t, t^2)$. Alors $\varphi'(1)$ vaut :`, [r`$\frac{\partial f}{\partial x}(1, 1) + 2\frac{\partial f}{\partial y}(1, 1)$`, r`$\frac{\partial f}{\partial x}(1, 1) + \frac{\partial f}{\partial y}(1, 1)$`, r`$\frac{\partial f}{\partial x}(1, 2) + 2\frac{\partial f}{\partial y}(1, 2)$`, r`$2\frac{\partial f}{\partial x}(1, 1)$`], r`On a $x(t) = t$ et $y(t) = t^2$, donc $x'(1) = 1$ et $y'(1) = 2$. Les dérivées partielles sont prises au point $(x(1), y(1)) = (1, 1)$.`),
      vf(r`Si $f$ est de classe $\mathcal C^1$ sur $\mathbb R^n$ et si $\nabla f = 0$ partout, alors $f$ est constante.`, true, r`On applique l'exemple du cours avec $k = 0$, puisque $\mathbb R^n$ est convexe. Pour tous $a$ et $b$, on obtient $|f(b) - f(a)| \le 0$.`),
      vf(r`Si $f$ est constante sur une courbe $t \mapsto \gamma(t)$, alors $\nabla f(\gamma(t))$ est orthogonal à $\gamma'(t)$.`, true, r`En dérivant l'égalité $f(\gamma(t)) = c$, on obtient $\langle \nabla f(\gamma(t)), \gamma'(t)\rangle = 0$. C'est pourquoi le gradient est orthogonal aux lignes de niveau.`),
    ]),
    etape(r`Chercher un extremum`, [
      thm(r`Condition nécessaire`, r`Soit $f$ différentiable sur un **ouvert** $U$. Si $f$ a un extremum local en $a \in U$, alors $\nabla f(a) = 0$. On dit que $a$ est un **point critique**.`),
      thm(r`Condition suffisante, en deux variables`, r`Soit $f$ de classe $\mathcal C^2$ et $a$ un point critique. On note $r = \frac{\partial^2 f}{\partial x^2}(a)$, $s = \frac{\partial^2 f}{\partial x \partial y}(a)$ et $t = \frac{\partial^2 f}{\partial y^2}(a)$.
- Si $rt - s^2 > 0$ et $r > 0$, alors $f$ a un minimum local en $a$.
- Si $rt - s^2 > 0$ et $r < 0$, alors $f$ a un maximum local en $a$.
- Si $rt - s^2 < 0$, il n'y a pas d'extremum en $a$ : c'est un point col.
- Si $rt - s^2 = 0$, ce critère ne permet pas de conclure.`),
      p(r`Voici d'où viennent ces conditions. Près d'un point critique, la formule de Taylor-Young donne $f(a + h) - f(a) = \frac12 q(h) + o(\|h\|^2)$, avec $q(h) = rh_1^2 + 2sh_1h_2 + th_2^2$. Le signe de $f(a + h) - f(a)$ est donc dicté par celui de la forme quadratique $q$, sauf si $q$ s'annule. L'animation montre les cas possibles.`),
      labo('quadratique'),
      met(r`Trouver un maximum sur un ensemble fermé borné`, r`1. Justifie que le maximum existe : $f$ est continue sur un compact non vide. 2. Cherche les points critiques à l'**intérieur**. 3. Étudie $f$ sur le **bord**, en le paramétrant. 4. Compare toutes les valeurs obtenues.`),
    ], [
      qcm(r`En $(0, 0)$, la fonction $f(x, y) = x^2 - y^2$ :`, [r`a un point critique qui n'est pas un extremum`, r`a un minimum local`, r`a un maximum local`, r`n'a pas de point critique`], r`Le gradient $(2x, -2y)$ est nul en $(0, 0)$, avec $r = 2$, $s = 0$ et $t = -2$, donc $rt - s^2 = -4 < 0$. On le voit directement : $f$ augmente le long de l'axe des $x$ et diminue le long de l'axe des $y$.`),
      vf(r`Si $rt - s^2 = 0$ en un point critique, alors il n'y a pas d'extremum en ce point.`, false, r`On ne peut pas conclure avec ce critère. La fonction $x^4 + y^4$ a un minimum en $(0, 0)$, alors que $r = s = t = 0$ en ce point.`),
      vf(r`Si $f$ atteint son maximum sur le disque fermé en un point du bord, alors le gradient de $f$ est nul en ce point.`, false, r`La condition nécessaire ne s'applique que sur un ouvert. Par exemple, $f(x, y) = x$ atteint son maximum sur le disque unité en $(1, 0)$, alors que son gradient vaut $(1, 0)$ partout.`),
    ]),
  ),
);
