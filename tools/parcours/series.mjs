import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`Une série, c'est une somme infinie prise au sérieux : on regarde si les sommes partielles ont une limite. Les séries servent partout en seconde épreuve : fonctions, Fourier, probabilités. L'essentiel tient en trois niveaux : comparer, gérer les signes, et estimer.`,

  niveau(r`Séries à termes positifs`,
    r`Décider si une série à termes positifs converge, avec un équivalent et les séries de référence.`,
    etape(r`Sommes partielles et convergence`, [
      p(r`On ne peut pas additionner une infinité de nombres d'un coup. On additionne les $n$ premiers, puis on regarde où l'on va.`),
      def(r`Série convergente`, r`Soit $(u_n)$ une suite réelle ou complexe. Les **sommes partielles** sont $S_n = \displaystyle\sum_{k=0}^nu_k$. La série $\sum u_n$ **converge** si la suite $(S_n)$ a une limite finie $S$, appelée somme. Le **reste** est alors $R_n = S - S_n = \displaystyle\sum_{k=n+1}^{+\infty}u_k$, et $R_n \to 0$.`),
      thm(r`Condition nécessaire`, r`Si $\sum u_n$ converge, alors $u_n \to 0$, car $u_n = S_n - S_{n-1}$. Si $u_n \not\to 0$, la série **diverge grossièrement**.`),
      att(r`La réciproque est fausse : $\frac1n \to 0$, mais $\sum\frac1n$ diverge. C'est l'erreur la plus classique du chapitre.`),
      ex(r`- **Géométrique** : $\sum q^n$ converge si et seulement si $|q| < 1$, et $\displaystyle\sum_{n=0}^{+\infty}q^n = \frac1{1 - q}$.
- **Télescopique** : $\dfrac1{n(n + 1)} = \dfrac1n - \dfrac1{n + 1}$, donc $\displaystyle\sum_{n=1}^N\frac1{n(n+1)} = 1 - \frac1{N + 1} \to 1$.`),
    ], [
      vf(r`Si $u_n \to 0$, alors $\sum u_n$ converge.`, false, r`La série $\sum\frac1n$ diverge, alors que $\frac1n \to 0$. La condition $u_n \to 0$ est nécessaire, mais elle n'est pas suffisante.`),
      qcm(r`$\displaystyle\sum_{n=1}^{+\infty}\frac1{2^n}$ vaut :`, [r`$1$`, r`$2$`, r`$\frac12$`, r`$+\infty$`], r`La somme à partir de $n = 0$ vaut $\frac1{1 - 1/2} = 2$ ; on retire le terme $n = 0$, qui vaut $1$.`),
      vf(r`La suite $(u_n)$ converge si et seulement si la série $\sum(u_{n+1} - u_n)$ converge.`, true, r`Les sommes partielles sont $\sum_{k=0}^{n-1}(u_{k+1} - u_k) = u_n - u_0$, par télescopage.`),
    ]),
    etape(r`Comparer`, [
      p(r`Si tous les termes sont positifs, les sommes partielles augmentent. Il n'y a donc que deux possibilités : elles restent bornées et la série converge, ou elles tendent vers $+\infty$. Il suffit de comparer.`),
      thm(r`Comparaison`, r`Soient $u_n \ge 0$ et $v_n \ge 0$ à partir d'un certain rang.
- Si $u_n \le v_n$, ou $u_n = O(v_n)$, et si $\sum v_n$ converge, alors $\sum u_n$ converge.
- Si $u_n \sim v_n$, les deux séries sont **de même nature**.`),
      thm(r`Séries de Riemann`, r`$\displaystyle\sum\frac1{n^\alpha}$ converge si et seulement si $\alpha > 1$.`),
      met(r`Le plan d'attaque`, r`1. Vérifie que $u_n \to 0$ ; sinon, la série diverge grossièrement. 2. Vérifie que les termes sont de signe constant à partir d'un certain rang. 3. Cherche un équivalent simple $u_n \sim \dfrac C{n^\alpha}$ avec $C \neq 0$, et conclus avec les séries de Riemann. 4. S'il n'y a pas d'équivalent de cette forme, à cause d'un $\ln n$ ou d'un $e^{-\sqrt n}$, essaie de montrer que $n^\alpha u_n \to 0$ pour un certain $\alpha > 1$. Alors $u_n = o\left(\frac1{n^\alpha}\right)$ et la série converge.`),
      ex(r`- $\sin\dfrac1{n^2} \sim \dfrac1{n^2}$, donc la série $\sum\sin\dfrac1{n^2}$ converge.
- $\ln\left(1 + \dfrac1n\right) \sim \dfrac1n$, donc la série $\sum\ln\left(1 + \dfrac1n\right)$ diverge.
- $n^{3/2} \times \dfrac{\ln n}{n^2} = \dfrac{\ln n}{\sqrt n} \to 0$, donc la série $\sum\dfrac{\ln n}{n^2}$ converge.`),
    ], [
      qcm(r`$\displaystyle\sum\frac{n + 1}{n^3 + 2}$ :`, [r`converge`, r`diverge grossièrement`, r`diverge, sans divergence grossière`, r`a une nature qu'on ne peut pas déterminer`], r`$\dfrac{n + 1}{n^3 + 2} \sim \dfrac1{n^2}$ et les termes sont positifs : la série est de même nature que $\sum\frac1{n^2}$, qui converge.`),
      vf(r`$\displaystyle\sum\left(1 - \cos\frac1n\right)$ converge.`, true, r`$1 - \cos x \sim \dfrac{x^2}2$ en $0$, donc le terme général est équivalent à $\dfrac1{2n^2}$. Il est positif, et on conclut avec les séries de Riemann.`),
      vf(r`$\displaystyle\sum\frac1{n^{1 + 1/n}}$ converge, car l'exposant est strictement plus grand que $1$.`, false, r`L'exposant dépend de $n$ : ce n'est pas une série de Riemann. Comme $n^{1/n} = e^{\frac{\ln n}n} \to 1$, le terme général est équivalent à $\frac1n$ : la série diverge.`),
    ]),
    etape(r`La règle de d'Alembert`, [
      thm(r`Règle de d'Alembert`, r`Soit $u_n > 0$ tel que $\dfrac{u_{n+1}}{u_n} \to \ell \in [0, +\infty]$.
- Si $\ell < 1$, $\sum u_n$ converge.
- Si $\ell > 1$, $\sum u_n$ diverge grossièrement.
- Si $\ell = 1$, **on ne peut rien dire**.`),
      met(r`Quand l'utiliser`, r`On l'utilise quand le terme contient des factorielles ou des puissances $a^n$, qui se simplifient dans le quotient. Pour une fraction rationnelle en $n$, le quotient tend toujours vers $1$ : la règle est alors inutile.`),
      ex(r`Soit $u_n = \dfrac{2^n}{n!}$. On a $\dfrac{u_{n+1}}{u_n} = \dfrac2{n + 1} \to 0$, donc la série converge (sa somme est $e^2$).`),
    ], [
      qcm(r`Pour $\displaystyle\sum\frac{n!}{n^n}$, le quotient $\frac{u_{n+1}}{u_n}$ tend vers :`, [r`$\frac1e$, donc converge`, r`$e$, donc diverge`, r`$1$, donc on ne conclut pas`, r`$0$, donc converge`], r`Après simplification par $n!$ et par $n + 1$, on trouve $\dfrac{u_{n+1}}{u_n} = \left(\dfrac n{n + 1}\right)^n = \dfrac1{(1 + 1/n)^n}$, qui tend vers $\dfrac1e < 1$.`),
      vf(r`Si $\frac{u_{n+1}}{u_n} < 1$ pour tout $n$, avec $u_n > 0$, alors $\sum u_n$ converge.`, false, r`Pour $u_n = \frac1n$, le quotient $\frac n{n+1}$ est toujours strictement inférieur à $1$, mais tend vers $1$. C'est la **limite** qui doit être strictement inférieure à $1$.`),
      vf(r`La règle de d'Alembert permet de traiter $\sum\frac1{n^2}$.`, false, r`Le quotient tend vers $1$ : la règle ne dit rien. On utilise les séries de Riemann.`),
    ]),
  ),

  niveau(r`Séries de signe quelconque`,
    r`Utiliser la convergence absolue et le critère des séries alternées, et majorer un reste.`,
    etape(r`Convergence absolue`, [
      p(r`Quand les signes changent, la comparaison directe ne marche plus. Première idée : regarder ce qui se passe si l'on enlève les signes.`),
      thm(r`Convergence absolue`, r`Si $\sum|u_n|$ converge, alors $\sum u_n$ converge, et $\left|\displaystyle\sum_{n=0}^{+\infty}u_n\right| \le \sum_{n=0}^{+\infty}|u_n|$. C'est vrai aussi pour des termes complexes.`),
      att(r`La réciproque est fausse. $\displaystyle\sum\frac{(-1)^n}n$ converge, mais $\sum\frac1n$ diverge. On parle alors de série **semi-convergente**.`),
      ex(r`Pour $\displaystyle\sum\frac{\sin n}{n^2}$, on a $\left|\dfrac{\sin n}{n^2}\right| \le \dfrac1{n^2}$. La série converge donc absolument, et par conséquent elle converge.`),
    ], [
      vf(r`$\displaystyle\sum\frac{(-1)^n}{n^2}$ converge absolument.`, true, r`La série des valeurs absolues est $\sum\frac1{n^2}$, qui converge.`),
      vf(r`Si $\sum u_n$ converge, alors $\sum u_n^2$ converge.`, false, r`Pour $u_n = \dfrac{(-1)^n}{\sqrt n}$, la série $\sum u_n$ converge (série alternée), mais $u_n^2 = \frac1n$, dont la série diverge. L'énoncé est vrai si les termes sont positifs, car alors $u_n^2 \le u_n$ à partir d'un certain rang.`),
      vf(r`Si $\sum u_n$ converge absolument, alors $\sum u_n^2$ converge.`, true, r`Comme $u_n \to 0$, on a $|u_n| \le 1$, donc $u_n^2 \le |u_n|$, à partir d'un certain rang. On conclut par comparaison.`),
    ]),
    etape(r`Séries alternées`, [
      p(r`On avance d'un pas, on recule d'un pas plus petit, on avance d'un pas encore plus petit… On finit forcément par se stabiliser, entre deux sommes partielles consécutives.`),
      thm(r`Critère des séries alternées`, r`Si $(a_n)$ est **positive, décroissante et de limite nulle**, alors $\sum(-1)^na_n$ converge. De plus, le reste est du signe de son premier terme et $$|R_n| \le a_{n+1}.$$`),
      ex(r`$\displaystyle\sum_{n \ge 1}\frac{(-1)^{n-1}}n = \ln2$. Avec $100$ termes, l'erreur est inférieure à $\dfrac1{101}$.`),
      att(r`La décroissance est indispensable. Pour $u_n = \dfrac{(-1)^n}{\sqrt n + (-1)^n}$ ($n \ge 2$), on a $u_n \sim \dfrac{(-1)^n}{\sqrt n}$, terme général d'une série convergente, et pourtant $\sum u_n$ **diverge**. Les équivalents ne marchent pas quand le signe change !`),
      met(r`Quand le critère échoue : développer`, r`On met $\sqrt n$ en facteur au dénominateur, puis on développe $\frac1{1+x} = 1 - x + O(x^2)$ : $\dfrac{(-1)^n}{\sqrt n + (-1)^n} = \dfrac{(-1)^n}{\sqrt n} \times \dfrac1{1 + \frac{(-1)^n}{\sqrt n}} = \dfrac{(-1)^n}{\sqrt n} - \dfrac1n + O\left(\dfrac1{n^{3/2}}\right)$. Le premier terme donne une série convergente (critère des séries alternées), le deuxième une série divergente, le troisième une série absolument convergente. La série des $u_n$ **diverge** donc.`),
    ], [
      qcm(r`$\displaystyle\sum\frac{(-1)^n}{\sqrt n}$ est :`, [r`convergente, non absolument`, r`absolument convergente`, r`divergente`, r`grossièrement divergente`], r`$\frac1{\sqrt n}$ décroît vers $0$ : la série converge. Mais $\sum\frac1{\sqrt n}$ diverge : c'est une série de Riemann avec $\alpha = \frac12 \le 1$.`),
      vf(r`Si $u_n \sim v_n$ et si $\sum v_n$ converge, alors $\sum u_n$ converge.`, false, r`C'est vrai si les termes sont de signe constant, mais faux en général : l'encadré « Piège » ci-dessus donne un contre-exemple.`),
      qcm(r`Pour $S = \displaystyle\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}{n^2}$, quel est le plus petit nombre de termes pour lequel la majoration du reste garantit une erreur d'au plus $10^{-2}$ ?`, [r`$9$`, r`$99$`, r`$100$`, r`$3$`], r`$|R_n| \le \dfrac1{(n+1)^2} \le \dfrac1{100}$ dès que $n + 1 \ge 10$, donc à partir de $n = 9$.`),
    ]),
  ),

  niveau(r`Estimer : série-intégrale, sommes et restes`,
    r`Encadrer une somme par une intégrale, trouver un équivalent, et multiplier deux séries.`,
    etape(r`Comparaison série-intégrale`, [
      p(r`Une somme de $f(k)$ est une aire de rectangles. Si $f$ est monotone, cette aire s'encadre avec l'aire sous la courbe.`),
      labo('serie-integrale'),
      thm(r`Encadrement`, r`Soit $f$ continue, positive et **décroissante** sur $[1, +\infty[$. Pour $k \ge 2$ : $$\int_k^{k+1}f \le f(k) \le \int_{k-1}^kf.$$ Donc $\sum f(n)$ converge si et seulement si $f$ est intégrable sur $[1, +\infty[$.`),
      ex(r`Avec $f(t) = \frac1t$ : $\ln(n + 1) \le H_n \le 1 + \ln n$, donc $H_n \sim \ln n$. On peut même montrer que $H_n - \ln n$ converge vers une constante $\gamma \approx 0{,}577$.`),
    ], [
      qcm(r`Pour $\alpha \in \,]0, 1[$, $\displaystyle\sum_{k=1}^n\frac1{k^\alpha}$ est équivalent à :`, [r`$\dfrac{n^{1-\alpha}}{1 - \alpha}$`, r`$\dfrac1{n^\alpha}$`, r`$\ln n$`, r`$\dfrac{n^{1-\alpha}}\alpha$`], r`L'encadrement montre que la somme diffère d'au plus $1$ de $\displaystyle\int_1^n\frac{\mathrm dt}{t^\alpha} = \frac{n^{1-\alpha} - 1}{1 - \alpha}$. Cette intégrale tend vers $+\infty$, donc la somme lui est équivalente.`),
      vf(r`$\displaystyle\sum_{n \ge 2}\frac1{n\ln n}$ converge.`, false, r`La fonction $t \mapsto \frac1{t\ln t}$ est positive et décroissante sur $[2, +\infty[$, et $\displaystyle\int_2^x\frac{\mathrm dt}{t\ln t} = \ln(\ln x) - \ln(\ln2) \to +\infty$ : la série diverge comme l'intégrale.`),
      qcm(r`$\displaystyle\sum_{k=n+1}^{+\infty}\frac1{k^2}$ est équivalent à :`, [r`$\dfrac1n$`, r`$\dfrac1{n^2}$`, r`$\dfrac1{2n}$`, r`$\dfrac2n$`], r`En sommant l'encadrement, on trouve que le reste est compris entre $\displaystyle\int_{n+1}^{+\infty}\frac{\mathrm dt}{t^2} = \frac1{n+1}$ et $\displaystyle\int_n^{+\infty}\frac{\mathrm dt}{t^2} = \frac1n$. Le leurre $\frac1{n^2}$ confond le reste et son premier terme.`),
    ]),
    etape(r`Sommer des équivalents, multiplier des séries`, [
      thm(r`Sommation des relations de comparaison`, r`Soit $u_n \sim v_n$, avec $v_n \ge 0$.
- Si $\sum v_n$ **diverge**, les **sommes partielles** sont équivalentes.
- Si $\sum v_n$ **converge**, les **restes** sont équivalents.`),
      att(r`Si la série converge, les sommes partielles ne sont pas intéressantes : elles tendent vers des sommes en général différentes. Regarde la nature de la série avant de choisir entre sommes partielles et restes.`),
      thm(r`Produit de Cauchy`, r`Si $\sum a_n$ et $\sum b_n$ convergent **absolument**, alors $\sum c_n$, avec $c_n = \displaystyle\sum_{k=0}^na_kb_{n-k}$, converge absolument et $\displaystyle\sum_{n=0}^{+\infty}c_n = \left(\sum_{n=0}^{+\infty}a_n\right)\left(\sum_{n=0}^{+\infty}b_n\right)$.`),
      ex(r`$e^xe^y = e^{x+y}$ : le terme général du produit est $\displaystyle\sum_{k=0}^n\frac{x^k}{k!}\frac{y^{n-k}}{(n - k)!} = \frac{(x + y)^n}{n!}$, par la formule du binôme.`),
    ], [
      vf(r`Si $u_n \sim \frac1n$, alors $\displaystyle\sum_{k=1}^nu_k \sim \ln n$.`, true, r`Comme $\frac1n \ge 0$ et que $\sum\frac1n$ diverge, les sommes partielles sont équivalentes : $\sum_{k=1}^nu_k \sim H_n$. Or $H_n \sim \ln n$.`),
      vf(r`Si $u_n \sim \frac1{n^2}$, alors $\displaystyle\sum_{n=1}^{+\infty}u_n = \frac{\pi^2}6$.`, false, r`L'équivalent contrôle les restes, pas la somme : changer le premier terme change la somme sans toucher à l'équivalent.`),
      qcm(r`Pour $|x| < 1$, le produit de Cauchy de $\sum x^n$ par elle-même donne $\dfrac1{(1 - x)^2} =$`, [r`$\displaystyle\sum_{n \ge 0}(n + 1)x^n$`, r`$\displaystyle\sum_{n \ge 0}x^{2n}$`, r`$\displaystyle\sum_{n \ge 0}nx^n$`, r`$\displaystyle\sum_{n \ge 0}2x^n$`], r`Le terme général du produit est $c_n = \displaystyle\sum_{k=0}^nx^kx^{n-k} = (n + 1)x^n$, car la somme compte $n + 1$ termes égaux à $x^n$.`),
    ]),
  ),
);
