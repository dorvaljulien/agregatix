export const r = String.raw;
export const probleme = (id, epreuve, duree, chapitres, titre, theme, intro, questions, bilan) => ({ id, epreuve, duree, chapitres, titre, theme, intro, questions, bilan });
export const q = (pts, enonce, indices, corrige, criteres) => ({ pts, q: enonce, indices, corrige, criteres });
/* Critères communs : formulés à l'identique pour que l'appli puisse compter les oublis d'un problème à l'autre. */
export const C = {
  hyp: 'Les hypothèses du théorème cité sont vérifiées une par une',
  nom: 'Le théorème utilisé est nommé',
  intro: 'Chaque objet est introduit (« Soit… »)',
  concl: 'Une phrase de conclusion répond à la question posée',
  dom: 'La fonction dominante est donnée, indépendante du paramètre, et son intégrabilité est justifiée',
  dim: 'La dimension finie est mentionnée quand elle sert',
  rec: 'La récurrence est rédigée : hypothèse, initialisation, hérédité',
  recip: 'La réciproque (ou l\'autre inclusion) est traitée',
};
