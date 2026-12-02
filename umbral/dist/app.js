import { getLanguage, initI18n, onLanguageChange } from './i18n.js';
import { english, spanish, messages } from './app-copy.js';

initI18n();
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let {roomNames, roomDescriptions, artworks} = getLanguage() === 'en' ? english : spanish;
const copy = (key, values = {}) => messages[getLanguage()][key].replace(/\{(\w+)\}/g, (_,name) => values[name] ?? '');
let museum, exploring = false, touring = false, savedScroll = 0, lastEntrance = null, activeArt = 0, modalTour = false;
let currentRoom = 0, currentFilter = 'all', sceneFailed = false, toastKey = null, toastTimer;
function toast(key) { toastKey = key; const node = $('#toast'); node.textContent = copy(key); node.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { node.hidden = true; toastKey = null; }, 4200); }

function renderCollection(filter = 'all') {
  currentFilter = filter;
  const visible = artworks.filter(art => filter === 'all' || art.room === Number(filter));
  $('#art-grid').replaceChildren(...visible.map(art => {
    const card = document.createElement('button'); card.className = 'art-card'; card.setAttribute('aria-label', copy('discover',{title:art.title,section:art.information.title}));
    card.innerHTML = `<div class="art-picture"><img src="./art/${art.id}.svg" alt="${art.alt}" loading="lazy" width="800" height="1000"><span class="art-open" aria-hidden="true">↗</span></div><div class="art-card-info"><div><h3>${art.title}</h3><p>${art.information.title}</p></div><span>${String(artworks.indexOf(art) + 1).padStart(2,'0')}</span></div>`;
    card.addEventListener('click', () => showArtwork(art.id)); return card;
  }));
  $('#collection-count').textContent = `01—${String(visible.length).padStart(2,'0')}`;
}
renderCollection();
$$('[data-filter]').forEach(button => button.addEventListener('click', () => {
  $$('[data-filter]').forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
  renderCollection(button.dataset.filter);
}));

function updateRoom(index) {
  currentRoom = index;
  $('#explore-room-number').textContent = `${copy('room')} ${String(index+1).padStart(2,'0')} / 03`;
  $('#explore-room-title').textContent = roomNames[index];
  $('#explore-room-desc').textContent = roomDescriptions[index];
  $$('[data-room]').forEach(button => { const active = Number(button.dataset.room) === index; button.classList.toggle('active',active); active ? button.setAttribute('aria-current','true') : button.removeAttribute('aria-current'); });
}
function setTour(value) {
  touring = Boolean(value); museum?.setTour(touring);
  renderTour();
}
function renderTour() {
  $('#tour-toggle').setAttribute('aria-pressed',String(touring));
  $('#tour-text').textContent = copy(touring ? 'pauseTour' : 'guidedTour'); $('#tour-icon').textContent = touring ? 'Ⅱ' : '▷';
}
function enterMuseum(room = 0, source = document.activeElement) {
  if (!museum) return toast('preparing');
  if (!exploring) { savedScroll = window.scrollY; lastEntrance = source?.closest('dialog') ? $('[data-enter]') : source; exploring = true; document.body.classList.add('exploring'); $('#explore-ui').hidden = false; museum.enter(); $('#exit-explore').focus({preventScroll:true}); }
  setTour(false); museum.goToRoom(room); museum.resize(); updateRoom(room);
}
function exitMuseum() {
  if (!exploring) return; setTour(false); museum.exit(); exploring = false; document.body.classList.remove('exploring'); $('#explore-ui').hidden = true;
  requestAnimationFrame(() => { window.scrollTo({top:savedScroll,behavior:'instant'}); museum.resize(); lastEntrance?.focus({preventScroll:true}); });
}
$$('[data-enter]').forEach(button => button.addEventListener('click', () => enterMuseum(0,button)));
$('#exit-explore').addEventListener('click',exitMuseum);
$('#exit-brand').addEventListener('click', e => { e.preventDefault(); exitMuseum(); });
$$('[data-room]').forEach(button => button.addEventListener('click', () => { setTour(false); museum.goToRoom(Number(button.dataset.room)); }));
$$('[data-room-enter]').forEach(button => button.addEventListener('click', () => { modalTour = false; closeDialogs(); enterMuseum(Number(button.dataset.roomEnter),button); }));
$$('[data-move]').forEach(button => {
  let interval;
  const stop = () => { clearInterval(interval); interval = null; };
  button.addEventListener('pointerdown', e => { e.preventDefault(); button.setPointerCapture(e.pointerId); setTour(false); museum?.move(button.dataset.move); interval = setInterval(() => museum?.move(button.dataset.move),150); });
  button.addEventListener('pointerup',stop); button.addEventListener('pointercancel',stop); button.addEventListener('lostpointercapture',stop);
  button.addEventListener('click', e => { if(e.detail === 0) { setTour(false); museum?.move(button.dataset.move); } });
});
$('#tour-toggle').addEventListener('click', () => setTour(!touring));
$('#dismiss-tip').addEventListener('click', () => $('#explore-tip').hidden = true);
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && exploring && !$('dialog[open]')) exitMuseum();
  if (exploring && touring && !$('dialog[open]') && ['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(e.key.toLowerCase())) setTour(false);
});
$('#museum-viewport').addEventListener('pointermove',e => { if(exploring && touring && e.buttons) setTour(false); });

