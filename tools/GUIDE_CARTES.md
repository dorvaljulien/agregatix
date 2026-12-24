# Guide de rédaction des cartes Agrégatix

Agrégatix est une appli mobile de révision pour les **écrits de l'agrégation interne de mathématiques**.
Le joueur est un enseignant de mathématiques en poste qui prépare le concours : il connaît le lycée par cœur,
il a besoin de retrouver les réflexes et la précision du niveau L1-L3 / programme complémentaire.
Chaque carte se lit et se joue en moins d'une minute sur un téléphone.

## Où écrire

Le dépôt git est le dossier `app/` : tous les chemins ci-dessous (`data/…`, `tools/…`) sont relatifs à ce dossier, et les commandes `node tools/…` se lancent depuis lui. Le corpus de PDF est dans le dossier parent, hors du dépôt, et n'est jamais publié.

Un fichier par chapitre : `data/cartes/<id-chapitre>.json`, un tableau JSON de cartes.
Les identifiants de chapitre sont dans `data/index.json`.
Les deux fichiers de référence, à lire en entier avant d'écrire, donnent le ton et le niveau attendus :
`data/cartes/series.json` et `data/cartes/reduction.json`.

## Les quatre types de cartes

Champs communs : `id` (`<chapitre>-<type court>-<numéro sur 2 chiffres>`, types courts `vf`, `qcm`, `err`, `piste`), `ch` (id du chapitre), `type`, `enonce`.

### `vf` — Vrai ou faux
```json
{ "id": "series-vf-01", "ch": "series", "type": "vf",
  "enonce": "Si $u_n \\to 0$, alors la série $\\sum u_n$ converge.",
  "reponse": false,
  "explication": "Condition nécessaire, pas suffisante. Contre-exemple : la série harmonique." }
```
- Une affirmation mathématique complète, quantifiée, sans ambiguïté.
- Si c'est faux : l'explication donne un **contre-exemple explicite** et dit quelle hypothèse rendrait l'énoncé vrai.
- Si c'est vrai : l'explication donne l'argument clé en une à trois phrases.
- Viser environ moitié vrai, moitié faux. Les meilleures cartes vont par paires (un énoncé vrai et sa variante fausse sans une hypothèse).

### `qcm` — Le bon énoncé
```json
{ "type": "qcm", "enonce": "Soit $(a_n)$ une suite réelle **[ ? ]**. Alors ...",
  "choix": ["la bonne", "leurre 1", "leurre 2", "leurre 3"], "bonne": 0,
  "explication": "Pourquoi la bonne, et pourquoi le leurre le plus tentant échoue." }
```
- Un théorème du programme avec un trou `**[ ? ]**` (hypothèse ou conclusion), ou une question directe à réponse unique.
- 4 choix. **Un seul doit être correct** : vérifier que chaque leurre rend l'énoncé réellement faux (attention aux leurres plus forts que la bonne hypothèse, qui rendraient l'énoncé vrai, et aux leurres équivalents à la bonne réponse).
- L'ordre est mélangé par l'appli : ne jamais écrire « les deux premières », « aucune des précédentes », etc.

### `erreur` — Traque à l'erreur
```json
{ "type": "erreur", "enonce": "On veut montrer ... Voici une copie.",
  "lignes": ["étape 1", "étape 2", "étape 3"], "fausse": 2,
  "explication": "Ce qui cloche et comment réparer." }
```
- Une copie de 3 à 5 lignes, **une seule** ligne fautive (indice à partir de 0).
- Les autres lignes doivent être correctes *en tant qu'affirmations*, même si elles viennent après l'erreur ; sinon le joueur a deux réponses défendables. Le plus sûr : placer l'erreur à la dernière ou l'avant-dernière ligne, ou faire en sorte que les lignes suivantes restent vraies.
- L'erreur est une erreur de raisonnement typique (hypothèse non vérifiée, interversion non justifiée, réciproque utilisée à tort, quantificateurs, équivalents de signe variable…), jamais une faute de calcul ou de frappe.
- Les rapports de jury sont la meilleure source d'inspiration.

