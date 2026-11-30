// Le petit bac : une catégorie et une lettre (« Un animal en L »), l'enfant écrit un mot. Contenu : contenu/petitbac.md
// Le mot est cherché dans la liste de la catégorie, sans tenir compte des accents, du pluriel ni de l'article.
// Une lettre n'est demandée que si la catégorie a assez de mots qui commencent par elle (moins au fil des niveaux).
import C from 'virtual:contenu';
import { sansPoint } from './outils.js';
import { poids, tirer1, melanger } from '../lib/progression.js';

const K = C.petitbac;
// Les mots qu'il faut au moins pour une lettre, niveau par niveau (puis 2 au niveau max)
const SEUILS = [6, 5, 4, 3, 2];
const seuil = (niveau) => SEUILS[Math.min(niveau, SEUILS.length) - 1];

/** « L’Éléphant » → « elephant », « chou-fleur » → « chou fleur », « œil » → « oeil » : pour comparer */
export function simplifier(texte) {
  return String(texte).toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’`]/g, '\'').replace(/-/g, ' ').replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim()
    .replace(/^(le|la|les|un|une|des|du) /, '').replace(/^l'/, '');
}
/** La lettre d'un mot : la première, sans accent ni article (« L’éléphant » → « e ») */
const initiale = (m) => simplifier(m)[0];
// Le pluriel : « chevaux » n'est pas prévu, mais « lions » ou « choux » oui
const singulier = (m) => (m.length > 3 ? m.replace(/[sx]$/, '') : m);

// Chaque catégorie, avec ses mots rangés par lettre : { nom, niveau, mots, lettres: { l: [mots] } }
const CATEGORIES = K.categories.map((c) => {
  const lettres = {};
  for (const m of c.mots) (lettres[initiale(m)] ??= []).push(m);
  const index = new Map(c.mots.map((m) => [simplifier(m), m]));
  return { ...c, lettres, index };
});

/** Le mot de la liste qui correspond à ce qui est écrit, ou null */
export function trouverMot(categorie, texte) {
  const s = simplifier(texte);
  return categorie.index.get(s) ?? categorie.index.get(singulier(s)) ?? null;
}

/** Les questions possibles à ce niveau : une catégorie et une lettre qui a assez de mots */
export function possibles(niveau) {
  const max = Math.min(niveau, K.niveaux);
  return CATEGORIES.filter((c) => c.niveau <= max).flatMap((c) =>
    Object.entries(c.lettres).filter(([, mots]) => mots.length >= seuil(niveau)).map(([lettre]) => ({ c, lettre })));
}

export default {
  id: 'petitbac',
  nom: K.titre,
  description: sansPoint(K.description),
  couleur: '#ffe066',
  clavier: 'text',
  recopie: false, // un mot refusé : des exemples, pas de mot à recopier
  temps: 20, // temps de base en mode chrono (ensuite calé sur ses propres réponses)
  niveaux: K.niveaux,
  generer(niveau, etat, precedente) {
    const cleDe = (x) => `b:${x.c.nom}:${x.lettre}`;
    // les catégories du niveau en cours reviennent plus souvent ; les questions ratées aussi
    const actuel = Math.min(niveau, K.niveaux);
    const x = tirer1(possibles(niveau), (x) => poids(etat, cleDe(x)) * (niveau <= K.niveaux && x.c.niveau === actuel ? 3 : 1), cleDe, precedente);
    const L = x.lettre.toUpperCase();
    const exemples = melanger(x.c.lettres[x.lettre]).slice(0, 3);
    return {
      cle: cleDe(x),
      categorie: x.c.nom,
      lettre: L,
      reponse: exemples[0],
      // le mot reconnu dans la liste (pour la bonne orthographe), ou null
      trouver: (texte) => (initiale(texte) === x.lettre ? trouverMot(x.c, texte) : null),
      // à la deuxième chance : pourquoi le mot n'est pas accepté
      pourquoi: (texte) => (initiale(texte) !== x.lettre ? `Il faut un mot qui commence par ${L} !` : 'Je ne connais pas ce mot. Essaie un autre !'),
      explication: `Par exemple : ${exemples.join(', ')}`,
    };
  },
};
