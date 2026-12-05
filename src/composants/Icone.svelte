<script>
  // Les icônes de l'app, toutes dans le même style : traits arrondis, épaisseur égale, couleur du texte.
  let { nom, taille = 22 } = $props();
</script>

<svg class="icone" viewBox="0 0 24 24" width={taille} height={taille} aria-hidden="true"
  fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  {#if nom === 'aleatoire'}
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <circle cx="8.5" cy="8.5" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="15.5" r="1.3" fill="currentColor" stroke="none" />
  {:else if nom === 'tables'}
    <path d="M6.5 6.5 L17.5 17.5 M17.5 6.5 L6.5 17.5" stroke-width="2.8" />
  {:else if nom === 'divisions'}
    <path d="M5 12 H19" stroke-width="2.8" />
    <circle cx="12" cy="6.3" r="1.8" fill="currentColor" stroke="none" />
    <circle cx="12" cy="17.7" r="1.8" fill="currentColor" stroke="none" />
  {:else if nom === 'synonymes'}
    <path d="M4 8.5 H18 M14.5 5 L18 8.5 L14.5 12" />
    <path d="M20 15.5 H6 M9.5 12 L6 15.5 L9.5 19" />
  {:else if nom === 'homophones'}
    <path d="M7 15.5 C 5.3 14.3 4 12.4 4 10 C 4 6.4 7.6 3.5 12 3.5 C 16.4 3.5 20 6.4 20 10 C 20 13.6 16.4 16.5 12 16.5 C 11.2 16.5 10.4 16.4 9.7 16.2 L 6 18.5 Z" />
    <path d="M8.5 10 H15.5 M8.5 7.3 H13" />
  {:else if nom === 'heure'}
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7 V12 L15.5 14" />
  {:else if nom === 'dictee'}
    <path d="M4.5 15 V12 A7.5 7.5 0 0 1 19.5 12 V15" />
    <rect x="3.5" y="14" width="4" height="6" rx="1.6" />
    <rect x="16.5" y="14" width="4" height="6" rx="1.6" />
  {:else if nom === 'capitales'}
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12 H20.5 M12 3.5 C 9 6.5 9 17.5 12 20.5 C 15 17.5 15 6.5 12 3.5" />
  {:else if nom === 'drapeaux'}
    <!-- un drapeau sur son mât -->
    <path d="M6 21 V3.5 M6 4.5 C 9 3 12 6.5 18.5 4.5 V13 C 12 15 9 11.5 6 13" />
  {:else if nom === 'calcul'}
    <rect x="5" y="3" width="14" height="18" rx="3" />
    <path d="M8.5 7.5 H15.5" />
    <circle cx="9" cy="12.3" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12.3" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="12.3" r="1" fill="currentColor" stroke="none" />
    <circle cx="9" cy="16.3" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="16.3" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="16.3" r="1" fill="currentColor" stroke="none" />
  {:else if nom === 'piece'}
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="5" stroke-width="1.6" opacity="0.7" />
  {:else if ['conjugaison', 'present', 'futur', 'passe-compose'].includes(nom)}
    <!-- un sablier : les temps -->
    <path d="M6.5 3.5 H17.5 M6.5 20.5 H17.5 M7.5 3.5 C 7.5 9, 16.5 9, 16.5 12 C 16.5 15, 7.5 15, 7.5 20.5 M16.5 3.5 C 16.5 9, 7.5 9, 7.5 12 C 7.5 15, 16.5 15, 16.5 20.5" />
  {:else if nom === 'echecs'}
    <!-- un pion -->
    <circle cx="12" cy="6.5" r="3" />
    <path d="M9.5 10.5 H14.5 L13.5 15 H10.5 Z M7.5 20.5 H16.5 L15.5 16.5 H8.5 Z" />
  {:else if nom === 'route'}
    <!-- un feu tricolore -->
    <rect x="8" y="2.8" width="8" height="18.4" rx="3" />
    <circle cx="12" cy="7.2" r="1.5" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="16.8" r="1.5" />
  {:else if nom === 'grammaire'}
    <!-- un mot entre crochets : on l'analyse -->
    <path d="M8 4 H4.5 V20 H8 M16 4 H19.5 V20 H16 M9.5 12 H14.5" />
  {:else if nom === 'vocabulaire'}
    <text x="12" y="16.6" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor" stroke="none" font-family="system-ui, sans-serif">Aa</text>
  {:else if nom === 'nombres'}
    <!-- un disque et son quart : les fractions -->
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 3.5 V12 H20.5" />
  {:else if nom === 'mesures'}
    <!-- une équerre -->
    <path d="M4.5 20 V4.5 L20 20 Z M8.5 16 V13 L11.5 16 Z" />
  {:else if nom === 'problemes'}
    <path d="M8.5 9 C 8.5 6.6 10 5 12 5 C 14 5 15.5 6.5 15.5 8.5 C 15.5 11 12 11.5 12 14.5" />
    <circle cx="12" cy="18.6" r="1.3" fill="currentColor" stroke="none" />
  {:else if nom === 'tresor'}
    <path d="M4 10.5 C 4 7 7.5 5 12 5 C 16.5 5 20 7 20 10.5 Z" />
    <rect x="4" y="10.5" width="16" height="9" rx="1.5" />
    <path d="M10.5 10.5 V13.5 H13.5 V10.5" />
  {:else if nom === 'reglages'}
    <circle cx="12" cy="12" r="3" />
    <path stroke-width="2" d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  {:else if nom === 'culture'}
    <path d="M9 18 H15 M10 21 H14" />
    <path d="M12 3 C 8.1 3 5.5 5.9 5.5 9.3 C 5.5 11.6 6.7 13.3 8.2 14.5 C 8.8 15 9 15.5 9 16 V18 H15 V16 C 15 15.5 15.2 15 15.8 14.5 C 17.3 13.3 18.5 11.6 18.5 9.3 C 18.5 5.9 15.9 3 12 3 Z" />
  {:else if nom === 'reconnaitre'}
    <!-- une loupe, et une petite bête dedans -->
    <circle cx="10" cy="10" r="6.5" />
    <path d="M15 15 L20.5 20.5" stroke-width="2.8" />
    <circle cx="10" cy="10.5" r="2" fill="currentColor" stroke="none" />
    <path d="M7.4 8.2 L8.6 9.2 M12.6 8.2 L11.4 9.2 M7.4 12.6 L8.6 11.8 M12.6 12.6 L11.4 11.8" stroke-width="1.3" />
  {:else if nom === 'livre' || nom === 'lecture'}
    <path d="M12 6.5 C 10 5 7 4.5 3.5 5 V18.5 C 7 18 10 18.5 12 20 C 14 18.5 17 18 20.5 18.5 V5 C 17 4.5 14 5 12 6.5 Z" />
    <path d="M12 6.5 V20" />
  {:else if nom === 'cible'}
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
  {:else if nom === 'son'}
    <path d="M4 9.5 H7.5 L12 5.5 V18.5 L7.5 14.5 H4 Z" />
    <path d="M15.5 9 C 16.7 10.6 16.7 13.4 15.5 15 M18.3 6.5 C 20.8 9.6 20.8 14.4 18.3 17.5" />
  {:else if nom === 'muet'}
    <path d="M4 9.5 H7.5 L12 5.5 V18.5 L7.5 14.5 H4 Z" />
    <path d="M16 9.5 L21 14.5 M21 9.5 L16 14.5" />
  {:else if nom === 'reset'}
    <path d="M19.5 12 A7.5 7.5 0 1 1 16.8 6.2" />
    <path d="M17.5 2.8 V6.8 H13.5" />
  {:else if nom === 'regle'}
    <rect x="2.5" y="8" width="19" height="8" rx="1.8" />
    <path d="M6.5 8 V11 M10 8 V12 M13.5 8 V11 M17 8 V12" />
  {:else if nom === 'lignes'}
    <path d="M4 6.5 H20" /><path d="M4 12 H20" stroke-width="3.6" opacity="0.55" /><path d="M4 17.5 H20" />
  {:else if nom === 'grille'}
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
  {:else if nom === 'chrono'}
    <circle cx="12" cy="13.5" r="7.5" />
    <path d="M12 13.5 V9.5 M10 2.8 H14 M12 2.8 V6 M18.2 6.8 L19.8 5.2" />
  {:else if nom === 'anglais'}
    <path d="M5 4.5 H19 A2 2 0 0 1 21 6.5 V14.5 A2 2 0 0 1 19 16.5 H11 L6.5 20 V16.5 H5 A2 2 0 0 1 3 14.5 V6.5 A2 2 0 0 1 5 4.5 Z" />
    <text x="12" y="13.6" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor" stroke="none" font-family="system-ui, sans-serif">EN</text>
  {:else if nom === 'intrus'}
    <!-- trois ronds pareils et un carré : celui qui ne va pas -->
    <circle cx="7" cy="7" r="3" /><circle cx="17" cy="7" r="3" /><circle cx="7" cy="17" r="3" />
    <rect x="14" y="14" width="6" height="6" rx="1" fill="currentColor" />
  {:else if nom === 'suites'}
    <!-- des marches qui montent, et la suivante en pointillés -->
    <path d="M3.5 20 H7.5 V15.5 H11.5 V11 H15.5" />
    <path d="M15.5 11 V6.5 H20.5" stroke-dasharray="2 2.6" />
  {:else if nom === 'anagrammes'}
    <!-- trois lettres sur des tuiles, une de travers -->
    <rect x="2.5" y="8" width="6" height="8" rx="1.4" />
    <rect x="9" y="8" width="6" height="8" rx="1.4" transform="rotate(-14 12 12)" />
    <rect x="15.5" y="8" width="6" height="8" rx="1.4" />
  {:else if nom === 'compte'}
    <!-- une cible, et un plus -->
    <circle cx="10" cy="14" r="6.5" /><circle cx="10" cy="14" r="2.3" />
    <path d="M18 3 V9 M15 6 H21" />
  {:else if nom === 'petitbac'}
    <!-- une grille de petit bac : une lettre et des colonnes -->
    <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
    <path d="M9.5 4 V20 M3.5 10 H20.5" />
    <path d="M5 8.5 L6.5 5.5 L8 8.5 M5.6 7.4 H7.4" stroke-width="1.4" />
  {:else if nom === 'quisuisje'}
    <!-- une silhouette, et un point d'interrogation -->
    <circle cx="9" cy="8" r="3.5" />
    <path d="M3 20 C 3 15.5 5.7 13.5 9 13.5 C 12.3 13.5 15 15.5 15 20" />
    <path d="M17 6.5 C 17 5.3 17.9 4.5 19 4.5 C 20.1 4.5 21 5.3 21 6.4 C 21 7.8 19 8 19 9.6" />
    <circle cx="19" cy="12.2" r="0.9" fill="currentColor" stroke="none" />
  {:else if nom === 'devinettes'}
    <!-- une bulle avec un point d'interrogation -->
    <path d="M12 3.5 C 16.7 3.5 20.5 6.6 20.5 10.5 C 20.5 14.4 16.7 17.5 12 17.5 C 11.3 17.5 10.6 17.4 9.9 17.3 L 5.5 20 L 6.5 15.6 C 4.6 14.3 3.5 12.5 3.5 10.5 C 3.5 6.6 7.3 3.5 12 3.5 Z" />
    <path d="M10 8.6 C 10 7.4 10.9 6.6 12 6.6 C 13.1 6.6 14 7.4 14 8.4 C 14 9.8 12 10 12 11.6" />
    <circle cx="12" cy="14.2" r="1" fill="currentColor" stroke="none" />
  {:else if nom === 'maths'}
    <!-- les quatre opérations -->
    <path d="M7 3.5 V10.5 M3.5 7 H10.5 M13.5 7 H20.5 M4.5 14.5 L9.5 19.5 M9.5 14.5 L4.5 19.5 M13.5 17 H20.5" />
    <circle cx="17" cy="13.8" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="17" cy="20.2" r="1.25" fill="currentColor" stroke="none" />
  {:else if nom === 'francais'}
    <!-- un crayon qui écrit -->
    <path d="M4 20 L5 15.5 L15.5 5 A2.1 2.1 0 0 1 18.5 8 L8 18.5 Z M13.5 7 L16.5 10" />
    <path d="M13 20 H20" />
  {:else if nom === 'decouvertes'}
    <!-- une boussole -->
    <circle cx="12" cy="12" r="8.5" />
    <path d="M15.6 8.4 L13.3 13.3 L8.4 15.6 L10.7 10.7 Z" fill="currentColor" />
  {:else if nom === 'jeux'}
    <!-- une manette -->
    <path d="M7 8 H17 C 19.5 8 21 10 21 13 C 21 16 19.7 18 18 18 C 16.5 18 15.8 16 14.5 16 H9.5 C 8.2 16 7.5 18 6 18 C 4.3 18 3 16 3 13 C 3 10 4.5 8 7 8 Z" />
    <path d="M7.5 10.8 V14.2 M5.8 12.5 H9.2" />
    <circle cx="16" cy="11.6" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="17.6" cy="13.8" r="1.1" fill="currentColor" stroke="none" />
  {:else if nom === 'ecouter'}
    <path d="M4 9.5 H7.5 L12 5.5 V18.5 L7.5 14.5 H4 Z" />
    <path d="M15.5 9 C 16.7 10.6 16.7 13.4 15.5 15 M18.3 6.5 C 20.8 9.6 20.8 14.4 18.3 17.5" />
  {/if}
</svg>

<style>
  .icone { display: inline-block; vertical-align: -0.2em; flex: none; }
</style>