### `piste` — Par où partir ?
```json
{ "type": "piste", "enonce": "Question type écrit.",
  "choix": [
    { "titre": "Nom du théorème ou de la méthode",
      "info": "Rappel de l'outil : énoncé précis ou principe. Neutre : ne dit pas s'il convient ici.",
      "verdict": "bon",
      "retour": "Une ou deux phrases : pourquoi ça marche / pourquoi ça coince, sur CETTE question." }
  ],
  "direction": "La marche à suivre en 2 ou 3 phrases : les étapes clés et le résultat. Pas la démonstration complète." }
```
- L'énoncé ressemble à une question d'écrit (« Montrer que… », « Déterminer… »), autonome, avec toutes ses notations.
- 4 choix. `verdict` vaut `bon` (mène au résultat proprement), `possible` (aboutit mais lourd, ou ne traite qu'une partie) ou `impasse` (ne s'applique pas ou ne mène nulle part). Au moins un `bon`, au moins un `impasse`. Plusieurs `bon` sont permis quand plusieurs routes sont réellement bonnes.
- Les impasses doivent être **tentantes** : l'outil auquel un candidat pense spontanément mais dont une hypothèse manque.
- `info` est ce que le joueur lit en touchant le bouton « i » **avant** de répondre : un vrai rappel de cours, exact, qui ne trahit pas la réponse.
- C'est le mode préféré de l'utilisateur : le soigner particulièrement.

## Écriture

