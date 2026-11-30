/*
  OUR FOURTH CHAPTER — personalisation is kept here.
  Update the words below and add your photos into the assets folder.
*/
const stops = [
  {
    label: 'OUR VERY FIRST PHOTO',
    title: 'The picture where<br><em>it all began.</em>',
    text: 'Our very first picture together. Back then, I didn\'t know how deeply you would touch my life, but looking at this photo now, I see the start of my happiest four years.',
    quote: '“Namma first photo… the moment my whole world started changing.”',
    image: 'assets/memory-01.jpg',
    caption: 'Our very first picture together ♡'
  },
  {
    label: 'CUTE LITTLE MOMENTS',
    title: 'One walk.<br><em>A thousand feelings.</em>',
    text: 'Walking beside you, looking at random shops, laughing for no reason… even the simplest plan becomes a favourite memory with you.',
    quote: '“Enakku mall vida, un kooda nadakkura andha moment dhaan favourite.”',
    image: 'assets/memory-02.jpg',
    caption: 'Just you, me & a sweet smile'
  },
  {
    label: 'OUR SWEET DATES',
    title: 'Small plans,<br><em>big happiness.</em>',
    text: 'Sharing food, stealing a bite from your plate, deciding what to order and taking too many pictures. I want a million more days like this.',
    quote: '“Un kooda irundha ordinary day kooda special dhaan.”',
    image: 'assets/memory-03.jpg',
    caption: 'My favourite kind of date'
  },
  {
    label: 'OUR OWN LITTLE WORLD',
    title: 'Just us,<br><em>being ourselves.</em>',
    text: 'The silly jokes, the long talks, the tiny arguments and the way we find our way back to each other. That is my favourite kind of love.',
    quote: '“Perfect illa… but namma story enakku romba perfect.”',
    image: 'assets/memory-04.jpg',
    caption: 'A thousand laughs, one favourite person'
  },
  {
    label: 'THE NEXT CHAPTER',
    title: 'The best is<br><em>still ahead.</em>',
    text: 'There are new streets to explore, new places to visit and so many pictures we have not taken yet. Keep walking with me, forever?',
    quote: '“Four years mudinjudhu… aana namma story ippo dhaan innum beautiful aaga pogudhu.”',
    image: 'assets/our-favourite-photo.jpg',
    caption: 'To every next memory, together'
  }
];

const introScreen = document.getElementById('introScreen');
const experience = document.getElementById('experience');
const panels = {
  story: document.getElementById('storyPanel'),
  walk: document.getElementById('walkPanel'),
  forever: document.getElementById('foreverPanel')
};
const navLinks = [...document.querySelectorAll('.nav-link')];
const memoryPhoto = document.getElementById('memoryPhoto');
const memoryPlaceholder = document.getElementById('memoryPlaceholder');
const memoryPhotoWrap = document.getElementById('memoryPhotoWrap');
let currentStop = 0;
let toastTimer;

function showChapter(name) {
  Object.entries(panels).forEach(([key, panel]) => panel.classList.toggle('active-panel', key === name));
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.chapter === name));
  if (name === 'walk') {
    renderStop(currentStop);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3300);
}

function renderStop(index) {
  const stop = stops[index];
  // A gentle forward pan/zoom makes each Walk button press feel like moving deeper into the mall.
  const walkBackground = document.querySelector('.walk-background');
  walkBackground.style.backgroundPosition = `${50 + index * 8}% ${45 + index * 2}%`;
  walkBackground.style.transform = `scale(${1.02 + index * 0.035})`;
  memoryPhotoWrap.classList.add('changing');
  setTimeout(() => {
    document.getElementById('stopNumber').textContent = `STOP ${String(index + 1).padStart(2, '0')} OF ${String(stops.length).padStart(2, '0')}`;
    document.getElementById('stopLabel').textContent = stop.label;
    document.getElementById('stopTitle').innerHTML = stop.title;
    document.getElementById('stopText').textContent = stop.text;
    document.getElementById('stopQuote').textContent = stop.quote;
    document.getElementById('memoryCaption').textContent = stop.caption;
    document.getElementById('photoIndex').textContent = `MEMORY ${String(index + 1).padStart(2, '0')}`;
    const imgTest = new Image();
    imgTest.onload = () => {
      memoryPhoto.src = stop.image;
      memoryPhoto.style.display = 'block';
      memoryPlaceholder.style.display = 'none';
    };
    imgTest.onerror = () => {
      memoryPhoto.style.display = 'none';
      memoryPlaceholder.style.display = 'grid';
    };
    imgTest.src = stop.image;
    document.getElementById('progressFill').style.width = `${((index + 1) / stops.length) * 100}%`;
    document.getElementById('progressText').textContent = `${String(index + 1).padStart(2, '0')} / ${String(stops.length).padStart(2, '0')}`;
    document.getElementById('prevButton').disabled = index === 0;
    document.getElementById('walkButton').innerHTML = index === stops.length - 1 ? 'See our forever <span>♡</span>' : 'Walk with me <span>→</span>';
    memoryPhotoWrap.classList.remove('changing');
  }, 230);
}

function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Intro and chapter navigation
document.querySelector('.brand')?.addEventListener('click', (e) => {
  e.preventDefault();
  showChapter('story');
});
document.getElementById('openSurprise').addEventListener('click', () => {
  introScreen.classList.add('leaving');
  experience.classList.remove('hidden');
  // Smoothly start music upon user interaction if song file is added
  if (music) {
    music.volume = 0.65;
    music.play().then(() => {
      musicOn = true;
      musicToggle.innerHTML = '♫ <span>On</span>';
    }).catch(() => {
      // Audio not added yet or autoplay prevented
    });
  }
  setTimeout(() => { introScreen.style.display = 'none'; showChapter('story'); }, 450);
});
document.getElementById('startWalk').addEventListener('click', () => {
  currentStop = 0;
  renderStop(currentStop);
  showChapter('walk');
});
navLinks.forEach(link => link.addEventListener('click', () => showChapter(link.dataset.chapter)));

// Memory walk
document.getElementById('walkButton').addEventListener('click', () => {
  if (currentStop < stops.length - 1) {
    currentStop += 1;
    renderStop(currentStop);
  } else {
    showChapter('forever');
  }
});
document.getElementById('prevButton').addEventListener('click', () => {
  if (currentStop > 0) {
    currentStop -= 1;
    renderStop(currentStop);
  }
});
document.querySelectorAll('.heart-hotspot').forEach(button => {
  button.addEventListener('click', () => showToast(button.dataset.note));
});

// Final chapter and modals
document.getElementById('openLetter').addEventListener('click', () => openModal('letterModal'));
document.getElementById('openGallery').addEventListener('click', () => openModal('galleryModal'));
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => closeModal(button.dataset.close)));
document.querySelectorAll('.modal-backdrop').forEach(modal => {
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(modal.id); });
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') document.querySelectorAll('.modal-backdrop.open').forEach(modal => closeModal(modal.id));
});

// Optional personal song: place your own licensed/owned MP3 at assets/song.mp3.
const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
let musicOn = false;
musicToggle.addEventListener('click', async () => {
  if (!musicOn) {
    try {
      await music.play();
      musicOn = true;
      musicToggle.innerHTML = '♫ <span>On</span>';
    } catch (error) {
      showToast('Add your song as assets/song.mp3, then try the music button again.');
    }
  } else {
    music.pause();
    musicOn = false;
    musicToggle.innerHTML = '♫ <span>Music</span>';
  }
});
