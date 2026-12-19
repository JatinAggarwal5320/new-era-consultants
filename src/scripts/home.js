import { closeNavigation } from './site.js';
const { designs, rooms, media, email } = JSON.parse(document.querySelector('#catalogue-data').textContent);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const designDialog = document.querySelector('#design-dialog');
const roomDialog = document.querySelector('#room-dialog');
let dialogOpener = null;
function openDialog(dialog, opener) {
  closeNavigation();
  dialogOpener = opener;
  document.body.classList.add('modal-open');
  dialog.showModal();
  dialog.scrollTop = 0;
}
function closeDialog(dialog) {
  document.querySelector('#room-video').pause();
  dialog.close();
}
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close-dialog]').addEventListener('click', () => closeDialog(dialog));
  dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(dialog); });
  dialog.addEventListener('cancel', () => document.querySelector('#room-video').pause());
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    document.querySelector('#room-video').pause();
    dialogOpener?.focus();
  });
});

function applyImage(image, key, alt) {
  const asset = media[key];
  image.src = asset.src;
  image.srcset = asset.srcset;
  image.alt = alt;
  image.width = asset.width;
  image.height = asset.height;
}

function selectDesign(id, galleryIds) {
  const design = designs.find(item => item.id === id);
  if (!design) return;
  applyImage(document.querySelector('#dialog-design-image'), design.image, design.title);
  document.querySelector('#dialog-design-title').textContent = design.title;
  document.querySelector('#dialog-design-category').textContent = design.category.toUpperCase();
  document.querySelector('#dialog-design-reference').textContent = design.reference ? `DESIGN REFERENCE / ${design.reference}` : 'DESIGN INSPIRATION';
  document.querySelector('#dialog-design-description').textContent = design.description;
  document.querySelector('#dialog-design-page').href = `/designs/${design.id}/`;
  const subject = `Design inquiry: ${design.title}${design.reference ? ` (${design.reference})` : ''}`;
  document.querySelector('#dialog-design-inquiry').href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  const gallery = document.querySelector('#dialog-gallery');
  gallery.replaceChildren();
  document.querySelector('#dialog-gallery-title').textContent = galleryIds.length > 1 ? 'CONTINUE EXPLORING' : 'IN THIS COLLECTION';
  galleryIds.forEach(galleryId => {
    const item = designs.find(entry => entry.id === galleryId);
    if (!item) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `View ${item.title}`);
    button.setAttribute('aria-pressed', String(item.id === id));
    const image = document.createElement('img');
    image.src = media[item.image].src;
    image.alt = '';
    image.loading = 'lazy';
    const label = document.createElement('span');
    label.textContent = item.reference || item.category;
    button.append(image, label);
    button.addEventListener('click', () => selectDesign(item.id, galleryIds));
    gallery.append(button);
  });
}

document.querySelectorAll('[data-design]').forEach(button => {
  button.addEventListener('click', () => {
    selectDesign(button.dataset.design, designs.map(item => item.id));
    openDialog(designDialog, button);
  });
});
let currentRoom = 'living';
function selectRoom(id) {
  const room = rooms.find(item => item.id === id);
  if (!room) return;
  currentRoom = id;
  document.querySelectorAll('[data-room-tab]').forEach(button => {
    const selected = button.dataset.roomTab === id;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  applyImage(document.querySelector('.room-main-photo'), room.image, room.description);
  document.querySelector('#room-story-title').textContent = room.title;
  document.querySelector('#room-story-description').textContent = room.description;
  document.querySelector('.room-story-number').textContent = String(rooms.indexOf(room) + 1).padStart(2, '0');
  document.querySelector('[data-current-room]').dataset.currentRoom = id;
}
document.querySelectorAll('[data-room-tab]').forEach(button => button.addEventListener('click', () => selectRoom(button.dataset.roomTab)));

function showRoom(id, opener) {
  const room = rooms.find(item => item.id === id);
  if (!room) return;
  document.querySelector('#room-dialog-title').textContent = room.title;
  applyImage(document.querySelector('#room-dialog-image'), room.image, room.description);
  const image = media[room.image];
  document.querySelector('.room-explorer-grid').classList.toggle('is-portrait', image.height > image.width);
  const video = document.querySelector('#room-video');
  video.pause(); video.hidden = true;
  document.querySelector('#show-room-video').hidden = !room.video;
  const hotspots = document.querySelector('#room-hotspots');
  hotspots.replaceChildren();
  function selectPoint(index) {
    const point = room.points[index];
    document.querySelector('#room-point-title').textContent = point.label;
    document.querySelector('#room-point-text').textContent = point.text;
    hotspots.querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
  }
  room.points.forEach((point, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'room-hotspot';
    button.textContent = '+';
    button.style.left = `${point.x}%`;
    button.style.top = `${point.y}%`;
    button.setAttribute('aria-label', `Explore ${point.label.toLowerCase()}`);
    button.addEventListener('click', () => selectPoint(index));
    hotspots.append(button);
  });
  selectPoint(0);
  openDialog(roomDialog, opener);
}
document.querySelectorAll('[data-room]').forEach(button => button.addEventListener('click', () => showRoom(button.dataset.room, button)));
document.querySelector('[data-current-room]').addEventListener('click', event => showRoom(currentRoom, event.currentTarget));
document.querySelector('[data-open-current-room]').addEventListener('click', event => showRoom(currentRoom, event.currentTarget));
document.querySelector('[data-close-to-collections]').addEventListener('click', () => closeDialog(roomDialog));
document.querySelector('#show-room-video').addEventListener('click', () => {
  const video = document.querySelector('#room-video');
  video.hidden = false;
  video.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
  video.play().catch(() => { /* Native video controls remain available. */ });
});

document.querySelectorAll('[data-rail-direction]').forEach(button => button.addEventListener('click', () => {
  const rail = document.querySelector('#design-rail');
  const card = rail.querySelector('.design-card');
  rail.scrollBy({ left: (card.getBoundingClientRect().width + 24) * Number(button.dataset.railDirection), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
}));