function pauseForModal() { modalTour = touring; if (touring) setTour(false); }
function closeDialogs() { $$('dialog[open]').forEach(dialog => dialog.close()); }
function showArtwork(id) {
  const index = artworks.findIndex(art => art.id === id); if (index === -1) return;
  const resetScroll = activeArt !== index || !$('#art-dialog').open;
  activeArt = index; const art = artworks[index];
  $('#dialog-art-image').src = art.detailImage || `./art/${art.id}.svg`;
  $('#dialog-art-image').alt = art.detailAlt || art.alt;
  $('.dialog-art').dataset.media = art.detailKind || 'artwork';
  $('#dialog-art-room').textContent = `${copy('room')} ${String(art.room+1).padStart(2,'0')} / ${roomNames[art.room].toUpperCase()}`;
  $('#dialog-art-index').textContent = String(index+1).padStart(2,'0');
  $('#art-dialog-title').textContent = art.information.title;
  $('#dialog-art-technique').textContent = `${art.title} · SHOWCASE360`;
  $('#dialog-art-details').replaceChildren(...art.information.fields.map(field => {
    const group = document.createElement('div'); group.className = 'art-detail';
    const label = document.createElement('dt'); label.textContent = field.label;
    const value = document.createElement('dd'); value.textContent = field.value;
    group.append(label,value); return group;
  }));
  if (resetScroll) $('.dialog-art-scroll').scrollTop = 0;
  if (!$('#art-dialog').open) { pauseForModal(); $('#art-dialog').showModal(); }
}
$('#prev-art').addEventListener('click', () => showArtwork(artworks[(activeArt+artworks.length-1)%artworks.length].id));
$('#next-art').addEventListener('click', () => showArtwork(artworks[(activeArt+1)%artworks.length].id));
$('#find-in-room').addEventListener('click', () => { modalTour = false; closeDialogs(); enterMuseum(artworks[activeArt].room); });
function openMap() { pauseForModal(); $('#map-dialog').showModal(); }
$('#open-map').addEventListener('click',openMap); $('#open-map-intro').addEventListener('click',openMap);
$$('[data-close-dialog]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
$$('dialog').forEach(dialog => {
  dialog.addEventListener('click',e => { if(e.target === dialog) { const r = dialog.getBoundingClientRect(); if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { if(modalTour && exploring) { modalTour=false; setTour(true); } });
});

let audioContext, masterGain, audioEnabled = false;
async function toggleSound() {
  try {
    if (!audioContext) {
      const AudioEngine = window.AudioContext || window.webkitAudioContext;
      if (!AudioEngine) throw new Error('Audio not supported');
      audioContext = new AudioEngine(); masterGain = audioContext.createGain(); masterGain.gain.value=0; masterGain.connect(audioContext.destination);
      [130.81,196,261.63].forEach((frequency,i) => {
        const oscillator = audioContext.createOscillator(), gain = audioContext.createGain(); oscillator.type='sine'; oscillator.frequency.value=frequency; oscillator.detune.value=i*3-3; gain.gain.value=.08/(i+1); oscillator.connect(gain); gain.connect(masterGain); oscillator.start();
        const lfo=audioContext.createOscillator(), mod=audioContext.createGain(); lfo.frequency.value=.08+i*.025; mod.gain.value=.018; lfo.connect(mod); mod.connect(gain.gain); lfo.start();
      });
    }
    await audioContext.resume(); audioEnabled=!audioEnabled;
    masterGain.gain.setTargetAtTime(audioEnabled?.45:0,audioContext.currentTime,.7);
    renderSound();
  } catch { toast('audioUnavailable'); }
}
function renderSound() {
  $('#sound-toggle').setAttribute('aria-pressed',String(audioEnabled)); $('#sound-toggle').setAttribute('aria-label',copy(audioEnabled?'soundDisable':'soundEnable')); $('#sound-text').textContent=copy(audioEnabled?'soundOn':'soundOff');
  $('#explore-sound')?.setAttribute('aria-pressed',String(audioEnabled)); $('#explore-sound')?.setAttribute('aria-label',copy(audioEnabled?'soundDisable':'soundEnable'));
}
$('#sound-toggle').addEventListener('click',toggleSound);
const exploreSound = document.createElement('button'); exploreSound.id='explore-sound'; exploreSound.className='round-button'; exploreSound.setAttribute('aria-pressed','false'); exploreSound.setAttribute('aria-label',copy('soundEnable')); exploreSound.textContent='♫'; exploreSound.addEventListener('click',toggleSound);
const topActions=document.createElement('div'); topActions.style.cssText='display:flex;gap:10px;pointer-events:auto'; $('#exit-explore').before(topActions); topActions.append(exploreSound,$('#exit-explore'));
document.addEventListener('visibilitychange',()=>{ if(audioContext && audioEnabled) { if(document.hidden) audioContext.suspend(); else audioContext.resume().catch(()=>{}); } });

function renderSceneFailure() {
  $('#scene-loading').textContent=copy('collectionWaiting');
  $$('[data-enter],[data-room-enter],#find-in-room').forEach(button => { button.disabled=true; button.title=copy('sceneUnavailable'); });
}
function refreshLanguage() {
  ({roomNames,roomDescriptions,artworks} = getLanguage() === 'en' ? english : spanish);
  renderCollection(currentFilter); updateRoom(currentRoom); renderTour(); renderSound();
  if ($('#art-dialog').open) showArtwork(artworks[activeArt].id);
  if (toastKey) $('#toast').textContent = copy(toastKey);
  if (sceneFailed) renderSceneFailure();
  museum?.setLanguage(getLanguage());
}
onLanguageChange(refreshLanguage);
refreshLanguage();

try {
  const { createMuseum } = await import('./scene.js');
  museum = createMuseum($('#museum-canvas'), {
    onArtwork:showArtwork,
    onRoom:updateRoom,
    onReady:() => { $('#scene-loading').hidden=true; },
    onError:() => toast('simplified'),
  });
  museum.setLanguage(getLanguage());
  window.addEventListener('resize',()=>museum.resize());
} catch(error) {
  sceneFailed = true; renderSceneFailure();
  console.error('No se pudo iniciar el museo',error);
}
