const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    }),
  { threshold: 0.13 },
);

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const petals = document.querySelector('.petals');

function rainPetals(n = 14) {
  if (!petals) return;

  for (let i = 0; i < n; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = ['✿', '❀', '♥'][Math.floor(Math.random() * 3)];
    petal.style.left = Math.random() * 100 + '%';
    petal.style.fontSize = 10 + Math.random() * 13 + 'px';
    petal.style.animationDuration = 7 + Math.random() * 8 + 's';
    petal.style.animationDelay = Math.random() * 3 + 's';
    petals.appendChild(petal);
    setTimeout(() => petal.remove(), 18000);
  }
}

rainPetals(18);
setInterval(() => rainPetals(7), 6500);

const photoStage = document.querySelector('.photo-stage');
const filmStrip = document.querySelector('.film-strip');
const photoCaptions = [
  'The beginning of our little world',
  'Your smile is one of my favourite views',
  'Ordinary days became beautiful with you',
  'A memory I wish I could pause',
];

if (photoStage && filmStrip) {
  for (let index = 1; index <= 25; index++) {
    const imagePath = `us/memory${index}.jpg`;
    const frame = document.createElement('div');
    const image = document.createElement('img');
    const fallback = document.createElement('div');
    const thumbnail = document.createElement('img');
    const caption = photoCaptions[index - 1] || `Memory ${index}`;

    frame.className = 'photo-frame';
    frame.dataset.caption = caption;
    image.alt = `Our memory ${index}`;
    image.addEventListener('load', () => {
      fallback.hidden = true;
    });
    image.addEventListener('error', () => {
      fallback.hidden = false;
    });
    image.src = imagePath;

    fallback.className = 'fallback';
    fallback.appendChild(document.createTextNode(`Add photo ${index}`));
    fallback.appendChild(document.createElement('br'));

    const filename = document.createElement('small');
    filename.textContent = imagePath;
    fallback.appendChild(filename);
    frame.appendChild(image);
    frame.appendChild(fallback);
    photoStage.appendChild(frame);

    thumbnail.src = imagePath;
    thumbnail.alt = '';
    filmStrip.appendChild(thumbnail);
  }
}

const audio = document.getElementById('song');
const music = document.getElementById('music');

if (audio && music) {
  const startMusic = async () => {
    try {
      await audio.play();
    } catch (error) {
      if (error.name === 'NotAllowedError') {
        music.textContent = '♫ Tap to start our song';
      } else {
        music.textContent = '♫ Song could not be played';
        music.title = error.message;
      }
    }
  };

  audio.addEventListener('play', () => {
    music.textContent = '♫ Music is playing';
  });
  audio.addEventListener('error', () => {
    music.textContent = '♫ Song could not be loaded';
  });
  music.addEventListener('click', startMusic);
  startMusic();
}

const frames = [...document.querySelectorAll('.photo-frame')];
let frameIndex = 0;

function showFrame() {
  if (!frames.length) return;

  frames.forEach((frame, index) => {
    frame.classList.toggle('active', index === frameIndex);
    frame.classList.toggle('before', index === (frameIndex - 1 + frames.length) % frames.length);
  });

  const caption = document.getElementById('photoCaption');

  if (caption) {
    caption.textContent = frames[frameIndex].dataset.caption || 'A little piece of us';
  }

  frameIndex = (frameIndex + 1) % frames.length;
}

if (frames.length) {
  showFrame();
  setInterval(showFrame, 3600);
}

const confessionBtn = document.getElementById('confessionBtn');
const confession = document.getElementById('confession');

if (confessionBtn && confession) {
  confessionBtn.addEventListener('click', () => {
    confession.hidden = false;
    confession.classList.add('in');
    confessionBtn.hidden = true;
    rainPetals(35);
  });
}
