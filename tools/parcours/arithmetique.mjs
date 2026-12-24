import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`L'arithmétique donne souvent les premières questions d'une partie d'algèbre : des points accessibles, à condition d'utiliser les bons théorèmes. Presque tout découle du théorème de Bézout. Ce qui est vrai ici pour les entiers le sera aussi pour les polynômes.`,

  niveau(r`PGCD, Bézout, Gauss`,
    r`Calculer un PGCD, écrire une relation de Bézout, et résoudre $ax + by = c$.`,
    etape(r`L'algorithme d'Euclide`, [
      p(r`Pour carreler un rectangle $a \times b$ avec les plus grands carrés identiques possibles, il faut un carreau dont le côté divise $a$ et $b$. Le plus grand est leur PGCD.`),
      labo('euclide'),
      thm(r`Le principe`, r`On note $a \wedge b$ le PGCD de $a$ et $b$. Si $a = bq + r$, les diviseurs communs de $a$ et $b$ sont ceux de $b$ et $r$, donc $a \wedge b = b \wedge r$. On recommence jusqu'à un reste nul ; le dernier reste non nul est le PGCD.`),
      ex(r`Calculons $42 \wedge 30$. On écrit $42 = 1 \times 30 + 12$, puis $30 = 2 \times 12 + 6$, puis $12 = 2 \times 6 + 0$. Le dernier reste non nul est $6$, donc $42 \wedge 30 = 6$. En remontant les calculs, on exprime $6$ avec $42$ et $30$ : $6 = 30 - 2 \times 12 = 30 - 2(42 - 30) = 3 \times 30 - 2 \times 42$.`),
    ], [
      qcm(r`$84 \wedge 36$ vaut :`, [r`$12$`, r`$6$`, r`$4$`, r`$18$`], r`$84 = 2 \times 36 + 12$ et $36 = 3 \times 12 + 0$ : le dernier reste non nul est $12$.`),
      vf(r`Pour tout entier $n$, $n \wedge (n + 1) = 1$.`, true, r`Un diviseur commun de $n$ et $n + 1$ divise leur différence, qui vaut $1$.`),
      qcm(r`$(2n + 3) \wedge (n + 1)$ vaut, pour $n \in \mathbb N$ :`, [r`$1$`, r`$2$`, r`$n$`, r`cela dépend de $n$`], r`On a $(2n + 3) - 2(n + 1) = 1$ : c'est une relation de Bézout, donc les deux entiers sont premiers entre eux pour tout $n$.`),
    ]),
    etape(r`Bézout et Gauss`, [
      thm(r`Théorème de Bézout`, r`Pour $a, b \in \mathbb Z$, il existe $u, v \in \mathbb Z$ tels que $au + bv = a \wedge b$. De plus : $$a \wedge b = 1 \iff \exists u, v \in \mathbb Z,\ au + bv = 1.$$`),
      att(r`L'équivalence ne vaut que pour $1$. De $au + bv = 6$, on déduit seulement que $a \wedge b$ **divise** $6$.`),
      thm(r`Lemme de Gauss`, r`Si $a \mid bc$ et $a \wedge b = 1$, alors $a \mid c$.`),
      p(r`La preuve tient en une ligne. On multiplie $au + bv = 1$ par $c$ : on obtient $c = acu + bcv$, et $a$ divise les deux termes, donc $a$ divise $c$. C'est le modèle de presque toutes les preuves d'arithmétique : **multiplier une relation de Bézout**.`),
      thm(r`Conséquences`, r`- Si $a \wedge b = 1$ et $a \wedge c = 1$, alors $a \wedge bc = 1$.
- Si $a \mid n$, $b \mid n$ et $a \wedge b = 1$, alors $ab \mid n$.
- Si un nombre **premier** $p$ divise $ab$, il divise $a$ ou $b$.`),
    ], [
      vf(r`Si $a \mid bc$, alors $a \mid b$ ou $a \mid c$.`, false, r`Par exemple, $6$ divise $4 \times 9 = 36$, mais ne divise ni $4$ ni $9$. L'énoncé devient vrai si $a$ est premier.`),
      vf(r`Si $4 \mid n$ et $6 \mid n$, alors $24 \mid n$.`, false, r`$n = 12$ est un contre-exemple. La propriété demande que les deux diviseurs soient premiers entre eux, ce qui n'est pas le cas de $4$ et $6$. On sait seulement que leur PPCM, $12$, divise $n$.`),
      qcm(r`On sait que $5u + 7v = 1$ pour $u = 3$ et $v = -2$. L'inverse de $5$ modulo $7$ est :`, [r`$3$`, r`$-2$`, r`$5$`, r`$2$`], r`On a $5 \times 3 = 1 + 7 \times 2$, donc $5 \times 3 \equiv 1 \pmod 7$. Une relation de Bézout donne toujours ainsi l'inverse modulo $n$.`),
    ]),
    etape(r`L'équation $ax + by = c$`, [
      met(r`La méthode complète`, r`On suppose $a$ et $b$ non nuls. 1. On calcule $d = a \wedge b$. Si $d$ ne divise pas $c$, il n'y a **aucune** solution, car $d$ divise toujours $ax + by$. 2. Sinon, on divise tout par $d$ et on obtient $a'x + b'y = c'$ avec $a' \wedge b' = 1$. 3. On écrit une relation de Bézout $a'u + b'v = 1$ et on la multiplie par $c'$ : on obtient une solution particulière $(x_0, y_0)$. 4. Si $(x, y)$ est une autre solution, on soustrait les deux égalités : $a'(x - x_0) = -b'(y - y_0)$. Comme $a' \wedge b' = 1$, le lemme de Gauss donne $b' \mid x - x_0$. On pose $x = x_0 + kb'$ et on en tire $y$. Les solutions sont donc de la forme $$(x_0 + kb',\ y_0 - ka'), \quad k \in \mathbb Z.$$ 5. On vérifie que ces couples sont bien tous solutions.`),
      ex(r`Résolvons $42x + 30y = 18$. Le PGCD de $42$ et $30$ est $6$, qui divise $18$ : l'équation équivaut à $7x + 5y = 3$. On remarque que $7 \times (-2) + 5 \times 3 = 1$. En multipliant par $3$, on voit que $(-6, 9)$ est une solution. L'ensemble des solutions est formé des couples $(-6 + 5k,\ 9 - 7k)$ avec $k \in \mathbb Z$.`),
      p(r`Tu retrouves la structure « une solution particulière plus les solutions de l'équation homogène », comme pour les systèmes linéaires et les équations différentielles.`),
    ], [
      qcm(r`L'équation $6x + 9y = 10$ a dans $\mathbb Z^2$ :`, [r`aucune solution`, r`une seule solution`, r`une infinité de solutions`, r`exactement $3$ solutions`], r`Si $(x, y)$ était solution, $6 \wedge 9 = 3$ diviserait $6x + 9y = 10$, ce qui est faux.`),
      vf(r`Si $ax + by = c$ a une solution dans $\mathbb Z^2$, avec $(a, b) \neq (0, 0)$, elle en a une infinité.`, true, r`Si $(x_0, y_0)$ est une solution, alors $(x_0 + kb, y_0 - ka)$ en est une pour tout $k \in \mathbb Z$. Ces couples sont distincts, car $a$ et $b$ ne sont pas tous les deux nuls.`),
      qcm(r`$(1, 1)$ est solution de $3x + 5y = 8$. Les autres solutions sont :`, [r`$(1 + 5k, 1 - 3k)$`, r`$(1 + 3k, 1 - 5k)$`, r`$(k, k)$`, r`$(1 + 5k, 1 + 3k)$`], r`On ajoute à $x$ un multiple du coefficient **de $y$**, et on retranche à $y$ le même multiple du coefficient de $x$. On vérifie que la somme ne change pas : $3 \times 5k - 5 \times 3k = 0$.`),
    ]),
  ),

  niveau(r`Congruences et anneau $\mathbb Z/n\mathbb Z$`,
    r`Calculer modulo $n$, reconnaître les éléments inversibles et résoudre un système de congruences.`,
    etape(r`Calculer dans $\mathbb Z/n\mathbb Z$`, [
      p(r`Sur une horloge, $9 + 5$ donne $2$. On ne retient que le reste modulo $12$. L'ensemble des restes, avec l'addition et la multiplication, est un anneau : $\mathbb Z/n\mathbb Z$.`),
      def(r`Congruence`, r`$a \equiv b \pmod n$ si $n$ divise $a - b$. Les congruences s'additionnent, se multiplient et s'élèvent à une puissance. La classe de $a$ se note $\overline a$.`),
      thm(r`Éléments inversibles`, r`$\overline a$ est inversible dans $\mathbb Z/n\mathbb Z$ si et seulement si $a \wedge n = 1$ ; l'inverse s'obtient par Bézout. Le nombre d'inversibles est l'**indicatrice d'Euler** $\varphi(n)$.`),
      thm(r`Quand est-ce un corps ?`, r`$\mathbb Z/n\mathbb Z$ est un corps $\iff$ c'est un anneau intègre $\iff n$ est **premier** ($n \ge 2$).`),
      att(r`On ne simplifie pas librement : $2 \times 3 \equiv 2 \times 0 \pmod 6$, mais $3 \not\equiv 0$. On peut simplifier par $a$ seulement si $a \wedge n = 1$.`),
    ], [
      qcm(r`Le reste de $7^{100}$ dans la division par $6$ est :`, [r`$1$`, r`$0$`, r`$7$`, r`$5$`], r`Comme $7 \equiv 1 \pmod 6$, on a $7^{100} \equiv 1^{100} = 1 \pmod 6$.`),
      qcm(r`Combien y a-t-il d'éléments inversibles dans $\mathbb Z/12\mathbb Z$ ?`, [r`$4$`, r`$11$`, r`$6$`, r`$12$`], r`Ce sont les classes des entiers premiers avec $12$, c'est-à-dire celles de $1$, $5$, $7$ et $11$.`),
      vf(r`Dans $\mathbb Z/8\mathbb Z$, l'équation $x^2 = \overline1$ a exactement deux solutions.`, false, r`Il y a quatre solutions : les classes de $1$, $3$, $5$ et $7$. Un polynôme de degré $2$ a au plus deux racines dans un **corps**, or $\mathbb Z/8\mathbb Z$ n'en est pas un.`),
    ]),
    etape(r`Le théorème chinois`, [
      thm(r`Théorème chinois`, r`Si $m \wedge n = 1$, l'application $\overline x \mapsto (x \bmod m,\ x \bmod n)$ est un isomorphisme d'anneaux de $\mathbb Z/mn\mathbb Z$ sur $\mathbb Z/m\mathbb Z \times \mathbb Z/n\mathbb Z$. Autrement dit, le système $\begin{cases} x \equiv a \pmod m \\ x \equiv b \pmod n \end{cases}$ a une solution, unique modulo $mn$.`),
      met(r`Résoudre le système`, r`Écris une relation de Bézout $mu + nv = 1$. Alors $nv \equiv 1 \pmod m$ et $nv \equiv 0 \pmod n$, et de même pour $mu$. Une solution est donc $$x_0 = a\,nv + b\,mu.$$`),
      ex(r`Résolvons $x \equiv 2 \pmod 5$ et $x \equiv 3 \pmod 7$. On a la relation de Bézout $5 \times 3 + 7 \times (-2) = 1$. Le nombre $-14$ vaut donc $1$ modulo $5$ et $0$ modulo $7$, et $15$ vaut $0$ modulo $5$ et $1$ modulo $7$. On prend $x_0 = 2 \times (-14) + 3 \times 15 = 17$. Les solutions sont les $17 + 35k$ avec $k \in \mathbb Z$. On vérifie : $17 = 15 + 2 = 14 + 3$.`),
      att(r`Si $m \wedge n \neq 1$, il peut n'y avoir aucune solution : $x \equiv 0 \pmod 4$ et $x \equiv 1 \pmod 6$ sont incompatibles, car $x$ devrait être à la fois pair et impair.`),
    ], [
      qcm(r`$x \equiv 1 \pmod 3$ et $x \equiv 1 \pmod 5$. Alors :`, [r`$x \equiv 1 \pmod{15}$`, r`$x \equiv 2 \pmod{15}$`, r`$x \equiv 1 \pmod 8$`, r`il n'y a pas de solution`], r`Le nombre $x - 1$ est divisible par $3$ et par $5$. Comme $3$ et $5$ sont premiers entre eux, il est divisible par $15$.`),
      vf(r`$\mathbb Z/4\mathbb Z$ et $\mathbb Z/2\mathbb Z \times \mathbb Z/2\mathbb Z$ sont isomorphes.`, false, r`Le théorème chinois ne s'applique pas, car $2$ n'est pas premier avec $2$. Dans $\mathbb Z/2\mathbb Z \times \mathbb Z/2\mathbb Z$, tout élément vérifie $2x = 0$, alors que $\overline1$ est d'ordre $4$ dans $\mathbb Z/4\mathbb Z$.`),
      vf(r`Si $m \wedge n = 1$, alors $\varphi(mn) = \varphi(m)\varphi(n)$.`, true, r`Le théorème chinois donne un isomorphisme d'anneaux de $\mathbb Z/mn\mathbb Z$ sur $\mathbb Z/m\mathbb Z \times \mathbb Z/n\mathbb Z$. Il conserve les inversibles, et un couple $(x, y)$ est inversible si et seulement si $x$ et $y$ le sont.`),
    ]),
  ),

  niveau(r`Nombres premiers, Fermat, Euler`,
    r`Exploiter la décomposition en facteurs premiers et réduire une grande puissance modulo $n$.`,
    etape(r`Décomposition et valuations`, [
      thm(r`Théorème fondamental`, r`Tout entier $n \ge 2$ s'écrit de façon unique, à l'ordre près, comme produit de nombres premiers. L'exposant de $p$ s'appelle la **valuation** $v_p(n)$.`),
      met(r`Traduire en valuations`, r`Les entiers $a$ et $b$ sont non nuls, et $p$ désigne un nombre premier.
- $a \mid b \iff v_p(a) \le v_p(b)$ pour tout $p$.
- $v_p(ab) = v_p(a) + v_p(b)$.
- Pour le PGCD, on prend le minimum des valuations ; pour le PPCM, le maximum. On en déduit que $(a \wedge b)(a \vee b) = |ab|$, où $a \vee b$ est le PPCM.
- Un entier $n \ge 1$ est un carré $\iff$ toutes ses valuations sont paires.`),
      ex(r`Montrons que $\sqrt2$ est irrationnel. Si l'on avait $\sqrt2 = \frac ab$, on aurait $a^2 = 2b^2$. Or $v_2(a^2) = 2v_2(a)$ est paire, alors que $v_2(2b^2) = 1 + 2v_2(b)$ est impaire : c'est absurde.`, r`La preuve la plus courte`),
      thm(r`Infinité des nombres premiers`, r`Il existe une infinité de nombres premiers. En effet, si $p_1, \dots, p_k$ étaient les seuls, l'entier $N = p_1\cdots p_k + 1$ aurait un diviseur premier, qui serait l'un des $p_i$. Ce $p_i$ diviserait $N - p_1\cdots p_k = 1$, ce qui est absurde.`),
      thm(r`Indicatrice d'Euler`, r`Pour $p$ premier et $k \ge 1$, on a $\varphi(p^k) = p^k - p^{k-1}$, car on retire de $1, \dots, p^k$ les $p^{k-1}$ multiples de $p$. Avec le théorème chinois, on en déduit $\varphi(n) = n\displaystyle\prod_{p \mid n}\left(1 - \frac1p\right)$, où $p$ parcourt les diviseurs premiers de $n$.`),
    ], [
      qcm(r`Combien $360 = 2^3 \times 3^2 \times 5$ a-t-il de diviseurs positifs ?`, [r`$24$`, r`$6$`, r`$12$`, r`$30$`], r`Un diviseur s'écrit $2^a \times 3^b \times 5^c$. On a $4$ choix pour $a$ (de $0$ à $3$), $3$ choix pour $b$ et $2$ pour $c$, soit $4 \times 3 \times 2 = 24$ diviseurs.`),
      qcm(r`$\varphi(20)$ vaut :`, [r`$8$`, r`$10$`, r`$19$`, r`$4$`], r`Les nombres premiers qui divisent $20$ sont $2$ et $5$, donc $\varphi(20) = 20 \times \left(1 - \frac12\right)\left(1 - \frac15\right) = 20 \times \frac12 \times \frac45 = 8$.`),
      vf(r`$N = p_1\cdots p_k + 1$ est toujours un nombre premier.`, false, r`Par exemple, $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031 = 59 \times 509$. La preuve dit seulement que les facteurs premiers de $N$ sont **nouveaux** : aucun n'est l'un des $p_i$.`),
    ]),
    etape(r`Fermat et Euler`, [
      thm(r`Petit théorème de Fermat`, r`Si $p$ est premier et $p \nmid a$, alors $a^{p-1} \equiv 1 \pmod p$. En multipliant par $a$, on en déduit que $a^p \equiv a \pmod p$ pour tout $a \in \mathbb Z$, y compris si $p$ divise $a$, car les deux membres sont alors nuls.`),
      thm(r`Théorème d'Euler`, r`Si $a \wedge n = 1$, alors $a^{\varphi(n)} \equiv 1 \pmod n$. C'est le théorème de Lagrange dans le groupe des inversibles de $\mathbb Z/n\mathbb Z$, qui a $\varphi(n)$ éléments.`),
      met(r`Réduire une grande puissance`, r`On cherche le reste de $a^k$ modulo $n$, avec $a \wedge n = 1$. On divise l'exposant par $\varphi(n)$ : $k = q\varphi(n) + s$. Alors $a^k = \left(a^{\varphi(n)}\right)^qa^s \equiv a^s \pmod n$. Par exemple, calculons $3^{2027}$ modulo $7$. On a $\varphi(7) = 6$ et $2027 = 6 \times 337 + 5$, donc $3^{2027} \equiv 3^5 = 243 \equiv 5 \pmod 7$.`),
      thm(r`Théorème de Wilson`, r`Pour $p \ge 2$, $p$ est premier $\iff (p - 1)! \equiv -1 \pmod p$.

Voici l'idée. Si $p$ est premier, chaque élément non nul du corps $\mathbb Z/p\mathbb Z$ se simplifie avec son inverse, sauf $1$ et $-1$, qui sont leur propre inverse. Il reste donc $1 \times (-1) = -1$. Réciproquement, si $p$ a un diviseur $d$ avec $1 < d < p$, alors $d$ divise $(p - 1)!$, donc $d$ ne divise pas $(p - 1)! + 1$, et $p$ non plus.`),
    ], [
      qcm(r`Le reste de $2^{100}$ dans la division par $11$ est :`, [r`$1$`, r`$2$`, r`$10$`, r`$5$`], r`Le petit théorème de Fermat donne $2^{10} \equiv 1 \pmod{11}$. Comme $100 = 10 \times 10$, on a $2^{100} = (2^{10})^{10} \equiv 1 \pmod{11}$.`),
      vf(r`Si $a^{n-1} \equiv 1 \pmod n$ pour un certain $a$, alors $n$ est premier.`, false, r`La réciproque du théorème de Fermat est fausse : on a $2^{340} \equiv 1 \pmod{341}$, et pourtant $341 = 11 \times 31$ n'est pas premier.`),
      vf(r`$a^{\varphi(n)} \equiv 1 \pmod n$ pour tout entier $a$.`, false, r`Il faut que $a \wedge n = 1$. Par exemple, pour $a = 2$ et $n = 4$, on a $\varphi(4) = 2$, mais $2^2 \equiv 0 \pmod 4$.`),
    ]),
  ),
);
