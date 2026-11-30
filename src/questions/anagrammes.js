// Le mot mélangé : les lettres d'un mot de la dictée, dans le désordre ; on les touche dans le bon ordre.
// Réglages (longueur des mots, première lettre donnée) : contenu/anagrammes.md ; les mots : contenu/dictee.md
import C from 'virtual:contenu';
import { reglageDu, sansPoint } from './outils.js';
import { poids, tirer1, melanger } from '../lib/progression.js';

const K = C.anagrammes;
// Un seul mot, que des lettres (pas d'espace, de trait d'union ni d'apostrophe)
const MOTS = [...new Set(C.dictee.mots.map((m) => m.texte))].filter((m) => /^[a-zà-ÿœ]+$/i.test(m));
// Les mêmes lettres, accents compris : « niche » et « chien » sont justes tous les deux
const lettresDe = (m) => [...m].sort().join('');

export const motsDe = (longueurs) => MOTS.filter((m) => longueurs.includes([...m].length));

export default {
  id: 'anagrammes',
  nom: K.titre,
  description: sansPoint(K.description),
  couleur: '#ffb3f0',
  lettres: true, // on répond en touchant des lettres (composants/Lettres.svelte)
  temps: 25, // temps de base en mode chrono (ensuite calé sur ses propres réponses)
  niveaux: K.niveaux,
  generer(niveau, etat, precedente) {
    const r = reglageDu(K.reglages, niveau);
    const cleDe = (m) => `m:${m}`;
    const mot = tirer1(motsDe(r.lettres), (m) => poids(etat, cleDe(m)), cleDe, precedente);
    const lettres = [...mot];
    const debut = r.premiere ? 1 : 0;
    // mélangées (sauf la première quand elle est donnée), et jamais dans le bon ordre
    let reste = lettres.slice(debut);
    for (let essai = 0; essai < 20 && reste.join('') === lettres.slice(debut).join(''); essai++) reste = melanger(reste);
    return {
      cle: cleDe(mot),
      reponse: mot,
      reponses: MOTS.filter((m) => lettresDe(m) === lettresDe(mot) && (!debut || m[0] === mot[0])),
      lettres: reste,
      donnee: debut ? lettres[0] : null,
      explication: `C’était : ${mot}`,
    };
  },
};
