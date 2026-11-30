<script>
  // Le compte est bon : la cible en haut, les nombres du tirage en dessous.
  // On touche un nombre, une opération, puis un autre nombre : le résultat remplace les deux.
  // Dès qu'un nombre vaut la cible, c'est gagné. « ↶ » annule le dernier calcul ; on peut aussi abandonner.
  import { calculer } from '../questions/compte.js';

  let { nombres, cible, ops, etat = 'question', onvalider, onabandon } = $props();

  // chaque plaque : { id, n } ; l'historique garde les plaques d'avant chaque calcul (pour annuler)
  let plaques = $state(nombres.map((n, id) => ({ id, n })));
  let prochainId = nombres.length;
  let calculs = $state([]); // [{ texte: '7 + 6 = 13', avant: plaques }]
  let premier = $state(null); // l'id de la plaque touchée en premier
  let op = $state(null);
  let refus = $state(null); // « 3 − 7 : impossible » un instant
  const actif = $derived(etat === 'question');

  function toucherPlaque(p) {
    if (!actif) return;
    refus = null;
    if (premier === null || (op === null && p.id !== premier)) { premier = p.id; return; }
    if (p.id === premier) { premier = null; op = null; return; } // retoucher la même : on la lâche
    const a = plaques.find((x) => x.id === premier).n;
    const r = calculer(a, op, p.n);
    if (r === null) {
      refus = op === '−' ? `${a} − ${p.n} : on ne peut pas aller sous 0` : op === '÷' ? `${a} ÷ ${p.n} ne tombe pas juste` : `${a} × ${p.n} ne change rien`;
      op = null;
      return;
    }
    const avant = plaques.map((x) => ({ ...x }));
    const place = plaques.findIndex((x) => x.id === premier);
    const reste = plaques.filter((x) => x.id !== premier && x.id !== p.id);
    reste.splice(Math.min(place, reste.length), 0, { id: prochainId++, n: r, nouveau: true });
    plaques = reste;
    calculs = [...calculs, { texte: `${a} ${op} ${p.n} = ${r}`, avant }];
    premier = null;
    op = null;
    if (r === cible) onvalider(String(r));
  }
  function choisirOp(o) {
    if (!actif || premier === null) return;
    op = op === o ? null : o;
  }
  function annuler() {
    if (!actif || !calculs.length) return;
    plaques = calculs.at(-1).avant;
    calculs = calculs.slice(0, -1);
    premier = null;
    op = null;
    refus = null;
  }
</script>

<div class="compte" class:juste={etat === 'juste'}>
  <div class="cible" aria-label="Le nombre à trouver : {cible}"><span>🎯</span> {cible}</div>
  {#if calculs.length}
    <ol class="calculs">{#each calculs as c}<li>{c.texte}</li>{/each}</ol>
  {/if}
  <div class="plaques">
    {#each plaques as p (p.id)}
      <button class="plaque" class:choisie={p.id === premier} class:nouveau={p.nouveau} class:trouve={etat === 'juste' && p.n === cible}
        disabled={!actif} onclick={() => toucherPlaque(p)}>{p.n}</button>
    {/each}
  </div>
  <div class="ops">
    {#each ops as o}
      <button class="op" class:choisie={op === o} disabled={!actif || premier === null} onclick={() => choisirOp(o)} aria-label={{ '+': 'plus', '−': 'moins', '×': 'fois', '÷': 'divisé par' }[o]}>{o}</button>
    {/each}
    <button class="op annuler" disabled={!actif || !calculs.length} onclick={annuler} aria-label="Annuler le dernier calcul">↶</button>
  </div>
  <p class="aide">
    {#if refus}{refus}
    {:else if !actif}&nbsp;
    {:else if premier === null}Touche un nombre
    {:else if op === null}Puis une opération
    {:else}Puis un autre nombre{/if}
  </p>
  {#if actif}<button class="abandon" onclick={onabandon}>Je donne ma langue au chat</button>{/if}
</div>

<style>
  .compte { display: flex; flex-direction: column; align-items: center; gap: 0.8rem; }
  .cible { font-size: 2.6rem; font-weight: 800; color: var(--jaune); line-height: 1; }
  .cible span { font-size: 2rem; }
  .calculs { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 0.2rem 0.9rem; color: var(--doux); font-size: 1rem; }
  .plaques, .ops { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; }
  .plaque, .op {
    appearance: none; border: 0; cursor: pointer; font: inherit; font-weight: 800; line-height: 1;
    min-width: 3.4rem; height: 3.2rem; padding: 0 0.6rem; border-radius: 0.8rem; font-size: 1.6rem;
    box-shadow: 0 4px 0 rgba(0, 0, 0, 0.35); transition: transform 0.08s, background 0.15s;
  }
  .plaque { background: var(--blanc-bouton); color: #1a1033; }
  .plaque.nouveau { background: #d9ecff; }
  .plaque.choisie { background: var(--jaune); transform: translateY(-3px); }
  .plaque.trouve { background: var(--vert); }
  .op { background: rgba(255, 255, 255, 0.12); color: var(--texte); min-width: 3rem; height: 2.8rem; font-size: 1.5rem; }
  .op.choisie { background: var(--jaune); color: #1a1033; }
  .op:disabled, .plaque:disabled { cursor: default; }
  .op:disabled:not(.choisie) { opacity: 0.4; }
  .plaque:active:not(:disabled), .op:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 1px 0 rgba(0, 0, 0, 0.35); }
  .aide { margin: 0; color: var(--doux); font-size: 1rem; min-height: 1.3em; text-align: center; }
  .abandon {
    appearance: none; cursor: pointer; border: 0; background: transparent; color: var(--doux); font: inherit; font-size: 0.95rem;
    text-decoration: underline; text-underline-offset: 3px; padding: 0.2rem;
  }
</style>
