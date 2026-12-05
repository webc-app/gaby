// Reconnaître : à quoi on reconnaît, à coup sûr, un insecte, un oiseau, un fruit… Contenu : contenu/reconnaitre.md
// Une fiche = une famille (ses règles, ses membres, ses pièges, « Dans » ses familles plus larges : le carré en a deux).
// L'app en tire six sortes de questions, toutes à quatre réponses :
//   trouver  « Lequel est un insecte ? »                       un membre parmi des pièges et des membres d'autres familles,
//            « Lequel est un rectangle ? »                     ou une famille plus petite (un carré) parmi d'autres familles
//   ranger   « La fourmi, c'est… »                             la famille parmi d'autres familles du thème
//   regle    « À quoi est-on sûr que c'est un insecte ? »      une règle parmi des « Faux » et des règles d'autres familles
//   signe    « « 6 pattes » : c'est forcément… »               la famille dont c'est la règle
//   dans     « La coccinelle est un coléoptère. C'est donc aussi… »   la famille plus large
//   toujours « Un carré est toujours… »                        une famille plus large ; les plus petites sont les pièges (un rectangle
//            n'est pas toujours un carré)
// Ailleurs, les « autres familles » ne sont jamais parentes (un coléoptère n'est pas une mauvaise réponse pour « un insecte »).
import C from 'virtual:contenu';
import { melanger } from '../lib/progression.js';
import { tirerFiche, sansPoint } from './outils.js';

const K = C.reconnaitre;
const F = K.familles;
const themes = [...new Set(F.map((x) => x.theme))];
const parNom = new Map(F.map((x) => [x.nom, x]));

/** Toutes les familles plus larges de x (le carré : rectangle, losange, quadrilatère, polygone) */
function parents(x) {
  const l = [];
  const a = [...x.dans];
  while (a.length) { const p = parNom.get(a.shift()); if (p && !l.includes(p)) { l.push(p); a.push(...p.dans); } }
  return l;
}
const parente = (a, b) => a === b || parents(a).includes(b) || parents(b).includes(a);
const enfants = (x) => F.filter((y) => parents(y).includes(x));
const tousMembres = (x) => [x, ...enfants(x)].flatMap((y) => y.membres);
/** « Un losange n'est pas toujours un rectangle » (ils ont le carré en commun) ; « Un triangle n'est pas un quadrilatère » */
function pasUn(a, b) {
  const [x, y] = [parNom.get(a), parNom.get(b)];
  const commun = x && y && enfants(x).some((z) => enfants(y).includes(z));
  return `${majuscule(a)} n’est pas${commun || (x && enfants(x).includes(y)) ? ' toujours' : ''} ${b}. Essaie encore !`;
}
const majuscule = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const texte = (m) => (m.emoji ? `${m.emoji} ${m.nom}` : m.nom);
const pareil = (a, b) => a.toLowerCase() === b.toLowerCase();

/** Les familles du thème qui ne sont pas parentes de x : celles déjà vues (jusqu'au niveau) d'abord, mélangées */
function autresFamilles(x, niveau) {
  const autres = F.filter((y) => y.theme === x.theme && !parente(x, y));
  const limite = Math.max(niveau, x.niveau);
  return melanger(autres.filter((y) => y.niveau <= limite)).concat(melanger(autres.filter((y) => y.niveau > limite)));
}
/** Trois leurres différents de la bonne réponse (et entre eux), dans l'ordre de préférence */
const trois = (bonne, candidats) => [...new Set(candidats)].filter((c) => !pareil(c, bonne)).slice(0, 3);

