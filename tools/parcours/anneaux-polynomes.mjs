import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, labo, vf, qcm } from './_outils.mjs';

export default chapitre(
  r`Les polynômes reviennent dans un sujet sur trois : racines, factorisation, interpolation, polynômes de matrices. Ce parcours se concentre sur les polynômes à coefficients dans $K = \mathbb R$ ou $\mathbb C$ : division euclidienne, racines et multiplicité, factorisation, puis interpolation de Lagrange, très fréquente aux écrits.`,

  niveau(r`Degré, division euclidienne, divisibilité`,
    r`Manipuler le degré, faire une division euclidienne (ou trouver un reste sans la faire), et utiliser la divisibilité.`,

    etape(r`Le degré`, [
      def(r`Degré, coefficient dominant`, r`Si $P = a_0 + a_1X + \dots + a_nX^n$ avec $a_n \neq 0$, le **degré** de $P$ est $n$ et son **coefficient dominant** est $a_n$. $P$ est **unitaire** si $a_n = 1$. Par convention, le polynôme nul est de degré $-\infty$.`),
      thm(r`Degré d'un produit, d'une somme`, r`On a $\deg(PQ) = \deg P + \deg Q$, et le coefficient dominant de $PQ$ est le produit des coefficients dominants. Pour la somme, on a $\deg(P + Q) \le \max(\deg P, \deg Q)$, avec égalité si $\deg P \neq \deg Q$.`),
      att(r`Le degré d'une somme peut baisser quand les termes dominants se compensent : $(X^2 + X) + (-X^2) = X$.`),
      ex(r`Le polynôme $(X^2 + 1)^3$ est de degré $3 \times 2 = 6$. Le coefficient dominant de $(2X + 1)^5$ est $2^5 = 32$.`),
    ], [
      qcm(r`Le coefficient dominant de $(3X^2 - X + 1)(2X^3 + 5)$ est :`,
        [r`$6$`, r`$5$`, r`$3$`, r`$-2$`],
        r`C'est le produit des coefficients dominants, $3 \times 2 = 6$. Le leurre $5$ est le degré du produit, $2 + 3$.`),
      vf(r`Si $\deg P = \deg Q = 4$, alors $\deg(P + Q) = 4$.`, false,
        r`Par exemple, $P = X^4$ et $Q = -X^4 + 1$ donnent $P + Q = 1$, de degré $0$. On peut seulement dire que $\deg(P + Q) \le 4$.`),
      vf(r`Si $PQ = 0$ dans $\mathbb R[X]$, alors $P = 0$ ou $Q = 0$.`, true,
        r`Si $P$ et $Q$ étaient tous les deux non nuls, on aurait $\deg(PQ) = \deg P + \deg Q \ge 0$, et $PQ$ ne serait pas nul.`),
    ]),

    etape(r`La division euclidienne`, [
      thm(r`Division euclidienne`, r`Pour $A, B \in K[X]$ avec $B \neq 0$, il existe un unique couple $(Q, R)$ tel que $$A = BQ + R \quad \text{et} \quad \deg R < \deg B.$$ C'est l'analogue exact de la division des entiers, le degré jouant le rôle de la taille.`),
      met(r`Trouver le reste sans poser la division`, r`- Si on divise $A$ par $X - a$, le reste est la constante $A(a)$ : il suffit de remplacer $X$ par $a$ dans $A = (X - a)Q + R$.
- Si on divise $A$ par un polynôme $B$ de degré $2$ à racines distinctes $a$ et $b$, le reste s'écrit $R = \alpha X + \beta$. Comme $B$ s'annule en $a$ et en $b$, on trouve $\alpha$ et $\beta$ grâce à $A(a) = R(a)$ et $A(b) = R(b)$.`),
      ex(r`Cherchons le reste de $X^n$ par $X^2 - 1$, dont les racines sont $1$ et $-1$. On écrit $R = \alpha X + \beta$. En remplaçant $X$ par $1$, on obtient $1 = \alpha + \beta$. En remplaçant $X$ par $-1$, on obtient $(-1)^n = -\alpha + \beta$. Si $n$ est pair, on trouve $\alpha = 0$ et $\beta = 1$, donc $R = 1$. Si $n$ est impair, on trouve $\alpha = 1$ et $\beta = 0$, donc $R = X$.`),
    ], [
      qcm(r`Le reste de la division de $X^5 + 2X + 1$ par $X - 1$ est :`,
        [r`$4$`, r`$0$`, r`$X + 1$`, r`$3$`],
        r`Le reste de la division par $X - 1$ est la valeur du polynôme en $1$, c'est-à-dire $1 + 2 + 1 = 4$.`),
      qcm(r`Le reste de la division euclidienne de $X^{10}$ par $X^2 - 1$ est :`,
        [r`$1$`, r`$X$`, r`$0$`, r`$X^2$`],
        r`Le reste de $X^n$ par $X^2 - 1$ est $1$ quand $n$ est pair, et $10$ est pair. Le leurre $X^2$ a le même degré que le diviseur : ce ne peut pas être un reste.`),
      vf(r`Le reste de la division d'un polynôme par un polynôme de degré $3$ est de degré au plus $2$.`, true,
        r`Le reste vérifie toujours $\deg R < \deg B$, et ici $\deg B = 3$.`),
    ]),

    etape(r`Divisibilité et racines communes`, [
      def(r`Divisibilité`, r`$B$ **divise** $A$ s'il existe $Q$ tel que $A = BQ$, c'est-à-dire si le reste de la division de $A$ par $B$ est nul.`),
      thm(r`Racine et facteur`, r`$a$ est racine de $P$ si et seulement si $X - a$ divise $P$.`),
      thm(r`Bézout et Gauss`, r`$A$ et $B$ sont **premiers entre eux** si leurs seuls diviseurs communs sont les constantes non nulles. Bézout : c'est le cas si et seulement s'il existe $U, V$ tels que $AU + BV = 1$. Gauss : si $A$ divise $BC$ et si $A$ est premier avec $B$, alors $A$ divise $C$.`),
      p(r`Voici deux conséquences très utilisées. Si $a \neq b$ et si $X - a$ et $X - b$ divisent $P$, alors $(X - a)(X - b)$ divise $P$. Et deux polynômes de $\mathbb C[X]$ sont premiers entre eux si et seulement s'ils n'ont **aucune racine commune** dans $\mathbb C$.`),
      ex(r`$X^2 - 1 = (X - 1)(X + 1)$ et $X^2 + X = X(X + 1)$ ont pour seule racine commune $-1$ : leur PGCD unitaire est $X + 1$.`),
    ], [
      vf(r`$X^2 + 1$ et $X - 1$ sont premiers entre eux dans $\mathbb R[X]$.`, true,
        r`Les racines de $X^2 + 1$ dans $\mathbb C$ sont $i$ et $-i$, et celle de $X - 1$ est $1$ : les deux polynômes n'ont aucune racine commune.`),
      qcm(r`Le PGCD unitaire de $X^2 - 1$ et $X^2 - 3X + 2$ est :`,
        [r`$X - 1$`, r`$1$`, r`$X + 1$`, r`$(X - 1)(X - 2)$`],
        r`Les racines de $X^2 - 1$ sont $1$ et $-1$, celles de $X^2 - 3X + 2$ sont $1$ et $2$, et elles sont toutes simples. La seule racine commune est $1$, donc le PGCD unitaire est $X - 1$.`),
      vf(r`Si $X - 1$ et $X - 2$ divisent $P$, alors $(X - 1)(X - 2)$ divise $P$.`, true,
        r`On écrit $P = (X - 1)Q$. Comme $X - 2$ divise $(X - 1)Q$ et est premier avec $X - 1$, le lemme de Gauss montre que $X - 2$ divise $Q$. Donc $(X - 1)(X - 2)$ divise $P$.`),
    ]),
  ),

  niveau(r`Racines et multiplicité`,
    r`Utiliser le nombre de racines pour prouver qu'un polynôme est nul, calculer une multiplicité, et connaître les propriétés des polynômes réels.`,

    etape(r`Pas plus de racines que le degré`, [
      thm(r`Nombre de racines`, r`Un polynôme **non nul** de degré $n$ a au plus $n$ racines. Conséquences :
- un polynôme de degré au plus $n$ qui a $n + 1$ racines est nul ;
- un polynôme qui a une infinité de racines est nul ;
- deux polynômes de degré au plus $n$ qui coïncident en $n + 1$ points sont égaux.`),
      met(r`Le réflexe des écrits`, r`Pour montrer que $P = Q$, on montre que $P - Q$ a plus de racines que son degré. C'est l'argument d'unicité de presque tous les sujets sur les polynômes.`),
      ex(r`Supposons $\deg P \le 3$ et $P(k) = k^2$ pour $k = 0, 1, \dots, 5$. Alors $P - X^2$ est de degré au plus $3$ et a au moins $6$ racines : il est nul, donc $P = X^2$.`),
    ], [
      vf(r`Un polynôme de degré au plus $3$ qui s'annule en $0$, $1$, $2$ et $3$ est le polynôme nul.`, true,
        r`Un polynôme non nul de degré au plus $3$ a au plus $3$ racines. Celui-ci en a au moins $4$, donc il est nul.`),
      vf(r`Si $P(n) = 0$ pour tout entier $n \in \mathbb N$, alors $P = 0$.`, true,
        r`$P$ a une infinité de racines, or un polynôme non nul n'en a qu'un nombre fini.`),
      qcm(r`$P$ est de degré au plus $2$ et $P(1) = P(2) = P(3) = 5$. Alors :`,
        [r`$P = 5$`, r`$P = 5(X - 1)(X - 2)(X - 3)$`, r`un tel $P$ n'existe pas`, r`on ne peut pas conclure`],
        r`$P - 5$ est de degré au plus $2$ et a trois racines : il est nul. Le leurre de degré $3$ ne respecte pas l'hypothèse.`),
    ]),

    etape(r`Multiplicité d'une racine`, [
      def(r`Multiplicité`, r`$a$ est racine de **multiplicité** $m$ de $P$ si $(X - a)^m$ divise $P$ mais pas $(X - a)^{m+1}$. On parle de racine simple pour $m = 1$, double pour $m = 2$.`),
      thm(r`Caractérisation par les dérivées`, r`Sur $\mathbb R$ ou $\mathbb C$ : $a$ est racine de multiplicité **au moins** $m$ si et seulement si $$P(a) = P'(a) = \dots = P^{(m-1)}(a) = 0.$$ En particulier, $a$ est racine multiple si et seulement si $P(a) = P'(a) = 0$.`),
      ex(r`Soit $P = X^3 - 3X + 2$. On a $P(1) = 0$. Comme $P' = 3X^2 - 3$, on a aussi $P'(1) = 0$. Enfin $P'' = 6X$, donc $P''(1) = 6 \neq 0$. Ainsi $1$ est racine double, et en effet $P = (X - 1)^2(X + 2)$.`),
    ], [
      qcm(r`La multiplicité de $0$ comme racine de $X^5 - X^3$ est :`,
        [r`$3$`, r`$2$`, r`$5$`, r`$1$`],
        r`On factorise $X^5 - X^3 = X^3(X^2 - 1)$, et $X^2 - 1$ ne s'annule pas en $0$. Donc $X^3$ divise le polynôme, mais pas $X^4$.`),
      vf(r`$1$ est racine double de $X^2 - 2X + 1$.`, true,
        r`On reconnaît l'identité remarquable $X^2 - 2X + 1 = (X - 1)^2$.`),
      vf(r`Si $P(a) = 0$ et $P'(a) = 0$, alors $a$ est racine double de $P$.`, false,
        r`On sait seulement que $a$ est racine **au moins** double. Par exemple, $0$ est racine triple de $X^3$, qui vérifie $P(0) = P'(0) = 0$.`),
    ]),

    etape(r`Polynômes réels`, [
      thm(r`Racines conjuguées`, r`Si $P$ est à coefficients **réels** et si $z \in \mathbb C$ est racine de $P$, alors $\overline z$ est aussi racine, avec la même multiplicité. Pour le voir, on conjugue l'égalité $P(z) = 0$ : comme les coefficients sont réels, on obtient $P(\overline z) = 0$. On fait de même avec les dérivées de $P$ pour la multiplicité.`),
      p(r`Conséquence : les racines non réelles vont par paires. Un polynôme réel de degré impair a donc au moins une racine réelle (on le voit aussi par le théorème des valeurs intermédiaires).`),
      thm(r`Rolle pour les polynômes`, r`Si $P \in \mathbb R[X]$ a $k$ racines réelles distinctes, alors $P'$ en a au moins $k - 1$, une entre deux racines consécutives de $P$. En particulier, si $P$ est de degré au moins $2$ et scindé sur $\mathbb R$ à racines simples, $P'$ l'est aussi.`),
      ex(r`$X^3 - X$ a pour racines $-1$, $0$, $1$. Sa dérivée $3X^2 - 1$ a pour racines $\pm\frac{1}{\sqrt3}$, une dans $]-1, 0[$ et une dans $]0, 1[$.`),
    ], [
      vf(r`Un polynôme réel de degré $3$ a au moins une racine réelle.`, true,
        r`Il a trois racines complexes, comptées avec multiplicité. Les racines non réelles vont par paires conjuguées, donc elles sont en nombre pair : au moins une des trois racines est réelle.`),
      vf(r`Si $2 + i$ est racine de $P \in \mathbb R[X]$, alors $2 - i$ l'est aussi.`, true,
        r`Les coefficients sont réels : on conjugue $P(2 + i) = 0$.`),
      qcm(r`$P \in \mathbb R[X]$ est de degré $5$ et a $5$ racines réelles distinctes. Alors $P'$ a :`,
        [r`$4$ racines réelles distinctes`, r`au plus $3$ racines réelles`, r`$5$ racines réelles`, r`peut-être aucune racine réelle`],
        r`Le théorème de Rolle donne au moins une racine de $P'$ entre deux racines consécutives de $P$, soit au moins $4$. Comme $P'$ est de degré $4$, il en a exactement $4$.`),
    ]),
  ),

  niveau(r`Factorisation et relations coefficients-racines`,
    r`Factoriser dans $\mathbb C[X]$ et dans $\mathbb R[X]$, et lire somme et produit des racines sur les coefficients.`,

    etape(r`Dans $\mathbb C[X]$ : tout se factorise`, [
      thm(r`Théorème de d'Alembert-Gauss`, r`Tout polynôme non constant de $\mathbb C[X]$ a au moins une racine dans $\mathbb C$. Par récurrence, tout polynôme de degré $n \ge 1$ est **scindé** : $$P = a_n(X - z_1)\cdots(X - z_n),$$ les $z_i$ étant ses racines comptées avec multiplicité. Les irréductibles de $\mathbb C[X]$ sont les polynômes de degré $1$.`),
      ex(r`$X^2 + 1 = (X - i)(X + i)$. Et $X^n - 1 = \prod_{k=0}^{n-1}(X - \omega^k)$ avec $\omega = e^{2i\pi/n}$ : les racines $n$-ièmes de l'unité sont les sommets d'un polygone régulier à $n$ côtés.`),
    ], [
      qcm(r`Combien $X^6 - 1$ a-t-il de racines complexes distinctes ?`,
        [r`$6$`, r`$2$`, r`$3$`, r`$12$`],
        r`Ce sont les six racines sixièmes de l'unité, et elles sont toutes distinctes. Deux seulement sont réelles : $1$ et $-1$.`),
      vf(r`$X^4 + 1$ a une racine réelle.`, false,
        r`Pour tout réel $x$, on a $x^4 + 1 \ge 1 > 0$, donc le polynôme ne s'annule jamais sur $\mathbb R$.`),
      vf(r`Tout polynôme de $\mathbb C[X]$ de degré $n \ge 1$ a exactement $n$ racines, comptées avec multiplicité.`, true,
        r`D'après le théorème de d'Alembert-Gauss, un tel polynôme est scindé sur $\mathbb C$ : c'est un produit de $n$ facteurs de degré $1$, à une constante près.`),
    ]),

    etape(r`Dans $\mathbb R[X]$ : degré $1$ et degré $2$`, [
      thm(r`Irréductibles de $\mathbb R[X]$`, r`Ce sont les polynômes de degré $1$ et ceux de degré $2$ à discriminant strictement négatif. Tout polynôme réel est produit de tels facteurs.`),
      met(r`Factoriser sur $\mathbb R$`, r`On factorise sur $\mathbb C$, puis on regroupe chaque racine non réelle $z$ avec sa conjuguée : $$(X - z)(X - \overline z) = X^2 - 2\,\mathrm{Re}(z)\,X + |z|^2.$$ Ce polynôme est réel, et son discriminant est strictement négatif puisque ses racines ne sont pas réelles.`),
      ex(r`On a $X^3 - 1 = (X - 1)(X^2 + X + 1)$. Pour $X^4 + 1$, on écrit $X^4 + 1 = (X^2 + 1)^2 - 2X^2$, et cette différence de deux carrés donne $$(X^2 + \sqrt2 X + 1)(X^2 - \sqrt2 X + 1).$$`),
      att(r`« Sans racine réelle » ne veut pas dire « irréductible » dès le degré $4$ : $X^4 + 1$ et $(X^2 + 1)^2$ n'ont aucune racine réelle mais se factorisent. En degré $2$ ou $3$ seulement, irréductible équivaut à sans racine.`),
    ], [
      qcm(r`Le produit $\big(X - (1 + i)\big)\big(X - (1 - i)\big)$ vaut :`,
        [r`$X^2 - 2X + 2$`, r`$X^2 + 2X + 2$`, r`$X^2 - 2X$`, r`$X^2 + 2$`],
        r`Pour $z = 1 + i$, le produit vaut $X^2 - 2\,\mathrm{Re}(z)X + |z|^2$, avec $\mathrm{Re}(z) = 1$ et $|z|^2 = 1 + 1 = 2$.`),
      vf(r`$X^2 + X + 1$ est irréductible dans $\mathbb R[X]$.`, true,
        r`Il est de degré $2$ et son discriminant vaut $1 - 4 = -3 < 0$ : il n'a pas de racine réelle.`),
      vf(r`Un polynôme réel sans racine réelle est irréductible dans $\mathbb R[X]$.`, false,
        r`Le polynôme $(X^2 + 1)^2$ n'a pas de racine réelle, et pourtant il n'est pas irréductible, car c'est un produit de deux facteurs de degré $2$.`),
    ]),

    etape(r`Relations coefficients-racines`, [
      thm(r`Somme et produit des racines`, r`Si $P = a_nX^n + a_{n-1}X^{n-1} + \dots + a_0$ est scindé, de racines $x_1, \dots, x_n$ comptées avec multiplicité : $$x_1 + \dots + x_n = -\frac{a_{n-1}}{a_n}, \qquad x_1 \cdots x_n = (-1)^n\frac{a_0}{a_n}.$$ En degré $2$, c'est le classique $x_1 + x_2 = -\frac ba$ et $x_1x_2 = \frac ca$.`),
      met(r`Somme des carrés`, r`Avec $\sigma_1 = \sum x_i$ et $\sigma_2 = \sum_{i < j} x_ix_j = \frac{a_{n-2}}{a_n}$, on a $\sum x_i^2 = \sigma_1^2 - 2\sigma_2$, sans connaître les racines.`),
      ex(r`Le polynôme $X^3 - 6X^2 + 11X - 6$ est égal à $(X - 1)(X - 2)(X - 3)$. La somme de ses racines est $6$, leur produit est $6$, et $\sigma_2 = 1 \cdot 2 + 1 \cdot 3 + 2 \cdot 3 = 11$. On retrouve bien les coefficients, aux signes près.`),
    ], [
      qcm(r`La somme des racines complexes, comptées avec multiplicité, de $2X^3 - 4X^2 + X - 7$ est :`,
        [r`$2$`, r`$-2$`, r`$4$`, r`$\frac72$`],
        r`La somme des racines est $-\frac{a_2}{a_3} = -\frac{-4}{2} = 2$.`),
      qcm(r`Le produit des racines complexes de $X^4 + 3X - 5$ est :`,
        [r`$-5$`, r`$5$`, r`$-3$`, r`$3$`],
        r`Le produit des racines vaut $(-1)^4\frac{a_0}{a_4} = -5$. En degré pair, il n'y a pas de changement de signe.`),
      qcm(r`$x_1$ et $x_2$ sont les racines de $X^2 - 3X + 1$. Alors $x_1^2 + x_2^2$ vaut :`,
        [r`$7$`, r`$9$`, r`$11$`, r`$1$`],
        r`On a $x_1 + x_2 = 3$ et $x_1x_2 = 1$, donc $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 9 - 2 = 7$. Le leurre $9$ oublie le double produit.`),
    ]),
  ),

  niveau(r`Interpolation de Lagrange`,
    r`Construire le polynôme qui passe par des points donnés, connaître la base de Lagrange et ses identités.`,

    etape(r`Le problème et sa solution`, [
      p(r`Par deux points d'abscisses distinctes passe une unique droite, par trois points une unique parabole (ou droite). En général, on se donne $n + 1$ abscisses **distinctes** $x_0, \dots, x_n$ et des valeurs $y_0, \dots, y_n$, et on cherche un polynôme $P$ de degré au plus $n$ tel que $P(x_i) = y_i$ pour tout $i$.`),
      labo('lagrange'),
      thm(r`Existence et unicité`, r`Un tel polynôme existe et il est **unique**. L'unicité vient du nombre de racines : la différence de deux solutions est de degré au plus $n$ et s'annule en $n + 1$ points, donc elle est nulle. L'existence vient de la formule ci-dessous.`),
      def(r`Polynômes de Lagrange`, r`Pour chaque $i$, on pose $$L_i = \prod_{j \neq i} \frac{X - x_j}{x_i - x_j}.$$ $L_i$ est de degré $n$, vaut $1$ en $x_i$ et $0$ en tous les autres $x_j$.`),
      thm(r`La formule`, r`Le polynôme cherché est $P = y_0L_0 + y_1L_1 + \dots + y_nL_n$. Il est de degré au plus $n$. En $x_k$, tous les $L_i$ s'annulent sauf $L_k$, qui vaut $1$ : il reste donc $P(x_k) = y_k$.`),
      ex(r`Pour les points $0$, $1$, $2$ : $L_0 = \frac{(X - 1)(X - 2)}{2}$, $L_1 = -X(X - 2)$, $L_2 = \frac{X(X - 1)}{2}$.`),
    ], [
      qcm(r`Avec les abscisses $x_0 = 0$, $x_1 = 1$, $x_2 = 2$, que vaut $L_1(2)$ ?`,
        [r`$0$`, r`$1$`, r`$-1$`, r`$2$`],
        r`$L_1$ s'annule en toutes les abscisses autres que $x_1$, donc en $2$.`),
      qcm(r`Avec $4$ abscisses distinctes, chaque polynôme $L_i$ est de degré :`,
        [r`$3$`, r`$4$`, r`$2$`, r`$1$`],
        r`$L_i$ est le produit de $3$ facteurs de degré $1$ (un par abscisse autre que $x_i$).`),
      vf(r`Il existe un unique polynôme de degré au plus $2$ qui vaut $1$ en $0$, $3$ en $1$ et $5$ en $2$.`, true,
        r`Les trois abscisses sont distinctes et on demande un degré au plus $2$ : le théorème donne l'existence et l'unicité. Ici c'est $2X + 1$, de degré $1$, ce qui est permis.`),
    ]),

    etape(r`La base de Lagrange et ses identités`, [
      thm(r`Une base de $K_n[X]$`, r`$(L_0, \dots, L_n)$ est une base de $K_n[X]$, et les coordonnées d'un polynôme $P$ de degré au plus $n$ dans cette base sont ses valeurs : $$P = P(x_0)L_0 + \dots + P(x_n)L_n.$$`),
      p(r`C'est la formule d'interpolation appliquée à $P$ lui-même : $P$ est le seul polynôme de degré au plus $n$ qui prend ses propres valeurs aux $x_i$. Autrement dit, l'application $P \mapsto \big(P(x_0), \dots, P(x_n)\big)$ est un isomorphisme de $K_n[X]$ sur $K^{n+1}$. Elle est injective, car un polynôme de degré au plus $n$ qui s'annule en $n + 1$ points est nul, et les deux espaces ont la même dimension $n + 1$.`),
      ex(r`On applique cette formule à des polynômes simples. Avec $P = 1$, on obtient $\sum L_i = 1$. Avec $P = X$ (si $n \ge 1$), on obtient $\sum x_iL_i = X$. Plus généralement, $\sum x_i^kL_i = X^k$ pour tout $k \le n$.`, r`Identités classiques`),
    ], [
      vf(r`Pour trois abscisses distinctes, $L_0 + L_1 + L_2 = 1$.`, true,
        r`On interpole le polynôme constant $1$, qui est bien de degré au plus $2$ et qui vaut $1$ en chacune des trois abscisses.`),
      qcm(r`Pour les abscisses $0$, $1$, $2$, les coordonnées de $X^2$ dans la base $(L_0, L_1, L_2)$ sont :`,
        [r`$(0, 1, 4)$`, r`$(1, 1, 1)$`, r`$(0, 0, 1)$`, r`$(0, 1, 2)$`],
        r`Les coordonnées sont les valeurs de $X^2$ en $0$, $1$, $2$. Le leurre $(0, 0, 1)$ confond avec la base canonique $(1, X, X^2)$.`),
      vf(r`Pour trois abscisses distinctes, $x_0L_0 + x_1L_1 + x_2L_2 = X$.`, true,
        r`On interpole $P = X$, qui est bien de degré au plus $2$ et dont les valeurs aux abscisses sont les $x_i$.`),
    ]),

    etape(r`Vandermonde et erreur d'interpolation`, [
      p(r`Si l'on cherche $P = c_0 + c_1X + \dots + c_nX^n$ directement, les conditions $P(x_i) = y_i$ forment un système linéaire dont la matrice a pour lignes $(1, x_i, x_i^2, \dots, x_i^n)$ : c'est la **matrice de Vandermonde**.`),
      thm(r`Déterminant de Vandermonde`, r`On a $\det\big(x_i^{\,j}\big)_{0 \le i, j \le n} = \prod_{i < j} (x_j - x_i)$. Ce déterminant est non nul si et seulement si les $x_i$ sont distincts. Dans ce cas, le système a une solution et une seule : on retrouve l'existence et l'unicité de l'interpolation.`),
      thm(r`Erreur d'interpolation`, r`Si $f$ est de classe $\mathcal C^{n+1}$ sur $[a, b]$ et si $P$ interpole $f$ en $n + 1$ points distincts $x_i$ de $[a, b]$, avec $\deg P \le n$, alors pour tout $x \in [a, b]$, il existe $\xi \in [a, b]$ tel que $$f(x) - P(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}\prod_{i=0}^n (x - x_i).$$`),
      p(r`On en tire la majoration $|f(x) - P(x)| \le \frac{M_{n+1}}{(n + 1)!}\prod |x - x_i|$, où $M_{n+1}$ majore $|f^{(n+1)}|$. Si $f$ est un polynôme de degré au plus $n$, sa dérivée $(n+1)$-ième est nulle : l'erreur est nulle, ce qui est cohérent avec l'unicité.`),
    ], [
      vf(r`Si $f$ est un polynôme de degré $2$, son polynôme d'interpolation en $3$ abscisses distinctes est $f$ lui-même.`, true,
        r`Le polynôme $f$ est de degré au plus $2$ et prend les bonnes valeurs aux trois abscisses. Par unicité, c'est donc lui le polynôme d'interpolation.`),
      qcm(r`Le déterminant de Vandermonde associé à $1$, $2$, $3$, c'est-à-dire $\det\begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 4 \\ 1 & 3 & 9 \end{pmatrix}$, vaut :`,
        [r`$2$`, r`$0$`, r`$6$`, r`$1$`],
        r`On applique la formule avec $x_0 = 1$, $x_1 = 2$ et $x_2 = 3$ : le déterminant vaut $(2 - 1)(3 - 1)(3 - 2) = 2$.`),
      vf(r`L'erreur d'interpolation $f(x) - P(x)$ s'annule en chacune des abscisses $x_i$.`, true,
        r`Par construction, $P(x_i) = f(x_i)$. C'est cohérent avec la formule, où le produit $\prod (x - x_i)$ s'annule en chaque $x_i$.`),
    ]),
  ),
);
