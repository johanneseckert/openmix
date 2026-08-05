// ---------------------------------------------------------------------------
// i18n — dictionnaire de traduction (FR / EN)
// ---------------------------------------------------------------------------
// Comment ça marche :
//  - Chaque phrase affichée à l'écran a une CLÉ (à gauche) qui ne change
//    jamais, et une traduction par langue (à droite).
//  - Pour ajouter une langue : copie un des blocs ci-dessous (ex: EN) et
//    traduis chaque valeur. N'invente pas de nouvelles clés — utilise
//    exactement les mêmes que dans les autres langues.
//  - Dans le HTML : mets data-i18n="ma_cle" sur un élément pour son texte,
//    data-i18n-title="ma_cle" pour son attribut title, ou
//    data-i18n-placeholder="ma_cle" pour son placeholder.
//  - Dans le JS : utilise t('ma_cle') pour récupérer la traduction, ou
//    t('ma_cle', { n: 3 }) si la phrase contient une variable {n}.
// ---------------------------------------------------------------------------

export const LANGS = { fr: 'Français', en: 'English' };

const DICTIONARIES = {
  fr: {
    // Barre du haut
    toggle_deckcount: 'Basculer entre 2 et 4 decks',
    label_4decks: '4 DECKS',
    save_mix: 'Enregistrer le mix dans un fichier',
    no_controller: 'Aucun contrôleur',
    no_gamepad: 'Aucune manette',
    settings: 'Paramètres',
    help: 'Aide manette et raccourcis',

    // Forme d'onde
    scratch_sound: 'Scratch sonore : 🔊 on entend le son en déplaçant la piste, 🔇 silencieux jusqu’au lâcher',
    zoom_out: 'Dézoomer (molette)',
    zoom_in: 'Zoomer (molette)',

    // Bibliothèque
    tab_files: '💻 Fichiers',
    tab_soundcloud: '☁️ SoundCloud',
    tab_history: '🕘 Historique',
    tab_playlists: 'Playlists',
    back_to_playlists: 'Retour aux playlists',
    new_playlist: '➕ Nouvelle',
    import_rekordbox_title: 'Importer les playlists d’un export Rekordbox (Fichier → Exporter la collection au format xml)',
    import_rekordbox_label: '⬇ Rekordbox XML',
    play_active_deck_title: 'Premier titre sur le deck actif, le reste dans la file d’attente',
    play_active_deck_label: '▶ Jouer sur deck actif',
    music_folder: '📁 Dossier musiques',
    back_to_playlist_list: 'Revenir à la liste des playlists',
    login: 'Se connecter',
    my_playlists: 'Mes playlists',
    sc_url_placeholder: '…ou colle un lien playlist / profil',
    load: 'Charger',
    search_placeholder: 'Rechercher…',
    choose_music_folder: 'Choisis ton dossier de musiques pour commencer',
    col_preview: 'Aperçu',
    col_title: 'Titre',
    col_artist: 'Artiste',
    col_duration: 'Durée',

    // Fenêtre de saisie (renommer / nouvelle playlist…)
    prompt_default_title: 'Nom',
    ok: 'OK',
    cancel: 'Annuler',

    // Paramètres
    settings_language: 'Langue',
    settings_bpm_analysis: 'Analyse — plage BPM (comme Rekordbox)',
    bpmrange_68_135: '68 – 135 (house, hip-hop)',
    bpmrange_85_170: '85 – 170 (défaut — octave intelligent inclus)',
    bpmrange_100_200: '100 – 200 (hard techno, hardcore)',
    reanalyze_all: '🔄 Tout ré-analyser',
    reanalyze_all_title: 'Ré-analyse tous les morceaux avec la plage choisie',
    rekordbox_grids: '🎚 Grilles Rekordbox',
    rekordbox_grids_title: 'Récupère les grilles de battements calculées par Rekordbox sur ce PC (correspondance par nom de fichier)',
    grid_offset_label: 'Décalage global de grille (ms) :',
    grid_offset_hint: '— si les traits sont toujours un poil avant/après les kicks',
    settings_behavior: 'Comportement',
    autostems_label: 'Préparer les stems automatiquement au chargement',
    snaprelease_label: 'Recaler sur la grille au lâcher du scratch',
    wavesize_label: 'Taille des vagues :',
    wavesize_normal: 'Normale',
    wavesize_large: 'Grande',
    waveform_colors: 'Couleurs de la forme d’onde',
    palette_club: 'Club (basses bleues, médiums ambre, aigus blancs)',
    palette_rgb: 'RGB (graves rouges, médiums verts, aigus bleus)',
    palette_blueorange: 'Bleu / Orange (mélange doux)',
    palette_neon: 'Néon (rose / vert / bleu)',
    palette_mono: 'Mono (gris clair)',
    audio_output: 'Sortie audio du mix',
    default_output: 'Sortie par défaut',
    mics_detected: 'Micros détectés',
    midi_controller: 'Contrôleur MIDI (DDJ et toute platine USB)',
    no_midi_device: 'Aucun contrôleur détecté — branche ta platine, elle apparaîtra ici',
    deck_1: 'Deck 1',
    deck_2: 'Deck 2',
    deck_3: 'Deck 3',
    deck_4: 'Deck 4',
    global: 'Global',
    midi_learn_hint: 'Clique 🎯 puis bouge le contrôle physique à associer',
    phone_remote: 'Télécommande téléphone (même WiFi)',
    activate: 'Activer',
    close: 'Fermer',

    // Aide
    help_title: 'Commandes manette',
    help_note: 'Croix / Rond / Carré / Triangle sur PlayStation — A / B / X / Y sur Xbox (détection automatique).',
  },

  en: {
    // Top bar
    toggle_deckcount: 'Switch between 2 and 4 decks',
    label_4decks: '4 DECKS',
    save_mix: 'Record the mix to a file',
    no_controller: 'No controller',
    no_gamepad: 'No gamepad',
    settings: 'Settings',
    help: 'Gamepad help & shortcuts',

    // Waveform
    scratch_sound: 'Scratch sound: 🔊 hear the sound while dragging the track, 🔇 silent until you let go',
    zoom_out: 'Zoom out (scroll wheel)',
    zoom_in: 'Zoom in (scroll wheel)',

    // Library
    tab_files: '💻 Files',
    tab_soundcloud: '☁️ SoundCloud',
    tab_history: '🕘 History',
    tab_playlists: 'Playlists',
    back_to_playlists: 'Back to playlists',
    new_playlist: '➕ New',
    import_rekordbox_title: 'Import playlists from a Rekordbox export (File → Export Collection in xml format)',
    import_rekordbox_label: '⬇ Rekordbox XML',
    play_active_deck_title: 'First track on the active deck, the rest goes into the queue',
    play_active_deck_label: '▶ Play on active deck',
    music_folder: '📁 Music folder',
    back_to_playlist_list: 'Back to the playlist list',
    login: 'Log in',
    my_playlists: 'My playlists',
    sc_url_placeholder: '…or paste a playlist / profile link',
    load: 'Load',
    search_placeholder: 'Search…',
    choose_music_folder: 'Choose your music folder to get started',
    col_preview: 'Preview',
    col_title: 'Title',
    col_artist: 'Artist',
    col_duration: 'Duration',

    // Prompt dialog (rename / new playlist…)
    prompt_default_title: 'Name',
    ok: 'OK',
    cancel: 'Cancel',

    // Settings
    settings_language: 'Language',
    settings_bpm_analysis: 'Analysis — BPM range (like Rekordbox)',
    bpmrange_68_135: '68 – 135 (house, hip-hop)',
    bpmrange_85_170: '85 – 170 (default — smart octave included)',
    bpmrange_100_200: '100 – 200 (hard techno, hardcore)',
    reanalyze_all: '🔄 Re-analyze all',
    reanalyze_all_title: 'Re-analyzes every track using the selected range',
    rekordbox_grids: '🎚 Rekordbox grids',
    rekordbox_grids_title: 'Fetches the beat grids calculated by Rekordbox on this computer (matched by file name)',
    grid_offset_label: 'Global grid offset (ms):',
    grid_offset_hint: '— if the beat lines are always slightly before/after the kicks',
    settings_behavior: 'Behavior',
    autostems_label: 'Prepare stems automatically on load',
    snaprelease_label: 'Snap to the grid when releasing a scratch',
    wavesize_label: 'Waveform size:',
    wavesize_normal: 'Normal',
    wavesize_large: 'Large',
    waveform_colors: 'Waveform colors',
    palette_club: 'Club (blue bass, amber mids, white highs)',
    palette_rgb: 'RGB (red bass, green mids, blue highs)',
    palette_blueorange: 'Blue / Orange (soft blend)',
    palette_neon: 'Neon (pink / green / blue)',
    palette_mono: 'Mono (light gray)',
    audio_output: 'Mix audio output',
    default_output: 'Default output',
    mics_detected: 'Detected microphones',
    midi_controller: 'MIDI controller (DDJ and any USB deck)',
    no_midi_device: 'No controller detected — plug in your deck and it will appear here',
    deck_1: 'Deck 1',
    deck_2: 'Deck 2',
    deck_3: 'Deck 3',
    deck_4: 'Deck 4',
    global: 'Global',
    midi_learn_hint: 'Click 🎯 then move the physical control you want to map',
    phone_remote: 'Phone remote (same WiFi)',
    activate: 'Enable',
    close: 'Close',

    // Help
    help_title: 'Gamepad controls',
    help_note: 'Cross / Circle / Square / Triangle on PlayStation — A / B / X / Y on Xbox (auto-detected).',
  },
};

const STORAGE_KEY = 'lang';
const DEFAULT_LANG = 'en';

function normalize(lang) {
  return DICTIONARIES[lang] ? lang : DEFAULT_LANG;
}

let currentLang = normalize(localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG);

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  currentLang = normalize(lang);
  localStorage.setItem(STORAGE_KEY, currentLang);
  document.documentElement.lang = currentLang;
  applyStaticTranslations();
}

// t('some_key') -> traduction, ou t('some_key', {n: 3}) si la phrase contient {n}
export function t(key, vars) {
  const dict = DICTIONARIES[currentLang] || DICTIONARIES[DEFAULT_LANG];
  let str = dict[key] ?? DICTIONARIES[DEFAULT_LANG][key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, v);
    }
  }
  return str;
}

// Traduit tout ce qui porte data-i18n / data-i18n-title / data-i18n-placeholder.
// À appeler une fois au démarrage, et à nouveau après un changement de langue.
export function applyStaticTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  root.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(el.getAttribute('data-i18n-title'));
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  document.documentElement.lang = currentLang;
}
