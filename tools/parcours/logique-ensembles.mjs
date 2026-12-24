import { r, chapitre, niveau, etape, p, def, thm, ex, att, met, fig, labo, vf, qcm } from './_outils.mjs';

// Une relation d'équivalence découpe l'ensemble en classes.
const CLASSES = {
  x: [-3.2, 3.2], y: [-1.7, 1.7], axes: false,
  legende: r`Les entiers de $0$ à $8$, rangés par leur reste modulo $3$. Chaque élément est dans une case et une seule : les classes forment une **partition**. L'ensemble quotient a ici trois éléments : les trois cases.`,
  el: [
    { t: 'poly', pts: [[-3, -1.4], [3, -1.4], [3, 1.4], [-3, 1.4]] },
    { t: 'seg', a: [-1, -1.4], b: [-1, 1.4], c: 'm' }, { t: 'seg', a: [1, -1.4], b: [1, 1.4], c: 'm' },
    ...[0, 1, 2].flatMap(c => [0, 1, 2].map(k => ({ t: 'pt', p: [-2 + 2 * c + 0.1 * (k - 1), 0.85 - 0.85 * k], n: String(c + 3 * k), pos: 'e' }))),
  ],
};
// Parcours en diagonale de N × N.
const DIAGONALE = {
  x: [-0.6, 4.4], y: [-0.6, 3.6], axes: false,
  legende: r`On parcourt $\mathbb N \times \mathbb N$ diagonale après diagonale : d'abord $(0, 0)$, puis les deux couples de somme $1$, puis les trois couples de somme $2$, et ainsi de suite. Chaque diagonale est finie, donc chaque couple est atteint au bout d'un nombre fini d'étapes.`,
  el: [
    ...[1, 2, 3].map(s => ({ t: 'seg', a: [s, 0], b: [0, s], fleche: true, c: 'm' })),
    ...[0, 1, 2, 3, 4].flatMap(x => [0, 1, 2, 3].filter(y => x + y <= 4).map(y => ({ t: 'pt', p: [x, y], ...(x + y <= 1 ? { n: `(${x} ; ${y})`, pos: 'ne' } : {}) }))),
  ],
};

