# Audit pédagogique d'Agrégatix (24 décembre 2026)

Contexte retenu : agrégation **interne**, session 2027, environ 5 h de travail par semaine, sur téléphone Android.
Deux épreuves écrites de 6 h, même coefficient. Date retenue : **27 et 28 janvier 2027**, d'après un site tiers ; à confirmer sur la convocation (réglable dans l'appli).
Il reste donc environ **34 jours, soit 24 h de travail**. Toutes les décisions ci-dessous en découlent.

## Ce qui est déjà très bon (gardé tel quel)

- 1 051 cartes relues, avec quatre formats actifs, dont « Par où partir ? », proche de la réflexion d'un écrit.
- Des cours en niveaux clairs, qui repartent de bas, avec intuition, exemple, contre-exemple et questions.
- La répétition espacée et la fréquence des chapitres estimée sur 30 sujets.

## Ce qui empêchait de progresser vite

| # | Constat | Conséquence | Réponse |
|---|---|---|---|
| 1 | Amener les 1 051 cartes à la maîtrise maximale demande au moins 5 réussites par carte, soit plus de 5 200 réponses : près de 60 h à 40 s la carte. | L'objectif affiché (100 %) est hors d'atteinte avant l'écrit et décourage. | Un **parcours essentiel** chiffré en minutes, comparé au temps réellement disponible. |
| 2 | L'accueil propose 26 chapitres et aucune prochaine action, hormis « Session du jour ». | Le temps court part dans le choix. | Un écran **Aujourd'hui** : compte à rebours et mission du jour calibrée. |
| 3 | La répétition espacée monte à 35 jours, plus que le temps restant. | Des cartes sues ne reviennent qu'après le concours. | L'intervalle ne dépasse jamais la moitié du temps restant. |
| 4 | On ne fait que **reconnaître** une réponse, jamais la **produire**. L'écrit, lui, demande de rédiger pendant 6 h. | Illusion de maîtrise, points perdus en rédaction. | Des **problèmes à rédiger** sur papier : indices gradués, corrigé modèle, grille d'auto-évaluation. |
| 5 | 18 chapitres sur 26 n'ont pas de cours, dont le cadre euclidien (9 sujets), les déterminants (7), l'arithmétique (6), Fourier (6), les séries (5). | On s'entraîne sur des notions jamais réexpliquées. | Douze nouveaux cours, 29 niveaux. 20 chapitres sur 26 sont couverts, dont tous les plus fréquents aux écrits. Les six autres (théorèmes limites, algorithmique, coniques, courbes, intégrales multiples, analyse numérique) comptent dans deux sujets sur 30 au plus : l'appli dit de les laisser de côté et indique où trouver l'essentiel. |
| 6 | Quelques figures fixes seulement, y compris pour les notions dynamiques (convergence uniforme, vecteurs propres, domination). | Les idées difficiles restent des formules. | Un **Labo** d'animations à manipuler, chacune avec des défis et le lien avec l'écrit. |
| 7 | Aucune préparation au jour J : gestion des 6 h, choix des questions, phrases de rédaction. | Des points faciles perdus. | Un **kit de survie** et une page de stratégie. |
| 8 | La touche Retour d'Android ferme l'appli au lieu de revenir à l'écran précédent. | Frustration, sessions perdues. | Navigation reliée à l'historique. |

## Ce qui est volontairement laissé de côté

Coniques, courbes, intégrales multiples, analyse numérique, calcul différentiel, algorithmique : 0 à 2 sujets sur 30 chacun. Leurs cartes restent accessibles, mais ni la mission du jour ni le parcours ne les mettent en avant. Avec 24 h, les travailler coûterait des points ailleurs.

## Progression conservée

- La clé de stockage (`agregatix.v1`), les identifiants des cartes et ceux des niveaux ne changent pas : cartes vues, boîtes, étoiles, XP et série sont repris tels quels.
- Une copie de l'état d'avant la refonte est gardée sur le téléphone (`agregatix.v1.avant-refonte`) au premier lancement.
- Un niveau déjà validé est coché dans le parcours, et n'est pas reproposé.

## Limites connues

- La fréquence des chapitres est une estimation par mots-clés, pas un étiquetage question par question.
- Le pourcentage « Parcours essentiel » mesure la part du parcours prioritaire déjà travaillée, en minutes. Ce n'est pas une prévision de note.
- Les durées (14 min par niveau, 5 min par animation, 45 à 50 min par problème) sont des estimations, pas des mesures.
- Les textes ont été relus deux fois par Claude (l'auteur, puis des relecteurs indépendants), et 235 résultats ont été recalculés par programme. Aucun être humain ne les a encore relus. En cas de doute sur un énoncé, vérifier dans un livre.
- La date des écrits (27 et 28 janvier 2027, de 9 h à 15 h) vient du [calendrier du ministère](https://www.devenirenseignant.gouv.fr/le-calendrier-des-concours-de-recrutement-d-enseignants-du-second-degre-de-la-session-2027-1562). Elle se change dans les réglages.
- Les rapports de jury n'ont pas pu être relus en ligne pendant cette refonte.

## Où trouver quoi

| Fichier | Rôle |
|---|---|
| `accueil.js` | Mission du jour, parcours (`ETAPES` : ordre, priorité A ou B, minutes), bilan, onglets, touche Retour. Date et heures par défaut : `REGLAGES`. |
| `labo.js`, `labos.js` | Moteur des animations, puis les 26 animations. |
| `ecrit.js` | Problèmes, kit de survie, épreuves blanches, stratégie. |
| `app.js` | Cartes, répétition espacée, cours en niveaux, sauvegarde. |
| `tools/problemes/`, `tools/parcours/` | Sources des problèmes, du kit et des cours. Voir `tools/GUIDE_CARTES.md`. |
