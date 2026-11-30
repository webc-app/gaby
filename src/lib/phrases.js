// Textes courts affichés pendant le jeu. La bulle du monstre, elle, décrit l'exercice en cours
// (champ `description` de chaque matière, dans src/questions/).

/** max : le niveau max de l'atelier (le dernier, où tout est mélangé) */
export const niveauGagne = (niveau, nouveau, max) => {
  const nom = niveau >= max ? 'Niveau max' : `Niveau ${niveau}`;
  if (!nouveau) return `${nom} retrouvé ! 💪`;
  return niveau >= max ? 'Niveau max ! 🏆' : `${nom} ! 🚀`;
};
/** « Niveau 3 » ou « Niveau max 🏆 » */
export const nomNiveau = (niveau, max) => (niveau >= max ? 'Niveau max 🏆' : `Niveau ${niveau}`);

// Le sens des niveaux (le même dans tous les ateliers à 5 niveaux : voir contenu/LISEZMOI.md)
const SENS = ['Découverte', 'Facile', 'Moyen', 'Difficile', 'Expert'];
/** « Niveau 2 sur 5 » et « Facile » ; au niveau max : « Niveau max 🏆 » et « Tout mélangé ». nombre : les niveaux écrits */
export const titreNiveau = (niveau, max) => (niveau >= max ? 'Niveau max 🏆' : `Niveau ${niveau} sur ${max - 1}`);
export const sensNiveau = (niveau, max) => (niveau >= max ? 'Tout mélangé' : max - 1 === SENS.length ? SENS[niveau - 1] : null);
