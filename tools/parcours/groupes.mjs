import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, fig, labo, vf, qcm } from './_outils.mjs';

// Carré ABCD de centre O : ses quatre axes de symétrie. Sert au groupe diédral D₄.
const CARRE = {
  x: [-1.9, 1.9], y: [-1.7, 1.7], axes: false,
  legende: r`Les quatre axes de symétrie du carré (en tirets). Avec les quatre rotations de centre $O$ d'angles $0$, $\frac\pi2$, $\pi$ et $\frac{3\pi}2$, ce sont les $8$ isométries qui laissent le carré stable : le groupe diédral $D_4$.`,
  el: [
    { t: 'poly', pts: [[1, 1], [-1, 1], [-1, -1], [1, -1]] },
    { t: 'seg', a: [-1.6, 0], b: [1.6, 0], c: 'm', tirets: true },
    { t: 'seg', a: [0, -1.5], b: [0, 1.5], c: 'm', tirets: true },
    { t: 'seg', a: [-1.4, -1.4], b: [1.4, 1.4], c: 'm', tirets: true },
    { t: 'seg', a: [-1.4, 1.4], b: [1.4, -1.4], c: 'm', tirets: true },
    { t: 'pt', p: [1, 1], n: 'A', pos: 'ne' },
    { t: 'pt', p: [-1, 1], n: 'B', pos: 'no' },
    { t: 'pt', p: [-1, -1], n: 'C', pos: 'so' },
    { t: 'pt', p: [1, -1], n: 'D', pos: 'se' },
    { t: 'pt', p: [0, 0], n: 'O', pos: 'se', c: 'm' },
  ],
};

// Le groupe des rotations de centre O agit sur le plan : les orbites sont les cercles de centre O.
const ORBITES = {
  x: [-2, 2], y: [-1.8, 1.8], axes: false,
  legende: r`Le groupe des rotations de centre $O$ agit sur le plan. L'orbite d'un point $M$ est le cercle de centre $O$ passant par $M$ ; l'orbite de $O$ est réduite à $\{O\}$. Les orbites découpent le plan sans se chevaucher.`,
  el: [
    { t: 'cercle', o: [0, 0], r: 0.6, c: 'd' },
    { t: 'cercle', o: [0, 0], r: 1.1 },
    { t: 'cercle', o: [0, 0], r: 1.6, c: 'd' },
    { t: 'pt', p: [0, 0], n: 'O', pos: 'so', c: 'm' },
    { t: 'pt', p: [1.1, 0], n: 'M', pos: 'e', c: 'm' },
    { t: 'pt', p: [0.55, 0.953], n: 'g·M', pos: 'ne' },
    { t: 'pt', p: [-0.778, 0.778], n: 'g′·M', pos: 'no' },
  ],
};

