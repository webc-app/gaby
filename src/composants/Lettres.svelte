<script>
  // Le mot mélangé : les cases du mot en haut, les lettres mélangées en dessous.
  // Toucher une lettre la pose dans la première case libre ; toucher une case remet sa lettre en bas.
  // Le mot est envoyé dès que toutes les cases sont pleines. Sur ordinateur, on peut aussi taper les lettres.
  let { lettres, donnee = null, etat = 'question', onvalider } = $props();

  // places[i] : l'indice de la lettre posée dans la case i (null : case vide)
  let places = $state(Array(lettres.length).fill(null));
  const posee = $derived(new Set(places.filter((p) => p !== null)));
  const mot = $derived((donnee ?? '') + places.map((p) => (p === null ? '' : lettres[p])).join(''));
  const actif = $derived(etat === 'question');

  // Après une erreur (deuxième chance), on retouche le mot : il repart dès qu'il est de nouveau complet
  function envoyerSiPlein() {
    if (places.every((p) => p !== null)) onvalider(mot);
  }
  function poser(i) {
    if (!actif || posee.has(i)) return;
    const libre = places.indexOf(null);
    if (libre === -1) return;
    places[libre] = i;
    envoyerSiPlein();
  }
  function retirer(c) {
    if (!actif || places[c] === null) return;
    places[c] = null;
  }
  // Au clavier : une lettre pose la première lettre libre qui lui ressemble (accents compris d'abord), ⌫ retire la dernière
  const simple = (l) => l.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function touche(e) {
    if (!actif || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Backspace') {
      const derniere = places.findLastIndex((p) => p !== null);
      if (derniere >= 0) places[derniere] = null;
      e.preventDefault();
      return;
    }
    if (e.key.length !== 1) return;
    const libres = lettres.map((l, i) => i).filter((i) => !posee.has(i));
    const i = libres.find((i) => lettres[i] === e.key.toLowerCase()) ?? libres.find((i) => simple(lettres[i]) === simple(e.key));
    if (i !== undefined) { e.preventDefault(); poser(i); }
  }
</script>

<svelte:window onkeydown={touche} />

<div class="lettres" class:juste={etat === 'juste'} class:faux={etat === 'faux'}>
  <div class="cases" aria-label="Ton mot : {mot || 'vide'}">
    {#if donnee}<span class="case donnee">{donnee}</span>{/if}
    {#each places as p, c}
      <button class="case" class:vide={p === null} disabled={!actif || p === null} onclick={() => retirer(c)}
        aria-label={p === null ? 'case vide' : `retirer ${lettres[p]}`}>{p === null ? '' : lettres[p]}</button>
    {/each}
  </div>
  <div class="tuiles">
    {#each lettres as l, i}
      <button class="tuile" class:prise={posee.has(i)} disabled={!actif || posee.has(i)} onclick={() => poser(i)} aria-label={l}>{l}</button>
    {/each}
  </div>
</div>

<style>
  .lettres { display: flex; flex-direction: column; align-items: center; gap: 1.4rem; }
  .cases, .tuiles { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.4rem; }
  .case, .tuile {
    appearance: none; border: 0; font: inherit; font-weight: 700; line-height: 1;
    width: 2.6rem; height: 2.9rem; border-radius: 0.6rem; font-size: 1.7rem; display: grid; place-items: center; padding: 0;
  }
  .case { background: rgba(255, 255, 255, 0.1); color: var(--texte); border-bottom: 3px solid var(--jaune); cursor: pointer; }
  .case.vide { cursor: default; }
  .case.donnee { background: rgba(255, 210, 61, 0.25); color: var(--jaune); }
  .case:disabled { opacity: 1; }
  .tuile { background: var(--blanc-bouton); color: #1a1033; box-shadow: 0 4px 0 rgba(0, 0, 0, 0.35); cursor: pointer; transition: transform 0.08s, opacity 0.2s; }
  .tuile:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 1px 0 rgba(0, 0, 0, 0.35); }
  .tuile.prise { opacity: 0.18; box-shadow: none; }
  .juste .case { background: var(--vert, #5be37d); color: #1a1033; border-color: transparent; }
  .faux .case:not(.donnee) { opacity: 0.5; }
  /* un mot long sur un téléphone : des cases plus petites */
  @media (max-width: 420px) {
    .case, .tuile { width: 2.15rem; height: 2.5rem; font-size: 1.4rem; }
  }
</style>
