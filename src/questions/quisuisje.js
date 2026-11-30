// Qui suis-je ? : des indices du plus vague au plus précis, et quatre réponses. Contenu : contenu/quisuisje.md
// Le premier indice est donné ; l'enfant demande les suivants s'il veut. Trouvé avec tous les indices : la moitié du gain.
import C from 'virtual:contenu';
import { melanger } from '../lib/progression.js';
import { tirerFiche, sansPoint } from './outils.js';

const K = C.quisuisje;
const themes = [...new Set(K.items.map((x) => x.theme))];

export default {
  id: 'quisuisje',
  nom: K.titre,
  description: sansPoint(K.description),
  couleur: '#ff8f6b',
  temps: 20, // temps de base en mode chrono (ensuite calé sur ses propres réponses)
  niveaux: K.niveaux,
  generer(niveau, etat, precedente) {
    // un thème au hasard (à parts égales), puis une fiche de ce thème
    const dispo = themes.filter((t) => K.items.some((x) => x.theme === t && x.niveau <= niveau));
    const theme = dispo[Math.floor(Math.random() * dispo.length)];
    const cleDe = (x) => `q:${x.bonne}`;
    const f = tirerFiche(K.items.filter((x) => x.theme === theme), niveau, K.niveaux, etat, cleDe, precedente);
    return {
      cle: cleDe(f),
      indices: f.indices,
      reponse: f.bonne,
      choix: melanger([f.bonne, ...f.mauvaises]),
      explication: f.explication ?? `C’était : ${f.bonne}`,
    };
  },
};
