// Le compte est bon : atteindre un nombre en combinant ceux du tirage (+, −, ×, ÷), sans être obligé de tous les utiliser.
// L'app fabrique le tirage et vérifie qu'il a une solution, avec le nombre de calculs voulu. Réglages : contenu/compte.md
import C from 'virtual:contenu';
import { reglageDu, sansPoint } from './outils.js';
import { hasard } from '../lib/progression.js';

const K = C.compte;
const GRANDS = [25, 50, 75, 100];

/** a op b, ou null si le calcul n'est pas permis (résultat négatif, nul, ou division qui ne tombe pas juste). */
export function calculer(a, op, b) {
  if (op === '+') return a + b;
  if (op === '−') return a > b ? a - b : null;
  if (op === '×') return a > 1 && b > 1 ? a * b : null; // × 1 ne sert à rien
  if (op === '÷') return b > 1 && a % b === 0 ? a / b : null;
  return null;
}

/**
 * La solution la plus courte (au plus `profondeur` calculs) : [{ a, op, b, r }, …], [] si la cible est déjà dans le tirage,
 * ou null s'il n'y en a pas.
 */
export function resoudre(nombres, cible, ops, profondeur) {
  if (nombres.includes(cible)) return [];
  for (let p = 1; p <= profondeur; p++) {
    const s = chercher(nombres, cible, ops, p);
    if (s) return s;
  }
  return null;
}
function chercher(nombres, cible, ops, reste) {
  if (reste === 0) return null;
  for (let i = 0; i < nombres.length; i++) {
    for (let j = 0; j < nombres.length; j++) {
      if (i === j) continue;
      for (const op of ops) {
        // + et × : un seul ordre suffit
        if ((op === '+' || op === '×') && j < i) continue;
        const r = calculer(nombres[i], op, nombres[j]);
        if (r === null) continue;
        // + et × : le plus grand d'abord (8 + 5, pas 5 + 8)
        const [a, b] = (op === '+' || op === '×') && nombres[j] > nombres[i] ? [nombres[j], nombres[i]] : [nombres[i], nombres[j]];
        const etape = { a, op, b, r };
        if (r === cible) return [etape];
        if (reste === 1) continue;
        const suivants = nombres.filter((_, k) => k !== i && k !== j).concat(r);
        const s = chercher(suivants, cible, ops, reste - 1);
        if (s) return [etape, ...s];
      }
    }
  }
  return null;
}

/** Un tirage dont la solution la plus courte a exactement `calculs` calculs, sous `max`. */
export function tirage({ nombres: combien, grands, ops, calculs, max }) {
  for (let essai = 0; essai < 300; essai++) {
    const nombres = [];
    for (let k = 0; k < grands; k++) nombres.push(GRANDS[hasard(0, GRANDS.length - 1)]);
    while (nombres.length < combien) nombres.push(hasard(1, 10));
    // une cible fabriquée en enchaînant `calculs` calculs au hasard sur les nombres du tirage
    let pile = [...nombres];
    let ok = true;
    for (let c = 0; c < calculs && ok; c++) {
      const i = hasard(0, pile.length - 1);
      let j = hasard(0, pile.length - 2);
      if (j >= i) j++;
      const r = calculer(pile[i], ops[hasard(0, ops.length - 1)], pile[j]);
      if (r === null) ok = false;
      else pile = pile.filter((_, k) => k !== i && k !== j).concat(r);
    }
    const cible = pile.at(-1);
    if (!ok || cible > max || cible < 2) continue;
    // de préférence une cible dans le haut de la fourchette (16 avec un 50 dans le tirage, c'est trop facile)
    if (essai < 200 && cible < max / 4) continue;
    // pas plus court que voulu : sinon le tirage serait trop facile pour le niveau
    const solution = resoudre(nombres, cible, ops, calculs);
    if (solution?.length === calculs) return { nombres: nombres.sort((a, b) => a - b), cible, solution };
  }
  return null;
}

export default {
  id: 'compte',
  nom: K.titre,
  description: sansPoint(K.description),
  couleur: '#9fd7ff',
  compte: true, // on répond en combinant les nombres (composants/Compte.svelte)
  temps: 60, // temps de base en mode chrono (ensuite calé sur ses propres réponses)
  niveaux: K.niveaux,
  generer(niveau) {
    const r = reglageDu(K.reglages, niveau);
    const t = tirage(r) ?? tirage({ ...r, calculs: 1 });
    return {
      cle: `c:${t.cible}`,
      nombres: t.nombres,
      cible: t.cible,
      ops: r.ops,
      reponse: String(t.cible),
      solution: t.solution,
      explication: `Par exemple : ${t.solution.map((e) => `${e.a} ${e.op} ${e.b} = ${e.r}`).join(', puis ')}`,
    };
  },
};
