// Les suites : trouver le nombre qui continue (ou complète) une suite. Réglages : contenu/suites.md
// Cinq sortes (Suite : …) : en avançant (+7), en reculant (−7), en multipliant (× 2), sauts qui grandissent
// (+1, +2, +3… ou +10, +20, +30…), deux sauts (+3, +1, +3, +1…). L'enfant choisit parmi quatre.
import C from 'virtual:contenu';
import { reglageDu, sansPoint } from './outils.js';
import { choixAvec, hasard } from '../lib/progression.js';

const K = C.suites;
const pris = (liste) => liste[Math.floor(Math.random() * liste.length)];
// 1250 → « 1 250 » (espace insécable : le nombre ne se coupe jamais en fin de ligne)
export const enChiffres = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** Les sauts d'une suite de `longueur` nombres (un de moins que de nombres). */
function ecarts(sorte, a, b, longueur) {
  return Array.from({ length: longueur - 1 }, (_, i) => (sorte === 'grandit' ? a * (i + 1) : sorte === 'deux' ? (i % 2 ? b : a) : a));
}

/**
 * Fabrique une suite qui tient sous `max`. Renvoie { termes, saut } ou null si ces réglages ne le permettent pas.
 * `saut` décrit la règle (pour regrouper les questions : « avancer de 7 » revient plus souvent si on s'y trompe).
 */
export function fabriquerSuite({ sorte, sauts, max }) {
  if (sorte === 'fois') {
    const k = pris(sauts);
    for (const longueur of [5, 4]) {
      const departMax = Math.floor(max / k ** (longueur - 1));
      if (departMax < 1) continue;
      const depart = hasard(1, Math.min(departMax, 9));
      return { termes: Array.from({ length: longueur }, (_, i) => depart * k ** i), saut: `x${k}` };
    }
    return null;
  }
  const longueur = sorte === 'grandit' || sorte === 'deux' ? 6 : 5;
  const a = pris(sauts);
  const b = sorte === 'deux' ? pris(sauts.filter((x) => x !== a)) : 0;
  const e = ecarts(sorte, a, b, longueur);
  const total = e.reduce((s, x) => s + x, 0);
  if (total > max) return null;
  const depart = hasard(0, max - total);
  const termes = [depart];
  for (const x of e) termes.push(termes.at(-1) + x);
  if (sorte === 'moins') termes.reverse();
  return { termes, saut: sorte === 'deux' ? `${a}+${b}` : String(a) };
}

export default {
  id: 'suites',
  nom: K.titre,
  description: sansPoint(K.description),
  couleur: '#6fe0b0',
  temps: 15, // temps de base en mode chrono (ensuite calé sur ses propres réponses)
  niveaux: K.niveaux,
  generer(niveau) {
    const reglages = reglageDu(K.reglages, niveau);
    let r = pris(reglages);
    let suite = fabriquerSuite(r);
    // des réglages trop serrés pour un saut (« Jusqu'à : 50 » avec des sauts de 25) : on prend le plus petit saut
    for (let essai = 0; !suite && essai < 20; essai++) { r = pris(reglages); suite = fabriquerSuite(essai > 10 ? { ...r, sauts: [Math.min(...r.sauts)] } : r); }
    const { termes, saut } = suite;

    // Le trou : à la fin, ou (Trou au milieu : 30 %) n'importe où sauf au début, pour que la règle se voie
    const trou = Math.random() < r.milieu ? hasard(1, termes.length - 2) : termes.length - 1;
    const juste = termes[trou];
    const avant = termes[trou - 1];
    const dernierSaut = termes[trou] - avant;
    // Les mauvaises réponses : un de plus ou de moins, un saut de trop ou de moins, et pour les suites
    // qui changent (× 2, sauts qui grandissent, deux sauts) l'erreur de garder le même saut qu'avant
    const sautAvant = trou >= 2 ? termes[trou - 1] - termes[trou - 2] : dernierSaut;
    const candidats = [juste + 1, juste - 1, juste + dernierSaut, juste - dernierSaut, avant + sautAvant, juste + 10, juste - 10];
    return {
      cle: `s:${r.sorte}:${saut}`,
      texte: trou === termes.length - 1 ? 'Quel nombre vient ensuite ?' : 'Quel nombre manque ?',
      suite: termes.map((t, i) => (i === trou ? null : enChiffres(t))),
      reponse: enChiffres(juste),
      choix: choixAvec(juste, candidats.filter((n) => !termes.includes(n))).map((n) => enChiffres(Number(n))),
      explication: explication(r.sorte, termes),
    };
  },
};

/** Ce que l'enfant lit quand il se trompe : la règle de la suite. */
function explication(sorte, termes) {
  const s = termes[1] - termes[0];
  if (sorte === 'plus') return `On avance de ${s} en ${s}.`;
  if (sorte === 'moins') return `On recule de ${-s} en ${-s}.`;
  if (sorte === 'fois') return `On multiplie par ${termes[1] / termes[0]} à chaque fois.`;
  if (sorte === 'grandit') return `Les sauts grandissent : +${s}, +${termes[2] - termes[1]}, +${termes[3] - termes[2]}…`;
  return `Deux sauts qui alternent : +${s}, +${termes[2] - termes[1]}, +${s}, +${termes[2] - termes[1]}…`;
}
