// Static, authored UI copy. Spanish comes from the original semantic markup;
// English is kept here so changing language never requires a page reload.
const translations = {
  es: {
    pageTitle: 'SHOWCASE360 — Un museo para habitar',
    pageDescription: 'Entra a SHOWCASE360. Explora un museo digital en 3D, descubre seis obras y recorre tres salas a tu propio ritmo.',
    languageLabel: 'Idioma del texto',
  },
  en: {
    pageTitle: 'SHOWCASE360 — A museum to inhabit',
    pageDescription: 'Cross the threshold. Explore a digital museum in 3D, discover six artworks and wander through three galleries at your own pace.',
    languageLabel: 'Text language',
    skip: 'Skip to the collection',
    homeLabel: 'SHOWCASE360, home',
    digitalMuseum: 'DIGITAL MUSEUM',
    mainNav: 'Main navigation',
    navMuseum: 'The museum',
    navCollection: 'The collection',
    navVisit: 'Your visit <span>↗</span>',
    canvasLabel: 'Interactive three-dimensional museum. Enter the museum to explore; you can also browse the artworks in The collection.',
    loading: '<span></span>Opening the space…',
    heroEyebrow: '<span class="live-dot"></span> ONE SPACE. NEW PERSPECTIVES.',
    heroTitle: 'Art,<br>from<br><em>within.</em>',
    heroDescription: 'Some places are more than a visit.<br> They are a feeling. Come in, explore<br> and find your own way of seeing.',
    enterMuseum: 'Enter the museum <span class="button-icon">↗</span>',
    heroMicro: 'Always open. At your own pace.',
    heroNote: 'Your next pause<br>is right in here.',
    sceneCaption: '<span class="caption-cross">+</span><span><small>NOW ON VIEW</small>The beauty of the essential</span><span class="caption-arrow">↗</span>',
    edition: '<span class="tiny-grid" aria-hidden="true">▥</span> COLLECTION 001 — WAYS OF INHABITING',
    noCoordinates: 'A museum without coordinates.',
    curiosity: 'Follow your curiosity <span>↓</span>',
    museumKicker: '01 / THE MUSEUM',
    museumPrompt: 'COME CLOSER. PAUSE. DISCOVER.',
    introTitle: 'No map<br>needed.<br><em>Just curiosity.</em>',
    introFirst: 'SHOWCASE360 is a small refuge for seeing things differently. An imaginary museum where architecture, light and art meet.',
    introSecond: 'Wander through three connected galleries, get closer to the artworks and discover the stories behind each form. There is no right route. Yours is enough.',
    meetRooms: 'Meet the galleries <span>↗</span>',
    roomForm: 'Form',
    roomFormDesc: 'The beginning of all things.',
    roomSilence: 'Silence',
    roomSilenceDesc: 'A space to slow down.',
    roomEncounter: 'Encounter',
    roomEncounterDesc: 'Everything changes when you come closer.',
    collectionKicker: '02 / THE COLLECTION',
    collectionPrompt: 'SIX WORKS. MANY WAYS OF SEEING.',
    collectionTitle: 'Something will<br><em>make you pause.</em>',
    collectionDescription: 'A line. A color. A feeling.<br>Choose an artwork and stay a moment.',
    filtersLabel: 'Filter artworks by gallery',
    allWorks: 'All artworks <sup>6</sup>',
    collectionFootnote: 'Each artwork opens a section of the SHOWCASE360 presentation.',
    visitKicker: '03 / YOUR VISIT',
    visitPrompt: 'NO TICKETS. NO OPENING HOURS.',
    visitTitle: 'Come in.<br><em>Make yourself at home.</em>',
    visitDescription: 'A few minutes or as long as you like.<br>The museum is open to you.',
    startVisit: 'Start my visit <span class="button-icon">↗</span>',
    lookTitle: 'Look around',
    lookDescription: 'Drag your mouse or swipe to change your perspective.',
    walkTitle: 'Find your way',
    walkDescription: 'Move with WASD, the arrow keys or the on-screen controls.',
    artTitle: 'Get closer to art',
    artDescription: 'Click an artwork to discover its story. Or let the guided tour lead the way.',
    footerNote: 'A place to be, even from afar.',
    backTop: 'Back to the top ↑',
    copyright: '© 2026 · Conceptual museum',
    exploreControls: 'Tour controls',
    virtualVisit: '/ VIRTUAL TOUR',
    exitVisit: 'Exit the tour',
    exploreTip: 'Drag to look · WASD to walk · Tap an artwork to discover it',
    dismissTip: 'Hide instructions',
    movement: 'Movement',
    forward: 'Move forward',
    left: 'Move left',
    backward: 'Move backward',
    right: 'Move right',
    roomsButton: '<span>⌘</span> The galleries',
    changeRoom: 'Change gallery',
    goRoomForm: 'Go to gallery 1, Form',
    goRoomSilence: 'Go to gallery 2, Silence',
    goRoomEncounter: 'Go to gallery 3, Encounter',
    closeArtwork: 'Close artwork details',
    viewInRoom: 'View in the gallery <span>↗</span>',
    previousArtwork: 'Previous artwork',
    nextArtwork: 'Next artwork',
    closeMap: 'Close map',
    nextPerspective: 'YOUR NEXT PERSPECTIVE',
    mapTitle: 'Where will<br>you <em>wander?</em>',
    formWorks: 'Orbit · Fold',
    silenceWorks: 'Silence · Horizon',
    encounterWorks: 'Echo · Encounter',
    mapEnter: 'Enter ↗',
    mapNote: 'You can change galleries at any time during your visit.',
  },
};

const storageKey = 'umbral-language';
const listeners = new Set();
let language = 'es';
let initialized = false;

export function getLanguage() { return language; }

function applyTranslations() {
  const copy = translations[language];
  document.documentElement.lang = language;
  document.title = copy.pageTitle;
  document.querySelector('meta[name="description"]')?.setAttribute('content', copy.pageDescription);
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    // Only local, authored dictionary values can enter this HTML sink.
    if (Object.hasOwn(copy, key)) element.innerHTML = copy[key];
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
    const key = element.dataset.i18nAriaLabel;
    if (Object.hasOwn(copy, key)) element.setAttribute('aria-label', copy[key]);
  });
  document.querySelectorAll('.language-switch').forEach(group => group.setAttribute('aria-label', copy.languageLabel));
  document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
}

export function setLanguage(nextLanguage) {
  if (!['es', 'en'].includes(nextLanguage) || nextLanguage === language) return;
  language = nextLanguage;
  try { localStorage.setItem(storageKey, language); } catch { /* Storage can be unavailable in private browsing. */ }
  applyTranslations();
  listeners.forEach(listener => listener(language));
}

export function onLanguageChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function initI18n() {
  if (initialized) return;
  initialized = true;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (!Object.hasOwn(translations.es, key)) translations.es[key] = element.innerHTML;
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
    const key = element.dataset.i18nAriaLabel;
    if (!Object.hasOwn(translations.es, key)) translations.es[key] = element.getAttribute('aria-label');
  });
  try { const stored = localStorage.getItem(storageKey); if (['es', 'en'].includes(stored)) language = stored; } catch { /* Default to Spanish when storage is unavailable. */ }
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  applyTranslations();
}