export default chapitre(
  r`Ce chapitre fournit la grammaire de toutes tes copies : nier une phrase, organiser une preuve, dire qu'une application est injective, passer au quotient. Aucun sujet ne porte dessus en entier, mais beaucoup de premières questions s'y ramènent. En 2026, la première épreuve s'ouvrait par une série d'affirmations à déclarer vraies ou fausses, **en justifiant**.`,

  niveau(r`Raisonner et rédiger`,
    r`Nier une phrase, choisir un type de preuve et justifier un « vrai ou faux ».`,
    etape(r`Lire et nier une phrase`, [
      p(r`« Tous les élèves ont réussi. » Pour contredire cette phrase, il ne faut pas montrer que tous ont échoué : il suffit d'en trouver **un** qui a échoué. Toute la négation tient dans cette remarque.`),
      thm(r`Règles de négation`, r`- La négation de « pour tout $x$, $P(x)$ » est « il existe $x$ tel que $P(x)$ soit fausse ».
- La négation de « il existe $x$ tel que $P(x)$ » est « pour tout $x$, $P(x)$ est fausse ».
- La négation de « $P$ et $Q$ » est « non $P$ **ou** non $Q$ ».
- La négation de « si $P$, alors $Q$ » est « $P$ est vraie **et** $Q$ est fausse ».`),
      ex(r`La phrase « $f$ est croissante sur $\mathbb R$ » signifie : pour tous réels $x$ et $y$, si $x \le y$, alors $f(x) \le f(y)$. Sa négation est donc : il existe deux réels $x \le y$ tels que $f(x) > f(y)$. Une fonction qui n'est pas croissante n'est pas forcément décroissante : par exemple, $\sin$ n'est ni l'une ni l'autre sur $\mathbb R$.`),
      att(r`L'ordre des quantificateurs compte. « Pour tout $x$, il existe $y$ tel que $x < y$ » est vrai dans $\mathbb R$ : on choisit $y$ après $x$. « Il existe $y$ tel que, pour tout $x$, $x < y$ » est faux : ce $y$ devrait être plus grand que tous les réels, donc plus grand que lui-même.`),
    ], [
      qcm(r`La négation de « $f$ s'annule au moins une fois sur $\mathbb R$ » est :`, [r`pour tout $x \in \mathbb R$, $f(x) \neq 0$`, r`il existe $x \in \mathbb R$ tel que $f(x) \neq 0$`, r`pour tout $x \in \mathbb R$, $f(x) = 0$`, r`$f$ s'annule plusieurs fois`], r`La phrase dit « il existe $x$ tel que $f(x) = 0$ ». Sa négation commence donc par « pour tout $x$ ».`),
      vf(r`La négation de « si $n$ est multiple de $4$, alors $n$ est pair » est « si $n$ est multiple de $4$, alors $n$ est impair ».`, false, r`La phrase sous-entend « pour tout entier $n$ », et la négation d'une implication n'est pas une implication. La bonne négation est donc : « il existe un entier $n$ multiple de $4$ **et** impair ».`),
      vf(r`Une suite réelle qui n'est pas majorée tend vers $+\infty$.`, false, r`Dire que $(u_n)$ n'est pas majorée, c'est dire que pour tout réel $M$ il existe **un** rang $n$ avec $u_n > M$. Cela n'impose rien aux autres rangs. Par exemple, posons $u_n = n$ si $n$ est pair et $u_n = 0$ si $n$ est impair. Cette suite n'est pas majorée, et elle n'a pas de limite.`),
    ]),
    etape(r`Choisir sa preuve`, [
      met(r`Cinq façons de prouver « si $P$, alors $Q$ »`, r`- **Directement** : on suppose $P$ et on aboutit à $Q$.
- **Par contraposée** : on suppose que $Q$ est fausse et on montre que $P$ est fausse. Les deux implications sont équivalentes, donc prouver l'une, c'est prouver l'autre.
- **Par l'absurde** : on suppose $P$ vraie et $Q$ fausse, et on cherche une contradiction.
- **Par disjonction de cas** : on partage la situation en plusieurs cas, et on les traite tous, sans en oublier.
- **Par récurrence**, quand l'énoncé dépend d'un entier.`),
      ex(r`Montrons que si $n^2$ est pair, alors $n$ est pair. La contraposée est : si $n$ est impair, alors $n^2$ est impair. Soit $n$ un entier impair. Il existe un entier $k$ tel que $n = 2k + 1$. Alors $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, donc $n^2$ est impair. La contraposée est démontrée, donc l'énoncé de départ aussi.`, r`Une contraposée`),
      met(r`Rédiger une récurrence`, r`1. Écris la propriété $\mathcal P(n)$ sans « pour tout $n$ » dedans. 2. Vérifie le premier rang. 3. Prends **un** entier $n$, au moins égal au premier rang, pour lequel $\mathcal P(n)$ est vraie, et montre $\mathcal P(n + 1)$. 4. Conclus en une phrase.

Si la preuve de $\mathcal P(n + 1)$ a besoin de plusieurs rangs précédents, suppose que $\mathcal P(0), \dots, \mathcal P(n)$ sont toutes vraies : c'est la récurrence forte.`),
      att(r`Ne confonds pas la **contraposée** et la **réciproque**. La réciproque de « si $P$, alors $Q$ » est « si $Q$, alors $P$ », et elle peut être fausse alors que l'énoncé de départ est vrai. Par exemple, « si $x = 2$, alors $x^2 = 4$ » est vrai pour tout réel $x$, mais la réciproque est fausse pour $x = -2$.`),
    ], [
      qcm(r`La contraposée de « si $\sum u_n$ converge, alors $u_n \to 0$ » est :`, [r`si $(u_n)$ ne tend pas vers $0$, alors $\sum u_n$ diverge`, r`si $u_n \to 0$, alors $\sum u_n$ converge`, r`si $\sum u_n$ diverge, alors $(u_n)$ ne tend pas vers $0$`, r`$\sum u_n$ converge et $(u_n)$ ne tend pas vers $0$`], r`On nie les deux membres et on échange leur place. « Si $u_n \to 0$, alors $\sum u_n$ converge » est la réciproque : elle est fausse, comme le montre $\sum\frac1n$. « Si $\sum u_n$ diverge, alors $(u_n)$ ne tend pas vers $0$ » est la contraposée de cette réciproque, donc elle est fausse aussi. « $\sum u_n$ converge et $(u_n)$ ne tend pas vers $0$ » est la négation.`),
      vf(r`Pour montrer que $A \iff B$, on peut montrer « si $A$, alors $B$ », puis « si $A$ est fausse, alors $B$ est fausse ».`, true, r`« Si $A$ est fausse, alors $B$ est fausse » est la contraposée de « si $B$, alors $A$ ». On a donc bien les deux sens.`),
      vf(r`Une récurrence dont l'hérédité est correcte prouve la propriété, même sans vérifier le premier rang.`, false, r`La propriété « $n = n + 1$ » est héréditaire : si $n = n + 1$, alors, en ajoutant $1$ aux deux membres, $n + 1 = n + 2$. Pourtant elle est fausse pour tout $n$.`),
    ]),
    etape(r`Répondre à un « vrai ou faux »`, [
      p(r`Dans ce type de question, la réponse seule ne rapporte rien : c'est la justification qui compte. Il faut donc d'abord décider quelle sorte de justification tu dois écrire.`),
      met(r`Que faut-il écrire ?`, r`- Si l'affirmation dit « pour tout… » et que tu la crois **vraie**, il faut une **preuve générale**. Un exemple ne prouve rien.
- Si elle dit « pour tout… » et que tu la crois **fausse**, un seul **contre-exemple** suffit. Choisis-le le plus simple possible et vérifie-le par écrit.
- Si elle dit « il existe… », c'est l'inverse : un exemple prouve qu'elle est vraie, et il faut une preuve générale pour montrer qu'elle est fausse.`),
      met(r`Où chercher un contre-exemple ?`, r`Essaie d'abord les objets les plus simples.
- Pour les matrices : $0$, $I_2$, $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.
- Pour les suites : $(-1)^n$, $\frac1n$ et $\frac{(-1)^n}{\sqrt n}$.
- Pour les fonctions : $|x|$, $x^3$, $\sqrt x$ et une fonction nulle sauf en un point.
- Pour les groupes et les anneaux : $\mathbb Z/4\mathbb Z$, $\mathbb Z/2\mathbb Z \times \mathbb Z/2\mathbb Z$ et $\mathbb Z/6\mathbb Z$.`),
      ex(r`« Si $A$ et $B$ sont diagonalisables, alors $A + B$ l'est aussi. » C'est **faux**. Prenons $A = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} -1 & 0 \\ 0 & 0 \end{pmatrix}$. La matrice $A$ a deux valeurs propres distinctes, $1$ et $0$ : elle est diagonalisable. La matrice $B$ est diagonale, donc diagonalisable. Mais $A + B = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ a $0$ pour seule valeur propre et n'est pas nulle : elle n'est pas diagonalisable, car une matrice diagonalisable dont la seule valeur propre est $0$ est semblable à la matrice nulle, donc nulle.`, r`Une réponse complète`),
    ], [
      qcm(r`On veut réfuter : « toute matrice $A \in M_2(\mathbb R)$ telle que $A^2 = 0$ est nulle ». Il suffit :`, [r`de donner une matrice non nulle dont le carré est nul`, r`de montrer que la matrice nulle ne convient pas`, r`de prouver que $A^2 = 0$ n'a pas de solution`, r`de vérifier que $0^2 = 0$`], r`L'affirmation commence par « toute » : un seul contre-exemple suffit donc à la réfuter. La matrice $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ convient, car elle n'est pas nulle et son carré est nul.`),
      vf(r`Pour toutes matrices $A, B \in M_2(\mathbb R)$, $(A + B)^2 = A^2 + 2AB + B^2$.`, false, r`On a $(A + B)^2 = A^2 + AB + BA + B^2$. L'égalité est donc vraie si et seulement si $AB = BA$. Prenons $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$. Alors $AB = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $BA = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ : l'égalité est fausse.`),
      vf(r`Tester une formule pour $n = 1, 2, \dots, 100$ suffit à la démontrer pour tout $n \ge 1$.`, false, r`Il reste une infinité de cas à démontrer. Par exemple, $n^2 + n + 41$ est premier pour tous les entiers de $0$ à $39$, mais pas pour $n = 40$ : on trouve $40 \times 41 + 41 = 41^2$.`),
    ]),
  ),

  niveau(r`Applications injectives, surjectives, bijectives`,
    r`Reconnaître et démontrer une injectivité ou une surjectivité, et manier les images d'ensembles.`,
    etape(r`Les définitions, vues avec des flèches`, [
      p(r`Une application $f : E \to F$ fait partir une flèche, et une seule, de **chaque** élément de $E$. Regardons comment ces flèches arrivent dans $F$. Est-ce que deux flèches peuvent arriver au même endroit ? Est-ce que tous les points de $F$ sont atteints ?`),
      labo('applications'),
      def(r`Injective, surjective, bijective`, r`Soit $f : E \to F$.
- $f$ est **injective** si deux éléments différents ont toujours des images différentes. Pour le prouver, on suppose $f(x) = f(x')$ et on montre que $x = x'$.
- $f$ est **surjective** si tout élément de $F$ a au moins un antécédent. Pour le prouver, on prend $y \in F$ et on trouve $x \in E$ tel que $f(x) = y$.
- $f$ est **bijective** si elle est injective et surjective : tout $y \in F$ a exactement un antécédent, noté $f^{-1}(y)$.`),
      att(r`Ces mots dépendent des ensembles choisis, pas seulement de la formule. L'application $x \mapsto x^2$ n'est ni injective ni surjective de $\mathbb R$ dans $\mathbb R$. De $[0, +\infty[$ dans $[0, +\infty[$, elle est bijective.`),
    ], [
      qcm(r`L'application $n \mapsto n + 1$, de $\mathbb N$ dans $\mathbb N$, est :`, [r`injective, mais pas surjective`, r`surjective, mais pas injective`, r`bijective`, r`ni injective ni surjective`], r`Si $n + 1 = m + 1$, alors $n = m$ : l'application est injective. Mais $0$ n'a pas d'antécédent, car $n + 1 \ge 1$ pour tout $n \in \mathbb N$ : elle n'est pas surjective.`),
      vf(r`La fonction $\exp : \mathbb R \to \mathbb R$ est surjective.`, false, r`Elle ne prend que des valeurs strictement positives, donc $-1$ n'a pas d'antécédent. Elle devient bijective si l'on prend $]0, +\infty[$ pour ensemble d'arrivée.`),
      vf(r`L'application $P \mapsto P'$, de $\mathbb R[X]$ dans $\mathbb R[X]$, est surjective.`, true, r`Tout polynôme a une primitive qui est un polynôme, donc il a un antécédent. L'application n'est pas injective, car toutes les constantes ont pour dérivée $0$.`),
    ]),
    etape(r`Composer et compter`, [
      thm(r`Composition`, r`Soient $f : E \to F$ et $g : F \to G$.
- Si $g \circ f$ est injective, alors $f$ est injective.
- Si $g \circ f$ est surjective, alors $g$ est surjective.
- $f$ est bijective si et seulement s'il existe $h : F \to E$ telle que $h \circ f = \mathrm{id}_E$ et $f \circ h = \mathrm{id}_F$. Alors $h = f^{-1}$.`),
      ex(r`Montrons le premier point. On suppose que $g \circ f$ est injective. Soient $x, x' \in E$ tels que $f(x) = f(x')$. En appliquant $g$, on obtient $g(f(x)) = g(f(x'))$. Comme $g \circ f$ est injective, $x = x'$. Donc $f$ est injective.`, r`À savoir refaire`),
      thm(r`Ensembles finis`, r`Soient $E$ et $F$ deux ensembles finis.
- S'il existe une injection de $E$ dans $F$, alors $|E| \le |F|$.
- S'il existe une surjection de $E$ sur $F$, alors $|E| \ge |F|$.
- Si $|E| = |F|$, alors $f : E \to F$ est injective si et seulement si elle est surjective.`),
      p(r`Le dernier point ressemble à une conséquence du théorème du rang : en dimension finie, un endomorphisme est injectif si et seulement s'il est surjectif. Dans les deux cas, l'hypothèse « fini » est indispensable. Par exemple, $n \mapsto n + 1$ est injective de $\mathbb N$ dans $\mathbb N$ sans être surjective, et $P \mapsto P'$ est surjective de $\mathbb R[X]$ dans $\mathbb R[X]$ sans être injective.`),
    ], [
      vf(r`Si $g \circ f$ est bijective, alors $f$ et $g$ sont bijectives.`, false, r`On sait seulement que $f$ est injective et que $g$ est surjective. Prenons par exemple $f : \{1\} \to \{1, 2\}$ avec $f(1) = 1$, et $g : \{1, 2\} \to \{1\}$ constante. La composée est l'identité de $\{1\}$, mais ni $f$ ni $g$ n'est bijective.`),
      vf(r`Si $f : E \to E$ vérifie $f \circ f = \mathrm{id}_E$, alors $f$ est bijective.`, true, r`Avec $h = f$, on a $h \circ f = f \circ h = \mathrm{id}_E$. D'après le théorème sur la composition, $f$ est bijective et $f^{-1} = f$.`),
      qcm(r`Soit $A$ un anneau commutatif intègre **fini**, et $a \in A$ non nul. L'application $x \mapsto ax$ de $A$ dans $A$ est :`, [r`bijective, donc $a$ est inversible`, r`injective, mais peut-être pas surjective`, r`surjective, mais peut-être pas injective`, r`constante`], r`Si $ax = ax'$, alors $a(x - x') = 0$, donc $x = x'$ car $A$ est intègre et $a \neq 0$. L'application est injective d'un ensemble fini dans lui-même, donc bijective. En particulier, $1$ est atteint : il existe $x$ tel que $ax = 1$. C'est ainsi que l'on montre que tout anneau commutatif intègre fini est un corps.`),
    ]),
    etape(r`Image directe, image réciproque`, [
      def(r`Images d'une partie`, r`Soient $f : E \to F$, $A \subset E$ et $B \subset F$.
- L'**image directe** $f(A)$ est l'ensemble des $f(x)$ pour $x \in A$.
- L'**image réciproque** $f^{-1}(B)$ est l'ensemble des $x \in E$ tels que $f(x) \in B$.`),
      att(r`La notation $f^{-1}(B)$ a un sens même si $f$ n'est **pas** bijective. Pour $f(x) = x^2$ sur $\mathbb R$, $f^{-1}(\{4\}) = \{-2, 2\}$ et $f^{-1}(\{-1\}) = \varnothing$.`),
      thm(r`Ce qui se conserve`, r`Soit $f : E \to F$. L'image réciproque respecte toutes les opérations : $f^{-1}(B \cap B') = f^{-1}(B) \cap f^{-1}(B')$, et de même pour la réunion et le complémentaire.

L'image directe respecte la réunion : $f(A \cup A') = f(A) \cup f(A')$. Pour l'intersection, on a seulement $f(A \cap A') \subset f(A) \cap f(A')$. L'égalité est vraie pour toutes les parties $A$ et $A'$ de $E$ si et seulement si $f$ est injective.`),
      p(r`C'est l'image **réciproque** qui sert en topologie : une application est continue si et seulement si l'image réciproque de tout ouvert est un ouvert. De même, l'image réciproque d'un fermé par une application continue est un fermé. C'est pourquoi on prouve souvent qu'un ensemble est fermé en l'écrivant $f^{-1}(\{0\})$, où $f$ est une fonction **continue** à valeurs réelles.`),
    ], [
      qcm(r`Pour $f(x) = x^2$ sur $\mathbb R$, $f^{-1}([1, 4])$ est :`, [r`$[-2, -1] \cup [1, 2]$`, r`$[1, 2]$`, r`$[1, 16]$`, r`$[-2, 2]$`], r`On cherche tous les réels $x$ tels que $1 \le x^2 \le 4$, y compris les négatifs. Cela revient à $1 \le |x| \le 2$. Le leurre $[1, 16]$ est l'image directe $f([1, 4])$.`),
      vf(r`On a toujours $f(A \cap A') = f(A) \cap f(A')$.`, false, r`Prenons $f(x) = x^2$ sur $\mathbb R$, $A = \{-1\}$ et $A' = \{1\}$. L'intersection $A \cap A'$ est vide, donc $f(A \cap A')$ aussi, mais $f(A) \cap f(A') = \{1\}$.`),
      vf(r`Pour toute partie $A$ de $E$, $A \subset f^{-1}(f(A))$.`, true, r`Si $x \in A$, alors $f(x) \in f(A)$, donc $x \in f^{-1}(f(A))$. L'inclusion peut être stricte si $f$ n'est pas injective : pour $f(x) = x^2$ sur $\mathbb R$ et $A = \{1\}$, on a $f^{-1}(f(A)) = \{-1, 1\}$.`),
    ]),
  ),

  niveau(r`Quotients et ensembles dénombrables`,
    r`Travailler avec des classes d'équivalence, vérifier qu'une application est bien définie, et reconnaître un ensemble dénombrable.`,
    etape(r`Ranger dans des cases`, [
      p(r`On peut classer les entiers selon leur reste modulo $3$, ou ranger ensemble les matrices semblables, ou encore les vecteurs dont la différence est dans un sous-espace $F$. C'est toujours la même idée : on décide que certains objets « comptent pour un seul ».`),
      def(r`Relation d'équivalence`, r`Une relation $\sim$ sur $E$ est une relation d'équivalence si elle est :
- **réflexive** : $x \sim x$ pour tout $x$ ;
- **symétrique** : si $x \sim y$, alors $y \sim x$ ;
- **transitive** : si $x \sim y$ et $y \sim z$, alors $x \sim z$.

La **classe** de $x$ est $\overline x = \{y \in E \mid y \sim x\}$. L'ensemble des classes s'appelle l'**ensemble quotient** et se note $E/{\sim}$.`),
      fig(CLASSES),
      thm(r`Partition`, r`Les classes sont non vides, deux classes distinctes sont disjointes, et leur réunion est $E$ tout entier. Réciproquement, supposons $E$ découpé en cases non vides, de sorte que chaque élément soit dans une case et une seule. Alors la relation « être dans la même case » est une relation d'équivalence, et ses classes sont les cases.`),
    ], [
      vf(r`Sur $\mathbb R$, la relation « $|x - y| \le 1$ » est une relation d'équivalence.`, false, r`Elle est réflexive et symétrique, mais pas transitive : $0$ est en relation avec $1$, et $1$ avec $2$, mais $0$ n'est pas en relation avec $2$.`),
      qcm(r`Sur $M_n(\mathbb C)$, on considère la relation « avoir le même rang ». Le nombre de classes est :`, [r`$n + 1$`, r`$n$`, r`$n^2$`, r`infini`], r`Le rang peut prendre toutes les valeurs entières de $0$ à $n$, soit $n + 1$ valeurs. Il y a une classe pour chacune.`),
      vf(r`Si $\overline x \cap \overline y \neq \varnothing$, alors $\overline x = \overline y$.`, true, r`Soit $z$ dans les deux classes. Alors $z \sim x$ et $z \sim y$, donc $x \sim y$ par symétrie et transitivité. Par transitivité encore, un élément est en relation avec $x$ si et seulement s'il est en relation avec $y$ : les deux classes sont égales.`),
    ]),
    etape(r`Une application bien définie sur un quotient`, [
      p(r`Quand on définit une application sur des classes, on choisit souvent un représentant : « à la classe de $x$, j'associe… ». Il faut alors vérifier que le résultat ne change pas si l'on choisit un autre représentant.`),
      met(r`Vérifier qu'une application est bien définie`, r`Pour définir $\overline f : E/{\sim} \to F$ par $\overline f(\overline x) = f(x)$, on prend deux éléments $x$ et $x'$ tels que $x \sim x'$, et on montre que $f(x) = f(x')$. Écris cette vérification dans ta copie, même si elle est courte.`),
      ex(r`Peut-on définir $\varphi : \mathbb Z/6\mathbb Z \to \mathbb Z/3\mathbb Z$ en envoyant la classe de $k$ modulo $6$ sur la classe de $k$ modulo $3$ ? Oui : si $k \equiv k' \pmod 6$, alors $6$ divise $k - k'$, donc $3$ divise aussi $k - k'$, c'est-à-dire $k \equiv k' \pmod 3$.

En sens inverse, l'application $\mathbb Z/3\mathbb Z \to \mathbb Z/6\mathbb Z$ qui enverrait la classe de $k$ sur la classe de $k$ n'est **pas** bien définie : $0$ et $3$ sont dans la même classe modulo $3$, mais pas modulo $6$. La même classe aurait donc deux images différentes.`),
      thm(r`Factorisation`, r`Soit $f : E \to F$. La relation « $f(x) = f(x')$ » est une relation d'équivalence sur $E$, et $f$ induit une **bijection** de l'ensemble quotient sur $f(E)$, qui envoie la classe de $x$ sur $f(x)$. Elle est bien définie et injective, car $x$ et $x'$ ont la même classe exactement quand $f(x) = f(x')$. C'est l'idée du premier théorème d'isomorphisme : pour un morphisme de groupes $f : G \to G'$, le groupe $G/\ker f$ est isomorphe à $\mathrm{Im}\,f$.`),
    ], [
      vf(r`On définit bien une application $\mathbb Z/4\mathbb Z \to \mathbb C^*$ en envoyant la classe de $k$ sur $i^k$.`, true, r`Si $k' = k + 4m$ avec $m \in \mathbb Z$, alors $i^{k'} = i^k(i^4)^m = i^k$. Le résultat ne dépend pas du représentant.`),
      vf(r`On définit bien une application $\mathbb Q \to \mathbb Z$ en envoyant $\frac ab$ sur $a + b$.`, false, r`Un rationnel a plusieurs écritures, et le résultat dépend de celle que l'on choisit : $\frac12 = \frac24$, mais $1 + 2 = 3$ et $2 + 4 = 6$.`),
      qcm(r`La fonction $t \mapsto e^{2i\pi t}$, de $\mathbb R$ dans $\mathbb C$, induit une bijection de $\mathbb R/\mathbb Z$ sur :`, [r`l'ensemble des complexes de module $1$`, r`$\mathbb C^*$`, r`$[0, 1]$`, r`$\mathbb Z$`], r`Deux réels ont la même image si et seulement si leur différence est un entier, et l'image de l'application est le cercle unité. On conclut avec le théorème de factorisation.`),
    ]),
    etape(r`Compter l'infini`, [
      def(r`Ensemble dénombrable`, r`Un ensemble $E$ est **dénombrable** s'il existe une bijection de $\mathbb N$ sur $E$, c'est-à-dire si l'on peut numéroter tous ses éléments : $E = \{x_0, x_1, x_2, \dots\}$. On dit qu'un ensemble est « au plus dénombrable » s'il est fini ou dénombrable.`),
      fig(DIAGONALE),
      thm(r`Ce qu'il faut savoir`, r`- Toute partie infinie de $\mathbb N$ est dénombrable.
- $\mathbb N \times \mathbb N$, $\mathbb Z$ et $\mathbb Q$ sont dénombrables.
- Une réunion finie ou dénombrable d'ensembles au plus dénombrables est au plus dénombrable.
- $\mathbb R$ **n'est pas** dénombrable.`),
      met(r`Prouver qu'un ensemble infini est dénombrable`, r`Il suffit de construire une injection de cet ensemble dans un ensemble dénombrable, ou de l'écrire comme une réunion dénombrable d'ensembles finis. Par exemple, l'ensemble des polynômes à coefficients entiers est la réunion, pour $N \in \mathbb N$, des polynômes de degré au plus $N$ dont les coefficients sont compris entre $-N$ et $N$. Chacun de ces ensembles est fini, donc leur réunion est au plus dénombrable. Comme elle est infinie, elle est dénombrable.`),
      ex(r`Un réel est **algébrique** s'il est racine d'un polynôme non nul à coefficients entiers. Ces polynômes forment un ensemble dénombrable, et chacun a un nombre fini de racines. L'ensemble des réels algébriques est donc une réunion dénombrable d'ensembles finis. Comme il contient $\mathbb Z$, il est infini, donc dénombrable. Or $\mathbb R$ ne l'est pas : il existe donc des réels **transcendants**, c'est-à-dire non algébriques. Ils forment même un ensemble non dénombrable, sinon $\mathbb R$ serait la réunion de deux ensembles au plus dénombrables.`, r`L'application classique`),
    ], [
      vf(r`L'ensemble $\mathbb Q$ est dénombrable.`, true, r`Tout rationnel s'écrit de façon unique $\frac ab$ avec $b \ge 1$ et $a \wedge b = 1$. L'application $\frac ab \mapsto (a, b)$ est donc une injection de $\mathbb Q$ dans $\mathbb Z \times \mathbb N$. Cet ensemble est dénombrable, car $\mathbb Z$ l'est et $\mathbb N \times \mathbb N$ aussi. Comme $\mathbb Q$ est infini, il est dénombrable.`),
      vf(r`L'ensemble $\mathbb R \setminus \mathbb Q$ des irrationnels est dénombrable.`, false, r`Sinon $\mathbb R$, qui est la réunion de $\mathbb Q$ et de l'ensemble des irrationnels, serait dénombrable comme réunion de deux ensembles dénombrables. Or il ne l'est pas.`),
      qcm(r`Une fonction croissante $f : \mathbb R \to \mathbb R$ a un ensemble de points de discontinuité :`, [r`fini ou dénombrable`, r`toujours fini`, r`toujours vide`, r`qui peut être $\mathbb R$ tout entier`], r`En un point de discontinuité $a$, la limite à gauche de $f$ est strictement inférieure à sa limite à droite, car $f$ est croissante. On choisit un rationnel strictement compris entre ces deux limites. En deux points de discontinuité différents, les intervalles ouverts ainsi formés sont disjoints, toujours parce que $f$ est croissante, donc les rationnels choisis sont différents. On obtient une injection dans $\mathbb Q$. L'ensemble n'est pas toujours fini : la fonction partie entière est discontinue en chaque entier.`),
    ]),
  ),
);
