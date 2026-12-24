import { r, probleme, q, C } from './_outils.mjs';

export default [
probleme('sinus-itere', 2, 45, ['reels-suites', 'fonctions', 'series'], r`Itérer le sinus`, r`Suites récurrentes, développements limités, Cesàro`,
  r`Soit $u_0 \in \left]0, \frac\pi2\right]$ et, pour tout $n \in \mathbb N$, $u_{n+1} = \sin(u_n)$. On cherche à quelle vitesse $(u_n)$ tend vers $0$.`, [
  q(3, r`Montrer que $(u_n)$ est bien définie, à valeurs dans $\left]0, \frac\pi2\right]$, décroissante, et qu'elle converge vers $0$.`,
    [r`Montre que l'intervalle $I = \left]0, \frac\pi2\right]$ est stable par $\sin$.`, r`$\sin x < x$ pour $x > 0$. La limite est un point fixe de $\sin$.`],
    r`Si $x \in \left]0, \frac\pi2\right]$, alors $\sin x \in \,]0, 1] \subset \left]0, \frac\pi2\right]$. Or $u_0 \in \left]0, \frac\pi2\right]$. Par récurrence, $u_n$ est bien défini et $u_n \in \left]0, \frac\pi2\right]$ pour tout $n$.

Pour $x \in \left]0, \frac\pi2\right]$, on a $\sin x < x$. En effet, la fonction $x \mapsto x - \sin x$ est nulle en $0$ et strictement croissante sur $\left[0, \frac\pi2\right]$, car sa dérivée $1 - \cos x$ est strictement positive sur $\left]0, \frac\pi2\right]$. Donc $u_{n+1} < u_n$ : la suite est strictement décroissante. Elle est minorée par $0$, donc elle converge vers un réel $\ell \in \left[0, \frac\pi2\right]$. Comme $\sin$ est **continue**, on peut passer à la limite dans $u_{n+1} = \sin(u_n)$, ce qui donne $\ell = \sin\ell$. Or $\sin x < x$ si $x > 0$, donc $\ell = 0$.`,
    [r`La stabilité de l'intervalle est prouvée en premier`, r`La continuité est invoquée pour passer à la limite`]),
  q(2, r`Montrer que $u_{n+1} \sim u_n$.`,
    [r`Rappelle-toi que $\sin x \sim x$ quand $x \to 0$.`],
    r`Comme $u_n \to 0$ avec $u_n \neq 0$, et $\dfrac{\sin x}x \to 1$ quand $x \to 0$, on obtient $\dfrac{u_{n+1}}{u_n} = \dfrac{\sin u_n}{u_n} \to 1$, c'est-à-dire $u_{n+1} \sim u_n$.`,
    [r`On utilise $u_n \to 0$`, r`On précise que $u_n \neq 0$`]),
  q(4, r`Montrer que $\dfrac1{\sin^2x} - \dfrac1{x^2} \to \dfrac13$ quand $x \to 0$.`,
    [r`$\sin x = x - \frac{x^3}6 + o(x^3)$. Élève au carré.`, r`$\frac1{1 - h} = 1 + h + o(h)$.`],
    r`Au voisinage de $0$, $\sin x = x - \dfrac{x^3}6 + o(x^3)$, donc $\sin^2x = x^2\left(1 - \dfrac{x^2}6 + o(x^2)\right)^2 = x^2\left(1 - \dfrac{x^2}3 + o(x^2)\right)$. Comme $\frac1{1 - h} = 1 + h + o(h)$ quand $h \to 0$, on obtient pour $x \neq 0$
$$\frac1{\sin^2x} = \frac1{x^2}\left(1 + \frac{x^2}3 + o(x^2)\right) = \frac1{x^2} + \frac13 + o(1).$$
Donc $\dfrac1{\sin^2x} - \dfrac1{x^2} = \dfrac13 + o(1) \to \dfrac13$.`,
    [r`L'ordre du développement est suffisant dès le départ`, r`Les $o(\cdot)$ sont écrits à chaque ligne`]),
  q(4, r`Démontrer le lemme de Cesàro : si $v_n \to \ell \in \mathbb R$, alors $\dfrac1n\displaystyle\sum_{k=0}^{n-1}v_k \to \ell$.`,
    [r`Ramène-toi à $\ell = 0$. Fixe $\varepsilon > 0$ et coupe la somme en deux.`, r`Le début de la somme est une constante, divisée par $n$.`],
    r`La moyenne des $v_k - \ell$ est égale à la moyenne des $v_k$ diminuée de $\ell$. Quitte à remplacer $v_n$ par $v_n - \ell$, on suppose donc $\ell = 0$. Soit $\varepsilon > 0$. Comme $v_n \to 0$, il existe $N \ge 1$ tel que $|v_k| \le \varepsilon$ pour tout $k \ge N$. Pour $n > N$ :
$$\left|\frac1n\sum_{k=0}^{n-1}v_k\right| \le \frac1n\sum_{k=0}^{N-1}|v_k| + \frac1n\sum_{k=N}^{n-1}|v_k| \le \frac Cn + \varepsilon, \qquad C = \sum_{k=0}^{N-1}|v_k|.$$
$N$ est fixé, donc $C$ ne dépend pas de $n$, et $\frac Cn \le \varepsilon$ pour $n$ assez grand. La moyenne est alors majorée par $2\varepsilon$ en valeur absolue. Comme $\varepsilon > 0$ est quelconque, elle tend vers $0$.`,
    [r`« Soit $\varepsilon > 0$ » est écrit, puis $N$ est choisi **en fonction de** $\varepsilon$`, r`On dit que $C$ ne dépend pas de $n$`]),
  q(4, r`En déduire que $u_n \sim \sqrt{\dfrac3n}$.`,
    [r`Applique la question 3 à $x = u_k$, puis Cesàro à $v_k = \frac1{u_{k+1}^2} - \frac1{u_k^2}$.`, r`La somme est télescopique.`],
    r`Comme $u_k \to 0$ avec $u_k \neq 0$, la question 3 appliquée à $x = u_k$ donne $v_k = \dfrac1{u_{k+1}^2} - \dfrac1{u_k^2} \to \dfrac13$. D'après le lemme de Cesàro, $\displaystyle\frac1n\sum_{k=0}^{n-1}v_k \to \frac13$. Or cette somme est télescopique :
$$\frac1n\left(\frac1{u_n^2} - \frac1{u_0^2}\right) \to \frac13.$$
Comme $\dfrac1{nu_0^2} \to 0$, on obtient $\dfrac1{nu_n^2} \to \dfrac13$, donc $nu_n^2 \to 3$. La suite $(u_n)$ étant positive, on prend la racine carrée, qui est une fonction continue : $\sqrt n\,u_n \to \sqrt3$, soit $u_n \sim \sqrt{\dfrac3n}$.`,
    [r`La somme télescopique est écrite`, r`La positivité de $u_n$ est utilisée pour prendre la racine`]),
  q(3, r`Pour quels réels $\alpha$ la série $\sum u_n^\alpha$ converge-t-elle ?`,
    [r`Trouve un équivalent de $u_n^\alpha$, puis compare à une série de Riemann.`],
    r`Soit $\alpha \in \mathbb R$. D'après la question 5, $\dfrac{u_n}{\sqrt{3/n}} \to 1$. En élevant à la puissance $\alpha$, on obtient $u_n^\alpha \sim \dfrac{3^{\alpha/2}}{n^{\alpha/2}}$. Ces termes sont positifs, donc $\sum u_n^\alpha$ est de même nature que la série de Riemann $\sum\dfrac1{n^{\alpha/2}}$. Ainsi $\sum u_n^\alpha$ converge si et seulement si $\dfrac\alpha2 > 1$, c'est-à-dire $\alpha > 2$.`,
    [r`La positivité est mentionnée avant d'utiliser l'équivalent`, C.concl])],
  r`Voici une méthode qui marche souvent pour trouver la vitesse de convergence d'une suite $u_{n+1} = f(u_n)$ de limite $0$ quand $f'(0) = 1$. On cherche un exposant $\beta$ tel que $u_{n+1}^\beta - u_n^\beta$ ait une limite finie non nulle, puis on applique le lemme de Cesàro. Ici, $\beta = -2$ convient. Si la limite est un autre réel $\ell$, on étudie de la même façon $|u_n - \ell|$.`),

probleme('wallis', 2, 50, ['integration'], r`De Wallis à Gauss`, r`Intégration par parties, équivalents, convergence dominée`,
  r`Pour $n \in \mathbb N$, on pose $W_n = \displaystyle\int_0^{\pi/2}\sin^n t\,\mathrm dt$. On veut calculer $\displaystyle\int_0^{+\infty}e^{-x^2}\,\mathrm dx$.`, [
  q(3, r`Montrer que $W_n > 0$ pour tout $n$ et que la suite $(W_n)$ est décroissante.`,
    [r`$0 \le \sin t \le 1$ sur $\left[0, \frac\pi2\right]$. Pour l'inégalité stricte, pense à la continuité.`],
    r`Sur $\left[0, \frac\pi2\right]$, $0 \le \sin t \le 1$, donc $\sin^{n+1}t \le \sin^n t$. En intégrant, $W_{n+1} \le W_n$.

La fonction $t \mapsto \sin^nt$ est continue et positive sur ce segment, et elle n'est pas identiquement nulle, car elle vaut $1$ en $\frac\pi2$. Son intégrale est donc strictement positive : $W_n > 0$.`,
    [r`La stricte positivité est justifiée par la continuité`, r`L'inégalité est écrite sur l'intervalle avant d'intégrer`]),
  q(3, r`Montrer que $W_{n+2} = \dfrac{n + 1}{n + 2}W_n$ pour tout $n \in \mathbb N$.`,
    [r`Écris $\sin^{n+2}t = \sin^{n+1}t \times \sin t$ et intègre par parties.`],
    r`Les fonctions $t \mapsto \sin^{n+1}t$ et $t \mapsto -\cos t$ sont de classe $\mathcal C^1$ sur $\left[0, \frac\pi2\right]$. Par intégration par parties :
$$W_{n+2} = \Big[-\cos t\,\sin^{n+1}t\Big]_0^{\pi/2} + (n + 1)\int_0^{\pi/2}\cos^2t\,\sin^nt\,\mathrm dt.$$
Le crochet est nul, car $\cos\frac\pi2 = 0$ et $\sin^{n+1}0 = 0$. En remplaçant $\cos^2t$ par $1 - \sin^2t$, on obtient $W_{n+2} = (n + 1)(W_n - W_{n+2})$, d'où $(n + 2)W_{n+2} = (n + 1)W_n$.`,
    [r`« De classe $\mathcal C^1$ » est écrit avant l'intégration par parties`, r`Le crochet est évalué`]),
  q(3, r`Montrer que $(n + 1)W_{n+1}W_n = \dfrac\pi2$ pour tout $n$.`,
    [r`Montre que cette quantité ne dépend pas de $n$.`],
    r`Posons $p_n = (n + 1)W_{n+1}W_n$. D'après la question 2, $p_{n+1} = (n + 2)W_{n+2}W_{n+1} = (n + 1)W_nW_{n+1} = p_n$. La suite $(p_n)$ est donc constante, égale à $p_0 = W_1W_0$. Or $W_0 = \displaystyle\int_0^{\pi/2}\mathrm dt = \frac\pi2$ et $W_1 = \displaystyle\int_0^{\pi/2}\sin t\,\mathrm dt = \Big[-\cos t\Big]_0^{\pi/2} = 1$. Donc $(n + 1)W_{n+1}W_n = \dfrac\pi2$ pour tout $n$.`,
    [r`$W_0$ et $W_1$ sont calculés`, C.concl]),
  q(3, r`En déduire que $W_{n+1} \sim W_n$, puis que $W_n \sim \sqrt{\dfrac\pi{2n}}$.`,
    [r`Encadre $\dfrac{W_{n+1}}{W_n}$ entre $\dfrac{W_{n+2}}{W_n}$ et $1$.`],
    r`Par décroissance, $W_{n+2} \le W_{n+1} \le W_n$. On divise par $W_n$, qui est strictement positif. Comme $\dfrac{W_{n+2}}{W_n} = \dfrac{n + 1}{n + 2}$ d'après la question 2, on obtient $\dfrac{n + 1}{n + 2} \le \dfrac{W_{n+1}}{W_n} \le 1$. Le membre de gauche tend vers $1$, donc par encadrement $\dfrac{W_{n+1}}{W_n} \to 1$, c'est-à-dire $W_{n+1} \sim W_n$.

Comme $n + 1 \sim n$, on en déduit $\dfrac\pi2 = (n + 1)W_{n+1}W_n \sim nW_n^2$, soit $W_n^2 \sim \dfrac\pi{2n}$. Comme $W_n > 0$, $W_n \sim \sqrt{\dfrac\pi{2n}}$.`,
    [r`On divise par $W_n$ en rappelant qu'il est strictement positif`, r`L'encadrement est explicite`]),
  q(3, r`Pour $n \ge 1$, montrer que $\displaystyle\int_0^{\sqrt n}\left(1 - \frac{x^2}n\right)^n\mathrm dx = \sqrt n\,W_{2n+1}$.`,
    [r`Effectue le changement de variable $x = \sqrt n\cos t$.`],
    r`On pose $x = \sqrt n\cos t$. L'application $t \mapsto \sqrt n\cos t$ est de classe $\mathcal C^1$ sur $\left[0, \frac\pi2\right]$, avec $\mathrm dx = -\sqrt n\sin t\,\mathrm dt$. La borne $x = 0$ correspond à $t = \frac\pi2$, et la borne $x = \sqrt n$ à $t = 0$. Le signe moins sert à remettre les bornes dans l'ordre croissant :
$$\int_0^{\sqrt n}\left(1 - \frac{x^2}n\right)^n\mathrm dx = \int_0^{\pi/2}(1 - \cos^2t)^n\sqrt n\sin t\,\mathrm dt = \sqrt n\int_0^{\pi/2}\sin^{2n+1}t\,\mathrm dt.$$
On a utilisé $(1 - \cos^2t)^n\sin t = \sin^{2n+1}t$. La dernière intégrale est $W_{2n+1}$, d'où l'égalité demandée.`,
    [r`Les bornes et le signe sont traités`, r`La fonction du changement de variable est de classe $\mathcal C^1$`]),
  q(5, r`En déduire que $\displaystyle\int_0^{+\infty}e^{-x^2}\,\mathrm dx = \frac{\sqrt\pi}2$.`,
    [r`Applique la convergence dominée à $f_n(x) = \left(1 - \frac{x^2}n\right)^n$ si $x \le \sqrt n$, et $f_n(x) = 0$ sinon.`, r`Domination : $\ln(1 - u) \le -u$ pour $u \in [0, 1[$.`],
    r`Pour $n \ge 1$, soit $f_n$ la fonction définie sur $[0, +\infty[$ par $f_n(x) = \left(1 - \frac{x^2}n\right)^n$ si $x \le \sqrt n$ et $f_n(x) = 0$ sinon. Elle est continue, car $\left(1 - \frac{x^2}n\right)^n$ s'annule en $x = \sqrt n$.
- **Convergence simple.** Soit $x \ge 0$. Pour $n > x^2$, $f_n(x) = \exp\left(n\ln\left(1 - \frac{x^2}n\right)\right)$. Comme $\ln(1 + h) \sim h$ quand $h \to 0$, on a $n\ln\left(1 - \frac{x^2}n\right) \to -x^2$, donc $f_n(x) \to e^{-x^2}$. La fonction limite est continue.
- **Domination.** Si $x < \sqrt n$, on pose $u = \frac{x^2}n \in [0, 1[$. L'inégalité $\ln(1 - u) \le -u$ donne $n\ln\left(1 - \frac{x^2}n\right) \le -x^2$, donc $0 \le f_n(x) \le e^{-x^2}$. Si $x \ge \sqrt n$, alors $f_n(x) = 0$ et cet encadrement reste vrai. La fonction $\varphi : x \mapsto e^{-x^2}$ ne dépend pas de $n$. Elle est intégrable sur $[0, +\infty[$, car elle est continue et $x^2e^{-x^2} \to 0$ en $+\infty$, donc $\varphi(x) = o\left(\frac1{x^2}\right)$.

D'après la question 5, $\displaystyle\int_0^{+\infty}f_n = \int_0^{\sqrt n}\left(1 - \frac{x^2}n\right)^n\mathrm dx = \sqrt n\,W_{2n+1}$. Par le théorème de convergence dominée, $\displaystyle\int_0^{+\infty}e^{-x^2}\,\mathrm dx = \lim_{n \to \infty}\sqrt n\,W_{2n+1}$. D'après la question 4, $\sqrt n\,W_{2n+1} \sim \sqrt n\sqrt{\dfrac\pi{2(2n + 1)}} \to \sqrt{\dfrac\pi4} = \dfrac{\sqrt\pi}2$. L'intégrale vaut donc $\dfrac{\sqrt\pi}2$.`,
    [C.nom, C.dom, r`La convergence simple est prouvée à $x$ fixé, pour $n$ assez grand`])],
  r`Une suite d'intégrales s'étudie presque toujours ainsi : on étudie sa **monotonie**, on trouve une **relation de récurrence** en intégrant par parties, on repère une **quantité constante**, et on en déduit un **équivalent**. Et pour intégrer une limite sur un intervalle qui dépend de $n$, prolonge par $0$ puis domine.`),

probleme('fourier-wirtinger', 2, 45, ['fourier', 'series'], r`Fourier : deux sommes et une inégalité`, r`Coefficients, convergence normale, Parseval`,
  r`Soit $f : \mathbb R \to \mathbb R$ la fonction $2\pi$-périodique telle que $f(x) = x^2$ pour $x \in [-\pi, \pi]$. On note $a_n = \displaystyle\frac1\pi\int_{-\pi}^\pi f(x)\cos(nx)\,\mathrm dx$ pour $n \in \mathbb N$ et $b_n = \displaystyle\frac1\pi\int_{-\pi}^\pi f(x)\sin(nx)\,\mathrm dx$ pour $n \ge 1$.`, [
  q(3, r`Calculer les coefficients de Fourier de $f$.`,
    [r`$f$ est paire : que valent les $b_n$ ?`, r`Pour calculer $a_n$ avec $n \ge 1$, intègre deux fois par parties.`],
    r`La fonction $f$ est paire, donc $x \mapsto f(x)\sin(nx)$ est impaire et $b_n = 0$ pour tout $n \ge 1$. De même, $x \mapsto f(x)\cos(nx)$ est paire, donc $a_n$ est le double de l'intégrale sur $[0, \pi]$, divisé par $\pi$. Ainsi $a_0 = \dfrac2\pi\displaystyle\int_0^\pi x^2\,\mathrm dx = \dfrac{2\pi^2}3$. Pour $n \ge 1$, deux intégrations par parties, avec des fonctions de classe $\mathcal C^1$ sur $[0, \pi]$, donnent
$$a_n = \frac2\pi\int_0^\pi x^2\cos(nx)\,\mathrm dx = -\frac4{\pi n}\int_0^\pi x\sin(nx)\,\mathrm dx = \frac4{\pi n^2}\Big[x\cos(nx)\Big]_0^\pi = \frac{4(-1)^n}{n^2}.$$
Dans la première étape, le crochet est nul, car $\sin(n\pi) = \sin 0 = 0$. Dans la seconde, c'est l'intégrale restante $\int_0^\pi\cos(nx)\,\mathrm dx$ qui est nulle. On conclut avec $\cos(n\pi) = (-1)^n$.`,
    [r`La parité est utilisée`, r`Le cas $n = 0$ est traité à part`]),
  q(3, r`Montrer que pour tout $x \in [-\pi, \pi]$ : $x^2 = \dfrac{\pi^2}3 + 4\displaystyle\sum_{n=1}^{+\infty}\frac{(-1)^n}{n^2}\cos(nx)$. La convergence est-elle normale ?`,
    [r`$f$ est-elle continue sur $\mathbb R$ ? De classe $\mathcal C^1$ par morceaux ?`],
    r`La fonction $f$ est continue sur $\mathbb R$ : elle l'est sur $[-\pi, \pi]$ et $f(-\pi) = f(\pi)$, donc le raccord est continu. Elle est aussi de classe $\mathcal C^1$ par morceaux, car elle coïncide avec un polynôme sur $[-\pi, \pi]$. D'après le théorème de convergence normale des séries de Fourier, sa série de Fourier converge donc **normalement** sur $\mathbb R$, et sa somme est $f$.

Le terme constant de la série est $\dfrac{a_0}2 = \dfrac{\pi^2}3$, et $a_n = \dfrac{4(-1)^n}{n^2}$, $b_n = 0$ pour $n \ge 1$. On obtient donc la formule.

Oui, la convergence est normale. On le retrouve directement, car $\left|\dfrac{(-1)^n}{n^2}\cos(nx)\right| \le \dfrac1{n^2}$ pour tout $x$ et la série $\sum\frac1{n^2}$ converge.`,
    [r`La continuité est vérifiée au raccord $\pm\pi$`, C.hyp, r`Le terme constant est $\frac{a_0}2$`]),
  q(3, r`En déduire $\displaystyle\sum_{n=1}^{+\infty}\frac1{n^2}$ et $\displaystyle\sum_{n=1}^{+\infty}\frac{(-1)^{n+1}}{n^2}$.`,
    [r`Évalue en $x = \pi$ et en $x = 0$.`],
    r`On prend d'abord $x = \pi$. Comme $\cos(n\pi) = (-1)^n$ et $(-1)^n(-1)^n = 1$, la formule donne $\pi^2 = \dfrac{\pi^2}3 + 4\displaystyle\sum_{n \ge 1}\frac1{n^2}$, soit $\displaystyle\sum_{n=1}^{+\infty}\frac1{n^2} = \frac{\pi^2}6$.

On prend ensuite $x = 0$. Comme $\cos 0 = 1$, la formule donne $0 = \dfrac{\pi^2}3 + 4\displaystyle\sum_{n \ge 1}\frac{(-1)^n}{n^2}$, soit $\displaystyle\sum_{n=1}^{+\infty}\frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12}$.`,
    [r`Le point choisi est annoncé`, C.concl]),
  q(3, r`Calculer $\displaystyle\sum_{n=1}^{+\infty}\frac1{n^4}$.`,
    [r`La formule de Parseval s'écrit $\displaystyle\frac1{2\pi}\int_{-\pi}^\pi f^2 = \frac{a_0^2}4 + \frac12\sum_{n \ge 1}(a_n^2 + b_n^2)$.`],
    r`$f$ est continue et $2\pi$-périodique, donc la formule de Parseval s'applique : $\displaystyle\frac1{2\pi}\int_{-\pi}^\pi f^2 = \frac{a_0^2}4 + \frac12\sum_{n \ge 1}(a_n^2 + b_n^2)$. D'une part $\dfrac1{2\pi}\displaystyle\int_{-\pi}^\pi x^4\,\mathrm dx = \dfrac{\pi^4}5$. D'autre part $\dfrac{a_0^2}4 = \dfrac{\pi^4}9$ et, pour $n \ge 1$, $\dfrac12(a_n^2 + b_n^2) = \dfrac12a_n^2 = \dfrac8{n^4}$. Donc
$$\frac{\pi^4}5 = \frac{\pi^4}9 + 8\sum_{n=1}^{+\infty}\frac1{n^4}, \qquad \text{soit} \qquad \sum_{n=1}^{+\infty}\frac1{n^4} = \frac18 \times \frac{4\pi^4}{45} = \frac{\pi^4}{90}.$$`,
    [r`La formule de Parseval est écrite avec les bons coefficients`, C.nom]),
  q(5, r`Inégalité de Wirtinger. Soit $g : \mathbb R \to \mathbb R$ de classe $\mathcal C^1$, $2\pi$-périodique, telle que $\displaystyle\int_{-\pi}^\pi g = 0$. Montrer que $\displaystyle\int_{-\pi}^\pi g^2 \le \int_{-\pi}^\pi g'^2$.`,
    [r`Exprime les coefficients $c_n(g')$ à l'aide de $c_n(g)$.`, r`Applique Parseval à $g$ **et** à $g'$. Que vaut $c_0(g)$ ?`],
    r`Notons $c_n(h) = \displaystyle\frac1{2\pi}\int_{-\pi}^\pi h(x)e^{-inx}\,\mathrm dx$. Comme $g$ est de classe $\mathcal C^1$, on peut intégrer par parties : pour tout $n \in \mathbb Z$,
$$c_n(g') = \frac1{2\pi}\Big[g(x)e^{-inx}\Big]_{-\pi}^\pi + \frac{in}{2\pi}\int_{-\pi}^\pi g(x)e^{-inx}\,\mathrm dx = in\,c_n(g).$$
Le crochet est nul, car $x \mapsto g(x)e^{-inx}$ est $2\pi$-périodique. De plus $c_0(g) = 0$, car l'intégrale de $g$ est nulle par hypothèse.

Les fonctions $g$ et $g'$ sont continues et $2\pi$-périodiques. On peut donc appliquer la formule de Parseval aux deux :
$$\frac1{2\pi}\int_{-\pi}^\pi g'^2 = \sum_{n \in \mathbb Z}n^2|c_n(g)|^2 \ge \sum_{n \neq 0}|c_n(g)|^2 = \frac1{2\pi}\int_{-\pi}^\pi g^2,$$
car $n^2 \ge 1$ pour $n \neq 0$ et $c_0(g) = 0$.`,
    [r`La relation $c_n(g') = in\,c_n(g)$ est démontrée`, r`L'hypothèse d'intégrale nulle est utilisée explicitement`, C.nom]),
  q(3, r`Dans quels cas y a-t-il égalité ?`,
    [r`Il faut $(n^2 - 1)|c_n(g)|^2 = 0$ pour tout $n \neq 0$.`],
    r`La différence des deux membres est, à un facteur $2\pi$ près, $\displaystyle\sum_{n \neq 0}(n^2 - 1)|c_n(g)|^2$, qui est une somme de termes positifs. Elle est nulle si et seulement si tous ses termes le sont, c'est-à-dire si $c_n(g) = 0$ pour tout $|n| \ge 2$. Supposons que ce soit le cas. Comme $g$ est continue et de classe $\mathcal C^1$, elle est la somme de sa série de Fourier. Comme $c_0(g) = 0$, on a $g(x) = c_1e^{ix} + c_{-1}e^{-ix}$, en notant $c_n = c_n(g)$. Or $g$ est à valeurs réelles, donc $c_{-1} = \overline{c_1}$, et $g(x) = \alpha\cos x + \beta\sin x$ avec $\alpha = 2\,\mathrm{Re}\,c_1$ et $\beta = -2\,\mathrm{Im}\,c_1$, qui sont réels.

Réciproquement, soient $\alpha, \beta \in \mathbb R$ et $g(x) = \alpha\cos x + \beta\sin x$. Cette fonction est de classe $\mathcal C^1$, $2\pi$-périodique et d'intégrale nulle sur $[-\pi, \pi]$. Elle donne l'égalité, car $\displaystyle\int_{-\pi}^\pi g^2 = \int_{-\pi}^\pi g'^2 = \pi(\alpha^2 + \beta^2)$.`,
    [r`On utilise que $g$ est égale à la somme de sa série de Fourier`, C.recip])],
  r`Tu as utilisé Fourier de trois façons : en prenant la **valeur en un point** pour calculer $\sum\frac1{n^2}$, avec la formule de **Parseval** pour $\sum\frac1{n^4}$, et en **comparant les coefficients** de $g$ et de $g'$ pour prouver une inégalité.`),

probleme('collectionneur', 2, 45, ['probabilites', 'series'], r`Le collectionneur de vignettes`, r`Loi géométrique, espérance, variance, Tchebychev`,
  r`Une collection compte $n \ge 1$ vignettes. À chaque achat, on obtient une vignette au hasard, uniformément parmi les $n$, indépendamment des achats précédents. On note $T_n$ le nombre d'achats nécessaires pour avoir la collection complète. On note $H_n = \displaystyle\sum_{k=1}^n\frac1k$.

Pour $1 \le k \le n$, soit $X_k$ le nombre d'achats effectués entre l'obtention de la $(k-1)$-ième vignette différente (non compris) et celle de la $k$-ième (compris). On admet que les $X_k$ sont indépendantes.`, [
  q(3, r`Justifier que $T_n = X_1 + \dots + X_n$ et que $X_k$ suit une loi géométrique de paramètre $p_k = \dfrac{n - k + 1}n$.`,
    [r`Quand on possède $k - 1$ vignettes différentes, quelle est la probabilité d'en obtenir une nouvelle ?`],
    r`On découpe les achats en $n$ phases : la phase $k$ se termine quand on obtient la $k$-ième vignette **nouvelle**, et elle compte $X_k$ achats. La collection est complète à la fin de la phase $n$, donc $T_n = X_1 + \dots + X_n$.

Pendant la phase $k$, on possède déjà $k - 1$ vignettes différentes. Chaque achat est un succès (vignette nouvelle) avec probabilité $\dfrac{n - (k - 1)}n = p_k$, indépendamment des autres. $X_k$ est le rang du premier succès dans une suite d'épreuves de Bernoulli indépendantes de même paramètre $p_k$ : elle suit donc la loi géométrique de paramètre $p_k$. Pour $k = 1$, on trouve $p_1 = 1$ et $X_1 = 1$, ce qui est normal : la première vignette est toujours nouvelle.`,
    [r`« Rang du premier succès dans des épreuves **indépendantes** de même paramètre »`, r`La valeur de $p_k$ est justifiée`]),
  q(4, r`Soit $X$ de loi géométrique de paramètre $p \in \,]0, 1]$. Redémontrer que $\mathbb E(X) = \dfrac1p$. On admet que $\mathbb V(X) = \dfrac{1 - p}{p^2}$.`,
    [r`Dérive $\displaystyle\sum_{k \ge 0}x^k = \frac1{1 - x}$ sur $]-1, 1[$.`],
    r`Si $p = 1$, alors $X = 1$ presque sûrement, donc $\mathbb E(X) = 1 = \frac1p$. Sinon, posons $x = 1 - p \in \,]0, 1[$. On a $\mathbb P(X = k) = px^{k-1}$ pour $k \ge 1$.

La série entière $\displaystyle\sum_{k \ge 0}x^k = \frac1{1 - x}$ a pour rayon de convergence $1$, donc elle se dérive terme à terme sur $]-1, 1[$ : $\displaystyle\sum_{k \ge 1}kx^{k-1} = \frac1{(1 - x)^2}$. Ainsi la série $\sum k\,\mathbb P(X = k)$, à termes positifs, converge. Donc $X$ admet une espérance et
$$\mathbb E(X) = p\sum_{k=1}^{+\infty}kx^{k-1} = \frac p{(1 - x)^2} = \frac1p.$$`,
    [r`La dérivation terme à terme est justifiée par le rayon de convergence`, r`L'existence de l'espérance est mentionnée`]),
  q(3, r`Montrer que $\mathbb E(T_n) = nH_n$ et que $\mathbb E(T_n) \sim n\ln n$. Combien de lancers d'un dé équilibré faut-il en moyenne pour voir les six faces ?`,
    [r`Utilise la linéarité de l'espérance, puis le changement d'indice $j = n - k + 1$.`],
    r`Chaque $X_k$ admet une espérance d'après la question 2. Par **linéarité** de l'espérance, $\mathbb E(T_n) = \displaystyle\sum_{k=1}^n\frac1{p_k} = \sum_{k=1}^n\frac n{n - k + 1} = n\sum_{j=1}^n\frac1j = nH_n$, avec $j = n - k + 1$.

La fonction $t \mapsto \frac1t$ est décroissante sur $[1, +\infty[$. En la comparant à son intégrale sur chaque $[k, k + 1]$, on obtient $\ln(n + 1) \le H_n \le 1 + \ln n$, donc $H_n \sim \ln n$ et $\mathbb E(T_n) \sim n\ln n$.

Pour le dé, les six faces jouent le rôle de $n = 6$ vignettes. Il faut en moyenne $6H_6 = 6\left(1 + \frac12 + \frac13 + \frac14 + \frac15 + \frac16\right) = 14{,}7$ lancers.`,
    [r`La linéarité est citée, et l'indépendance n'est pas invoquée à tort`, r`L'équivalent de $H_n$ est justifié`]),
  q(3, r`Montrer que $\mathbb V(T_n) \le \dfrac{\pi^2}6n^2$.`,
    [r`Les variances s'ajoutent : quelle hypothèse le permet ?`, r`$\dfrac{1 - p}{p^2} \le \dfrac1{p^2}$.`],
    r`Les $X_k$ admettent une variance et sont **indépendantes**, donc leurs variances s'ajoutent : $\mathbb V(T_n) = \displaystyle\sum_{k=1}^n\mathbb V(X_k) = \sum_{k=1}^n\frac{1 - p_k}{p_k^2} \le \sum_{k=1}^n\frac1{p_k^2}$. Avec $j = n - k + 1$ :
$$\mathbb V(T_n) \le \sum_{j=1}^n\frac{n^2}{j^2} \le n^2\sum_{j=1}^{+\infty}\frac1{j^2} = \frac{\pi^2}6n^2.$$`,
    [r`L'indépendance est invoquée pour sommer les variances`, C.concl]),
  q(4, r`Montrer que pour tout $\varepsilon > 0$, $\mathbb P\left(\left|\dfrac{T_n}{nH_n} - 1\right| \ge \varepsilon\right) \to 0$ quand $n \to +\infty$. Interpréter.`,
    [r`L'inégalité de Bienaymé-Tchebychev s'écrit $\mathbb P(|T_n - \mathbb E(T_n)| \ge a) \le \frac{\mathbb V(T_n)}{a^2}$. Quelle valeur de $a$ faut-il choisir ?`],
    r`Soit $\varepsilon > 0$. Comme $\mathbb E(T_n) = nH_n > 0$, l'événement s'écrit aussi $|T_n - \mathbb E(T_n)| \ge \varepsilon nH_n$. La variable $T_n$ admet une variance, majorée à la question 4. L'inégalité de Bienaymé-Tchebychev, avec $a = \varepsilon nH_n$, donne
$$\mathbb P\left(\left|\frac{T_n}{nH_n} - 1\right| \ge \varepsilon\right) \le \frac{\mathbb V(T_n)}{\varepsilon^2n^2H_n^2} \le \frac{\pi^2}{6\varepsilon^2H_n^2}.$$
Comme $H_n \to +\infty$, le majorant tend vers $0$. Donc $\dfrac{T_n}{nH_n}$ converge en probabilité vers $1$ : pour une grande collection, le nombre d'achats est très probablement proche de sa moyenne $nH_n$, donc de l'ordre de $n\ln n$.`,
    [C.nom, r`L'événement est réécrit avant d'appliquer l'inégalité`, C.concl]),
  q(3, r`Montrer que pour tout $m \in \mathbb N$, $\mathbb P(T_n > m) \le n\left(1 - \dfrac1n\right)^m \le ne^{-m/n}$.`,
    [r`$T_n > m$ signifie qu'au moins une vignette manque après $m$ achats.`],
    r`Notons $A_i$ l'événement « la vignette $i$ n'est pas sortie lors des $m$ premiers achats ». Par indépendance des achats, $\mathbb P(A_i) = \left(1 - \frac1n\right)^m$. Or $\{T_n > m\} = \displaystyle\bigcup_{i=1}^nA_i$, donc par sous-additivité
$$\mathbb P(T_n > m) \le \sum_{i=1}^n\mathbb P(A_i) = n\left(1 - \frac1n\right)^m.$$
Enfin, par convexité de l'exponentielle, $1 - u \le e^{-u}$ pour tout réel $u$. Avec $u = \frac1n$, on a $0 \le 1 - \frac1n \le e^{-1/n}$. En élevant ces nombres positifs à la puissance $m$, on obtient $\left(1 - \frac1n\right)^m \le e^{-m/n}$, d'où la seconde inégalité.`,
    [r`Les événements $A_i$ sont définis`, r`On écrit $\le$ et non $=$ : les $A_i$ ne sont pas incompatibles`])],
  r`Découper un temps d'attente en phases **géométriques indépendantes** est un grand classique. L'espérance d'une somme n'a pas besoin d'indépendance, la variance si. Enfin, quand la variance est petite devant le carré de l'espérance, l'inégalité de Bienaymé-Tchebychev montre que la variable reste probablement proche de sa moyenne.`),

probleme('point-fixe', 2, 45, ['topologie', 'reels-suites'], r`Le théorème du point fixe`, r`Complétude, suites de Cauchy, compacité`,
  r`Soit $E$ un espace vectoriel normé **complet**, $F$ une partie fermée non vide de $E$, et $f : F \to F$ une application pour laquelle il existe $k \in [0, 1[$ tel que $\|f(x) - f(y)\| \le k\|x - y\|$ pour tous $x, y \in F$.`, [
  q(2, r`Montrer que $f$ a au plus un point fixe.`,
    [r`Prends deux points fixes $x$ et $y$, et majore $\|x - y\|$.`],
    r`Soient $x, y \in F$ deux points fixes. Alors $\|x - y\| = \|f(x) - f(y)\| \le k\|x - y\|$, donc $(1 - k)\|x - y\| \le 0$. Comme $1 - k > 0$, $\|x - y\| = 0$, soit $x = y$.`,
    [r`$k < 1$ est utilisé explicitement`, C.intro]),
  q(4, r`Soit $x_0 \in F$ et $x_{n+1} = f(x_n)$. Montrer que $(x_n)$ est une suite de Cauchy.`,
    [r`Montre d'abord que $\|x_{n+1} - x_n\| \le k^n\|x_1 - x_0\|$.`, r`Majore ensuite $\|x_{n+p} - x_n\|$ par l'inégalité triangulaire, en passant par tous les termes intermédiaires. Une somme géométrique apparaît.`],
    r`Comme $f(F) \subset F$, la suite est bien définie. Pour $n \ge 1$, $\|x_{n+1} - x_n\| = \|f(x_n) - f(x_{n-1})\| \le k\|x_n - x_{n-1}\|$. Par récurrence, on obtient $\|x_{n+1} - x_n\| \le k^n\|x_1 - x_0\|$ pour tout $n$. Pour $n, p \in \mathbb N$ :
$$\|x_{n+p} - x_n\| \le \sum_{j=n}^{n+p-1}\|x_{j+1} - x_j\| \le \|x_1 - x_0\|\sum_{j=n}^{+\infty}k^j = \frac{k^n}{1 - k}\|x_1 - x_0\|.$$
Ce majorant ne dépend pas de $p$ et tend vers $0$ quand $n \to +\infty$ : la suite est de Cauchy.`,
    [r`Le majorant est **indépendant de $p$**, et c'est dit`, r`On ne se contente pas de $\|x_{n+1} - x_n\| \to 0$`]),
  q(3, r`En déduire que $f$ a un unique point fixe $\ell$, que $x_n \to \ell$, et majorer $\|x_n - \ell\|$.`,
    [r`Où sert la complétude de $E$ ? Et le fait que $F$ est fermé ?`],
    r`$E$ est complet, donc $(x_n)$ converge vers un certain $\ell \in E$. $F$ est fermé et $x_n \in F$ pour tout $n$, donc $\ell \in F$. L'application $f$ est lipschitzienne, donc continue. En passant à la limite dans $x_{n+1} = f(x_n)$, on obtient $\ell = f(\ell)$. L'unicité vient de la question 1.

On fait enfin tendre $p$ vers $+\infty$ dans la majoration de la question 2, à $n$ fixé. Comme la norme est continue, on obtient $\|x_n - \ell\| \le \dfrac{k^n}{1 - k}\|x_1 - x_0\|$.`,
    [r`« $E$ complet » donne la limite, « $F$ fermé » la place dans $F$`, r`La continuité de $f$ est mentionnée`]),
  q(4, r`On remplace l'hypothèse par : $\|f(x) - f(y)\| < \|x - y\|$ pour tous $x \neq y$. Donner un exemple sur $F = \mathbb R$ sans point fixe. Montrer en revanche que si $F$ est **compact**, $f$ a un unique point fixe.`,
    [r`Pour l'exemple, essaie $f(x) = \sqrt{x^2 + 1}$.`, r`Sur un compact, considère le minimum de $x \mapsto \|x - f(x)\|$.`],
    r`**Exemple.** Soit $f(x) = \sqrt{x^2 + 1}$ sur $\mathbb R$. $|f'(x)| = \dfrac{|x|}{\sqrt{x^2 + 1}} < 1$, donc, par le théorème des accroissements finis appliqué à $f$ entre $x$ et $y$, $|f(x) - f(y)| < |x - y|$ pour $x \neq y$. Mais $f(x) > \sqrt{x^2} = |x| \ge x$ pour tout réel $x$ : il n'y a pas de point fixe.

**Cas compact.** L'hypothèse entraîne $\|f(x) - f(y)\| \le \|x - y\|$ pour tous $x, y \in F$, donc $f$ est continue. L'application $g : x \mapsto \|x - f(x)\|$ est alors continue sur le compact non vide $F$, donc elle atteint son minimum en un point $a$. Si $f(a) \neq a$, alors $g(f(a)) = \|f(a) - f(f(a))\| < \|a - f(a)\| = g(a)$, ce qui contredit la minimalité. Donc $f(a) = a$. S'il y avait deux points fixes distincts $x$ et $y$, on aurait $\|x - y\| < \|x - y\|$ : absurde.`,
    [r`Le contre-exemple est vérifié (inégalité stricte et absence de point fixe)`, r`« Continue sur un compact non vide, donc atteint son minimum »`]),
  q(4, r`Soit $A = (a_{ij}) \in M_p(\mathbb R)$ telle que $\displaystyle\max_i\sum_{j=1}^p|a_{ij}| < 1$, et $b \in \mathbb R^p$. Montrer que le système $x = Ax + b$ a une unique solution.`,
    [r`Quelle norme choisir sur $\mathbb R^p$ pour que $x \mapsto Ax + b$ soit contractante ?`],
    r`Munissons $\mathbb R^p$ de $\|x\|_\infty = \max|x_i|$ : c'est un espace de dimension finie, donc complet. Soit $k = \max_i\sum_j|a_{ij}| < 1$ et $f(x) = Ax + b$. Pour $x, y \in \mathbb R^p$ et tout $i$ :
$$\left|\sum_ja_{ij}(x_j - y_j)\right| \le \sum_j|a_{ij}|\,\|x - y\|_\infty \le k\|x - y\|_\infty.$$
Donc $\|f(x) - f(y)\|_\infty \le k\|x - y\|_\infty$. Le théorème du point fixe démontré à la question 3 s'applique avec $F = E = \mathbb R^p$, qui est fermé et non vide : $f$ a un unique point fixe. Or $x = Ax + b$ signifie exactement que $x$ est un point fixe de $f$, donc le système a une unique solution.`,
    [r`La norme est choisie et annoncée`, C.hyp]),
  q(3, r`Montrer qu'il existe une unique fonction continue $y : [0, 1] \to \mathbb R$ telle que $y(x) = 1 + \dfrac12\displaystyle\int_0^x y(t)\,\mathrm dt$ pour tout $x \in [0, 1]$. La déterminer.`,
    [r`Travaille dans $\mathcal C^0([0, 1])$ muni de $\|\cdot\|_\infty$.`, r`Pour la déterminer, dérive l'égalité.`],
    r`$E = \mathcal C^0([0, 1], \mathbb R)$ muni de $\|\cdot\|_\infty$ est complet. Pour $y \in E$, posons $\Phi(y)(x) = 1 + \frac12\displaystyle\int_0^x y(t)\,\mathrm dt$. La fonction $\Phi(y)$ est continue, et même dérivable, car $y$ est continue. Donc $\Phi$ envoie $E$ dans $E$. Pour $y, z \in E$ et $x \in [0, 1]$ :
$$|\Phi(y)(x) - \Phi(z)(x)| \le \frac12\int_0^x|y - z| \le \frac12\|y - z\|_\infty.$$
On a donc $\|\Phi(y) - \Phi(z)\|_\infty \le \frac12\|y - z\|_\infty$ : $\Phi$ est contractante de rapport $\frac12$. D'après la question 3, appliquée avec $F = E$, elle a un unique point fixe.

Ce point fixe $y$ vérifie $y(x) = 1 + \frac12\displaystyle\int_0^x y(t)\,\mathrm dt$ avec $y$ continue. Il est donc de classe $\mathcal C^1$. En dérivant, on trouve $y' = \frac12y$, et en prenant $x = 0$, $y(0) = 1$. Donc $y(x) = e^{x/2}$.`,
    [r`La complétude de $(\mathcal C^0([0, 1]), \|\cdot\|_\infty)$ est mentionnée`, r`$\Phi$ envoie bien $E$ dans $E$`])],
  r`Chaque hypothèse a son rôle. $F$ est **stable** par $f$ : la suite existe. $f$ est **contractante** : la suite est de Cauchy. $E$ est **complet** : elle converge. $F$ est **fermé** : la limite est dans $F$. Oublier l'une d'elles, c'est perdre le théorème.`),

probleme('dirichlet', 2, 90, ['integration'], r`L'intégrale de Dirichlet`, r`Intégrales à paramètre, domination, intégrale semi-convergente`,
  r`On veut calculer $I = \displaystyle\int_0^{+\infty}\frac{\sin t}t\,\mathrm dt$. Pour $x \ge 0$, on pose, quand cela a un sens, $F(x) = \displaystyle\int_0^{+\infty}e^{-xt}\,\frac{\sin t}t\,\mathrm dt$. On prolonge $t \mapsto \dfrac{\sin t}t$ par $1$ en $0$.`, [
  q(3, r`Montrer que l'intégrale $I$ est convergente.`,
    [r`Il n'y a pas de problème en $0$, car la fonction s'y prolonge par continuité. Pour $+\infty$, intègre par parties sur $[1, A]$.`],
    r`La fonction $t \mapsto \dfrac{\sin t}t$, prolongée par $1$ en $0$, est continue sur $[0, +\infty[$ : le seul problème est en $+\infty$. Soit $A \ge 1$. Les fonctions $t \mapsto \frac1t$ et $t \mapsto -\cos t$ sont de classe $\mathcal C^1$ sur $[1, A]$, donc une intégration par parties donne
$$\int_1^A\frac{\sin t}t\,\mathrm dt = \left[-\frac{\cos t}t\right]_1^A - \int_1^A\frac{\cos t}{t^2}\,\mathrm dt.$$
Quand $A \to +\infty$, le crochet $\cos1 - \frac{\cos A}A$ tend vers $\cos1$. De plus $\left|\dfrac{\cos t}{t^2}\right| \le \dfrac1{t^2}$, et $t \mapsto \frac1{t^2}$ est intégrable sur $[1, +\infty[$, donc la dernière intégrale a une limite finie. Ainsi $\displaystyle\int_1^A\frac{\sin t}t\,\mathrm dt$ a une limite finie, et l'intégrale $I$ converge.`,
    [r`La continuité en $0$ est mentionnée`, r`On travaille sur $[1, A]$ avant de passer à la limite`]),
  q(3, r`Montrer que $F$ est définie sur $[0, +\infty[$ et que $F(x) \to 0$ quand $x \to +\infty$.`,
    [r`$|\sin t| \le t$ pour $t \ge 0$.`],
    r`$F(0) = I$ existe d'après la question 1. Soit $x > 0$. La fonction $t \mapsto e^{-xt}\dfrac{\sin t}t$, prolongée en $0$, est continue sur $[0, +\infty[$. Pour $t > 0$, l'inégalité $|\sin t| \le t$ donne $\left|e^{-xt}\dfrac{\sin t}t\right| \le e^{-xt}$, et $t \mapsto e^{-xt}$ est intégrable sur $[0, +\infty[$ car $x > 0$. Donc $F(x)$ existe et
$$|F(x)| \le \int_0^{+\infty}e^{-xt}\,\mathrm dt = \frac1x \underset{x \to +\infty}\longrightarrow 0.$$`,
    [r`Le cas $x = 0$ est traité à part`, r`La majoration est explicite`]),
  q(4, r`Montrer que $F$ est de classe $\mathcal C^1$ sur $]0, +\infty[$ et exprimer $F'(x)$ sous forme d'une intégrale.`,
    [r`Utilise le théorème de dérivation sous le signe intégrale. Attention : la domination est impossible sur $]0, +\infty[$ tout entier.`, r`Fixe $a > 0$ et travaille sur $[a, +\infty[$.`],
    r`Posons $h(x, t) = e^{-xt}\dfrac{\sin t}t$, avec $h(x, 0) = 1$. Soit $a > 0$. On se place sur $[a, +\infty[$ et on vérifie les hypothèses du théorème de dérivation sous le signe intégrale.
- Pour tout $x \ge a$, $t \mapsto h(x, t)$ est continue et intégrable sur $[0, +\infty[$ (question 2).
- $h$ admet une dérivée partielle $\dfrac{\partial h}{\partial x}(x, t) = -e^{-xt}\sin t$, continue par rapport à chacune des deux variables.
- **Domination.** Pour $x \ge a$ et $t \ge 0$, on a $\left|\dfrac{\partial h}{\partial x}(x, t)\right| \le e^{-xt} \le e^{-at}$, car $|\sin t| \le 1$. La fonction $t \mapsto e^{-at}$ ne dépend pas de $x$ et elle est intégrable sur $[0, +\infty[$, car $a > 0$.

D'après ce théorème, $F$ est de classe $\mathcal C^1$ sur $[a, +\infty[$ pour tout $a > 0$, donc sur $]0, +\infty[$, et $F'(x) = -\displaystyle\int_0^{+\infty}e^{-xt}\sin t\,\mathrm dt$.`,
    [r`On se place sur $[a, +\infty[$ avec $a > 0$`, C.dom, C.nom]),
  q(3, r`Calculer $F'(x)$ pour $x > 0$, et en déduire que $F(x) = \dfrac\pi2 - \arctan x$ pour $x > 0$.`,
    [r`$\sin t = \mathrm{Im}(e^{it})$.`, r`La constante d'intégration se trouve avec la limite en $+\infty$.`],
    r`Soit $x > 0$. On écrit $e^{-xt}\sin t = \mathrm{Im}\left(e^{-(x - i)t}\right)$. Une primitive de $t \mapsto e^{-(x - i)t}$ est $t \mapsto -\dfrac{e^{-(x - i)t}}{x - i}$, qui tend vers $0$ en $+\infty$, car son module est $\dfrac{e^{-xt}}{|x - i|}$ et $x > 0$. Donc $\displaystyle\int_0^{+\infty}e^{-(x - i)t}\,\mathrm dt = \frac1{x - i} = \frac{x + i}{x^2 + 1}$. En prenant la partie imaginaire, on obtient $F'(x) = -\dfrac1{1 + x^2}$.

Il existe donc une constante $C$ telle que $F(x) = C - \arctan x$ sur l'**intervalle** $]0, +\infty[$. Quand $x \to +\infty$, $F(x) \to 0$ et $\arctan x \to \frac\pi2$, donc $C = \frac\pi2$.`,
    [r`La constante est déterminée par la limite en $+\infty$`, r`Le calcul de l'intégrale complexe est justifié ($x > 0$)`]),
  q(4, r`On veut montrer que $F$ est continue en $0$. Pour $t \ge 0$, soit $S(t) = \displaystyle\int_t^{+\infty}\frac{\sin u}u\,\mathrm du$. Montrer que pour $x > 0$ : $F(x) = I - x\displaystyle\int_0^{+\infty}e^{-xt}S(t)\,\mathrm dt$, puis conclure.`,
    [r`$S$ est de classe $\mathcal C^1$, $S'(t) = -\frac{\sin t}t$, et $S$ est bornée. Intègre par parties.`, r`Change de variable $v = xt$, puis applique la convergence dominée.`],
    r`On a $S(t) = I - \displaystyle\int_0^t\frac{\sin u}u\,\mathrm du$, et la fonction intégrée est continue. Donc $S$ est de classe $\mathcal C^1$, avec $S'(t) = -\dfrac{\sin t}t$, $S(0) = I$ et $S(t) \to 0$ en $+\infty$. Comme $S$ est continue sur $[0, +\infty[$ et a une limite finie en $+\infty$, elle est bornée : il existe $M$ tel que $|S| \le M$.

Soit $x > 0$. On intègre par parties sur $[0, A]$, puis on fait tendre $A$ vers $+\infty$. Le crochet a une limite, car $|e^{-xA}S(A)| \le Me^{-xA} \to 0$. La fonction $t \mapsto e^{-xt}S(t)$ est intégrable, car elle est majorée en valeur absolue par $Me^{-xt}$. Donc
$$F(x) = \Big[-e^{-xt}S(t)\Big]_0^{+\infty} - x\int_0^{+\infty}e^{-xt}S(t)\,\mathrm dt = I - x\int_0^{+\infty}e^{-xt}S(t)\,\mathrm dt.$$
Le changement de variable $v = xt$ donne $x\displaystyle\int_0^{+\infty}e^{-xt}S(t)\,\mathrm dt = \int_0^{+\infty}e^{-v}S\left(\frac vx\right)\mathrm dv$. Montrons que cette intégrale tend vers $0$ quand $x \to 0^+$, en appliquant le théorème de convergence dominée, dans sa version où le paramètre $x$ est réel.
- **Convergence simple.** Pour chaque $v > 0$ fixé, $\frac vx \to +\infty$ quand $x \to 0^+$, donc $e^{-v}S\left(\frac vx\right) \to 0$.
- **Domination.** On a $\left|e^{-v}S\left(\frac vx\right)\right| \le Me^{-v}$. Cette fonction de $v$ ne dépend pas de $x$ et elle est intégrable sur $]0, +\infty[$.

L'intégrale tend donc vers $0$, et $F(x) \to I = F(0)$ quand $x \to 0^+$ : $F$ est continue en $0$.`,
    [r`On justifie que $S$ est bornée`, C.dom]),
  q(3, r`En déduire la valeur de $I$, puis celle de $\displaystyle\int_0^{+\infty}\left(\frac{\sin t}t\right)^2\mathrm dt$.`,
    [r`Fais tendre $x$ vers $0$ dans la question 4.`, r`Pour la seconde, intègre par parties en dérivant $\sin^2t$.`],
    r`$F$ est continue en $0$ d'après la question 5, et $F(x) = \frac\pi2 - \arctan x$ pour $x > 0$ d'après la question 4. Donc $I = F(0) = \displaystyle\lim_{x \to 0^+}\left(\frac\pi2 - \arctan x\right) = \frac\pi2$.

La seconde intégrale converge, car la fonction intégrée se prolonge par continuité en $0$, est positive et est majorée par $\frac1{t^2}$ sur $[1, +\infty[$. Soit $0 < \varepsilon < A$. On intègre par parties sur $[\varepsilon, A]$, en dérivant $\sin^2t$ et en prenant $-\frac1t$ comme primitive de $\frac1{t^2}$. Le crochet est $\left[-\frac{\sin^2t}t\right]_\varepsilon^A$. Il tend vers $0$, car $\frac{\sin^2A}A \to 0$ quand $A \to +\infty$ et $\frac{\sin^2\varepsilon}\varepsilon \sim \varepsilon \to 0$ quand $\varepsilon \to 0$. À la limite, on obtient
$$\int_0^{+\infty}\frac{\sin^2t}{t^2}\,\mathrm dt = \int_0^{+\infty}\frac{2\sin t\cos t}t\,\mathrm dt = \int_0^{+\infty}\frac{\sin 2t}t\,\mathrm dt = \int_0^{+\infty}\frac{\sin u}u\,\mathrm du = \frac\pi2.$$
On a utilisé $2\sin t\cos t = \sin 2t$, puis le changement de variable $u = 2t$.`,
    [r`Le crochet est étudié aux deux bornes`, C.concl])],
  r`Une intégrale à paramètre s'étudie toujours dans le même ordre : montrer qu'elle est définie, la dériver sous le signe intégrale **sur chaque $[a, +\infty[$**, reconnaître une primitive, puis trouver la constante grâce à une limite. Le passage en $0$ demande un travail à part, car la domination y échoue : l'intégrale de $\frac{\sin t}t$ converge, mais celle de $\left|\frac{\sin t}t\right|$ diverge.`),

probleme('zeta', 2, 90, ['suites-series-fonctions', 'series'], r`La fonction zêta sur $]1, +\infty[$`, r`Convergence normale, dérivation terme à terme, équivalent`,
  r`Pour $x$ réel, on pose, quand la série converge, $\zeta(x) = \displaystyle\sum_{n=1}^{+\infty}\frac1{n^x}$.`, [
  q(2, r`Déterminer l'ensemble de définition de $\zeta$.`,
    [r`À $x$ fixé, quel nom porte cette série ?`],
    r`Pour $x$ fixé, $\sum\dfrac1{n^x}$ est une série de Riemann : elle converge si et seulement si $x > 1$. L'ensemble de définition est $]1, +\infty[$.`,
    [r`Le nom « série de Riemann » est écrit`, r`La borne $1$ est exclue`]),
  q(4, r`Montrer que $\zeta$ est continue sur $]1, +\infty[$. La convergence de la série est-elle uniforme sur $]1, +\infty[$ ?`,
    [r`Montre que la série converge normalement sur $[a, +\infty[$, pour tout $a > 1$.`, r`Si la convergence était uniforme sur $]1, +\infty[$, que dirait le théorème de la double limite quand $x \to 1^+$ ?`],
    r`Soit $a > 1$. Pour tout $x \ge a$ et $n \ge 1$, $0 \le \dfrac1{n^x} \le \dfrac1{n^a}$. Ce majorant ne dépend pas de $x$, et la série $\sum\frac1{n^a}$ converge car $a > 1$. La série converge donc normalement, donc uniformément, sur $[a, +\infty[$. Chaque fonction $x \mapsto n^{-x}$ est continue, donc $\zeta$ est continue sur $[a, +\infty[$. C'est vrai pour tout $a > 1$, donc $\zeta$ est continue sur $]1, +\infty[$.

**Non**, la convergence n'est pas uniforme sur $]1, +\infty[$. Sinon, comme chaque terme $\frac1{n^x}$ a pour limite $\frac1n$ quand $x \to 1^+$, le théorème de la double limite entraînerait la convergence de $\sum\frac1n$, ce qui est faux.`,
    [r`La convergence normale est établie sur $[a, +\infty[$, pas sur $]1, +\infty[$`, r`La continuité de chaque terme est mentionnée`, r`La non-uniformité est prouvée`]),
  q(4, r`Montrer que $\zeta$ est de classe $\mathcal C^1$ sur $]1, +\infty[$, exprimer $\zeta'$ et donner le sens de variation de $\zeta$.`,
    [r`$\dfrac{\mathrm d}{\mathrm dx}n^{-x} = -\ln(n)\,n^{-x}$.`, r`Pour la convergence de $\sum\frac{\ln n}{n^a}$, compare à $\frac1{n^b}$ avec $1 < b < a$.`],
    r`Soit $a > 1$. Posons $f_n(x) = n^{-x}$ : elle est de classe $\mathcal C^1$, et $f_n'(x) = -\ln(n)\,n^{-x}$.
- La série $\sum f_n$ converge simplement sur $[a, +\infty[$, d'après la question 1.
- Pour $x \ge a$, $|f_n'(x)| \le \dfrac{\ln n}{n^a}$, qui ne dépend pas de $x$. Soit $b$ tel que $1 < b < a$. Comme $\dfrac{\ln n}{n^{a-b}} \to 0$, on a $\dfrac{\ln n}{n^a} = o\left(\dfrac1{n^b}\right)$, donc $\sum\dfrac{\ln n}{n^a}$ converge. La série $\sum f_n'$ converge donc normalement sur $[a, +\infty[$.

Par le théorème de dérivation terme à terme, $\zeta$ est de classe $\mathcal C^1$ sur $[a, +\infty[$ pour tout $a > 1$, donc sur $]1, +\infty[$, et $\zeta'(x) = -\displaystyle\sum_{n=2}^{+\infty}\frac{\ln n}{n^x}$. Tous les termes de cette somme sont strictement positifs, donc $\zeta'(x) < 0$ et la fonction $\zeta$ est strictement décroissante sur $]1, +\infty[$.`,
    [r`C'est la série des **dérivées** dont on montre la convergence normale`, C.hyp, C.concl]),
  q(3, r`Déterminer $\displaystyle\lim_{x \to +\infty}\zeta(x)$.`,
    [r`Chaque terme a une limite. Pour intervertir, il faut une convergence uniforme au voisinage de $+\infty$.`],
    r`D'après la question 2, la série converge normalement, donc uniformément, sur $[2, +\infty[$. Quand $x \to +\infty$, le terme $\dfrac1{n^x}$ tend vers $1$ si $n = 1$ et vers $0$ si $n \ge 2$. Par le théorème de la double limite, $\zeta(x)$ tend vers la somme de ces limites, c'est-à-dire $1$.`,
    [C.nom, r`Le terme $n = 1$ est traité à part`]),
  q(3, r`Montrer que $\dfrac1{x - 1} \le \zeta(x) \le 1 + \dfrac1{x - 1}$ pour tout $x > 1$. En déduire un équivalent de $\zeta$ en $1^+$.`,
    [r`Compare la série à $\displaystyle\int_1^{+\infty}\frac{\mathrm dt}{t^x}$.`],
    r`Soit $x > 1$. La fonction $t \mapsto t^{-x}$ est continue, positive et **décroissante** sur $[1, +\infty[$. En l'encadrant sur chaque intervalle entre deux entiers consécutifs, on obtient $\displaystyle\int_n^{n+1}\frac{\mathrm dt}{t^x} \le \frac1{n^x}$ pour $n \ge 1$, et $\dfrac1{n^x} \le \displaystyle\int_{n-1}^n\frac{\mathrm dt}{t^x}$ pour $n \ge 2$. On somme la première inégalité sur $n \ge 1$. On somme la seconde sur $n \ge 2$, puis on ajoute le terme $n = 1$, qui vaut $1$ :
$$\int_1^{+\infty}\frac{\mathrm dt}{t^x} \le \zeta(x) \le 1 + \int_1^{+\infty}\frac{\mathrm dt}{t^x}, \qquad \int_1^{+\infty}\frac{\mathrm dt}{t^x} = \frac1{x - 1}.$$
En multipliant par $x - 1 > 0$ : $1 \le (x - 1)\zeta(x) \le x$. Donc $(x - 1)\zeta(x) \to 1$ quand $x \to 1^+$, soit $\zeta(x) \sim \dfrac1{x - 1}$.`,
    [r`La décroissance est invoquée`, r`Le terme $n = 1$ est isolé dans la majoration`]),
  q(4, r`Pour $x > 0$, soit $\eta(x) = \displaystyle\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}{n^x}$. Montrer que $\eta$ est définie et continue sur $]0, +\infty[$, que $\eta(x) = (1 - 2^{1-x})\zeta(x)$ pour $x > 1$, et en déduire $\displaystyle\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}n$.`,
    [r`Le critère des séries alternées majore le reste par la valeur absolue du premier terme négligé.`, r`$\zeta(x) - \eta(x)$ ne garde que les termes pairs.`],
    r`Soit $x > 0$. La suite $\left(\frac1{n^x}\right)$ est positive, décroissante et tend vers $0$. D'après le critère des séries alternées, la série converge, donc $\eta(x)$ est définie, et son reste vérifie $|R_N(x)| \le \dfrac1{(N + 1)^x}$. Soit $a > 0$. Pour $x \ge a$, $|R_N(x)| \le \dfrac1{(N + 1)^a}$, indépendant de $x$ et de limite nulle. La convergence est donc uniforme sur $[a, +\infty[$. Comme chaque terme est une fonction continue de $x$, $\eta$ est continue sur $[a, +\infty[$ pour tout $a > 0$, donc sur $]0, +\infty[$.

Pour $x > 1$, les deux séries convergent absolument, donc on peut les soustraire et regrouper les termes. Les termes d'indice impair s'annulent et ceux d'indice pair doublent : $\zeta(x) - \eta(x) = 2\displaystyle\sum_{k=1}^{+\infty}\frac1{(2k)^x} = 2^{1-x}\zeta(x)$. Donc $\eta(x) = (1 - 2^{1-x})\zeta(x)$.

Quand $x \to 1^+$, on a $1 - 2^{1-x} = 1 - e^{-(x-1)\ln2} \sim (x - 1)\ln2$. D'après la question 5, $\zeta(x) \sim \dfrac1{x - 1}$. Donc $\eta(x) \to \ln2$. Comme $\eta$ est continue en $1$, $\displaystyle\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}n = \eta(1) = \ln2$.`,
    [r`L'uniformité vient de la majoration du reste, pas d'une convergence normale`, r`La continuité de $\eta$ en $1$ est utilisée`, C.hyp])],
  r`Pour étudier une fonction définie par une série :
- pour la continuité, on prouve la convergence normale **sur chaque segment ou demi-droite fermée**, pas sur l'ouvert entier ;
- pour dériver, on étudie la série des **dérivées** ;
- pour trouver un équivalent, on compare la série à une **intégrale** ;
- si la série est alternée, on majore son **reste**.`),
];