const SORTES = {
  trouver(x, niveau) {
    // une fois sur deux (ou toujours, sans membres), une famille plus petite : « Lequel est un rectangle ? » → un carré
    const petites = enfants(x).filter((y) => y.niveau <= Math.max(niveau, x.niveau));
    if (petites.length && (!tousMembres(x).length || Math.random() < 0.5)) return trouverFamille(x, niveau, melanger(petites)[0]);
    if (!tousMembres(x).length) return null;
    const m = melanger(tousMembres(x))[0];
    const autres = autresFamilles(x, niveau);
    // deux pièges au plus, puis des membres d'autres familles ; les autres pièges s'il en manque
    const pieges = melanger(x.pieges);
    const leurres = trois(m.nom, [...pieges.slice(0, 2), ...autres.flatMap((y) => melanger(y.membres)), ...pieges.slice(2)].map((p) => p.nom));
    if (leurres.length < 3) return null;
    // les leurres avec leur emoji, et pourquoi ce n'en est pas un (à la deuxième chance)
    const tous = [...x.pieges, ...autres.flatMap((y) => y.membres.map((p) => ({ ...p, famille: y.nom })))];
    const objet = (nom) => tous.find((p) => p.nom === nom);
    const choix = [texte(m), ...leurres.map((n) => texte(objet(n)))];
    return {
      cle: `r:${x.nom}`,
      consigne: `Lequel est ${x.nom} ?`,
      reponse: texte(m),
      choix: melanger(choix),
      explication: `${majuscule(m.nom)} est ${familleDe(m).nom}. ${x.resume}`,
      pourquoi: (rate) => {
        const p = tous.find((y) => texte(y) === rate);
        if (p?.pourquoi) return `${majuscule(p.pourquoi)}. Essaie encore !`;
        if (p?.famille) return `${majuscule(p.nom)} est ${p.famille}. Essaie encore !`;
        return 'Essaie encore !';
      },
    };
  },

  ranger(x, niveau) {
    if (!x.membres.length) return null;
    const m = melanger(x.membres)[0];
    const leurres = trois(x.nom, autresFamilles(x, niveau).map((y) => y.nom));
    if (leurres.length < 3) return null;
    return {
      cle: `r:${x.nom}`,
      ...(m.emoji ? { visuel: { type: 'emoji', id: m.emoji } } : {}),
      consigne: `${majuscule(m.nom)}, c’est…`,
      reponse: x.nom,
      choix: melanger([x.nom, ...leurres]),
      explication: x.resume,
      pourquoi: pourquoiPas(m),
    };
  },

  regle(x, niveau) {
    const bonne = melanger(x.regles)[0];
    const autres = autresFamilles(x, niveau).flatMap((y) => melanger(y.regles).slice(0, 1).map((r) => ({ texte: r, famille: y.nom })));
    const faux = melanger(x.faux);
    const leurres = [...faux.slice(0, 2), ...autres, ...faux.slice(2)];
    const choisis = trois(bonne, leurres.map((l) => l.texte));
    if (choisis.length < 3) return null;
    return {
      cle: `r:${x.nom}`,
      consigne: `À quoi est-on sûr que c’est ${x.nom} ?`,
      reponse: bonne,
      choix: melanger([bonne, ...choisis]),
      explication: `C’était : ${bonne}. ${x.resume}`,
      pourquoi: (rate) => {
        const l = leurres.find((y) => y.texte === rate);
        if (l?.pourquoi) return `Pas à coup sûr : ${l.pourquoi}. Essaie encore !`;
        if (l?.famille) return `Ça, c’est ${l.famille}. Essaie encore !`;
        return 'Essaie encore !';
      },
    };
  },

  signe(x, niveau) {
    const r = melanger(x.regles)[0];
    const leurres = trois(x.nom, autresFamilles(x, niveau).map((y) => y.nom));
    if (leurres.length < 3) return null;
    return {
      cle: `r:${x.nom}`,
      consigne: `« ${majuscule(r)} » : c’est forcément…`,
      reponse: x.nom,
      choix: melanger([x.nom, ...leurres]),
      explication: x.resume,
    };
  },

  dans(x, niveau) {
    const p = melanger(x.dans.map((n) => parNom.get(n)).filter((y) => y.niveau <= niveau))[0];
    if (!p || !x.membres.length) return null;
    const m = melanger(x.membres)[0];
    const leurres = trois(p.nom, autresFamilles(x, niveau).map((y) => y.nom));
    if (leurres.length < 3) return null;
    return {
      cle: `r:${x.nom}`,
      ...(m.emoji ? { visuel: { type: 'emoji', id: m.emoji } } : {}),
      consigne: `${majuscule(m.nom)} est ${x.nom}. C’est donc aussi…`,
      reponse: p.nom,
      choix: melanger([p.nom, ...leurres]),
      explication: `${majuscule(x.nom)} est toujours ${p.nom}. ${p.resume}`,
    };
  },

  toujours(x, niveau) {
    const p = melanger(parents(x).filter((y) => y.niveau <= niveau))[0];
    if (!p) return null;
    // d'abord les familles plus petites (un rectangle n'est pas toujours un carré), puis les autres
    const plusPetites = melanger(enfants(x).filter((y) => y.niveau <= Math.max(niveau, x.niveau))).map((y) => y.nom);
    const leurres = trois(p.nom, [...plusPetites.slice(0, 2), ...autresFamilles(x, niveau).map((y) => y.nom), ...plusPetites.slice(2)]);
    if (leurres.length < 3) return null;
    return {
      cle: `r:${x.nom}`,
      consigne: `${majuscule(x.nom)} est toujours…`,
      reponse: p.nom,
      choix: melanger([p.nom, ...leurres]),
      explication: `${majuscule(x.nom)} est toujours ${p.nom}. ${x.resume}`,
      pourquoi: (rate) => pasUn(x.nom, rate),
    };
  },
};

