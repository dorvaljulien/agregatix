import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, fig, labo, vf, qcm } from './_outils.mjs';

const AIRE_SIGNEE = {
  x: [-0.4, 6.9], y: [-1.4, 1.4],
  legende: r`$\int_0^{2\pi} \sin t\,\mathrm dt = 0$ : l'aire verte, au-dessus de l'axe, compte positivement ; l'aire rouge, en dessous, compte négativement. Les deux se compensent.`,
  el: [
    { t: 'zone', e: 'sin(x)', de: 0, a: 3.1416, c: 'b' },
    { t: 'zone', e: 'sin(x)', de: 3.1416, a: 6.2832, c: 'f' },
    { t: 'f', e: 'sin(x)', de: -0.3, a: 6.8 },
    { t: 'txt', p: [1.57, 0.45], s: '+' },
    { t: 'txt', p: [4.71, -0.45], s: '−' },
    { t: 'pt', p: [3.1416, 0], n: 'π', pos: 'no' },
    { t: 'pt', p: [6.2832, 0], n: '2π', pos: 'no' },
  ],
};

// Rectangles de hauteur f(k/5), k = 1..5, sous la courbe de 1/(1+x²).
const RIEMANN = {
  x: [-0.15, 1.25], y: [-0.15, 1.15],
  legende: r`Somme de Riemann de $f(x) = \frac{1}{1 + x^2}$ sur $[0, 1]$ avec $n = 5$ : l'aire des rectangles vaut $\frac15\sum_{k=1}^{5} f\left(\frac k5\right) \approx 0{,}73$, proche de $\int_0^1 f = \frac\pi4 \approx 0{,}785$. Quand $n$ grandit, l'écart disparaît.`,
  el: [
    { t: 'poly', pts: [[0, 0], [0, 0.9615], [0.2, 0.9615], [0.2, 0]], plein: true, c: 'm' },
    { t: 'poly', pts: [[0.2, 0], [0.2, 0.8621], [0.4, 0.8621], [0.4, 0]], plein: true, c: 'm' },
    { t: 'poly', pts: [[0.4, 0], [0.4, 0.7353], [0.6, 0.7353], [0.6, 0]], plein: true, c: 'm' },
    { t: 'poly', pts: [[0.6, 0], [0.6, 0.6098], [0.8, 0.6098], [0.8, 0]], plein: true, c: 'm' },
    { t: 'poly', pts: [[0.8, 0], [0.8, 0.5], [1, 0.5], [1, 0]], plein: true, c: 'm' },
    { t: 'f', e: '1/(1+x*x)', de: -0.1, a: 1.2 },
  ],
};

// Rectangles de hauteur 1/k sur [k, k+1], au-dessus de la courbe de 1/x.
const SERIE_INTEGRALE = {
  x: [-0.3, 6.6], y: [-0.2, 1.3], h: 0.45,
  legende: r`Sur $[k, k + 1]$, le rectangle de hauteur $f(k) = \frac1k$ contient l'aire sous la courbe de $f(t) = \frac1t$ : $\int_k^{k+1} \frac{\mathrm dt}{t} \le \frac1k$. En sommant : $\ln(n + 1) \le \sum_{k=1}^n \frac1k$.`,
  el: [
    { t: 'poly', pts: [[1, 0], [1, 1], [2, 1], [2, 0]], plein: true, c: 'm' },
    { t: 'poly', pts: [[2, 0], [2, 0.5], [3, 0.5], [3, 0]], plein: true, c: 'm' },
    { t: 'poly', pts: [[3, 0], [3, 0.3333], [4, 0.3333], [4, 0]], plein: true, c: 'm' },
    { t: 'poly', pts: [[4, 0], [4, 0.25], [5, 0.25], [5, 0]], plein: true, c: 'm' },
    { t: 'poly', pts: [[5, 0], [5, 0.2], [6, 0.2], [6, 0]], plein: true, c: 'm' },
    { t: 'f', e: '1/x', de: 0.78, a: 6.5 },
  ],
};

// Bosses triangulaires d'aire 1 : sommet (1/n, n), base [0, 2/n], pour n = 2, 4, 8.
const BOSSES = {
  x: [-0.1, 1.15], y: [-0.6, 8.6], h: 0.75, unites: false,
  legende: r`Les bosses $f_n$ (ici $n = 2$, $4$, $8$) ont toutes une aire égale à $1$, mais deviennent de plus en plus étroites et hautes. En chaque point $t$, $f_n(t) \to 0$ : la limite simple est nulle, d'intégrale $0$, alors que $\int_0^1 f_n = 1$ pour tout $n$.`,
  el: [
    { t: 'seg', a: [0, 0], b: [0.5, 2], c: 'd' }, { t: 'seg', a: [0.5, 2], b: [1, 0], c: 'd' },
    { t: 'seg', a: [0, 0], b: [0.25, 4], c: 'a' }, { t: 'seg', a: [0.25, 4], b: [0.5, 0], c: 'a' },
    { t: 'seg', a: [0, 0], b: [0.125, 8], c: 'm' }, { t: 'seg', a: [0.125, 8], b: [0.25, 0], c: 'm' },
    { t: 'txt', p: [0.62, 1.9], s: 'n = 2', pos: 'e' },
    { t: 'txt', p: [0.31, 3.9], s: 'n = 4', pos: 'e' },
    { t: 'txt', p: [0.17, 7.9], s: 'n = 8', pos: 'e' },
    { t: 'pt', p: [1, 0], n: '1', pos: 's', c: 'd' },
  ],
};