- Français, tutoiement inutile : style neutre et direct d'un bon corrigé. Phrases courtes.
- Mathématiques en LaTeX entre `$...$` (KaTeX). `**gras**` autorisé hors des formules. Pas d'autre balisage, pas de listes, pas de retour à la ligne sauf `\n` dans un énoncé si nécessaire.
- **JSON : chaque antislash LaTeX est doublé** (`\\frac`, `\\to`, `\\mathbb R`). Un antislash simple devant `t`, `n`, `f`, `b`, `r` produit un caractère de contrôle silencieux.
- Formules courtes : l'écran fait 340 px de large. Préférer `\\frac` en ligne, `\\dfrac` ou `\\displaystyle` seulement pour la formule centrale d'un énoncé. Matrices 2×2 ou 3×3 au plus.
- Notations françaises : $\\mathbb R$, $\\ker$, $\\mathrm{rg}$, $\\mathrm{Sp}$, $M_n(K)$, $\\mathcal C^1$, intervalles $[a, b[$, $\\mathrm dt$, transposée $A^{\\mathsf T}$.
- Rester dans le **programme officiel** (`../00_Programme_et_cadre/programme_session_2027.pdf`) : pas de résultat hors programme utilisé comme outil attendu.
- Rédaction originale : s'inspirer des sujets, corrigés et rapports, ne pas en recopier les énoncés.

## Exigence de justesse

Une carte fausse est pire que pas de carte : le joueur apprendrait une erreur.
- Vérifier chaque contre-exemple par le calcul, chaque hypothèse, chaque cas limite ($n = 0$, corps quelconque ou $\\mathbb R$/$\\mathbb C$, dimension finie ou non, intervalle ouvert ou fermé…).
- En cas de doute sur une carte, la supprimer plutôt que la garder.
- Pas de carte dont la réponse dépend d'une convention non précisée dans l'énoncé.

## Sources du corpus (dans le dossier parent de `app/`, hors du dépôt, voir `INDEX.md`)

- `00_Programme_et_cadre/` : le programme, qui délimite le chapitre.
- `02_Rapports_jury/` : erreurs récurrentes des candidats → cartes `erreur` et `vf`.
- `03_Corriges/` et `01_Sujets_officiels/` : questions types → cartes `piste`.
- `05_Cours_prepa_Saclay_Thomine/` : énoncés précis de théorèmes pour certains chapitres d'analyse.

Les PDF sont volumineux : lire des pages ciblées (une trentaine de pages au total suffit), pas des documents entiers.
La source principale reste la connaissance du cours ; le corpus sert à coller aux attentes du concours.

## Validation

Depuis le dossier `app/` : `node tools/valider.mjs <id-chapitre>` vérifie le format et compile chaque formule.
Le fichier doit passer sans erreur. Ne pas modifier d'autre fichier que celui du chapitre. Ne pas utiliser git.

## Défauts relevés en relecture (à éviter d'emblée)

- Toute notation utilisée dans les choix ou les lignes ($f_n$, $u_n$, $S$…) est définie dans l'énoncé.
- Dans une carte `piste`, deux choix ne doivent jamais être la même idée sous deux noms ; un choix classé `impasse` ne doit pas être l'outil dont se sert une piste `bon`. Si une piste aboutit, même péniblement, elle est `possible`, pas `impasse`.
- Un rappel `info` énonce toutes les hypothèses du théorème. Un outil hors programme n'est proposé que comme `possible` ou `impasse`, avec la mention « hors programme, à redémontrer ».
- Ne pas attribuer un résultat à un théorème qui ne le donne pas (par exemple un signe à une inégalité qui ne borne qu'une valeur absolue).
- Éviter « vrai si…, faux sinon » quand la condition n'est que suffisante : écrire « faux en général ».
- Un contre-exemple doit vérifier *toutes* les hypothèses de l'énoncé qu'il réfute : le recalculer.

## Code informatique

- Un programme s'écrit dans un bloc entre trois accents graves : ```` ```\ndef f(n):\n    return n\n``` ````. L'appli l'affiche en police à chasse fixe et conserve l'indentation (espaces ordinaires, 4 par niveau). Dans un bloc de code, ni LaTeX ni gras.
- Un nom de variable ou une courte expression de code dans une phrase s'écrit entre accents graves simples : `` `range(n)` ``.
- Pas d'espaces insécables : le validateur les refuse.

## `cours` — Rappel de cours

Trois cartes par chapitre, sur les résultats et méthodes les plus rentables aux écrits. Le joueur lit le rappel, puis répond à une petite question d'application.
Elles ne s'écrivent **pas** dans les fichiers JSON : leur source est `tools/rappels.mjs` (texte en `String.raw`, donc antislashs LaTeX simples), et `node tools/rappels.mjs` les réécrit à la fin de chaque fichier de chapitre.
```js
c('series', r`Titre court`,
  r`Le rappel : énoncé précis avec ses hypothèses, puis la méthode ou le piège. 3 ou 4 phrases.`,
  r`La question d'application, dans le style d'un QCM.`,
  [r`la bonne réponse, toujours en premier`, r`leurre`, r`leurre`, r`leurre`],
  r`L'explication : le calcul en une ou deux lignes, et pourquoi le leurre tentant échoue.`,
  { /* figure facultative */ });
```
- L'application doit se résoudre avec le rappel affiché juste au-dessus, de tête ou en trois lignes.
- Chaque choix est une affirmation entièrement vraie ou entièrement fausse : pas de « bonne conclusion, mauvaise raison ».
- Une figure placée dans le rappel ne doit pas donner la réponse à l'application.

Dans l'appli, ces cartes suivent la répétition espacée comme les autres, mais passent **en tête de session** quand le joueur a raté au moins 3 de ses 8 dernières réponses du chapitre, et l'une d'elles s'insère en cours de session au deuxième échec sur un même chapitre.

## Figures

Toute carte peut porter un champ `figure`, dessiné sous l'énoncé (ou dans le rappel, pour une carte `cours`). À réserver aux questions réellement visuelles : géométrie, coniques, courbes, domaines d'intégration, méthodes numériques. Jamais de figure décorative.
```json
"figure": { "x": [-1, 3], "y": [-1, 3], "legende": "Texte court, $LaTeX$ permis.",
  "el": [ { "t": "f", "e": "sqrt(2+x)" }, { "t": "pt", "p": [2, 2], "n": "A", "pos": "se", "c": "m" } ] }
```
- `x`, `y` : la fenêtre. Le repère est orthonormé, sauf si `h` (hauteur ÷ largeur) est donné. `axes: false` masque les axes, `unites: false` masque les « 1 ».
- `quand: "apres"` : la figure n'apparaît qu'une fois la réponse donnée. À utiliser dès que le dessin trahirait la réponse.
- Éléments (`t`) : `f` (graphe de `e`, fonction de `x`, entre `de` et `a`) ; `param` (`x`, `y` fonctions de `t`, `de` et `a` obligatoires) ; `polaire` (`r` fonction de `t`) ; `zone` (aire entre `e` et `e2`, par défaut l'axe) ; `seg` et `droite` (points `a`, `b` ; `fleche: true`) ; `cercle` (centre `o`, rayon `r`) ; `poly` (`pts`, `plein: true` pour remplir) ; `pt` (point `p`, nom `n`) ; `txt` (point `p`, texte `s`).
- Les expressions sont du JavaScript avec les fonctions de `Math` : `sin(x)`, `exp(-x*x/2)`, `pow(x,3)`, `PI`.
- Options communes : `c` (couleur : `a` bleu par défaut, `m` orange, `b` vert, `f` rouge, `d` gris, `t` blanc), `tirets: true`, `pos` (placement d'un nom : `n`, `s`, `e`, `o`, `ne`, `no`, `se`, `so`).
- Les noms sont du texte simple en italique (pas de LaTeX) : utiliser les caractères Unicode (`x₀`, `F'`, `π`).
- Une figure posée sur une carte existante se déclare dans la table `figures` de `tools/rappels.mjs`, pas à la main dans le JSON.

## Priorité aux écrits

`node tools/frequence.mjs` estime, par mots-clés, dans combien de sujets (2009-2026) chaque chapitre apparaît ; `--ecrire` reporte `sujets` et `poids` (1 à 3) dans `index.json`, `--detail` liste les sujets retenus. L'appli affiche ce niveau sur chaque chapitre et tire plus souvent les cartes neuves des chapitres fréquents.

## Parcours de cours (partie 1 des chapitres)

Chaque chapitre a deux parties : **partie 1**, un cours progressif en niveaux, et **partie 2**, l'entraînement sur les cartes ci-dessus.
Un parcours s'écrit dans `tools/parcours/<id-chapitre>.mjs` avec les briques de `tools/parcours/_outils.mjs`, puis `node tools/parcours.mjs` vérifie tout (formules comprises), écrit `data/parcours/<id-chapitre>.json` et reporte le nombre de niveaux dans `index.json` (champ `parcours`). Modèle : `tools/parcours/reduction.mjs`.

- Un **niveau** = une page : un titre, un objectif (« ce que tu sauras faire »), puis 2 à 4 **étapes**. Chaque étape = des blocs de cours suivis de 2 à 4 questions.
- Blocs : `p` (texte courant), `def`, `thm` (affiché « À retenir »), `ex`, `att` (« Piège »), `met` (« Méthode »), `fig`, `labo('id')` (une animation de `labos.js`). Une suite « 1. … 2. … 3. … » sur une même ligne devient une liste d'étapes. Ligne vide = nouveau paragraphe, lignes « - » = liste.
- **Repartir de bas** : le lecteur n'a pas vu le chapitre depuis dix ans. Rédiger en phrases complètes, donner l'idée intuitive avant la définition, un exemple chiffré après chaque résultat, et le contre-exemple classique. Ne pas compresser.
- **Questions faisables de tête**, sans papier : comprendre, pas calculer. Chacune se résout avec l'étape juste au-dessus. `vf(énoncé, vrai/faux, explication)` ou `qcm(énoncé, [bonne, leurres…], explication)`, bonne réponse en premier.
- L'explication dit pourquoi, et nomme le leurre tentant. **Désigner un choix par son contenu**, jamais par son rang (« le deuxième choix ») : l'appli mélange les choix.
- **Style** : des phrases complètes, avec sujet et verbe, qu'on dirait à voix haute. Concis, mais sans étape sautée ni abréviation non expliquée. Pas de fragment du type « Faux : pas borné ».
- En cas d'erreur, l'appli propose de relire l'étape.
- Un nouveau niveau n'apparaît dans la mission du jour que s'il est inscrit dans `ETAPES` (`accueil.js`), avec une priorité A ou B.

## Problèmes à rédiger et kit de survie

`tools/problemes/algebre.mjs` et `analyse.mjs` contiennent les problèmes, `kit.mjs` les réflexes. `node tools/problemes.mjs` vérifie tout (20 points par problème, formules) et écrit `data/problemes.json` et `data/kit.json`.

- Une question : `q(points, énoncé, [indices gradués], corrigé, [critères])`. Le corrigé est une **copie modèle** : ce qu'il faut écrire, pas un commentaire.
- Un critère est une phrase que l'on peut chercher dans sa copie (« la domination ne dépend pas de $n$ »), pas une appréciation. Les critères réutilisés sont dans l'objet `C`, pour que le bilan les additionne.
- Une carte du kit : quand je vois, je pense à, j'écris, piège facultatif.

## Animations du Labo

Chaque animation est un objet `labo('id', { … })` de `labos.js` ; les champs sont décrits en tête de `labo.js`. Une idée, un ou deux réglages, deux à quatre défis vérifiables, puis « À retenir » et « À l'écrit ». Tout défi doit être faisable au doigt : prévoir un aimant dès qu'une position exacte est demandée.

## Publier

Après toute modification d'un fichier, changer le numéro de `CACHE` dans `sw.js`. Ne jamais changer la clé `agregatix.v1`, ni l'identifiant d'une carte ou d'un niveau : la progression y est attachée.