/** « Lequel est un rectangle ? » : une famille plus petite (un carré), parmi des familles qui n'en sont pas */
function trouverFamille(x, niveau, petite) {
  const pieges = melanger(x.pieges).map((p) => p.nom);
  const leurres = trois(petite.nom, [...pieges.slice(0, 2), ...autresFamilles(x, niveau).map((y) => y.nom), ...pieges.slice(2)]);
  if (leurres.length < 3) return null;
  const raisons = new Map(x.pieges.map((p) => [p.nom, p.pourquoi]));
  return {
    cle: `r:${x.nom}`,
    consigne: `Lequel est ${x.nom} ?`,
    reponse: petite.nom,
    choix: melanger([petite.nom, ...leurres]),
    explication: `${majuscule(petite.nom)} est toujours ${x.nom}. ${x.resume}`,
    pourquoi: (rate) => (raisons.get(rate) ? `${majuscule(raisons.get(rate))}. Essaie encore !` : pasUn(rate, x.nom)),
  };
}

/** À la deuxième chance, si m est un piège écrit dans la famille choisie : « Pas un poisson : il respire de l'air… » */
const pourquoiPas = (m) => (rate) => {
  const p = parNom.get(rate)?.pieges.find((y) => y.nom === m.nom);
  return p?.pourquoi ? `${majuscule(p.pourquoi)}. Essaie encore !` : 'Essaie encore !';
};

/** La famille dont m est membre (pour l'explication : « La coccinelle est un coléoptère ») */
const familleDe = (m) => F.find((y) => y.membres.includes(m));

export default {
  id: 'reconnaitre',
  nom: K.titre,
  description: sansPoint(K.description),
  couleur: '#9be15d',
  temps: 15, // temps de base en mode chrono (ensuite calé sur ses propres réponses)
  niveaux: K.niveaux,
  generer(niveau, etat, precedente) {
    // un thème au hasard, puis une famille de ce thème, puis une sorte de question possible.
    // Le poids d'un thème : la racine de son nombre de familles (les animaux plus souvent que l'aimant, sans tout écraser)
    const dispo = themes.map((t) => [t, Math.sqrt(F.filter((x) => x.theme === t && x.niveau <= niveau).length)]).filter(([, p]) => p);
    let tirage = Math.random() * dispo.reduce((s, [, p]) => s + p, 0);
    const theme = (dispo.find(([, p]) => (tirage -= p) < 0) ?? dispo.at(-1))[0];
    const x = tirerFiche(F.filter((y) => y.theme === theme), niveau, K.niveaux, etat, (y) => `r:${y.nom}`, precedente);
    for (const sorte of melanger(Object.keys(SORTES))) {
      const q = SORTES[sorte](x, niveau);
      if (q) return { ...q, texte: q.consigne };
    }
    throw new Error(`Reconnaître : aucune question possible pour « ${x.nom} »`);
  },
};