export default chapitre(
  r`L'intégration est l'un des thèmes les plus présents aux écrits d'analyse : calculs d'intégrales, intégrales impropres, passage à la limite sous l'intégrale, fonctions définies par une intégrale (Gamma, Laplace, Fourier). On repart de l'idée d'aire, on revoit les techniques de calcul, puis on monte progressivement jusqu'aux théorèmes d'interversion, qui sont le cœur des problèmes.`,

  niveau(r`L'intégrale sur un segment`,
    r`Savoir ce que représente une intégrale, manier ses propriétés (linéarité, positivité, majorations), et reconnaître une somme de Riemann.`,

    etape(r`L'idée : une aire comptée avec un signe`, [
      p(r`Pour une fonction $f$ positive sur $[a, b]$, l'intégrale $\int_a^b f(t)\,\mathrm dt$ est l'aire de la région comprise entre la courbe de $f$, l'axe des abscisses et les droites verticales $x = a$ et $x = b$. Si $f$ change de signe, les parties situées sous l'axe comptent **négativement** : on parle d'aire algébrique.`),
      p(r`La construction rigoureuse part des fonctions en escalier (constantes par morceaux), dont l'intégrale est simplement une somme d'aires de rectangles. On approche ensuite $f$ par des fonctions en escalier de plus en plus fines. Cela marche pour toutes les fonctions qui nous intéressent, les fonctions continues par morceaux.`),
      def(r`Fonction continue par morceaux sur un segment`, r`$f$ est continue par morceaux sur $[a, b]$ s'il existe une subdivision $a = x_0 < x_1 < \dots < x_n = b$ telle que, sur chaque intervalle ouvert $]x_{i-1}, x_i[$, $f$ est continue et admet des limites **finies** aux deux bouts.`),
      ex(r`La partie entière est continue par morceaux sur $[0, 3]$ : elle est constante sur $]0, 1[$, $]1, 2[$, $]2, 3[$. En revanche, la fonction qui vaut $\frac1x$ sur $]0, 1]$ et $0$ en $0$ ne l'est pas sur $[0, 1]$ : elle n'a pas de limite finie en $0$.`),
      thm(r`Propriétés de calcul`, r`- Linéarité : $\int_a^b (\lambda f + \mu g) = \lambda\int_a^b f + \mu\int_a^b g$.
- Relation de Chasles : $\int_a^b f = \int_a^c f + \int_c^b f$.
- Convention : $\int_b^a f = -\int_a^b f$.
- Symétries : si $f$ est impaire, $\int_{-a}^a f = 0$ ; si $f$ est paire, $\int_{-a}^a f = 2\int_0^a f$.`),
      fig(AIRE_SIGNEE),
    ], [
      vf(r`$\int_{-1}^{1} t^5\,\mathrm dt = 0$.`, true,
        r`La fonction $t \mapsto t^5$ est impaire et l'intervalle est symétrique : l'aire à gauche compense exactement celle de droite.`),
      qcm(r`$\int_{-2}^{2} |t|\,\mathrm dt$ vaut :`,
        [r`$4$`, r`$0$`, r`$2$`, r`$8$`],
        r`Ce sont deux triangles de base $2$ et de hauteur $2$, d'aire $2$ chacun. La valeur absolue est paire et positive, donc rien ne se compense. Le leurre $0$ vient d'une confusion avec une fonction impaire.`),
      vf(r`La fonction qui vaut $\frac1x$ sur $]0, 1]$ et $0$ en $0$ est continue par morceaux sur $[0, 1]$.`, false,
        r`Elle n'a pas de limite finie en $0$. Or une fonction continue par morceaux doit avoir des limites finies au bord de chaque morceau.`),
    ]),

    etape(r`Positivité et majorations`, [
      thm(r`Positivité, croissance`, r`Si $a \le b$ et si $f \le g$ sur $[a, b]$, alors $\int_a^b f \le \int_a^b g$. En particulier, si $f \ge 0$, alors $\int_a^b f \ge 0$.`),
      att(r`Les bornes doivent être dans le bon ordre, $a \le b$. Par exemple $\int_1^0 1\,\mathrm dt = -1 < 0$, alors que la fonction $1$ est positive.`),
      thm(r`Majorations à connaître`, r`Pour $a \le b$ :
- $\left|\int_a^b f\right| \le \int_a^b |f|$ ;
- $\left|\int_a^b f\right| \le (b - a)\sup_{[a, b]} |f|$ (inégalité de la moyenne) ;
- plus généralement, $\left|\int_a^b fg\right| \le \sup_{[a,b]}|f| \times \int_a^b |g|$.`),
      ex(r`$0 \le \int_0^1 \frac{t^n}{1 + t}\,\mathrm dt \le \int_0^1 t^n\,\mathrm dt = \frac{1}{n + 1}$, car $\frac{1}{1 + t} \le 1$ sur $[0, 1]$. Donc cette intégrale tend vers $0$, sans qu'on ait eu besoin de la calculer.`),
      thm(r`Intégrale nulle d'une fonction positive`, r`Si $f$ est **continue** et **positive** sur $[a, b]$ (avec $a < b$) et si $\int_a^b f = 0$, alors $f$ est nulle sur tout $[a, b]$.`),
      p(r`L'idée : si $f$ valait $c > 0$ en un point, par continuité elle resterait supérieure à $\frac c2$ sur un petit intervalle autour, et l'intégrale serait au moins l'aire d'un petit rectangle, donc strictement positive.`),
      att(r`Les deux hypothèses comptent. Sans la positivité, le résultat est faux : $t \mapsto t - \frac12$ est d'intégrale nulle sur $[0, 1]$ sans être nulle. Sans la continuité, il est faux aussi : la fonction nulle partout sauf en $\frac12$, où elle vaut $1$, est positive et d'intégrale nulle, mais elle n'est pas la fonction nulle.`),
    ], [
      vf(r`Si $f$ est continue sur $[0, 1]$ et si $\int_0^1 f = 0$, alors $f$ est nulle.`, false,
        r`Il faut aussi que $f$ soit positive. Par exemple, $f(t) = t - \frac12$ est continue, d'intégrale nulle, mais pas nulle : les aires positive et négative se compensent.`),
      vf(r`Si $f$ est continue et positive sur $[0, 1]$ et si $\int_0^1 f = 0$, alors $f$ est nulle.`, true,
        r`C'est exactement le théorème : continuité et positivité sont réunies.`),
      qcm(r`La limite de $\int_0^1 \frac{t^n}{1 + t}\,\mathrm dt$ quand $n \to +\infty$ est :`,
        [r`$0$`, r`$\ln 2$`, r`$\frac12$`, r`$1$`],
        r`On majore $\frac{1}{1 + t}$ par $1$ : l'intégrale est entre $0$ et $\frac{1}{n + 1}$. Le leurre $\ln 2$ est la valeur pour $n = 0$.`),
    ]),

    etape(r`Cauchy-Schwarz et convergence en moyenne`, [
      thm(r`Inégalité de Cauchy-Schwarz`, r`Pour $f, g$ continues par morceaux sur $[a, b]$, à valeurs réelles : $$\left(\int_a^b fg\right)^2 \le \int_a^b f^2 \times \int_a^b g^2.$$ Pour $f$ et $g$ continues, il y a égalité si et seulement si $f$ et $g$ sont proportionnelles.`),
      p(r`C'est l'inégalité de Cauchy-Schwarz pour le produit scalaire $\langle f, g\rangle = \int_a^b fg$ sur les fonctions continues. Voici la preuve classique. Si $\int_a^b g^2 \ne 0$, l'expression $\int_a^b (f + \lambda g)^2$ est un polynôme du second degré en $\lambda$. Il est toujours positif ou nul, donc son discriminant est négatif ou nul, et c'est l'inégalité cherchée.`),
      ex(r`En prenant $g = 1$ sur $[0, 1]$, on obtient $\left(\int_0^1 f\right)^2 \le \int_0^1 f^2$ : le carré de la moyenne est inférieur ou égal à la moyenne des carrés.`),
      def(r`Trois façons de mesurer une fonction sur $[0, 1]$`, r`$$\|f\|_1 = \int_0^1 |f|, \qquad \|f\|_2 = \left(\int_0^1 |f|^2\right)^{1/2}, \qquad \|f\|_\infty = \sup_{[0,1]} |f|.$$ Une suite $(f_n)$ converge vers $f$ **en moyenne** si $\|f_n - f\|_1 \to 0$, **en moyenne quadratique** si $\|f_n - f\|_2 \to 0$, **uniformément** si $\|f_n - f\|_\infty \to 0$.`),
      thm(r`Comparaison`, r`Sur $[0, 1]$ : $\|f\|_1 \le \|f\|_2 \le \|f\|_\infty$ (la première inégalité est Cauchy-Schwarz avec $g = 1$). Donc la convergence uniforme entraîne la convergence en moyenne quadratique, qui entraîne la convergence en moyenne. Les réciproques sont fausses.`),
      ex(r`$f_n(t) = t^n$ sur $[0, 1]$ : $\|f_n\|_1 = \frac{1}{n + 1} \to 0$ et $\|f_n\|_2 = \frac{1}{\sqrt{2n + 1}} \to 0$, mais $\|f_n\|_\infty = 1$ pour tout $n$. La suite tend vers $0$ en moyenne et en moyenne quadratique, mais pas uniformément.`),
    ], [
      vf(r`Pour $f$ continue sur $[0, 1]$, $\left(\int_0^1 f\right)^2 \le \int_0^1 f^2$.`, true,
        r`C'est Cauchy-Schwarz avec $g = 1$, puisque $\int_0^1 1^2 = 1$.`),
      qcm(r`Sur $[0, 1]$, la suite $f_n(t) = t^n$ converge vers $0$ :`,
        [r`en moyenne quadratique, mais pas uniformément`, r`uniformément`, r`ni en moyenne, ni uniformément`, r`uniformément, mais pas en moyenne`],
        r`On calcule $\int_0^1 t^{2n}\,\mathrm dt = \frac{1}{2n + 1} \to 0$, donc la suite tend vers $0$ en moyenne quadratique. Mais $\sup_{[0,1]} t^n = 1$ pour tout $n$, donc la convergence n'est pas uniforme. L'inverse, uniformément mais pas en moyenne, est impossible : la convergence uniforme entraîne toujours la convergence en moyenne sur un segment.`),
      vf(r`Sur $[0, 1]$, si $\|f_n\|_1 \to 0$, alors $\|f_n\|_\infty \to 0$.`, false,
        r`La suite $f_n(t) = t^n$ est un contre-exemple : $\|f_n\|_1 = \frac{1}{n+1}$ tend vers $0$, mais le sup reste égal à $1$.`),
    ]),

    etape(r`Sommes de Riemann`, [
      p(r`On découpe $[a, b]$ en $n$ morceaux de même longueur $\frac{b - a}{n}$, et sur chaque morceau on remplace $f$ par sa valeur en un bout : on obtient une somme d'aires de rectangles. Quand $n$ grandit, cette somme tend vers l'intégrale.`),
      labo('riemann'),
      thm(r`Sommes de Riemann`, r`Si $f$ est continue par morceaux sur $[a, b]$ : $$\frac{b - a}{n}\sum_{k=0}^{n-1} f\left(a + k\,\frac{b - a}{n}\right) \xrightarrow[n \to +\infty]{} \int_a^b f(t)\,\mathrm dt.$$ C'est aussi vrai avec $k$ allant de $1$ à $n$. Le cas le plus courant est $[0, 1]$ : $$\frac1n\sum_{k=1}^{n} f\left(\frac kn\right) \to \int_0^1 f(t)\,\mathrm dt.$$`),
      fig(RIEMANN),
      met(r`Reconnaître une somme de Riemann`, r`Devant une somme $\sum_{k=1}^n$ dont on cherche la limite : mettre $\frac1n$ en facteur, et faire apparaître $\frac kn$ partout dans le terme général. Par exemple : $$\sum_{k=1}^n \frac{n}{n^2 + k^2} = \frac1n\sum_{k=1}^n \frac{1}{1 + (k/n)^2} \to \int_0^1 \frac{\mathrm dt}{1 + t^2} = \frac\pi4.$$`),
    ], [
      qcm(r`La limite de $\dfrac1n\sum_{k=1}^n \left(\dfrac kn\right)^2$ est :`,
        [r`$\frac13$`, r`$\frac12$`, r`$1$`, r`$0$`],
        r`C'est la somme de Riemann de $t \mapsto t^2$ sur $[0, 1]$, d'intégrale $\frac13$.`),
      qcm(r`La limite de $\sum_{k=1}^n \dfrac{1}{n + k}$ est :`,
        [r`$\ln 2$`, r`$0$`, r`$1$`, r`$+\infty$`],
        r`On écrit $\frac{1}{n + k} = \frac1n \cdot \frac{1}{1 + k/n}$ : c'est une somme de Riemann de $t \mapsto \frac{1}{1 + t}$ sur $[0, 1]$, d'intégrale $\ln 2$. Le leurre $0$ vient de ce que chaque terme tend vers $0$, mais il y a $n$ termes.`),
      vf(r`Si $f$ est continue sur $[0, 1]$, alors $\frac1n\sum_{k=0}^{n-1} f\left(\frac kn\right) \to \int_0^1 f$.`, true,
        r`C'est une somme de Riemann « à gauche » sur $[0, 1]$. Le théorème s'applique aux fonctions continues par morceaux, donc aux fonctions continues.`),
    ]),
  ),

  niveau(r`Primitives et techniques de calcul`,
    r`Relier intégrale et primitive, dériver une fonction définie par une intégrale, et choisir entre intégration par parties et changement de variable.`,

    etape(r`Le théorème fondamental`, [
      p(r`Une intuition physique : si $f(t)$ est la vitesse d'un mobile, $\int_a^x f(t)\,\mathrm dt$ est la distance parcourue entre les instants $a$ et $x$. La vitesse à laquelle cette distance augmente, c'est justement $f(x)$. Autrement dit, dériver « l'aire jusqu'à $x$ » redonne la hauteur de la courbe en $x$.`),
      thm(r`Théorème fondamental de l'analyse`, r`Soit $f$ **continue** sur un intervalle $I$ et $a \in I$. La fonction $$F(x) = \int_a^x f(t)\,\mathrm dt$$ est dérivable sur $I$, de dérivée $F' = f$ : c'est l'unique primitive de $f$ qui s'annule en $a$. Par conséquent, pour toute primitive $G$ de $f$, $\int_a^b f = G(b) - G(a)$.`),
      att(r`Si $f$ est seulement continue par morceaux, $F$ est continue, et elle est dérivable en tout point où $f$ est continue, mais elle peut ne pas l'être ailleurs. Avec $f$ la partie entière, $F(x) = \int_0^x \lfloor t \rfloor\,\mathrm dt$ a une pente $0$ juste avant $1$ et une pente $1$ juste après : elle n'est pas dérivable en $1$.`),
      met(r`Dériver une intégrale à bornes variables`, r`Si $f$ est continue et si $u, v$ sont dérivables : $$\frac{\mathrm d}{\mathrm dx}\int_{u(x)}^{v(x)} f(t)\,\mathrm dt = f(v(x))\,v'(x) - f(u(x))\,u'(x).$$ Preuve : l'intégrale vaut $F(v(x)) - F(u(x))$, et on dérive une composée.`),
      ex(r`$G(x) = \int_x^{2x} e^{-t^2}\,\mathrm dt$ a pour dérivée $G'(x) = 2e^{-4x^2} - e^{-x^2}$, alors qu'on ne sait pas calculer $G$ avec les fonctions usuelles.`),
    ], [
      qcm(r`La dérivée de $x \mapsto \int_0^{x^2} \cos t\,\mathrm dt$ est :`,
        [r`$2x\cos(x^2)$`, r`$\cos(x^2)$`, r`$2x\sin(x^2)$`, r`$\cos x$`],
        r`On applique la formule $f(v(x))\,v'(x)$ avec $v(x) = x^2$ : on évalue $\cos$ en $x^2$ et on multiplie par $2x$. Le leurre $\cos(x^2)$ oublie le facteur $v'(x)$.`),
      vf(r`Si $f$ est continue sur $\mathbb R$, alors $x \mapsto \int_0^x f(t)\,\mathrm dt$ est de classe $\mathcal C^1$.`, true,
        r`Elle est dérivable, de dérivée $f$, qui est continue.`),
      vf(r`Si $f$ est continue sur $[0, 1]$ et si $\int_0^x f = 0$ pour tout $x \in [0, 1]$, alors $f$ est nulle.`, true,
        r`La fonction $x \mapsto \int_0^x f$ est nulle, donc sa dérivée, qui est $f$, aussi. Ici, la positivité n'est pas nécessaire, car l'hypothèse porte sur toutes les bornes $x$.`),
    ]),

    etape(r`L'intégration par parties`, [
      thm(r`Intégration par parties`, r`Si $u$ et $v$ sont de classe $\mathcal C^1$ sur $[a, b]$ : $$\int_a^b u'(t)\,v(t)\,\mathrm dt = \Big[u(t)\,v(t)\Big]_a^b - \int_a^b u(t)\,v'(t)\,\mathrm dt.$$`),
      p(r`On l'utilise quand l'intégrande est un produit dont un facteur se simplifie en le dérivant :
- polynôme $\times$ exponentielle, sinus ou cosinus : on dérive le polynôme, qui baisse de degré ;
- $\ln t$ ou $\arctan t$ seuls : on les écrit $1 \times \ln t$, on intègre le $1$ et on dérive le logarithme ;
- pour obtenir une relation de récurrence entre intégrales qui dépendent d'un entier $n$.`),
      ex(r`$\int_0^1 t\,e^t\,\mathrm dt = \Big[t\,e^t\Big]_0^1 - \int_0^1 e^t\,\mathrm dt = e - (e - 1) = 1.$ $$\int_1^e \ln t\,\mathrm dt = \Big[t\ln t\Big]_1^e - \int_1^e 1\,\mathrm dt = e - (e - 1) = 1.$$`),
      ex(r`Les intégrales de Wallis $W_n = \int_0^{\pi/2} \sin^n t\,\mathrm dt$ : une intégration par parties sur $\sin^{n+1} t \times \sin t$ donne $W_{n+2} = \frac{n + 1}{n + 2}\,W_n$. Avec $W_0 = \frac\pi2$ et $W_1 = 1$, on obtient toutes les valeurs.`, r`Un classique des écrits`),
      att(r`Sur un intervalle non borné ou ouvert (niveau suivant), on fait l'intégration par parties sur un segment $[a, x]$, puis on fait tendre $x$ vers la borne, en vérifiant que le crochet a une limite finie.`),
    ], [
      qcm(r`Pour calculer $\int_0^\pi t\sin t\,\mathrm dt$, le bon choix est :`,
        [r`dériver $t$ et intégrer $\sin t$`, r`dériver $\sin t$ et intégrer $t$`, r`poser $s = \sin t$`, r`utiliser la parité de l'intégrande`],
        r`En dérivant $t$, on obtient $1$, et il reste une intégrale de $\cos t$, qui est immédiate. Dans l'autre sens, on ferait apparaître $t^2$, et l'intégrale serait plus compliquée qu'au départ.`),
      qcm(r`Pour calculer $\int_0^1 t^2 e^t\,\mathrm dt$, combien d'intégrations par parties successives faut-il pour ne plus avoir que $\int e^t$ ?`,
        [r`$2$`, r`$1$`, r`$3$`, r`aucune : on connaît une primitive`],
        r`Chaque intégration par parties fait baisser le degré du polynôme de $1$ : $t^2$, puis $t$, puis une constante.`),
      vf(r`Pour calculer $\int_1^2 \ln t\,\mathrm dt$, on peut écrire $\ln t = 1 \times \ln t$, intégrer le $1$ et dériver $\ln t$.`, true,
        r`C'est la méthode standard : $\int \ln t = t\ln t - \int t \times \frac1t = t\ln t - t$.`),
    ]),

    etape(r`Le changement de variable`, [
      thm(r`Changement de variable`, r`Si $\varphi$ est de classe $\mathcal C^1$ sur $[\alpha, \beta]$ et si $f$ est continue sur un intervalle contenant $\varphi([\alpha, \beta])$ : $$\int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,\mathrm dx = \int_\alpha^\beta f(\varphi(t))\,\varphi'(t)\,\mathrm dt.$$`),
      p(r`En pratique, on pose $x = \varphi(t)$, on remplace $\mathrm dx$ par $\varphi'(t)\,\mathrm dt$, et on **change les bornes**. Oublier l'un de ces trois remplacements est l'erreur la plus fréquente.`),
      ex(r`$\int_0^1 \sqrt{1 - x^2}\,\mathrm dx$ : on pose $x = \sin t$, avec $t \in \left[0, \frac\pi2\right]$. Alors $\mathrm dx = \cos t\,\mathrm dt$ et $\sqrt{1 - \sin^2 t} = \cos t$ (positif sur cet intervalle), d'où $$\int_0^1 \sqrt{1 - x^2}\,\mathrm dx = \int_0^{\pi/2} \cos^2 t\,\mathrm dt = \frac\pi4.$$ C'est bien l'aire d'un quart de disque de rayon $1$.`),
      met(r`Les changements de variable « gratuits »`, r`- $t \mapsto a + b - t$ échange les bornes de $[a, b]$ : $\int_a^b f(t)\,\mathrm dt = \int_a^b f(a + b - t)\,\mathrm dt$. Par exemple, $\int_0^{\pi/2} \sin^n t\,\mathrm dt = \int_0^{\pi/2} \cos^n t\,\mathrm dt$.
- $t \mapsto -t$ donne les résultats de parité.
- Repérer une forme $\frac{u'}{u}$ ou $u'\,u^n$ évite souvent tout changement de variable : $\int_0^1 \frac{t}{1 + t^2}\,\mathrm dt = \frac12\Big[\ln(1 + t^2)\Big]_0^1 = \frac{\ln 2}{2}$.`),
      att(r`La fonction $\varphi$ doit être $\mathcal C^1$ sur **tout** l'intervalle. Pour $I = \int_{-1}^1 \frac{\mathrm dt}{1 + t^2}$, poser $t = \frac1u$ donne $I = -I$, donc $I = 0$, alors que $I = \frac\pi2 > 0$. L'erreur vient de ce que $u \mapsto \frac1u$ n'est pas définie en $0$, qui est entre $-1$ et $1$.`),
    ], [
      qcm(r`$\int_0^{\pi/2} \sin^2 t\,\mathrm dt$ vaut :`,
        [r`$\frac\pi4$`, r`$\frac\pi2$`, r`$\frac12$`, r`$1$`],
        r`Par le changement de variable $t \mapsto \frac\pi2 - t$, cette intégrale est égale à $\int_0^{\pi/2} \cos^2 t\,\mathrm dt$. Leur somme vaut $\int_0^{\pi/2} 1 = \frac\pi2$, donc chacune vaut $\frac\pi4$.`),
      qcm(r`Dans $\int_{-1}^1 \frac{\mathrm dt}{1 + t^2}$, le changement $t = \frac1u$ conduit à $I = -I$. Où est l'erreur ?`,
        [r`$u \mapsto \frac1u$ n'est pas de classe $\mathcal C^1$ sur $[-1, 1]$`, r`il fallait échanger les bornes`, r`le signe de $\mathrm dt = -\frac{\mathrm du}{u^2}$ est faux`, r`il n'y a pas d'erreur : $I = 0$`],
        r`Le changement de variable exige $\varphi$ de classe $\mathcal C^1$ sur tout le segment, et $\frac1u$ explose en $0$. D'ailleurs $I > 0$ comme intégrale d'une fonction strictement positive.`),
      vf(r`Lors d'un changement de variable $x = \varphi(t)$, il suffit de remplacer $x$ par $\varphi(t)$ dans l'intégrande.`, false,
        r`Il faut aussi remplacer $\mathrm dx$ par $\varphi'(t)\,\mathrm dt$ et changer les bornes.`),
    ]),
  ),

  niveau(r`Intégrales impropres et intégrabilité`,
    r`Savoir décider si une intégrale sur un intervalle non borné, ou avec une borne où la fonction explose, converge : intégrales de référence, comparaison, convergence absolue, lien avec les séries.`,

    etape(r`La définition et les intégrales de référence`, [
      p(r`Que veut dire $\int_0^{+\infty} e^{-t}\,\mathrm dt$ ? On ne peut pas découper $[0, +\infty[$ en rectangles. On calcule donc sur un segment, $\int_0^x e^{-t}\,\mathrm dt = 1 - e^{-x}$, puis on fait tendre $x$ vers $+\infty$ : la limite vaut $1$. L'intégrale impropre, c'est cette limite.`),
      def(r`Intégrale impropre convergente`, r`Soit $f$ continue par morceaux sur $[a, b[$, où $b$ est un réel ou $+\infty$. On dit que $\int_a^b f$ **converge** si $\int_a^x f(t)\,\mathrm dt$ a une limite **finie** quand $x \to b$ ; cette limite est la valeur de l'intégrale. Sinon, elle diverge. On définit de même l'intégrale sur $]a, b]$, avec une limite en $a$. Si les deux bornes posent problème, on coupe en un point $c$, et les deux morceaux doivent converger.`),
      att(r`Les deux bornes se traitent **séparément**. $\int_{-x}^{x} t\,\mathrm dt = 0$ pour tout $x$, et pourtant $\int_{-\infty}^{+\infty} t\,\mathrm dt$ diverge, car $\int_0^{+\infty} t\,\mathrm dt$ diverge.`),
      thm(r`Intégrales de référence`, r`- En $+\infty$ : $\int_1^{+\infty} \frac{\mathrm dt}{t^\alpha}$ converge si et seulement si $\alpha > 1$.
- En $0$ : $\int_0^1 \frac{\mathrm dt}{t^\alpha}$ converge si et seulement si $\alpha < 1$.
- $\int_0^{+\infty} e^{-\lambda t}\,\mathrm dt$ converge si et seulement si $\lambda > 0$ (elle vaut alors $\frac1\lambda$).
- $\int_0^1 \ln t\,\mathrm dt$ converge (elle vaut $-1$).`),
      p(r`Pour retenir les deux premières : en $+\infty$, il faut que la fonction décroisse **vite** ($\alpha > 1$) ; près de $0$, il faut qu'elle explose **lentement** ($\alpha < 1$). Le cas $\alpha = 1$ diverge des deux côtés, car une primitive de $\frac1t$ est $\ln t$, qui tend vers $+\infty$ en $+\infty$ et vers $-\infty$ en $0$.`),
    ], [
      qcm(r`Laquelle de ces intégrales converge ?`,
        [r`$\int_0^1 \frac{\mathrm dt}{\sqrt t}$`, r`$\int_1^{+\infty} \frac{\mathrm dt}{\sqrt t}$`, r`$\int_0^1 \frac{\mathrm dt}{t^2}$`, r`$\int_1^{+\infty} \frac{\mathrm dt}{t}$`],
        r`En $0$, il faut $\alpha < 1$, et $\alpha = \frac12$ convient. En $+\infty$, $\frac{1}{\sqrt t}$ décroît trop lentement ; en $0$, $\frac{1}{t^2}$ tend trop vite vers $+\infty$ ; quant à $\frac1t$, son intégrale diverge des deux côtés.`),
      vf(r`$\int_0^{+\infty} \frac{\mathrm dt}{t^2}$ converge.`, false,
        r`Elle converge en $+\infty$ ($\alpha = 2 > 1$), mais diverge en $0$ ($\alpha = 2 \ge 1$). Il faut regarder **chaque** borne.`),
      vf(r`Comme $\int_{-x}^{x} t\,\mathrm dt = 0$ pour tout $x > 0$, l'intégrale $\int_{-\infty}^{+\infty} t\,\mathrm dt$ converge et vaut $0$.`, false,
        r`Les deux bornes doivent converger indépendamment, et $\int_0^{+\infty} t\,\mathrm dt$ diverge. Faire tendre les deux bornes ensemble masque la divergence.`),
    ]),

    etape(r`Fonctions positives : la comparaison`, [
      p(r`Quand $f \ge 0$, la fonction $x \mapsto \int_a^x f$ est croissante. Par le théorème de la limite monotone, elle a une limite finie si et seulement si elle est majorée. Tout se ramène donc à **majorer**, ce qui permet de comparer avec des intégrales connues.`),
      thm(r`Comparaison (fonctions positives)`, r`Soient $f, g$ continues par morceaux et **positives** sur $[a, b[$.
- Si $f \le g$ et si $\int_a^b g$ converge, alors $\int_a^b f$ converge. Si $\int_a^b f$ diverge, alors $\int_a^b g$ diverge.
- Même conclusion si $f = O(g)$ ou $f = o(g)$ au voisinage de $b$.
- Si $f \sim g$ au voisinage de $b$, les deux intégrales sont de même nature.`),
      met(r`Étudier la convergence d'une intégrale`, r`- Repérer les bornes « à problème » : bornes infinies, et bornes où la fonction n'est pas définie.
- En chacune, chercher un **équivalent** simple de la fonction, ou une majoration.
- Comparer à une intégrale de référence.`),
      ex(r`- $\int_1^{+\infty} \frac{t + 1}{t^3 + 2}\,\mathrm dt$ : en $+\infty$, l'intégrande est équivalent à $\frac{1}{t^2}$, donc l'intégrale converge.
- $\int_0^1 \frac{\sin t}{t^{3/2}}\,\mathrm dt$ : en $0$, $\sin t \sim t$, donc l'intégrande est équivalent à $\frac{1}{t^{1/2}}$, et l'intégrale converge.
- $\int_0^{+\infty} t^{10}e^{-t}\,\mathrm dt$ : $t^2 \times t^{10}e^{-t} \to 0$ par croissances comparées, donc $t^{10}e^{-t} = o\left(\frac1{t^2}\right)$ en $+\infty$, et l'intégrale converge.`),
      att(r`Ces théorèmes demandent un **signe constant** au voisinage de la borne. Et la convergence de $\int_0^{+\infty} f$ n'oblige pas $f$ à tendre vers $0$ : une suite de pics de hauteur $1$, de plus en plus étroits (largeur $\frac{1}{n^2}$ pour le $n$-ième), donne une intégrale convergente.`),
    ], [
      qcm(r`$\int_1^{+\infty} \dfrac{\mathrm dt}{t^2 + \sqrt t}$ :`,
        [r`converge, car l'intégrande est équivalent à $\frac{1}{t^2}$`, r`diverge, car l'intégrande est équivalent à $\frac{1}{\sqrt t}$`, r`diverge, comme $\int_1^{+\infty}\frac{\mathrm dt}{t}$`, r`on ne peut pas conclure par comparaison`],
        r`En $+\infty$, c'est $t^2$ qui domine au dénominateur, pas $\sqrt t$. L'intégrande est positif et équivalent à $\frac1{t^2}$, dont l'intégrale converge.`),
      vf(r`$\int_0^1 \dfrac{\mathrm dt}{e^t - 1}$ converge.`, false,
        r`En $0$, $e^t - 1 \sim t$, donc l'intégrande est équivalent à $\frac1t$, et $\int_0^1 \frac{\mathrm dt}{t}$ diverge.`),
      vf(r`Si $f$ est continue et positive sur $[0, +\infty[$ et si $\int_0^{+\infty} f$ converge, alors $f(t) \to 0$ quand $t \to +\infty$.`, false,
        r`Des pics de hauteur $1$ autour de chaque entier $n$, de largeur $\frac{1}{n^2}$, ont une aire totale finie, et pourtant $f$ ne tend pas vers $0$.`),
    ]),

    etape(r`Intégrabilité et convergence absolue`, [
      def(r`Fonction intégrable`, r`$f$, continue par morceaux sur un intervalle $I$, est **intégrable** sur $I$ si $\int_I |f|$ converge. On dit aussi que l'intégrale de $f$ converge absolument.`),
      thm(r`Convergence absolue`, r`Si $f$ est intégrable sur $I$, alors $\int_I f$ converge, et $\left|\int_I f\right| \le \int_I |f|$.`),
      p(r`Pour une fonction de signe quelconque, on commence donc par étudier $|f|$, qui est positive : les théorèmes de comparaison s'y appliquent. Exemple : $\left|\frac{\cos t}{t^2}\right| \le \frac{1}{t^2}$, donc $\frac{\cos t}{t^2}$ est intégrable sur $[1, +\infty[$.`),
      ex(r`$\int_1^{+\infty} \frac{\sin t}{t}\,\mathrm dt$ **converge** : une intégration par parties sur $[1, x]$ donne $\left[-\frac{\cos t}{t}\right]_1^x - \int_1^x \frac{\cos t}{t^2}\,\mathrm dt$, et les deux termes ont une limite finie. Mais $\frac{\sin t}{t}$ n'est **pas intégrable** : comme $|\sin t| \ge \sin^2 t = \frac{1 - \cos 2t}{2}$, on minore $\frac{|\sin t|}{t}$ par $\frac{1}{2t}$ moins un terme dont l'intégrale converge.`, r`Le contre-exemple à connaître`),
      thm(r`Intégrer une relation d'équivalence`, r`Soient $f, g$ positives sur $[a, +\infty[$, avec $f \sim g$ en $+\infty$.
- Si $g$ n'est pas intégrable : $\int_a^x f \sim \int_a^x g$ quand $x \to +\infty$.
- Si $g$ est intégrable : les restes sont équivalents, $\int_x^{+\infty} f \sim \int_x^{+\infty} g$.`),
      ex(r`En $+\infty$, on a $\frac{1}{\sqrt{t^2 + 1}} \sim \frac1t$, qui n'est pas intégrable, donc $\int_1^x \frac{\mathrm dt}{\sqrt{t^2 + 1}} \sim \int_1^x \frac{\mathrm dt}{t} = \ln x$.`),
    ], [
      vf(r`Une intégrale absolument convergente est convergente.`, true,
        r`C'est le théorème de convergence absolue, comme pour les séries.`),
      vf(r`$\int_1^{+\infty} \frac{\sin t}{t}\,\mathrm dt$ converge, donc $t \mapsto \frac{\sin t}{t}$ est intégrable sur $[1, +\infty[$.`, false,
        r`C'est l'exemple type d'intégrale convergente mais pas absolument : $\int_1^{+\infty} \frac{|\sin t|}{t}\,\mathrm dt$ diverge.`),
      qcm(r`$\int_1^{+\infty} \dfrac{\cos t}{t^2}\,\mathrm dt$ :`,
        [r`converge absolument, car $\left|\frac{\cos t}{t^2}\right| \le \frac{1}{t^2}$`, r`converge, mais pas absolument`, r`diverge`, r`on ne peut rien dire, car $\cos t$ change de signe`],
        r`On majore la valeur absolue par une fonction intégrable. Le changement de signe empêche de comparer $f$ elle-même, mais pas $|f|$.`),
    ]),

    etape(r`Séries et intégrales`, [
      p(r`Quand $f$ est positive et décroissante, on peut comparer $\sum f(n)$ et $\int f$ en encadrant l'aire sous la courbe par des rectangles : sur $[k, k + 1]$, on a $f(k + 1) \le f(t) \le f(k)$, d'où $$f(k + 1) \le \int_k^{k+1} f(t)\,\mathrm dt \le f(k).$$`),
      fig(SERIE_INTEGRALE),
      thm(r`Comparaison série-intégrale`, r`Si $f$ est continue par morceaux, **positive et décroissante** sur $[a, +\infty[$, alors la série $\sum f(n)$ et l'intégrale $\int_a^{+\infty} f$ sont de même nature. De plus, la série de terme général $f(n) - \int_n^{n+1} f(t)\,\mathrm dt$ converge.`),
      ex(r`- Séries de Riemann : $\sum \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$, comme $\int_1^{+\infty} \frac{\mathrm dt}{t^\alpha}$.
- $\sum \frac{1}{n\ln n}$ diverge, car une primitive de $\frac{1}{t\ln t}$ est $\ln(\ln t)$, qui tend vers $+\infty$.
- La série harmonique : $\sum_{k=1}^n \frac1k = \ln n + \gamma + o(1)$, où $\gamma$ est la constante d'Euler ; en particulier $\sum_{k=1}^n \frac1k \sim \ln n$.`),
      att(r`La **décroissance** est indispensable. La fonction $f(t) = |\sin(\pi t)|$ est positive et vaut $0$ en chaque entier, donc $\sum f(n)$ converge (tous ses termes sont nuls). Pourtant $\int_0^{+\infty} f$ diverge, car chaque période apporte la même aire $\frac2\pi$.`),
    ], [
      qcm(r`La série $\sum_{n \ge 2} \dfrac{1}{n\ln n}$ :`,
        [r`diverge, comme $\int_2^{+\infty} \frac{\mathrm dt}{t\ln t}$`, r`converge, car son terme est plus petit que $\frac1n$`, r`converge, car $\ln n \to +\infty$`, r`converge, car son terme tend vers $0$`],
        r`La fonction $t \mapsto \frac{1}{t\ln t}$ est positive et décroissante, et sa primitive $\ln(\ln t)$ tend vers $+\infty$. Être plus petit qu'un terme de série divergente ne prouve rien.`),
      vf(r`$\sum_{k=1}^n \frac1k \sim \ln n$.`, true,
        r`On compare la somme à $\int_1^n \frac{\mathrm dt}{t} = \ln n$. La différence tend vers la constante d'Euler $\gamma$ ; elle est donc négligeable devant $\ln n$, qui tend vers $+\infty$.`),
      vf(r`Si $f$ est continue et positive sur $[0, +\infty[$ et si $\sum f(n)$ converge, alors $\int_0^{+\infty} f$ converge.`, false,
        r`Il faudrait que $f$ soit décroissante. Par exemple, $f(t) = |\sin(\pi t)|$ est nulle aux entiers, mais son intégrale diverge.`),
    ]),
  ),

  niveau(r`Passer à la limite sous l'intégrale`,
    r`Savoir quand on a le droit d'écrire $\lim \int f_n = \int \lim f_n$, et le justifier avec le bon théorème : convergence uniforme, dominée, monotone, ou intégration terme à terme.`,

    etape(r`Le problème : la convergence simple ne suffit pas`, [
      p(r`On a une suite de fonctions $(f_n)$ qui converge simplement vers $f$ (pour chaque $t$, $f_n(t) \to f(t)$), et on aimerait conclure que $\int f_n \to \int f$. C'est faux en général : de l'aire peut « s'échapper », soit dans un pic de plus en plus fin, soit vers l'infini.`),
      labo('domination'),
      ex(r`Sur $[0, 1]$, soit $f_n$ la bosse triangulaire de base $\left[0, \frac2n\right]$ et de sommet $\left(\frac1n, n\right)$, nulle ailleurs. Son aire vaut $\frac12 \times \frac2n \times n = 1$. Mais pour chaque $t > 0$ fixé, dès que $\frac2n < t$, on a $f_n(t) = 0$ ; et $f_n(0) = 0$. La limite simple est la fonction nulle.`, r`La bosse qui s'écrase contre l'axe`),
      fig(BOSSES),
      thm(r`Convergence uniforme sur un segment`, r`Si $(f_n)$ converge **uniformément** vers $f$ sur le **segment** $[a, b]$, alors $\int_a^b f_n \to \int_a^b f$. La preuve tient en une ligne : $\left|\int_a^b f_n - \int_a^b f\right| \le (b - a)\,\sup_{[a,b]}|f_n - f|$.`),
      att(r`Sur un intervalle non borné, même la convergence uniforme ne suffit pas. $f_n = \frac1n$ sur $[0, n]$ et $0$ au-delà : $\sup|f_n| = \frac1n \to 0$, donc $f_n \to 0$ uniformément sur $[0, +\infty[$. Pourtant $\int_0^{+\infty} f_n = 1$ pour tout $n$ : l'aire part à l'infini.`),
    ], [
      vf(r`Si $(f_n)$ converge simplement vers $f$ sur $[0, 1]$, alors $\int_0^1 f_n \to \int_0^1 f$.`, false,
        r`Les bosses triangulaires d'aire $1$ convergent simplement vers $0$, et leurs intégrales restent égales à $1$.`),
      vf(r`Si $(f_n)$ converge uniformément vers $f$ sur $[0, 1]$, alors $\int_0^1 f_n \to \int_0^1 f$.`, true,
        r`Sur un segment, l'écart des intégrales est majoré par la longueur fois le sup de l'écart, qui tend vers $0$.`),
      qcm(r`$f_n$ vaut $\frac1n$ sur $[0, n]$ et $0$ au-delà. Sur $[0, +\infty[$ :`,
        [r`$f_n \to 0$ uniformément, et pourtant $\int_0^{+\infty} f_n = 1$ pour tout $n$`, r`$f_n$ ne converge pas simplement`, r`$\int_0^{+\infty} f_n \to 0$`, r`$f_n$ ne converge pas uniformément vers $0$`],
        r`Le sup vaut $\frac1n$, donc la convergence est uniforme ; mais l'aire d'un rectangle de base $n$ et de hauteur $\frac1n$ reste $1$. Sur un intervalle non borné, il faut un autre outil.`),
    ]),

    etape(r`Le théorème de convergence dominée`, [
      thm(r`Convergence dominée`, r`Soit $(f_n)$ une suite de fonctions continues par morceaux sur un intervalle $I$, à valeurs complexes, qui converge simplement vers une fonction $f$ continue par morceaux sur $I$. S'il existe une fonction $\varphi$ **intégrable** sur $I$, **indépendante de $n$**, telle que $$|f_n(t)| \le \varphi(t) \quad \text{pour tout } n \text{ et tout } t \in I,$$ alors $f$ est intégrable sur $I$ et $\int_I f_n \to \int_I f$.`),
      p(r`L'intuition : la fonction $\varphi$ est un « toit » fixe sous lequel toutes les $f_n$ doivent rester. Comme ce toit a une aire finie, l'aire ne peut s'échapper ni dans un pic, ni vers l'infini. Dans les deux contre-exemples précédents, un tel toit n'existe pas. Pour couvrir toutes les bosses, il devrait être au moins de l'ordre de $\frac1t$ près de $0$ ; pour couvrir tous les rectangles de hauteur $\frac1n$ sur $[0, n]$, il devrait être au moins de l'ordre de $\frac1t$ en $+\infty$. Dans les deux cas, il ne serait pas intégrable.`),
      met(r`Plan de rédaction`, r`- On cherche la limite simple $f$, en fixant $t$.
- On majore $|f_n(t)|$ par une expression $\varphi(t)$ **sans $n$**.
- On vérifie que $\varphi$ est intégrable sur $I$.
- On conclut que $\int_I f_n \to \int_I f$.`),
      ex(r`On cherche la limite de $\int_0^{+\infty} \frac{\mathrm dt}{1 + t^n}$, pour $n \ge 2$. La limite simple vaut $1$ sur $[0, 1[$, $\frac12$ en $1$ et $0$ sur $]1, +\infty[$. Cherchons une domination : $\frac{1}{1 + t^n} \le 1$ sur $[0, 1]$, et $\frac{1}{1 + t^n} \le \frac{1}{t^n} \le \frac{1}{t^2}$ pour $t \ge 1$. Le toit $\varphi$ (égal à $1$ puis à $\frac{1}{t^2}$) est intégrable, donc l'intégrale tend vers $\int_0^1 1\,\mathrm dt = 1$.`),
      ex(r`$\int_0^n \left(1 - \frac tn\right)^n\mathrm dt \to \int_0^{+\infty} e^{-t}\,\mathrm dt = 1$. On prolonge l'intégrande par $0$ au-delà de $n$, et l'inégalité $1 - u \le e^{-u}$, avec $u = \frac tn$, fournit le toit $\varphi(t) = e^{-t}$. Pour la limite simple, $n\ln\left(1 - \frac tn\right) \to -t$, donc $\left(1 - \frac tn\right)^n \to e^{-t}$.`),
    ], [
      vf(r`Dans le théorème de convergence dominée, la fonction dominante $\varphi$ peut dépendre de $n$.`, false,
        r`Tout repose sur un toit **fixe**. Avec une fonction $\varphi_n$ qui dépend de $n$, on ne contrôle rien, car on pourrait toujours prendre $\varphi_n = |f_n|$.`),
      qcm(r`La limite de $\int_0^{+\infty} e^{-t}\cos\left(\frac tn\right)\mathrm dt$ est :`,
        [r`$1$`, r`$0$`, r`$\frac12$`, r`elle n'existe pas`],
        r`Pour $t$ fixé, $\cos\left(\frac tn\right) \to 1$, et $\left|e^{-t}\cos\left(\frac tn\right)\right| \le e^{-t}$, intégrable. La limite est $\int_0^{+\infty} e^{-t}\,\mathrm dt = 1$.`),
      qcm(r`Pourquoi la convergence dominée ne s'applique-t-elle pas aux bosses triangulaires d'aire $1$ ?`,
        [r`une fonction qui majore toutes les bosses est au moins de l'ordre de $\frac1t$ près de $0$, donc pas intégrable`, r`les bosses ne sont pas continues`, r`l'intervalle $[0, 1]$ n'est pas borné`, r`la limite simple n'est pas continue par morceaux`],
        r`Les bosses sont continues, l'intervalle est un segment et la limite est la fonction nulle : ces hypothèses sont vérifiées. Ce qui manque, c'est un toit intégrable. En effet, la bosse $f_n$ vaut $n$ en $t = \frac1n$, donc un toit devrait valoir au moins $\frac1t$ en ces points.`),
    ]),

    etape(r`Convergence monotone et intégration terme à terme`, [
      thm(r`Convergence monotone`, r`Soit $(f_n)$ une suite **croissante** de fonctions intégrables sur $I$, qui converge simplement vers $f$ continue par morceaux sur $I$. Alors $f$ est intégrable sur $I$ si et seulement si la suite $\left(\int_I f_n\right)$ est majorée, et dans ce cas $\int_I f = \lim \int_I f_n$.`),
      p(r`Ici, on n'a pas besoin de toit : la croissance empêche l'aire de s'échapper. C'est l'outil naturel pour les séries de fonctions **positives** : les sommes partielles forment une suite croissante.`),
      thm(r`Intégration terme à terme`, r`Soit $(u_n)$ une suite de fonctions intégrables sur $I$, à valeurs complexes, telle que $\sum u_n$ converge simplement vers $S$ continue par morceaux sur $I$, et telle que la série $\sum \int_I |u_n|$ **converge**. Alors $S$ est intégrable et $$\int_I \sum_{n=0}^{+\infty} u_n = \sum_{n=0}^{+\infty} \int_I u_n.$$`),
      ex(r`$\int_0^1 \frac{\ln t}{t - 1}\,\mathrm dt = \sum_{n=1}^{+\infty} \frac{1}{n^2}$. On développe $\frac{-\ln t}{1 - t} = \sum_{n \ge 0} (-\ln t)\,t^n$ pour $t \in ]0, 1[$ : les termes sont **positifs**, et $\int_0^1 (-\ln t)\,t^n\,\mathrm dt = \frac{1}{(n + 1)^2}$ par intégration par parties. La série de ces intégrales converge : on peut intervertir.`),
      met(r`Quel théorème choisir ?`, r`- Fonctions positives : convergence monotone (ou terme à terme, la condition sur $\sum\int|u_n|$ étant alors $\sum \int u_n < +\infty$).
- Signes quelconques : vérifier que $\sum \int_I |u_n|$ converge.
- Si cette série diverge, ce n'est pas fini : on applique la convergence dominée aux **sommes partielles** $S_N = \sum_{n=0}^N u_n$.`),
    ], [
      vf(r`Le théorème de convergence monotone demande une fonction dominante intégrable.`, false,
        r`Il remplace la domination par la croissance de la suite, et demande seulement que les intégrales soient majorées.`),
      qcm(r`Pour $\int_0^1 \sum_{n \ge 0} (-1)^n t^n\,\mathrm dt$, on a $\int_0^1 |(-1)^n t^n|\,\mathrm dt = \frac{1}{n + 1}$. Que faire ?`,
        [r`le théorème terme à terme ne s'applique pas ; on passe par la convergence dominée sur les sommes partielles`, r`appliquer directement le théorème d'intégration terme à terme`, r`conclure que l'interversion est fausse`, r`appliquer la convergence monotone`],
        r`$\sum \frac{1}{n + 1}$ diverge : l'hypothèse du théorème terme à terme manque, mais cela ne prouve pas que l'interversion est fausse. Les sommes partielles valent $\frac{1 - (-t)^{N+1}}{1 + t}$ : elles tendent vers $\frac1{1+t}$ sur $[0, 1[$ et leur valeur absolue est majorée par $2$. La convergence dominée donne donc $\int_0^1 \frac{\mathrm dt}{1 + t} = \ln 2 = \sum \frac{(-1)^n}{n + 1}$. La suite n'est pas monotone, à cause des signes alternés.`),
      vf(r`Si les $u_n$ sont positives et intégrables sur $I$, si $\sum u_n$ converge simplement vers $S$ continue par morceaux, et si $\sum \int_I u_n$ converge, alors $\int_I S = \sum \int_I u_n$.`, true,
        r`Les sommes partielles forment une suite croissante dont les intégrales sont majorées : c'est la convergence monotone. C'est aussi le théorème terme à terme, puisque $|u_n| = u_n$.`),
    ]),
  ),

  niveau(r`Intégrales à paramètre`,
    r`Savoir montrer qu'une fonction $F(x) = \int_I f(x, t)\,\mathrm dt$ est continue ou dérivable, et connaître les trois exemples du programme : Gamma, Laplace, Fourier.`,

    etape(r`Continuité`, [
      p(r`On étudie maintenant une fonction définie par une intégrale, comme $F(x) = \int_0^{+\infty} \frac{e^{-xt}}{1 + t^2}\,\mathrm dt$ : la variable $x$ est le **paramètre**, $t$ la variable d'intégration. Montrer que $F$ est continue en $x_0$, c'est montrer que $\int f(x, t)\,\mathrm dt \to \int f(x_0, t)\,\mathrm dt$ quand $x \to x_0$ : c'est encore un passage à la limite sous l'intégrale, et c'est encore la domination qui règle la question.`),
      thm(r`Sur un segment`, r`Si $f$ est continue sur $J \times [a, b]$, où $J$ est un intervalle, alors $F(x) = \int_a^b f(x, t)\,\mathrm dt$ est continue sur $J$. Aucune domination n'est à vérifier.`),
      thm(r`Sur un intervalle quelconque`, r`Supposons que, pour tout $t \in I$, $x \mapsto f(x, t)$ est continue sur $X$, et que, pour tout $x \in X$, $t \mapsto f(x, t)$ est continue par morceaux sur $I$. S'il existe $g$ **intégrable** sur $I$, **indépendante de $x$**, telle que $|f(x, t)| \le g(t)$ pour tous $x, t$, alors $F$ est continue sur $X$.`),
      met(r`La domination locale`, r`La continuité est une propriété **locale** : il suffit de dominer sur chaque segment $[a, b]$ contenu dans $X$ (avec un $g$ qui peut dépendre de $a$ et $b$, mais pas de $x$). C'est souvent indispensable.

Exemple : pour $\Gamma(x) = \int_0^{+\infty} t^{x-1}e^{-t}\,\mathrm dt$ et $x \in [a, b] \subset ]0, +\infty[$, on a $t^{x-1} \le t^{a-1}$ si $t \le 1$ et $t^{x-1} \le t^{b-1}$ si $t \ge 1$. Le toit $g(t) = \left(t^{a-1} + t^{b-1}\right)e^{-t}$ est intégrable, donc $\Gamma$ est continue sur $]0, +\infty[$. On ne pourrait pas dominer sur tout $]0, +\infty[$ d'un coup.`),
      att(r`Sans domination, la continuité peut échouer. $F(x) = \int_0^{+\infty} x\,e^{-xt}\,\mathrm dt$ vaut $1$ pour $x > 0$ et $0$ pour $x = 0$ : $F$ n'est pas continue en $0$.`),
    ], [
      vf(r`$F(x) = \int_0^{+\infty} x\,e^{-xt}\,\mathrm dt$ est continue sur $[0, +\infty[$.`, false,
        r`On a $F(x) = 1$ pour $x > 0$ et $F(0) = 0$, donc $F$ n'est pas continue en $0$. Il n'existe pas de toit intégrable indépendant de $x$ près de $x = 0$.`),
      vf(r`Pour montrer que $F$ est continue sur $]0, +\infty[$, il suffit de dominer sur chaque segment $[a, b] \subset ]0, +\infty[$.`, true,
        r`La continuité est locale : tout point $x_0 > 0$ est à l'intérieur d'un tel segment.`),
      qcm(r`Pour $x \ge 0$ et $t \ge 0$, une bonne fonction dominante pour $\frac{e^{-xt}}{1 + t^2}$ est :`,
        [r`$g(t) = \frac{1}{1 + t^2}$`, r`$g(t) = e^{-xt}$`, r`$g(t) = e^{-t}$`, r`$g(t) = 1$`],
        r`On a $e^{-xt} \le 1$ pour $x, t \ge 0$, et $\frac{1}{1 + t^2}$ est intégrable. Parmi les leurres, $e^{-xt}$ dépend de $x$, $e^{-t}$ n'est pas un majorant quand $x$ est petit, et la constante $1$ n'est pas intégrable sur $[0, +\infty[$.`),
    ]),

    etape(r`Dérivation sous l'intégrale`, [
      thm(r`Dérivation`, r`Soient $X$, $I$ deux intervalles ouverts et $f$ définie sur $X \times I$. On suppose :
- pour tout $x$, $t \mapsto f(x, t)$ est intégrable sur $I$ ;
- $\frac{\partial f}{\partial x}$ existe sur $X \times I$, est continue en $x$, et continue par morceaux en $t$ ;
- il existe $h$ **intégrable** sur $I$ telle que $\left|\frac{\partial f}{\partial x}(x, t)\right| \le h(t)$ pour tous $x, t$.

Alors $F$ est dérivable sur $X$ et $$F'(x) = \int_I \frac{\partial f}{\partial x}(x, t)\,\mathrm dt.$$`),
      p(r`La domination porte sur la **dérivée partielle**, pas sur $f$. Comme pour la continuité, il suffit de dominer sur chaque segment de $X$.`),
      ex(r`$F(x) = \int_0^{+\infty} e^{-t^2}\cos(xt)\,\mathrm dt$. La dérivée partielle est $-t\,e^{-t^2}\sin(xt)$, majorée par $h(t) = t\,e^{-t^2}$, intégrable. Donc $F'(x) = -\int_0^{+\infty} t\,e^{-t^2}\sin(xt)\,\mathrm dt$. Une intégration par parties donne $F'(x) = -\frac x2\,F(x)$ : une équation différentielle, qui avec $F(0) = \frac{\sqrt\pi}{2}$ donne $F(x) = \frac{\sqrt\pi}{2}\,e^{-x^2/4}$.`, r`Le schéma classique`),
      att(r`Quand le paramètre est aussi dans une borne, on ne dérive pas seulement sous l'intégrale. Pour $F(x) = \int_0^x e^{xt}\,\mathrm dt$, on a $$F'(x) = e^{x^2} + \int_0^x t\,e^{xt}\,\mathrm dt :$$ le premier terme vient de la borne $x$, le second de la dérivation sous l'intégrale.`),
    ], [
      vf(r`Pour $F(x) = \int_0^x e^{xt}\,\mathrm dt$, on a $F'(x) = \int_0^x t\,e^{xt}\,\mathrm dt$.`, false,
        r`Il manque le terme dû à la borne variable : $F'(x) = e^{x \cdot x} + \int_0^x t\,e^{xt}\,\mathrm dt$.`),
      qcm(r`Pour dériver $\Gamma(x) = \int_0^{+\infty} t^{x-1}e^{-t}\,\mathrm dt$ sous l'intégrale, la dérivée partielle par rapport à $x$ de $t^{x-1}e^{-t}$ est :`,
        [r`$(\ln t)\,t^{x-1}e^{-t}$`, r`$(x - 1)\,t^{x-2}e^{-t}$`, r`$t^{x-1}e^{-t}$`, r`$-t^{x-1}e^{-t}$`],
        r`On écrit $t^{x-1} = e^{(x-1)\ln t}$, dont la dérivée par rapport à $x$ est $(\ln t)\,t^{x-1}$. Le leurre $(x - 1)t^{x-2}$ est la dérivée par rapport à $t$.`),
      vf(r`Dans le théorème de dérivation, il faut dominer la dérivée partielle $\frac{\partial f}{\partial x}$ par une fonction intégrable indépendante de $x$.`, true,
        r`C'est l'hypothèse centrale. Dominer $f$ seule ne donne que la continuité.`),
    ]),

    etape(r`Gamma, Laplace, Fourier`, [
      def(r`La fonction Gamma`, r`On pose $\Gamma(x) = \int_0^{+\infty} t^{x-1}e^{-t}\,\mathrm dt$ pour $x > 0$. En $+\infty$, l'exponentielle l'emporte et l'intégrale converge toujours. En $0$, l'intégrande est équivalent à $t^{x-1}$, intégrable si et seulement si $x - 1 > -1$, c'est-à-dire $x > 0$.`),
      thm(r`Propriétés de Gamma`, r`- $\Gamma(x + 1) = x\,\Gamma(x)$, par intégration par parties.
- $\Gamma(1) = 1$, donc $\Gamma(n + 1) = n!$ : Gamma prolonge la factorielle.
- $\Gamma\left(\frac12\right) = \sqrt\pi$ (lié à l'intégrale de Gauss).
- $\Gamma$ est de classe $\mathcal C^\infty$ et convexe sur $]0, +\infty[$ (dérivation sous l'intégrale avec domination locale).`),
      def(r`Transformée de Laplace`, r`Pour $f$ continue et bornée sur $[0, +\infty[$ : $Lf(x) = \int_0^{+\infty} f(t)\,e^{-xt}\,\mathrm dt$, définie pour $x > 0$, car $|f(t)\,e^{-xt}| \le \sup|f| \times e^{-xt}$, qui est intégrable. Par exemple, la transformée de la fonction constante $1$ est $\frac1x$. On l'étend à des fonctions non bornées quand l'intégrale converge : la transformée de $e^{at}$ est $\frac{1}{x - a}$, pour $x > a$.`),
      def(r`Transformée de Fourier`, r`Pour $f$ intégrable sur $\mathbb R$ : $\widehat f(\xi) = \int_{-\infty}^{+\infty} f(t)\,e^{-i\xi t}\,\mathrm dt$. Comme $|e^{-i\xi t}| = 1$, on domine par $|f|$, indépendante de $\xi$ : $\widehat f$ est **continue** et bornée par $\int_{\mathbb R}|f|$. Si de plus $t \mapsto t\,f(t)$ est intégrable, $\widehat f$ est de classe $\mathcal C^1$.`),
      ex(r`La gaussienne est (presque) sa propre transformée : pour $f(t) = e^{-t^2/2}$, on trouve $\widehat f(\xi) = \sqrt{2\pi}\,e^{-\xi^2/2}$. La méthode est la même que pour l'intégrale de l'étape précédente : on dérive sous l'intégrale, puis on résout une équation différentielle.`),
    ], [
      qcm(r`$\Gamma(5)$ vaut :`,
        [r`$24$`, r`$120$`, r`$5$`, r`$4$`],
        r`$\Gamma(n + 1) = n!$, donc $\Gamma(5) = 4! = 24$. Le leurre $120 = 5!$ oublie le décalage de $1$.`),
      vf(r`$\Gamma(x)$ est définie pour tout réel $x > -1$.`, false,
        r`En $0$, l'intégrande se comporte comme $t^{x-1}$, intégrable si et seulement si $x - 1 > -1$, c'est-à-dire $x > 0$.`),
      vf(r`Si $f$ est intégrable sur $\mathbb R$, alors $\widehat f$ est continue sur $\mathbb R$.`, true,
        r`On a $|f(t)e^{-i\xi t}| = |f(t)|$, qui est intégrable et ne dépend pas de $\xi$ : le théorème de continuité s'applique directement.`),
      qcm(r`La transformée de Laplace de la fonction constante $1$ est, pour $x > 0$ :`,
        [r`$\frac1x$`, r`$x$`, r`$e^{-x}$`, r`$1$`],
        r`$\int_0^{+\infty} e^{-xt}\,\mathrm dt = \frac1x$ : c'est l'intégrale de référence $\int_0^{+\infty} e^{-\lambda t}\,\mathrm dt = \frac1\lambda$.`),
    ]),
  ),
);