export default chapitre(
  r`Les groupes sont la structure qui décrit les symétries : celles d'une figure, celles d'un ensemble qu'on permute, celles d'un espace qu'on transforme sans le déformer. Aux écrits, ils apparaissent rarement seuls, mais souvent en appui : ordre d'un élément, théorème de Lagrange, signature, groupe orthogonal, isométries d'un polygone ou d'un cube. On repart de la définition, puis on monte jusqu'aux actions de groupes et aux groupes de la géométrie.`,

  niveau(r`Groupes, sous-groupes, morphismes`,
    r`Reconnaître un groupe et un sous-groupe, manier les règles de calcul, et utiliser un morphisme, son noyau et son image.`,

    etape(r`Qu'est-ce qu'un groupe ?`, [
      p(r`Un groupe, c'est un ensemble muni d'une opération qu'on peut toujours « défaire ». L'exemple de base : les entiers relatifs avec l'addition. On peut ajouter $3$, puis revenir en arrière en ajoutant $-3$. Avec les entiers naturels, ce retour en arrière est impossible : $(\mathbb N, +)$ n'est pas un groupe.`),
      def(r`Groupe`, r`Un groupe est un ensemble $G$ muni d'une loi $(g, h) \mapsto gh$ telle que :
- la loi est **associative** : $(gh)k = g(hk)$ ;
- il existe un **neutre** $e$ : $eg = ge = g$ pour tout $g$ ;
- tout $g$ a un **inverse** $g^{-1}$ : $gg^{-1} = g^{-1}g = e$.

Le groupe est **abélien** (ou commutatif) si de plus $gh = hg$ pour tous $g, h$. On note alors souvent la loi $+$, le neutre $0$ et l'inverse $-g$.`),
      ex(r`- $(\mathbb Z, +)$, $(\mathbb Q, +)$, $(\mathbb R, +)$, $(\mathbb C, +)$, $(\mathbb Z/n\mathbb Z, +)$ : abéliens.
- $(\mathbb R^*, \times)$, $(\mathbb C^*, \times)$, le cercle $\mathbb U = \{z \in \mathbb C,\ |z| = 1\}$ avec $\times$ : abéliens.
- $GL_n(\mathbb R)$, les matrices inversibles avec le produit : **non abélien** dès $n \ge 2$.
- Les bijections d'un ensemble $X$ dans lui-même, avec la composition $\circ$ : le groupe $\mathfrak S(X)$, non abélien dès que $X$ a au moins $3$ éléments.`),
      thm(r`Règles de calcul`, r`- Le neutre est unique, l'inverse de chaque élément est unique.
- $(gh)^{-1} = h^{-1}g^{-1}$ : l'ordre s'inverse, comme quand on enlève ses chaussettes après ses chaussures.
- On peut simplifier : si $gh = gk$, alors $h = k$ (on multiplie à gauche par $g^{-1}$).`),
      att(r`$(\mathbb Z, \times)$ n'est pas un groupe : $2$ n'a pas d'inverse entier. Et $(\mathbb R, \times)$ non plus, à cause de $0$ : il faut retirer $0$ et prendre $\mathbb R^*$.`),
    ], [
      vf(r`$(\mathbb N, +)$ est un groupe.`, false,
        r`Le neutre $0$ est là, mais $1$ n'a pas d'inverse : il n'existe aucun entier naturel $n$ tel que $1 + n = 0$.`),
      qcm(r`Dans un groupe, l'inverse de $gh$ est :`,
        [r`$h^{-1}g^{-1}$`, r`$g^{-1}h^{-1}$`, r`$gh$`, r`$hg$`],
        r`On vérifie : $(gh)(h^{-1}g^{-1}) = g(hh^{-1})g^{-1} = gg^{-1} = e$. Le leurre $g^{-1}h^{-1}$ ne convient que si le groupe est abélien.`),
      vf(r`L'ensemble des matrices inversibles de taille $2$, avec le produit, est un groupe abélien.`, false,
        r`C'est bien un groupe, mais le produit de matrices n'est pas commutatif en général : deux matrices inversibles prises au hasard ne commutent pas.`),
    ]),

    etape(r`Sous-groupes`, [
      p(r`Un sous-groupe, c'est un morceau du groupe qui est lui-même un groupe pour la même loi. Les nombres pairs forment un sous-groupe de $(\mathbb Z, +)$ : la somme de deux pairs est paire, l'opposé d'un pair est pair, et $0$ est pair.`),
      def(r`Sous-groupe`, r`Une partie $H$ de $G$ est un sous-groupe si $e \in H$ et si, pour tous $h, k \in H$, on a $hk^{-1} \in H$. Cela revient à dire : $H$ contient $e$, est stable par produit et stable par inverse.`),
      ex(r`- $n\mathbb Z$ est un sous-groupe de $\mathbb Z$, et ce sont **les seuls** : tout sous-groupe de $\mathbb Z$ est de la forme $n\mathbb Z$ avec $n \ge 0$.
- $\mathbb U_n = \{z \in \mathbb C,\ z^n = 1\}$ (les racines $n$-ièmes de l'unité) est un sous-groupe de $\mathbb U$, lui-même sous-groupe de $\mathbb C^*$.
- $SL_n(\mathbb R)$, les matrices de déterminant $1$, est un sous-groupe de $GL_n(\mathbb R)$.`),
      thm(r`Intersection, réunion`, r`Une intersection de sous-groupes est un sous-groupe. Une réunion, en général, **non** : la réunion de deux sous-groupes n'est un sous-groupe que si l'un contient l'autre.`),
      att(r`$2\mathbb Z \cup 3\mathbb Z$ contient $2$ et $3$ mais pas $2 + 3 = 5$ : ce n'est pas un sous-groupe de $\mathbb Z$.`),
    ], [
      vf(r`L'ensemble des entiers impairs est un sous-groupe de $(\mathbb Z, +)$.`, false,
        r`Cet ensemble ne contient pas le neutre $0$. De plus, il n'est pas stable : la somme de deux impairs est paire.`),
      vf(r`$2\mathbb Z \cap 3\mathbb Z$ est un sous-groupe de $\mathbb Z$.`, true,
        r`Une intersection de sous-groupes est toujours un sous-groupe. Ici, c'est $6\mathbb Z$.`),
      qcm(r`L'ensemble $\{z \in \mathbb C,\ z^4 = 1\}$, avec la multiplication :`,
        [r`est un sous-groupe de $\mathbb C^*$ à $4$ éléments`, r`n'est pas stable par produit`, r`est un sous-groupe de $(\mathbb C, +)$`, r`est infini`],
        r`C'est $\mathbb U_4 = \{1, i, -1, -i\}$. Si $z^4 = w^4 = 1$, alors $(zw)^4 = 1$ et $(z^{-1})^4 = 1$. La loi est la multiplication, pas l'addition : $1 + 1 = 2$ n'y est pas.`),
    ]),

    etape(r`Morphismes, noyau, image`, [
      p(r`Un morphisme transporte la structure d'un groupe dans un autre. L'exemple qui sert de modèle : l'exponentielle transforme les sommes en produits, $e^{a + b} = e^a e^b$. Elle fait passer de $(\mathbb R, +)$ à $(\mathbb R_+^*, \times)$ en respectant les opérations.`),
      def(r`Morphisme de groupes`, r`Une application $f : G \to G'$ est un morphisme si $f(gh) = f(g)f(h)$ pour tous $g, h \in G$. On en déduit $f(e) = e'$ et $f(g^{-1}) = f(g)^{-1}$. Un morphisme bijectif est un **isomorphisme** ; sa réciproque est alors aussi un morphisme.`),
      def(r`Noyau et image`, r`$\mathrm{Ker} f = \{g \in G,\ f(g) = e'\}$ est un sous-groupe de $G$, et $\mathrm{Im} f = f(G)$ est un sous-groupe de $G'$.`),
      thm(r`Injectivité`, r`Un morphisme $f$ est injectif si et seulement si $\mathrm{Ker} f = \{e\}$. Il suffit donc de regarder les éléments envoyés sur le neutre, au lieu de comparer toutes les paires.`),
      ex(r`- $\det : GL_n(\mathbb R) \to \mathbb R^*$ est un morphisme ($\det(AB) = \det A \det B$), de noyau $SL_n(\mathbb R)$.
- $\exp : (\mathbb R, +) \to (\mathbb R_+^*, \times)$ est un isomorphisme ; sa réciproque est $\ln$.
- $\theta \mapsto e^{i\theta}$, de $(\mathbb R, +)$ dans $(\mathbb U, \times)$, est un morphisme surjectif de noyau $2\pi\mathbb Z$ : il n'est pas injectif.`),
    ], [
      vf(r`Un morphisme de groupes envoie toujours le neutre sur le neutre.`, true,
        r`On a $f(e) = f(ee) = f(e)f(e)$. En simplifiant par $f(e)$, on obtient $f(e) = e'$.`),
      qcm(r`Le noyau du morphisme $\theta \mapsto e^{i\theta}$, de $(\mathbb R, +)$ dans $(\mathbb U, \times)$, est :`,
        [r`$2\pi\mathbb Z$`, r`$\{0\}$`, r`$\{1\}$`, r`$\pi\mathbb Z$`],
        r`On cherche les $\theta$ envoyés sur le neutre $1$ de $\mathbb U$ : $e^{i\theta} = 1 \iff \theta \in 2\pi\mathbb Z$. Le leurre $\{1\}$ confond le neutre d'arrivée avec le noyau, qui vit au départ. Et $e^{i\pi} = -1 \ne 1$.`),
      vf(r`Un morphisme de groupes dont le noyau est réduit au neutre est injectif.`, true,
        r`Si $f(g) = f(h)$, alors $f(gh^{-1}) = f(g)f(h)^{-1} = e'$. Donc $gh^{-1}$ est dans le noyau : $gh^{-1} = e$, c'est-à-dire $g = h$.`),
    ]),
  ),

  niveau(r`Ordre d'un élément, groupes cycliques, Lagrange`,
    r`Calculer l'ordre d'un élément, connaître les groupes cycliques et leurs générateurs, et utiliser le théorème de Lagrange.`,

    etape(r`Sous-groupe engendré par une partie`, [
      p(r`Si l'on part de quelques éléments d'un groupe et qu'on fabrique tout ce qu'on peut avec eux (produits, inverses, produits d'inverses…), on obtient un sous-groupe : le sous-groupe engendré.`),
      def(r`Sous-groupe engendré`, r`Le sous-groupe engendré par une partie $A$ de $G$, noté $\langle A \rangle$, est le plus petit sous-groupe de $G$ contenant $A$ : c'est l'intersection de tous les sous-groupes qui contiennent $A$. Ses éléments sont les produits finis d'éléments de $A$ et de leurs inverses.`),
      thm(r`Engendré par un seul élément`, r`$\langle g \rangle = \{g^k,\ k \in \mathbb Z\}$, avec $g^0 = e$ et $g^{-k} = (g^{-1})^k$. En notation additive : $\langle g \rangle = \{kg,\ k \in \mathbb Z\}$.`),
      ex(r`- Dans $\mathbb Z$ : $\langle 6 \rangle = 6\mathbb Z$ et $\langle 4, 6 \rangle = 2\mathbb Z$, car $2 = 4 \times (-1) + 6$ et $2$ est le pgcd (Bézout).
- Dans $\mathbb C^*$ : $\langle i \rangle = \{1, i, -1, -i\}$.
- On dit que $A$ **engendre** $G$ si $\langle A \rangle = G$. Par exemple, $1$ engendre $\mathbb Z$, et on verra que les transpositions engendrent $\mathfrak S_n$.`),
    ], [
      qcm(r`Dans $(\mathbb Z, +)$, le sous-groupe $\langle 4, 6 \rangle$ est :`,
        [r`$2\mathbb Z$`, r`$24\mathbb Z$`, r`$12\mathbb Z$`, r`$10\mathbb Z$`],
        r`Il est de la forme $d\mathbb Z$, avec $d = \mathrm{pgcd}(4, 6) = 2$ (Bézout : $2 = 6 - 4$). Le leurre $12$ est le ppcm, qui donne au contraire l'intersection $4\mathbb Z \cap 6\mathbb Z$.`),
      vf(r`Dans $\mathbb C^*$, le sous-groupe engendré par $i$ a $4$ éléments.`, true,
        r`Comme $i^4 = 1$, les puissances de $i$ se répètent de quatre en quatre : ce sont $1$, $i$, $-1$ et $-i$.`),
      vf(r`Le sous-groupe engendré par $2$ dans $(\mathbb Q^*, \times)$ est fini.`, false,
        r`Il contient toutes les puissances $2^k$, $k \in \mathbb Z$ : $\dots, \frac14, \frac12, 1, 2, 4, \dots$, qui sont deux à deux distinctes.`),
    ]),

    etape(r`Ordre d'un élément`, [
      p(r`Prenons $i$ dans $\mathbb C^*$ : $i, i^2 = -1, i^3 = -i, i^4 = 1$. Au bout de $4$ pas, on revient au neutre, et ensuite tout se répète. Ce nombre de pas est l'ordre de $i$.`),
      def(r`Ordre`, r`L'**ordre** de $g$ est le plus petit entier $n \ge 1$ tel que $g^n = e$, s'il en existe un ; sinon $g$ est d'ordre infini. C'est aussi le nombre d'éléments de $\langle g \rangle$.`),
      thm(r`La propriété clé`, r`Si $g$ est d'ordre $n$, alors pour tout entier $k$ : $$g^k = e \iff n \mid k.$$ Pour le prouver, on écrit $k = nq + r$ avec $0 \le r < n$. Comme $g^n = e$, on a $g^k = g^r$. Si $r$ n'était pas nul, $g^r$ serait différent de $e$ par minimalité de $n$. Donc $g^k = e$ si et seulement si $r = 0$.`),
      ex(r`- Dans $\mathbb Z/12\mathbb Z$, on ajoute la classe de $8$ à elle-même : on trouve $8$, puis $16 \equiv 4$, puis $24 \equiv 0$. Elle est donc d'ordre $3$.
- Dans $\mathbb Z/n\mathbb Z$, la classe de $k$ est d'ordre $\frac{n}{\mathrm{pgcd}(n, k)}$. On retrouve $\frac{12}{4} = 3$.
- La rotation d'angle $\frac{2\pi}{5}$ est d'ordre $5$. Dans $\mathbb R^*$, $-1$ est d'ordre $2$ et $2$ est d'ordre infini.`),
      att(r`$g^k = e$ ne dit pas que $g$ est d'ordre $k$, seulement que son ordre **divise** $k$. Par exemple $(-1)^4 = 1$, et pourtant $-1$ est d'ordre $2$, pas $4$.`),
    ], [
      qcm(r`Dans $(\mathbb Z/12\mathbb Z, +)$, l'ordre de la classe de $9$ est :`,
        [r`$4$`, r`$3$`, r`$9$`, r`$12$`],
        r`$\frac{12}{\mathrm{pgcd}(12, 9)} = \frac{12}{3} = 4$. On vérifie : $4 \times 9 = 36$ est multiple de $12$, et $9$, $18$, $27$ ne le sont pas.`),
      vf(r`Si $g^{12} = e$, alors l'ordre de $g$ est $12$.`, false,
        r`L'ordre divise $12$ : il peut valoir $1, 2, 3, 4, 6$ ou $12$.`),
      vf(r`Si $g$ est d'ordre $6$, alors $g^{30} = e$.`, true,
        r`Comme $g^6 = e$ et que $30 = 6 \times 5$, on a $g^{30} = (g^6)^5 = e$.`),
    ]),

    etape(r`Groupes cycliques`, [
      def(r`Groupe cyclique`, r`Un groupe est **monogène** s'il est engendré par un seul élément, **cyclique** s'il est de plus fini. Le modèle : $(\mathbb Z/n\mathbb Z, +)$, engendré par la classe de $1$.`),
      thm(r`Tous les mêmes`, r`Tout groupe cyclique d'ordre $n$ est isomorphe à $\mathbb Z/n\mathbb Z$ : si $G = \langle g \rangle$, l'application $\bar k \mapsto g^k$ est un isomorphisme. Par exemple $\mathbb U_n \simeq \mathbb Z/n\mathbb Z$ via $\bar k \mapsto e^{2ik\pi/n}$.`),
      thm(r`Générateurs et sous-groupes`, r`- La classe de $k$ engendre $\mathbb Z/n\mathbb Z$ si et seulement si $\mathrm{pgcd}(k, n) = 1$. Il y a donc $\varphi(n)$ générateurs ($\varphi$ : indicatrice d'Euler).
- Un groupe cyclique d'ordre $n$ a, pour chaque diviseur $d$ de $n$, **exactement un** sous-groupe d'ordre $d$, et il est cyclique. Il n'en a pas d'autre.`),
      ex(r`$\mathbb Z/12\mathbb Z$ a $\varphi(12) = 4$ générateurs : les classes de $1, 5, 7, 11$. Son unique sous-groupe d'ordre $3$ est $\{\bar 0, \bar 4, \bar 8\}$.`),
      att(r`$\mathbb Z/2\mathbb Z \times \mathbb Z/2\mathbb Z$ a $4$ éléments mais n'est pas cyclique : tous ses éléments non nuls sont d'ordre $2$, aucun n'est d'ordre $4$. Avoir $n$ éléments ne suffit pas pour être isomorphe à $\mathbb Z/n\mathbb Z$.`),
      labo('cyclique'),
    ], [
      qcm(r`Combien d'éléments de $\mathbb Z/10\mathbb Z$ engendrent ce groupe à eux seuls ?`,
        [r`$4$`, r`$5$`, r`$9$`, r`$10$`],
        r`La classe de $k$ engendre le groupe si et seulement si $\mathrm{pgcd}(k, 10) = 1$. C'est le cas pour $k \in \{1, 3, 7, 9\}$, ce qui fait $\varphi(10) = 4$ générateurs. Le leurre $9$ oublie que les éléments non nuls ne sont pas tous générateurs.`),
      vf(r`Tout groupe à $4$ éléments est cyclique.`, false,
        r`Le groupe $\mathbb Z/2\mathbb Z \times \mathbb Z/2\mathbb Z$ a $4$ éléments, mais aucun n'est d'ordre $4$ : il n'est pas cyclique.`),
      vf(r`$\mathbb Z/12\mathbb Z$ a exactement un sous-groupe d'ordre $4$.`, true,
        r`Dans un groupe cyclique, il y en a un et un seul par diviseur de l'ordre. Ici, c'est $\{\bar 0, \bar 3, \bar 6, \bar 9\}$.`),
    ]),

    etape(r`Le théorème de Lagrange`, [
      p(r`L'idée : un sous-groupe $H$ découpe $G$ en morceaux qui ont tous la même taille que $H$. Ces morceaux sont les « translatés » $gH$. Dans $\mathbb Z/6\mathbb Z$, avec $H = \{\bar 0, \bar 3\}$, les morceaux sont $\{\bar 0, \bar 3\}$, $\{\bar 1, \bar 4\}$ et $\{\bar 2, \bar 5\}$. Il y a trois morceaux de taille $2$, et $3 \times 2 = 6$.`),
      thm(r`Théorème de Lagrange`, r`Si $G$ est un groupe fini et $H$ un sous-groupe de $G$, alors le cardinal de $H$ **divise** celui de $G$. Le quotient $\frac{|G|}{|H|}$ est l'**indice** de $H$ dans $G$, noté $[G : H]$ : c'est le nombre de classes $gH$.`),
      thm(r`Conséquences`, r`Dans un groupe fini $G$ :
- l'ordre de chaque élément divise $|G|$ (c'est le cardinal de $\langle g \rangle$) ;
- donc $g^{|G|} = e$ pour tout $g$ ;
- un groupe d'ordre **premier** $p$ est cyclique, engendré par n'importe lequel de ses éléments autres que $e$.`),
      ex(r`On retrouve le petit théorème de Fermat. Si $p$ est premier, $(\mathbb Z/p\mathbb Z)^*$ est un groupe à $p - 1$ éléments, donc $a^{p-1} \equiv 1 \pmod p$ si $p$ ne divise pas $a$. Plus généralement, les inversibles de $\mathbb Z/n\mathbb Z$ forment un groupe à $\varphi(n)$ éléments, donc $a^{\varphi(n)} \equiv 1 \pmod n$ si $a$ est premier avec $n$ (théorème d'Euler).`),
      att(r`La réciproque de Lagrange est fausse. $\mathfrak A_4$ (les permutations paires de $4$ éléments) a $12$ éléments, mais aucun sous-groupe d'ordre $6$, alors que $6$ divise $12$.`),
    ], [
      vf(r`Un groupe d'ordre $15$ peut avoir un sous-groupe d'ordre $6$.`, false,
        r`D'après le théorème de Lagrange, l'ordre d'un sous-groupe divise $15$. Or $6$ ne divise pas $15$.`),
      vf(r`Si $G$ est un groupe d'ordre $12$, il possède un sous-groupe d'ordre $6$.`, false,
        r`La réciproque de Lagrange est fausse : $\mathfrak A_4$ est d'ordre $12$ sans sous-groupe d'ordre $6$.`),
      qcm(r`Un groupe à $7$ éléments :`,
        [r`est cyclique`, r`peut ne pas être abélien`, r`a un élément d'ordre $2$`, r`a un sous-groupe à $3$ éléments`],
        r`$7$ est premier : un élément $g \ne e$ a un ordre qui divise $7$ et vaut plus que $1$, donc $7$, et il engendre tout. Un groupe cyclique est abélien.`),
    ]),
  ),

  niveau(r`Sous-groupes distingués et quotients`,
    r`Reconnaître un sous-groupe distingué, comprendre ce qu'est un groupe quotient, et identifier un quotient avec le théorème d'isomorphisme.`,

    etape(r`Conjugaison et sous-groupes distingués`, [
      p(r`Conjuguer $h$ par $g$, c'est calculer $ghg^{-1}$ : on « change de point de vue ». Pour les matrices, c'est le changement de base, $PAP^{-1}$. Pour une rotation de l'espace, conjuguer par une autre rotation $g$ donne la rotation de même angle autour de l'axe transporté par $g$.`),
      def(r`Sous-groupe distingué`, r`Un sous-groupe $H$ de $G$ est **distingué** (ou normal), et l'on note $H \lhd G$, si $ghg^{-1} \in H$ pour tous $g \in G$ et $h \in H$. Autrement dit, $H$ est stable par tous les changements de point de vue.`),
      ex(r`- Dans un groupe abélien, tous les sous-groupes sont distingués, car $ghg^{-1} = h$.
- Le noyau d'un morphisme est toujours distingué : $f(ghg^{-1}) = f(g)\,e'\,f(g)^{-1} = e'$. Ainsi $SL_n \lhd GL_n$ (noyau de $\det$) et $\mathfrak A_n \lhd \mathfrak S_n$ (noyau de la signature).
- Tout sous-groupe $H$ d'**indice $2$** est distingué : pour $g \notin H$, $gH$ et $Hg$ sont tous les deux égaux au complémentaire de $H$.`),
      att(r`- Distingué ne veut pas dire que les éléments commutent : $ghg^{-1}$ doit rester **dans** $H$, sans être égal à $h$.
- Dans $\mathfrak S_3$, $H = \{\mathrm{id}, (1\,2)\}$ n'est pas distingué : en conjuguant $(1\,2)$ par $(1\,3)$, on obtient $(3\,2)$, qui n'est pas dans $H$.
- La relation n'est pas transitive : $H \lhd K$ et $K \lhd G$ n'entraînent pas $H \lhd G$.`),
    ], [
      vf(r`Si $H$ est distingué dans $G$, alors $gh = hg$ pour tous $g \in G$, $h \in H$.`, false,
        r`On a seulement $ghg^{-1} \in H$. Par exemple $\mathfrak A_3 = \{\mathrm{id}, (1\,2\,3), (1\,3\,2)\}$ est distingué dans $\mathfrak S_3$, car il est d'indice $2$, mais $(1\,2)$ ne commute pas avec $(1\,2\,3)$.`),
      vf(r`$SL_n(\mathbb R)$ est un sous-groupe distingué de $GL_n(\mathbb R)$.`, true,
        r`C'est le noyau du morphisme $\det$, et un noyau est toujours distingué. On le voit aussi directement : $\det(PAP^{-1}) = \det A = 1$.`),
      qcm(r`Lequel de ces sous-groupes est **toujours** distingué dans $G$ ?`,
        [r`un sous-groupe d'indice $2$`, r`un sous-groupe d'ordre $2$`, r`un sous-groupe cyclique`, r`un sous-groupe engendré par une transposition`],
        r`Pour l'indice $2$, les deux classes à gauche sont $H$ et son complémentaire, de même que les deux classes à droite ; donc $gH = Hg$. Le sous-groupe $\{\mathrm{id}, (1\,2)\}$ de $\mathfrak S_3$ est d'ordre $2$, cyclique, engendré par une transposition, et pas distingué.`),
    ]),

    etape(r`Le groupe quotient`, [
      p(r`Le modèle est $\mathbb Z/n\mathbb Z$. On regroupe les entiers par paquets (les classes modulo $n$), et on calcule directement sur les paquets : « un nombre de la classe de $2$ plus un nombre de la classe de $3$ tombe toujours dans la classe de $5$ ». Le calcul ne dépend pas des représentants choisis. Le quotient généralise cette construction.`),
      def(r`Groupe quotient`, r`Soit $H$ un sous-groupe de $G$. Les classes $gH = \{gh,\ h \in H\}$ forment une partition de $G$ ; leur ensemble est noté $G/H$. Si $H$ est **distingué**, la loi $$(gH)(g'H) = (gg')H$$ est bien définie (elle ne dépend pas des représentants $g$, $g'$), et fait de $G/H$ un groupe, de neutre $H$.`),
      thm(r`Ce qu'il faut retenir`, r`- La projection $\pi : G \to G/H$, $g \mapsto gH$, est un morphisme surjectif de noyau $H$.
- Si $G$ est fini, $|G/H| = \frac{|G|}{|H|}$.
- Si $G$ est abélien, $G/H$ l'est aussi.`),
      att(r`Sans « distingué », la loi n'est pas bien définie : deux représentants d'une même classe peuvent donner des produits dans des classes différentes. C'est pour cette raison que les sous-groupes distingués sont exactement ceux par lesquels on peut quotienter.`),
    ], [
      qcm(r`Si $G$ a $24$ éléments et $H$ est un sous-groupe distingué à $8$ éléments, $G/H$ a :`,
        [r`$3$ éléments`, r`$16$ éléments`, r`$192$ éléments`, r`$8$ éléments`],
        r`$|G/H| = \frac{24}{8} = 3$ : c'est le nombre de classes, chacune de taille $8$. C'est donc un groupe cyclique, $3$ étant premier.`),
      vf(r`Le neutre du groupe quotient $G/H$ est la classe $H$ elle-même.`, true,
        r`C'est la classe de $e$ : $eH = H$. Dans $\mathbb Z/n\mathbb Z$, c'est la classe de $0$, c'est-à-dire $n\mathbb Z$.`),
      vf(r`On peut munir $G/H$ d'une structure de groupe par la loi $(gH)(g'H) = gg'H$ pour n'importe quel sous-groupe $H$.`, false,
        r`Il faut que $H$ soit distingué, sinon la loi dépend des représentants choisis.`),
    ]),

    etape(r`Le théorème d'isomorphisme`, [
      thm(r`Premier théorème d'isomorphisme`, r`Si $f : G \to G'$ est un morphisme de groupes, alors $\mathrm{Ker} f$ est distingué dans $G$ et $$G/\mathrm{Ker} f \simeq \mathrm{Im} f,$$ par l'isomorphisme $g\,\mathrm{Ker} f \mapsto f(g)$. En particulier, si $G$ est fini, $|G| = |\mathrm{Ker} f| \times |\mathrm{Im} f|$.`),
      met(r`Identifier un quotient $G/H$`, r`Chercher un morphisme **surjectif** de $G$ vers un groupe connu, dont le **noyau** est exactement $H$. Le quotient est alors isomorphe à ce groupe connu. Il y a donc trois vérifications à faire : l'application est un morphisme, elle est surjective, et son noyau est égal à $H$.`),
      ex(r`- $\det : GL_n(K) \to K^*$ est surjectif de noyau $SL_n(K)$, donc $GL_n(K)/SL_n(K) \simeq K^*$.
- $t \mapsto e^{2i\pi t}$, de $\mathbb R$ dans $\mathbb U$, est surjectif de noyau $\mathbb Z$ : $\mathbb R/\mathbb Z \simeq \mathbb U$.
- $z \mapsto |z|$, de $\mathbb C^*$ dans $\mathbb R_+^*$, est surjectif de noyau $\mathbb U$ : $\mathbb C^*/\mathbb U \simeq \mathbb R_+^*$.
- La signature $\mathfrak S_n \to \{\pm 1\}$, $n \ge 2$, donne $\mathfrak S_n/\mathfrak A_n \simeq \{\pm 1\}$, d'où $|\mathfrak A_n| = \frac{n!}{2}$.`),
    ], [
      qcm(r`Le groupe quotient $\mathbb R/\mathbb Z$ est isomorphe à :`,
        [r`$\mathbb U$, le cercle unité`, r`$\mathbb R$`, r`$\{0\}$`, r`$\mathbb Z$`],
        r`Le morphisme $t \mapsto e^{2i\pi t}$ est surjectif sur $\mathbb U$, de noyau $\mathbb Z$. Intuitivement : on enroule la droite réelle sur un cercle de longueur $1$.`),
      vf(r`$\mathfrak S_n/\mathfrak A_n$ a deux éléments pour tout $n \ge 2$.`, true,
        r`La signature est un morphisme surjectif sur $\{\pm 1\}$ dès $n \ge 2$, de noyau $\mathfrak A_n$.`),
      qcm(r`Pour montrer que $O_n(\mathbb R)/SO_n(\mathbb R) \simeq \{\pm 1\}$, on utilise le morphisme :`,
        [r`$\det$, qui est surjectif de $O_n(\mathbb R)$ sur $\{\pm 1\}$`, r`la trace`, r`$A \mapsto A^{-1}$`, r`$A \mapsto A^\top$`],
        r`Une matrice orthogonale a un déterminant $\pm 1$ ; les deux valeurs sont atteintes ($I_n$ et une réflexion), et le noyau est $SO_n(\mathbb R)$. La trace n'est pas un morphisme pour le produit.`),
    ]),
  ),

  niveau(r`Actions de groupes`,
    r`Savoir ce qu'est une action, une orbite et un stabilisateur, utiliser la relation orbite-stabilisateur et la formule des classes, et voir la conjugaison comme une action.`,

    etape(r`Action, orbites, stabilisateurs`, [
      p(r`Un groupe « agit » sur un ensemble quand chacun de ses éléments déplace les points de cet ensemble, de façon compatible avec la loi du groupe. Les rotations de centre $O$ agissent sur les points du plan ; les permutations de $\{1, \dots, n\}$ agissent sur les nombres $1, \dots, n$ ; les isométries d'un cube agissent sur ses sommets, ses faces, ses arêtes.`),
      def(r`Action de groupe`, r`Une action de $G$ sur un ensemble $X$ est une application $(g, x) \mapsto g \cdot x$ de $G \times X$ dans $X$ telle que $e \cdot x = x$ et $g \cdot (h \cdot x) = (gh) \cdot x$. Cela revient à se donner un morphisme de $G$ dans le groupe $\mathfrak S(X)$ des bijections de $X$.`),
      def(r`Orbite, stabilisateur`, r`- L'**orbite** de $x$ est $G \cdot x = \{g \cdot x,\ g \in G\}$, l'ensemble des points où l'on peut envoyer $x$.
- Le **stabilisateur** de $x$ est $G_x = \{g \in G,\ g \cdot x = x\}$, l'ensemble des éléments qui ne bougent pas $x$. C'est un sous-groupe de $G$.
- Les orbites forment une **partition** de $X$. L'action est **transitive** s'il n'y a qu'une orbite.`),
      fig(ORBITES),
      ex(r`$GL_n(\mathbb R)$ agit sur $\mathbb R^n$ par $A \cdot x = Ax$. Il y a deux orbites : $\{0\}$, et tous les vecteurs non nuls (on peut envoyer n'importe quel vecteur non nul sur n'importe quel autre).`),
    ], [
      vf(r`Deux orbites d'une même action sont soit disjointes, soit égales.`, true,
        r`Les orbites sont les classes d'une relation d'équivalence ($x \sim y$ si $y = g \cdot x$ pour un $g$) : elles forment une partition.`),
      qcm(r`Le groupe des rotations de centre $O$ agit sur le plan. L'orbite d'un point $M \ne O$ est :`,
        [r`le cercle de centre $O$ passant par $M$`, r`la droite $(OM)$`, r`le plan tout entier`, r`$\{M\}$`],
        r`Les rotations de centre $O$ conservent la distance à $O$, et on atteint tout point du cercle avec l'angle convenable.`),
      vf(r`Le stabilisateur d'un point est un sous-groupe de $G$.`, true,
        r`Le neutre $e$ fixe $x$. Si $g$ et $h$ fixent $x$, alors $gh$ et $g^{-1}$ le fixent aussi.`),
    ]),

    etape(r`Orbite-stabilisateur et formule des classes`, [
      thm(r`Relation orbite-stabilisateur`, r`Si $G$ est fini, pour tout $x \in X$ : $$|G \cdot x| = \frac{|G|}{|G_x|}, \qquad \text{soit} \qquad |G| = |G \cdot x| \times |G_x|.$$ Idée : l'application $gG_x \mapsto g \cdot x$ est une bijection entre les classes de $G_x$ et les points de l'orbite.`),
      met(r`Compter les éléments d'un groupe de symétries`, r`On fait agir le groupe sur des objets bien choisis, si possible de façon transitive, puis on multiplie la taille de l'orbite par celle du stabilisateur.

Par exemple, les rotations qui laissent un cube stable agissent transitivement sur ses $6$ faces. Celles qui fixent une face donnée sont les $4$ rotations d'axe passant par les centres de cette face et de la face opposée (angles $0$, $\frac\pi2$, $\pi$, $\frac{3\pi}2$). Il y a donc $6 \times 4 = 24$ rotations.`),
      thm(r`Formule des classes`, r`Si $G$ fini agit sur $X$ fini, et si $x_1, \dots, x_r$ sont des représentants des orbites (un par orbite) : $$|X| = \sum_{i=1}^r |G \cdot x_i| = \sum_{i=1}^r \frac{|G|}{|G_{x_i}|}.$$ C'est simplement le fait que les orbites partitionnent $X$, avec la relation orbite-stabilisateur.`),
      att(r`Un même groupe peut se compter de plusieurs façons, et c'est un bon contrôle. Pour les rotations du cube, on peut partir des $8$ sommets : chacun est fixé par $3$ rotations, autour d'une grande diagonale, ce qui donne $8 \times 3 = 24$. On peut aussi partir des $12$ arêtes : chacune est laissée stable par $2$ rotations, l'identité et un demi-tour, ce qui donne $12 \times 2 = 24$.`),
    ], [
      qcm(r`Un groupe $G$ de $30$ éléments agit sur un ensemble, et le stabilisateur d'un point $x$ a $5$ éléments. L'orbite de $x$ a :`,
        [r`$6$ éléments`, r`$5$ éléments`, r`$25$ éléments`, r`$150$ éléments`],
        r`D'après la relation orbite-stabilisateur, $|G \cdot x| = \frac{30}{5} = 6$.`),
      vf(r`Quand un groupe fini agit sur un ensemble, la taille d'une orbite divise toujours l'ordre du groupe.`, true,
        r`Si $G$ est fini, on a $|G| = |G \cdot x| \times |G_x|$, donc $|G \cdot x|$ divise $|G|$.`),
      qcm(r`Les rotations qui laissent un tétraèdre régulier stable agissent transitivement sur ses $4$ sommets, et $3$ d'entre elles fixent un sommet donné. Il y a donc :`,
        [r`$12$ rotations`, r`$7$ rotations`, r`$24$ rotations`, r`$4$ rotations`],
        r`L'orbite d'un sommet a $4$ éléments et son stabilisateur en a $3$, donc il y a $4 \times 3 = 12$ rotations. Le leurre $24$ compte aussi les isométries qui renversent l'orientation (réflexions, etc.).`),
    ]),

    etape(r`L'action par conjugaison`, [
      p(r`Un groupe agit sur lui-même par conjugaison : $g \cdot x = gxg^{-1}$. Cette action fait apparaître trois notions du programme d'un seul coup.`),
      def(r`Ce que donne la conjugaison`, r`- Ses orbites sont les **classes de conjugaison** : $x$ et $y$ sont conjugués s'il existe $g$ avec $y = gxg^{-1}$.
- Les points fixes sont les éléments qui commutent avec tout le monde : le **centre** $Z(G) = \{x \in G,\ gx = xg \text{ pour tout } g\}$.
- Pour chaque $g$, l'application $x \mapsto gxg^{-1}$ est un automorphisme de $G$, dit **intérieur**. Ils forment un groupe $\mathrm{Int}(G)$, et $\mathrm{Int}(G) \simeq G/Z(G)$ (premier théorème d'isomorphisme, avec le morphisme $g \mapsto (x \mapsto gxg^{-1})$, de noyau $Z(G)$).`),
      ex(r`$GL_n(K)$ agit par conjugaison sur les matrices : $P \cdot A = PAP^{-1}$. Les orbites sont les classes de matrices **semblables**. Le centre de $GL_n(K)$ est formé des matrices scalaires $\lambda I_n$, $\lambda \ne 0$.`),
      thm(r`Le centre d'un $p$-groupe`, r`Si $|G| = p^n$ avec $p$ premier et $n \ge 1$, alors le centre $Z(G)$ n'est pas réduit à $\{e\}$.

En effet, la formule des classes pour la conjugaison s'écrit $|G| = |Z(G)| + \sum \frac{|G|}{|G_{x_i}|}$, la somme portant sur les classes à plus d'un élément. Chaque terme de la somme divise $p^n$ et est différent de $1$, donc il est divisible par $p$. Comme $|G|$ l'est aussi, $p$ divise $|Z(G)|$, et $Z(G)$ a au moins $p$ éléments.`),
    ], [
      vf(r`Dans un groupe abélien, chaque classe de conjugaison n'a qu'un élément.`, true,
        r`Dans un groupe abélien, $gxg^{-1} = x$ pour tous $g$ et $x$, donc chaque élément n'est conjugué qu'à lui-même. Le centre est alors le groupe tout entier.`),
      vf(r`Deux matrices de $GL_n(\mathbb R)$ sont conjuguées dans ce groupe si et seulement si elles sont semblables.`, true,
        r`C'est exactement la définition : $B = PAP^{-1}$ avec $P$ inversible.`),
      qcm(r`Si $Z(G) = \{e\}$, le groupe $\mathrm{Int}(G)$ des automorphismes intérieurs est :`,
        [r`isomorphe à $G$`, r`réduit à l'identité`, r`abélien`, r`isomorphe à $Z(G)$`],
        r`$\mathrm{Int}(G) \simeq G/Z(G) = G/\{e\} \simeq G$. Le leurre « réduit à l'identité » correspond au cas opposé : $G$ abélien, où $Z(G) = G$.`),
    ]),
  ),

  niveau(r`Le groupe symétrique`,
    r`Décomposer une permutation en cycles, en déduire son ordre, savoir que les transpositions engendrent $\mathfrak S_n$, calculer une signature et connaître le groupe alterné.`,

    etape(r`Permutations et cycles`, [
      p(r`Une permutation de $\{1, \dots, n\}$ est une façon de mélanger ces nombres. Elles forment le groupe $\mathfrak S_n$, à $n!$ éléments, pour la composition. Pour les écrire, on suit chaque nombre : où il va, puis où va son image, jusqu'à revenir au point de départ. On découvre ainsi des « cycles ».`),
      labo('permutations'),
      def(r`Cycle`, r`Si $a_1, \dots, a_k$ sont distincts, le **cycle** $(a_1\,a_2\,\dots\,a_k)$ envoie $a_1$ sur $a_2$, $a_2$ sur $a_3$, …, $a_k$ sur $a_1$, et fixe tout le reste. C'est un $k$-cycle ; un $2$-cycle s'appelle une **transposition**. Son **support** est $\{a_1, \dots, a_k\}$.`),
      thm(r`Décomposition en cycles`, r`Toute permutation s'écrit comme produit de cycles à **supports disjoints**, de façon unique à l'ordre près. Des cycles à supports disjoints commutent. L'**ordre** de la permutation est le **ppcm** des longueurs de ses cycles.`),
      ex(r`Soit $\sigma$ la permutation qui envoie $1$ sur $3$, $2$ sur $5$, $3$ sur $4$, $4$ sur $1$ et $5$ sur $2$. En partant de $1$, on parcourt $1 \to 3 \to 4 \to 1$. En partant de $2$, on parcourt $2 \to 5 \to 2$. Donc $\sigma = (1\,3\,4)(2\,5)$, et son ordre est $\mathrm{ppcm}(3, 2) = 6$.`),
      att(r`Le produit se lit de **droite à gauche**, comme une composée de fonctions : $(1\,2)(2\,3)$ applique d'abord $(2\,3)$. Et l'ordre est le ppcm, pas la somme ni le produit des longueurs : $(1\,2)(3\,4)$ est d'ordre $2$, pas $4$.`),
    ], [
      qcm(r`L'ordre de $(1\,2\,3)(4\,5\,6\,7)$ dans $\mathfrak S_7$ est :`,
        [r`$12$`, r`$7$`, r`$4$`, r`$3$`],
        r`Les cycles sont à supports disjoints : l'ordre est $\mathrm{ppcm}(3, 4) = 12$. Le leurre $7$ additionne les longueurs.`),
      vf(r`$(1\,2)$ et $(3\,4)$ commutent.`, true,
        r`Leurs supports $\{1, 2\}$ et $\{3, 4\}$ sont disjoints : elles agissent sur des nombres différents.`),
      vf(r`$(1\,2)$ et $(2\,3)$ commutent.`, false,
        r`$(1\,2)(2\,3)$ envoie $1$ sur $2$, alors que $(2\,3)(1\,2)$ envoie $1$ sur $3$. Les deux transpositions déplacent toutes les deux le $2$ : leurs supports ne sont pas disjoints.`),
    ]),

    etape(r`Les transpositions engendrent tout`, [
      p(r`Pour remettre un jeu de cartes dans n'importe quel ordre, il suffit d'échanger des cartes deux par deux. C'est exactement le résultat suivant.`),
      thm(r`Générateurs de $\mathfrak S_n$`, r`- Un $k$-cycle est produit de $k - 1$ transpositions : $(a_1\,a_2\,\dots\,a_k) = (a_1\,a_2)(a_2\,a_3)\cdots(a_{k-1}\,a_k)$.
- Donc les transpositions engendrent $\mathfrak S_n$.
- Les seules transpositions $(1\,k)$, $2 \le k \le n$, suffisent, car $(i\,j) = (1\,i)(1\,j)(1\,i)$.`),
      thm(r`Conjuguer un cycle`, r`Pour toute permutation $\sigma$ : $$\sigma\,(a_1\,\dots\,a_k)\,\sigma^{-1} = (\sigma(a_1)\,\dots\,\sigma(a_k)).$$ On renomme simplement les éléments du cycle avec $\sigma$. Conséquence : deux permutations sont conjuguées dans $\mathfrak S_n$ si et seulement si elles ont le même **type**, c'est-à-dire les mêmes longueurs de cycles dans leur décomposition.`),
      ex(r`Dans $\mathfrak S_4$, les types possibles sont : l'identité, les transpositions, les doubles transpositions comme $(1\,2)(3\,4)$, les $3$-cycles, les $4$-cycles. Cela fait $5$ classes de conjugaison.`),
    ], [
      qcm(r`$(1\,2)\,(3\,4\,5)\,(1\,2)^{-1}$ est égal à :`,
        [r`$(3\,4\,5)$`, r`$(1\,4\,5)$`, r`$(1\,2)(3\,4\,5)$`, r`$(5\,4\,3)$`],
        r`On renomme les éléments du cycle avec $(1\,2)$, qui fixe $3$, $4$ et $5$ : le cycle ne change donc pas. C'est cohérent, car les supports sont disjoints et les deux permutations commutent.`),
      vf(r`$(1\,2\,3)$ et $(1\,2)(3\,4)$ sont conjuguées dans $\mathfrak S_4$.`, false,
        r`Elles n'ont pas le même type : un $3$-cycle d'un côté, deux transpositions de l'autre. Leurs ordres diffèrent d'ailleurs ($3$ et $2$).`),
      vf(r`Un $5$-cycle s'écrit comme produit de $4$ transpositions.`, true,
        r`Un $k$-cycle est produit de $k - 1$ transpositions. Par exemple, $(1\,2\,3\,4\,5) = (1\,2)(2\,3)(3\,4)(4\,5)$.`),
    ]),

    etape(r`Signature et groupe alterné`, [
      thm(r`Signature`, r`Il existe un unique morphisme $\varepsilon : \mathfrak S_n \to \{-1, 1\}$ (pour $n \ge 2$) qui vaut $-1$ sur chaque transposition. C'est la **signature**. Ainsi :
- si $\sigma$ est produit de $m$ transpositions, $\varepsilon(\sigma) = (-1)^m$ ;
- un $k$-cycle a pour signature $(-1)^{k-1}$ ;
- une permutation est **paire** si sa signature vaut $1$, **impaire** sinon.`),
      met(r`Calculer une signature`, r`On décompose en cycles disjoints, puis on multiplie les signatures des cycles. Pour $(1\,2)(3\,4\,5)(6\,7)$, on trouve $(-1) \times 1 \times (-1) = 1$ : la permutation est paire. Attention : un cycle de longueur **paire** est **impair**.`),
      def(r`Groupe alterné`, r`$\mathfrak A_n = \mathrm{Ker}\,\varepsilon$ est le groupe des permutations paires. C'est un sous-groupe distingué d'indice $2$ de $\mathfrak S_n$, de cardinal $\frac{n!}{2}$. Pour $n \ge 3$, il est engendré par les $3$-cycles.`),
      ex(r`La signature réapparaît dans le déterminant : $\det A = \sum_{\sigma \in \mathfrak S_n} \varepsilon(\sigma)\,a_{\sigma(1)1}\cdots a_{\sigma(n)n}$. Et la matrice de permutation de $\sigma$ a pour déterminant $\varepsilon(\sigma)$.`),
    ], [
      qcm(r`La signature d'un $4$-cycle est :`,
        [r`$-1$`, r`$1$`, r`$4$`, r`$-4$`],
        r`Un $4$-cycle est un produit de $3$ transpositions, donc sa signature est $(-1)^3 = -1$. Le piège est de se dire que $4$ est pair, donc que le cycle est pair : c'est l'inverse.`),
      vf(r`$\mathfrak A_4$ a $12$ éléments.`, true,
        r`Le groupe $\mathfrak A_4$ contient la moitié des permutations de $\mathfrak S_4$, c'est-à-dire $\frac{4!}{2} = 12$.`),
      vf(r`Le produit de deux permutations impaires est impair.`, false,
        r`La signature est un morphisme : $(-1) \times (-1) = 1$. Le produit est pair. C'est pourquoi les permutations impaires ne forment pas un sous-groupe.`),
    ]),
  ),

  niveau(r`Les groupes de matrices et de transformations`,
    r`Connaître les groupes linéaires, orthogonaux et unitaires, le groupe affine et ses sous-groupes, et les similitudes du plan.`,

    etape(r`Groupes linéaires : $GL$, $SL$, $O$, $SO$, $U$, $SU$`, [
      def(r`Groupe linéaire et groupe spécial linéaire`, r`Soit $E$ un espace vectoriel de dimension finie $n \ge 1$ sur un corps commutatif $K$. $GL(E)$ est le groupe des automorphismes de $E$ ; en matrices, c'est $GL_n(K)$. $SL(E)$ est le noyau de $\det : GL(E) \to K^*$ : il est formé des automorphismes de déterminant $1$. Comme $\det$ est surjectif, $GL(E)/SL(E) \simeq K^*$.`),
      def(r`Groupes orthogonaux`, r`Soit $E$ un espace euclidien. $O(E)$ est le groupe des endomorphismes qui conservent la norme : $\|u(x)\| = \|x\|$. En base orthonormée, leurs matrices vérifient $A^\top A = I_n$. Leur déterminant vaut $\pm 1$. $SO(E)$ est formé de ceux de déterminant $1$, qu'on appelle les **rotations** : c'est un sous-groupe d'indice $2$ de $O(E)$.`),
      def(r`Groupes unitaires`, r`Soit $E$ un espace hermitien, donc complexe. $U(E)$ est formé des endomorphismes qui conservent la norme. En base orthonormée, leurs matrices vérifient $\bar A^\top A = I_n$. Le déterminant est de module $1$, et $SU(E)$ est le noyau de $\det : U(E) \to \mathbb U$.`),
      ex(r`- $SO(2)$ est formé des rotations du plan $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$. Il est **commutatif**, et isomorphe à $\mathbb U$ : à la rotation d'angle $\theta$, on associe $e^{i\theta}$.
- $O(2)$ n'est pas commutatif : deux réflexions d'axes différents ne commutent pas en général.
- $SO(3)$ n'est pas commutatif : tourner d'un quart de tour autour de l'axe des $x$ puis autour de l'axe des $y$ ne donne pas le même résultat que dans l'autre ordre.`),
    ], [
      vf(r`Le groupe $SO(3)$ est commutatif.`, false,
        r`Deux rotations d'axes différents ne commutent pas en général. C'est $SO(2)$, en dimension $2$, qui est commutatif.`),
      qcm(r`Le déterminant d'une matrice orthogonale réelle vaut :`,
        [r`$1$ ou $-1$`, r`toujours $1$`, r`n'importe quel réel non nul`, r`n'importe quel complexe de module $1$`],
        r`En prenant le déterminant dans $A^\top A = I_n$, on obtient $(\det A)^2 = 1$. Les deux valeurs se produisent : $1$ pour une rotation, $-1$ pour une réflexion.`),
      qcm(r`Le cardinal de $GL_2(\mathbb Z/2\mathbb Z)$ est :`,
        [r`$6$`, r`$16$`, r`$4$`, r`$8$`],
        r`La première colonne doit être non nulle, ce qui laisse $2^2 - 1 = 3$ choix. La seconde doit être hors de la droite engendrée par la première, ce qui laisse $2^2 - 2 = 2$ choix. Il y a donc $3 \times 2 = 6$ matrices inversibles. Le leurre $16$ compte toutes les matrices, inversibles ou non.`),
    ]),

    etape(r`Groupe affine, translations, homothéties`, [
      p(r`On passe des vecteurs aux points. Une application affine $f$ d'un espace affine $E$, c'est une application linéaire $\vec f$ (sa **partie linéaire**) suivie d'un déplacement d'origine : $f(M) = f(O) + \vec f(\overrightarrow{OM})$.`),
      def(r`Groupe affine`, r`$GA(E)$ est le groupe des bijections affines de $E$. L'application $f \mapsto \vec f$ est un morphisme surjectif de $GA(E)$ sur $GL(\vec E)$. Son noyau est le groupe des **translations**, qui est donc distingué dans $GA(E)$.`),
      def(r`Homothéties et translations`, r`L'homothétie de centre $\Omega$ et de rapport $\lambda \ne 0$ envoie $M$ sur $\Omega + \lambda\overrightarrow{\Omega M}$ ; sa partie linéaire est $\lambda\,\mathrm{id}$. L'ensemble $HT(E)$ des homothéties et des translations est un sous-groupe de $GA(E)$ : ce sont exactement les applications affines dont la partie linéaire est une homothétie vectorielle $\lambda\,\mathrm{id}$ avec $\lambda \ne 0$.`),
      thm(r`Composer deux homothéties`, r`La composée d'une homothétie de rapport $\lambda$ et d'une homothétie de rapport $\mu$ a pour partie linéaire $\lambda\mu\,\mathrm{id}$. C'est :
- une homothétie de rapport $\lambda\mu$ si $\lambda\mu \ne 1$ ;
- une **translation** si $\lambda\mu = 1$.`),
      att(r`L'ensemble des homothéties seul n'est pas un groupe : la composée de l'homothétie de centre $A$ et de rapport $2$ avec celle de centre $B \ne A$ et de rapport $\frac12$ est une translation non nulle. Il faut ajouter les translations.`),
    ], [
      vf(r`Dans un plan affine réel, la composée de deux homothéties est toujours une homothétie.`, false,
        r`Si le produit des rapports vaut $1$ (et que les centres diffèrent), on obtient une translation non nulle.`),
      vf(r`Le groupe des translations est distingué dans le groupe affine.`, true,
        r`Le groupe des translations est le noyau du morphisme $f \mapsto \vec f$, et un noyau est toujours distingué.`),
      qcm(r`La composée de l'homothétie de rapport $3$ et de centre $A$ avec celle de rapport $-2$ et de centre $B$ est :`,
        [r`une homothétie de rapport $-6$`, r`une homothétie de rapport $1$`, r`une translation`, r`une homothétie de rapport $6$`],
        r`La partie linéaire est $3 \times (-2)\,\mathrm{id} = -6\,\mathrm{id}$, et $-6 \ne 1$ : c'est une homothétie de rapport $-6$.`),
    ]),

    etape(r`Isométries et similitudes du plan`, [
      def(r`Isométries, déplacements`, r`Soit $E$ un espace affine euclidien. Une **isométrie** conserve les distances ; elle est automatiquement affine, de partie linéaire dans $O(\vec E)$. Un **déplacement** est une isométrie dont la partie linéaire est dans $SO(\vec E)$ (elle conserve l'orientation). Les déplacements forment un sous-groupe d'indice $2$ du groupe des isométries.`),
      def(r`Similitudes du plan`, r`Une **similitude** multiplie toutes les distances par un même réel $k > 0$, son **rapport**. Dans le plan identifié à $\mathbb C$ :
- les similitudes **directes** sont les $z \mapsto az + b$, avec $a \ne 0$ ;
- les similitudes **indirectes** sont les $z \mapsto a\bar z + b$, avec $a \ne 0$.

Le rapport est $|a|$. Les similitudes forment un groupe, et les directes un sous-groupe d'indice $2$.`),
      thm(r`Forme réduite`, r`Une similitude directe $z \mapsto az + b$ qui n'est pas une translation ($a \ne 1$) a un **unique point fixe** $\omega = \frac{b}{1 - a}$. C'est la composée de la rotation de centre $\omega$ et d'angle $\arg a$ avec l'homothétie de centre $\omega$ et de rapport $|a|$, ces deux transformations commutant.`),
      ex(r`Prenons $z \mapsto (1 + i)z + 1$. Ici $a = 1 + i = \sqrt2\,e^{i\pi/4}$ et $b = 1$. C'est donc la similitude de rapport $\sqrt2$, d'angle $\frac\pi4$ et de centre $\omega = \frac{1}{1 - (1 + i)} = \frac{1}{-i} = i$.`),
    ], [
      qcm(r`La similitude $z \mapsto 2i\,z + 3$ a pour rapport et angle :`,
        [r`rapport $2$, angle $\frac\pi2$`, r`rapport $2$, angle $0$`, r`rapport $3$, angle $\frac\pi2$`, r`rapport $2i$, angle $\pi$`],
        r`Ici $a = 2i = 2e^{i\pi/2}$, donc le rapport est $|a| = 2$ et l'angle est $\arg a = \frac\pi2$. Le terme $3$ change seulement la position du centre.`),
      vf(r`Toute similitude directe du plan qui n'est pas une translation a un unique point fixe.`, true,
        r`Une telle similitude s'écrit $z \mapsto az + b$ avec $a \ne 1$. L'équation $az + b = z$ a alors une solution et une seule, $z = \frac{b}{1 - a}$.`),
      vf(r`$z \mapsto \bar z$ est une similitude directe.`, false,
        r`C'est la réflexion d'axe réel, une similitude **indirecte** (de rapport $1$) : elle renverse l'orientation.`),
    ]),
  ),

  niveau(r`Isométries laissant une figure stable`,
    r`Connaître le groupe diédral d'un polygone régulier, et les groupes de symétries du tétraèdre régulier et du cube.`,

    etape(r`Le groupe diédral`, [
      p(r`Les isométries du plan qui laissent un polygone régulier stable fixent forcément son centre $O$ (c'est l'isobarycentre des sommets). Il n'en reste donc que deux sortes : des rotations de centre $O$, et des réflexions d'axe passant par $O$.`),
      thm(r`Le groupe diédral $D_n$`, r`Pour $n \ge 3$, le groupe des isométries laissant stable un polygone régulier à $n$ côtés a $2n$ éléments :
- les $n$ rotations $r^k$ de centre $O$ et d'angle $\frac{2k\pi}{n}$, $0 \le k \le n - 1$ ;
- les $n$ réflexions d'axes passant par $O$ et par un sommet ou le milieu d'un côté.

Si $r$ est la rotation d'angle $\frac{2\pi}n$ et $s$ une réflexion, alors $srs^{-1} = r^{-1}$ : conjuguer une rotation par une réflexion change le sens de l'angle.`),
      fig(CARRE),
      thm(r`Produit de deux réflexions`, r`La composée de deux réflexions d'axes passant par $O$ et faisant un angle $\theta$ est la rotation de centre $O$ et d'angle $2\theta$. Ainsi $D_n$ est engendré par deux réflexions d'axes faisant un angle $\frac\pi n$.`),
      ex(r`- $D_3$, le groupe du triangle équilatéral, agit fidèlement sur les $3$ sommets : il est isomorphe à $\mathfrak S_3$ (les deux ont $6$ éléments).
- $D_n$ n'est pas commutatif pour $n \ge 3$. Son centre est $\{\mathrm{id}\}$ si $n$ est impair, et $\{\mathrm{id}, r^{n/2}\}$ (la symétrie centrale) si $n$ est pair.`),
    ], [
      qcm(r`Le groupe des isométries qui laissent stable un hexagone régulier a :`,
        [r`$12$ éléments`, r`$6$ éléments`, r`$720$ éléments`, r`$24$ éléments`],
        r`Le groupe diédral $D_n$ a $2n$ éléments. Pour $n = 6$, il y a $6$ rotations et $6$ réflexions, soit $12$ éléments. Le leurre $720 = 6!$ compterait toutes les permutations des sommets, mais une isométrie doit garder les sommets voisins voisins.`),
      vf(r`La composée de deux réflexions dont les axes font un angle $\frac\pi4$ est un quart de tour.`, true,
        r`L'angle de la rotation est le double de l'angle entre les axes : $2 \times \frac\pi4 = \frac\pi2$.`),
      vf(r`Le groupe des isométries du triangle équilatéral est commutatif.`, false,
        r`Il est isomorphe à $\mathfrak S_3$, qui n'est pas commutatif ; par exemple $srs^{-1} = r^{-1} \ne r$.`),
    ]),

    etape(r`Le tétraèdre régulier et le cube`, [
      p(r`Dans l'espace, on distingue les **déplacements**, qui conservent l'orientation, des **isométries** en général. Les déplacements qui laissent stable un tétraèdre ou un cube fixent son centre : ce sont donc des rotations. Pour trouver la structure du groupe, on cherche des objets sur lesquels il agit : sommets, faces, diagonales.`),
      thm(r`Tétraèdre régulier`, r`Les isométries qui laissent stable un tétraèdre régulier agissent sur ses $4$ sommets, et chaque permutation des sommets est réalisée par exactement une isométrie. Le groupe des isométries est isomorphe à $\mathfrak S_4$ ($24$ éléments), et celui des déplacements à $\mathfrak A_4$ ($12$ éléments).`),
      thm(r`Cube`, r`Le groupe des déplacements qui laissent un cube stable a $6 \times 4 = 24$ éléments, comme on l'a vu en le faisant agir sur les $6$ faces. Il agit aussi sur les $4$ grandes diagonales du cube, et seule l'identité les laisse toutes stables. On obtient donc un morphisme injectif vers $\mathfrak S_4$, qui a aussi $24$ éléments : c'est un isomorphisme. Le groupe de **toutes** les isométries du cube a $48$ éléments : il contient la symétrie centrale $-\mathrm{id}$, qui commute avec tout, et il est isomorphe à $\mathfrak S_4 \times \mathbb Z/2\mathbb Z$.`),
      att(r`Le même groupe abstrait $\mathfrak S_4$ apparaît deux fois, mais pour deux groupes différents : les **isométries** du tétraèdre, et les **déplacements** du cube. Les déplacements du tétraèdre ne forment que $\mathfrak A_4$.`),
    ], [
      qcm(r`Le groupe des déplacements qui laissent stable un cube est isomorphe à :`,
        [r`$\mathfrak S_4$`, r`$\mathfrak A_4$`, r`$\mathfrak S_8$`, r`$\mathfrak S_6$`],
        r`Il agit fidèlement sur les $4$ grandes diagonales : seule l'identité les laisse toutes stables. Comme il a $24 = 4!$ éléments, il est isomorphe à $\mathfrak S_4$. Le leurre $\mathfrak S_8$ croit qu'on peut permuter les $8$ sommets n'importe comment.`),
      qcm(r`Le groupe des déplacements qui laissent stable un tétraèdre régulier est isomorphe à :`,
        [r`$\mathfrak A_4$`, r`$\mathfrak S_4$`, r`$\mathbb Z/12\mathbb Z$`, r`$D_6$`],
        r`Ce sont les permutations paires des $4$ sommets : $12$ éléments. $\mathfrak S_4$ est le groupe de toutes les isométries, réflexions comprises.`),
      vf(r`Le groupe de toutes les isométries d'un cube a $48$ éléments.`, true,
        r`Le groupe contient $24$ déplacements, et autant d'isométries qui renversent l'orientation (les composées des déplacements avec $-\mathrm{id}$).`),
    ]),
  ),
);
