// Briques d'écriture des parcours (partie 1 des chapitres). Voir tools/GUIDE_CARTES.md, section « Parcours ».
// Tout le texte s'écrit avec r`...` (String.raw) : un seul antislash pour le LaTeX. Pas d'accent grave dans le texte.
// Mise en forme du texte : $...$ et $$...$$ (KaTeX), **gras**, ligne vide = nouveau paragraphe, lignes « - » = liste.
export const r = String.raw;

export const chapitre = (intro, ...niveaux) => ({ intro, niveaux });
/* Un niveau = une page : quelques étapes, chacune suivie de son mini-quiz. */
export const niveau = (titre, objectif, ...etapes) => ({ titre, objectif, etapes });
export const etape = (titre, blocs, quiz) => ({ titre, blocs, quiz });

/* Blocs de cours */
export const p = t => ({ k: 'p', t });                                  // texte courant
export const def = (titre, t) => ({ k: 'def', titre, t });              // Définition
export const thm = (titre, t) => ({ k: 'thm', titre, t });              // Théorème, propriété
export const ex = (t, titre) => ({ k: 'ex', t, ...(titre ? { titre } : {}) });   // Exemple
export const att = t => ({ k: 'att', t });                              // Piège classique
export const met = (titre, t) => ({ k: 'met', titre, t });              // Méthode
export const fig = (figure) => ({ k: 'fig', figure });                  // Figure (même format que les cartes)
export const labo = id => ({ k: 'labo', id });                          // Animation à manipuler (labos.js)

/* Questions : de tête, sans papier. Pour un QCM, la bonne réponse est écrite en premier (l'appli mélange). */
export const vf = (enonce, reponse, explication) => ({ type: 'vf', enonce, reponse, explication });
export const qcm = (enonce, choix, explication) => ({ type: 'qcm', enonce, choix, bonne: 0, explication });
