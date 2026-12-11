const $ = (s) => document.querySelector(s);

/* ---------- Customise here ---------- */
const PHOTOS = ['1','2','3','4_1','4_2','5','6','7','8','9','10','11','12','13','14','15','16']
  .map((n) => `images/web/${n}.jpg`);

const CAPTIONS = [
  'that smile 😍', 'my favourite view', 'pure magic ✨', 'cutie 🌸', 'forever mood',
  'sunshine ☀️', 'priceless', 'heart = full', 'best day', 'us 💕', 'golden hour',
  'adorable', 'my happy place', 'wow 😮', 'memories', 'always', 'you & me'
];

const REASONS = [
  ['🌸', 'Your smile can fix even my worst days.'],
  ['💫', 'You make ordinary moments feel magical.'],
  ['🤗', 'You care for everyone with the kindest heart.'],
  ['😂', 'Your laugh is my favourite sound in the world.'],
  ['🌙', 'Talking to you is my favourite part of the day.'],
  ['💖', "You're simply irreplaceable — there's only one Tanu."],
];

const LETTER = `Dear Tanu,

Happy 25th Birthday to the most beautiful soul I know. 🎂

Thank you for every smile, every laugh, every silly conversation and every moment you've shared with me. You have no idea how much brighter my world has become since you came into it.

On your special day, I wish you all the happiness this world can hold — may your dreams come true, may your heart always stay this pure, and may you never stop smiling the way you do.

You are, and always will be, very close to my heart. 💕

Happy 25th Birthday, Tanu! 🌸 Here's to the best year yet.

With all my love,
Yours ❤️`;
/* ------------------------------------ */

/* Small pop-up message */
let toastTimer;
function toast(msg, ms = 3200) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

/* Make tappable non-button elements reachable and usable by keyboard too */
function makePressable(el, label) {
  el.setAttribute('role', 'button'); el.tabIndex = 0;
  if (label) el.setAttribute('aria-label', label);
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
  });
}

/* Floating hearts background */
const heartsBg = $('#hearts-bg');
function spawnHeart() {
  const h = document.createElement('span');
  h.className = 'bg-heart';
  h.textContent = ['🤍', '🌸', '✨', '💗', '🕊️'][Math.floor(Math.random() * 5)];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.fontSize = 14 + Math.random() * 22 + 'px';
  h.style.animationDuration = 7 + Math.random() * 6 + 's';
  heartsBg.appendChild(h);
  setTimeout(() => h.remove(), 13000);
}
setInterval(spawnHeart, 1100);

/* Confetti */
const canvas = $('#confetti');
const ctx = canvas.getContext('2d');
let pieces = [];
const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
addEventListener('resize', resize); resize();
const COLORS = ['#f1c67a', '#f7dca6', '#e39aa3', '#fff4dc', '#9a7fb3', '#ffffff', '#f0b3ba'];

function burst(n = 180) {
  for (let i = 0; i < n; i++) {
    pieces.push({
      x: Math.random() * canvas.width, y: -20 - Math.random() * canvas.height * .5,
      w: 6 + Math.random() * 6, h: 8 + Math.random() * 8,
      vy: 2 + Math.random() * 4, vx: -2 + Math.random() * 4,
      rot: Math.random() * 360, vr: -8 + Math.random() * 16,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    });
  }
}
(function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces = pieces.filter((p) => p.y < canvas.height + 30);
  for (const p of pieces) {
    p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
    ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
  }
  requestAnimationFrame(loop);
})();

/* Happy Birthday tune (Web Audio, no file needed) — loops in the background,
   pauses while any video/audio plays and resumes when they stop */
let audioCtx, master, loopTimer = null, scheduled = [];
let musicWanted = true;
const activeMedia = new Set();
const N = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
const SONG = [
  ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
  ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
  ['G4', .75], ['G4', .25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2],
  ['F5', .75], ['F5', .25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 3],
];
const BEAT = 0.42, LOOP_GAP = 1.2;

function initAudio() {
  // Let the song play even when the iPhone's silent switch is on (Safari 16.4+)
  if (navigator.audioSession) { try { navigator.audioSession.type = 'playback'; } catch (_) {} }
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    master = audioCtx.createGain();
    master.connect(audioCtx.destination);
  }
  if (audioCtx.state !== 'running') audioCtx.resume().catch(() => {});
}

function schedulePass(t) {
  for (const [note, len] of SONG) {
    const dur = len * BEAT;
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = 'triangle'; osc.frequency.value = N[note];
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.95);
    osc.connect(gain).connect(master);
    osc.start(t); osc.stop(t + dur);
    scheduled.push(osc);
    osc.onended = () => { scheduled = scheduled.filter((o) => o !== osc); };
    t += dur;
  }
  const next = t + LOOP_GAP;
  loopTimer = setTimeout(() => schedulePass(next), Math.max(0, (next - audioCtx.currentTime - 0.5) * 1000));
}

function isMusicPlaying() { return loopTimer !== null; }

function startMusic() {
  if (!musicWanted || activeMedia.size || isMusicPlaying() || document.hidden) return;
  initAudio();
  master.gain.cancelScheduledValues(audioCtx.currentTime);
  master.gain.setValueAtTime(1, audioCtx.currentTime);
  schedulePass(audioCtx.currentTime + 0.1);
  updateMusicBtn();
}

function stopMusic() {
  clearTimeout(loopTimer); loopTimer = null;
  if (audioCtx) {
    const now = audioCtx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0, now + 0.15);
    scheduled.forEach((o) => { try { o.stop(now + 0.16); } catch (_) {} });
    scheduled = [];
  }
  updateMusicBtn();
}

function updateMusicBtn() {
  const on = isMusicPlaying();
  const btn = $('#musicBtn');
  btn.classList.toggle('playing', on);
  btn.textContent = musicWanted ? '🎵' : '🔇';
  btn.title = btn.ariaLabel = musicWanted ? 'Turn birthday song off' : 'Turn birthday song on';
}

$('#musicBtn').addEventListener('click', () => {
  musicWanted = !musicWanted;
  if (musicWanted) {
    initAudio();
    document.querySelectorAll('video, audio').forEach((m) => m.pause());
    startMusic();
  } else {
    stopMusic();
  }
});

// iOS may suspend the audio context (e.g. after a video plays); revive it on the next tap
document.addEventListener('pointerdown', () => {
  if (audioCtx && audioCtx.state !== 'running' && musicWanted && !activeMedia.size) audioCtx.resume().catch(() => {});
}, { passive: true });

document.addEventListener('visibilitychange', () => (document.hidden ? stopMusic() : startMusic()));

/* Intro -> countdown -> main */
function show(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  $(id).classList.add('active');
}
let surpriseOpened = false;
function openSurprise() {
  if (surpriseOpened) return;
  surpriseOpened = true;
  initAudio();
  startMusic();
  $('#gift').classList.add('open');
  setTimeout(() => {
    show('#countdown');
    let n = 3; const el = $('#count');
    const tick = setInterval(() => {
      n--;
      if (n > 0) { el.textContent = n; el.style.animation = 'none'; el.offsetHeight; el.style.animation = ''; }
      else { clearInterval(tick); startMain(); }
    }, 1000);
  }, 700);
}
$('#openBtn').addEventListener('click', openSurprise);
$('#gift').addEventListener('click', openSurprise);

function startMain() {
  show('#main');
  $('#musicBtn').classList.remove('hidden');
  burst(250); setTimeout(() => burst(150), 900);
  window.scrollTo(0, 0);
  setTimeout(() => toast(isMusicPlaying() ? '🎵 Birthday song is on — tap 🎵 anytime to mute' : '🎵 Tap the 🎵 button for a birthday song'), 1200);
}

/* Balloons */
/* Floating warm lights (like the street lamps in her photo) */
const balloonColors = ['#ffd99a', '#f7c983', '#fff1d0', '#f3a9b0', '#ffe3b3', '#e9b6ff', '#ffcf8a'];
for (let i = 0; i < 12; i++) {
  const b = document.createElement('div');
  const c = balloonColors[i % balloonColors.length];
  b.className = 'balloon';
  b.style.background = `radial-gradient(circle, #fff 0%, ${c} 35%, transparent 70%)`;
  b.style.color = c;
  b.style.setProperty('--s', 10 + Math.random() * 34 + 'px');
  b.style.left = Math.random() * 95 + '%';
  b.style.animationDuration = 9 + Math.random() * 8 + 's';
  b.style.animationDelay = -Math.random() * 14 + 's';
  $('#balloons').appendChild(b);
}

/* Cake candles */
const CANDLE_COUNT = 5;
let blown = 0;
for (let i = 0; i < CANDLE_COUNT; i++) {
  const c = document.createElement('div');
  c.className = 'candle';
  c.innerHTML = '<div class="flame"></div>';
  makePressable(c, `Blow out candle ${i + 1}`);
  c.addEventListener('click', () => {
    if (c.classList.contains('out')) return;
    c.classList.add('out');
    const left = CANDLE_COUNT - ++blown;
    $('#candleCount').textContent = left === 1 ? 'Just 1 candle left!' : `${left} candles left`;
    if (left === 0) {
      $('#cakeHint').classList.add('hidden');
      $('#candleCount').classList.add('hidden');
      $('#wishDone').classList.remove('hidden');
      $('#wishNext').classList.remove('hidden');
      burst(300);
      startMusic();
    }
  });
  $('#candles').appendChild(c);
}

/* Lightbox: tap outside / ✕ / Esc to close, swipe or arrow keys to browse */
let lbIndex = -1, touchX = null;
function openLightbox(i) {
  lbIndex = (i + PHOTOS.length) % PHOTOS.length;
  const img = $('#lightboxImg');
  img.classList.remove('loaded');
  img.onload = () => img.classList.add('loaded');
  img.src = PHOTOS[lbIndex];
  if (img.complete) img.classList.add('loaded');
  $('#lbCaption').textContent = CAPTIONS[lbIndex % CAPTIONS.length];
  $('#lbCount').textContent = `${lbIndex + 1} / ${PHOTOS.length}`;
  $('#lightbox').classList.add('open');
  document.documentElement.classList.add('no-scroll');
  // Preload the neighbours so swiping feels instant
  [lbIndex + 1, lbIndex - 1].forEach((j) => { new Image().src = PHOTOS[(j + PHOTOS.length) % PHOTOS.length]; });
}
function closeLightbox() {
  $('#lightbox').classList.remove('open');
  document.documentElement.classList.remove('no-scroll');
}
$('#lightbox').addEventListener('click', (e) => {
  if (e.target.closest('#lbPrev')) return openLightbox(lbIndex - 1);
  if (e.target.closest('#lbNext')) return openLightbox(lbIndex + 1);
  if (e.target.id === 'lightboxImg' || e.target.closest('figcaption')) return;
  closeLightbox();
});
$('#lightbox').addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
$('#lightbox').addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX; touchX = null;
  if (Math.abs(dx) > 50) openLightbox(lbIndex + (dx < 0 ? 1 : -1));
});
addEventListener('keydown', (e) => {
  if (!$('#lightbox').classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
  if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
});

/* Reason cards */
const seenReasons = new Set();
REASONS.forEach(([emoji, text], i) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<div class="card-inner"><div class="card-face card-front">${emoji}<small>tap me</small></div><div class="card-face card-back">${text}</div></div>`;
  makePressable(card, `Reason ${i + 1}`);
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
    if (seenReasons.has(i)) return;
    seenReasons.add(i);
    $('#cardCount').textContent = `${seenReasons.size} of ${REASONS.length} discovered`;
    if (seenReasons.size === REASONS.length) {
      $('#cardCount').textContent = 'All discovered — and there are a million more 💖';
      burst(150);
    }
  });
  $('#cards').appendChild(card);
});

/* Envelope + typewriter letter */
let letterOpened = false;
makePressable($('#envelope'), 'Open the letter');
$('#envelope').addEventListener('click', () => {
  if (letterOpened) return;
  letterOpened = true;
  $('#envelope').classList.add('open');
  $('#envHint').classList.add('hidden');
  setTimeout(() => {
    $('#letter').classList.remove('hidden');
    $('#letterSkip').classList.remove('hidden');
    const out = $('#letterText'); let i = 0;
    const finish = () => {
      i = LETTER.length; out.textContent = LETTER;
      $('#letter').classList.add('done'); $('#letterSkip').classList.add('hidden'); burst(120);
    };
    const type = () => {
      if (i >= LETTER.length) return;
      out.textContent += LETTER[i++];
      if (i === LETTER.length) finish(); else setTimeout(type, 28);
    };
    $('#letter').addEventListener('click', () => { if (i < LETTER.length) finish(); });
    type();
  }, 600);
});

$('#celebrateBtn').addEventListener('click', () => {
  burst(350);
  musicWanted = true;
  document.querySelectorAll('video, audio').forEach((m) => m.pause());
  startMusic(); updateMusicBtn();
});

/* Videos: show placeholder until the file exists */
document.querySelectorAll('.video-frame video').forEach((v) => {
  const showPlaceholder = () => {
    v.classList.add('hidden');
    v.nextElementSibling.classList.remove('hidden');
  };
  v.addEventListener('error', showPlaceholder);
  if (v.error) showPlaceholder();
});

/* Only one media plays at a time */
/* Only one media plays at a time; the birthday song steps aside while any of them plays */
const mediaEls = document.querySelectorAll('video, audio');
mediaEls.forEach((m) => {
  m.addEventListener('play', () => {
    mediaEls.forEach((o) => { if (o !== m) o.pause(); });
    activeMedia.add(m);
    stopMusic();
  });
  const release = () => {
    activeMedia.delete(m);
    setTimeout(startMusic, 300);
  };
  m.addEventListener('pause', release);
  m.addEventListener('ended', release);
  m.addEventListener('emptied', release);
});

/* Aarti */
const aarti = $('#aartiAudio');
$('#aartiBtn').addEventListener('click', () => (aarti.paused ? aarti.play() : aarti.pause()));
aarti.addEventListener('play', () => { $('#thali').classList.add('spinning'); $('#aartiBtn').textContent = '⏸ Pause Aarti'; });
aarti.addEventListener('pause', () => { $('#thali').classList.remove('spinning'); $('#aartiBtn').textContent = '▶ Play Aarti'; });

/* Highlight the active nav tab while scrolling */
const navLinks = document.querySelectorAll('.nav-link');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('.media-section').forEach((s) => navObserver.observe(s));
document.querySelectorAll('section.block:not(.media-section), .hero, .finale').forEach((s) => {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) navLinks.forEach((l) => l.classList.toggle('active', l.classList.contains('nav-home')));
  }, { rootMargin: '-40% 0px -55% 0px' }).observe(s);
});

/* "Us" tab — unlocks with our special date (12 April 2025) */
const US_DATE = '2025-04-12';
function unlockUs() {
  $('#lockCard').classList.add('hidden');
  $('#usContent').classList.remove('hidden');
  const v = $('#usVideo');
  if (!v.src) { v.src = v.dataset.src; v.preload = 'metadata'; }
  const g = $('#usGallery');
  if (!g.children.length) {
    PHOTOS.forEach((src, i) => {
      const fig = document.createElement('div');
      fig.className = 'polaroid show';
      fig.style.setProperty('--r', (Math.random() * 8 - 4).toFixed(1) + 'deg');
      fig.innerHTML = `<img src="${src}" loading="lazy" decoding="async" alt="Us ${i + 1}" /><span>${CAPTIONS[i % CAPTIONS.length]}</span>`;
      fig.querySelector('img').onerror = () => fig.remove();
      fig.addEventListener('click', () => openLightbox(i));
      g.appendChild(fig);
    });
  }
  $('#usNavIco').textContent = '💑';
}
$('#lockForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if ($('#lockDate').value === US_DATE) {
    $('#lockError').classList.add('hidden');
    unlockUs(); burst(200);
    toast('Welcome to our little world 💞');
  } else {
    $('#lockError').classList.remove('hidden');
    const card = $('#lockCard');
    card.classList.remove('shake'); card.offsetWidth; card.classList.add('shake');
  }
});

/* Re-lock as soon as the "Us" section scrolls out of view */
function lockUs() {
  if ($('#usContent').classList.contains('hidden')) return;
  const v = $('#usVideo');
  // iPhone fullscreen video or an open photo can make the section look "off screen" — don't lock then
  if (v.webkitDisplayingFullscreen || document.fullscreenElement || document.webkitFullscreenElement) return;
  if ($('#lightbox').classList.contains('open')) return;
  v.pause();
  $('#usContent').classList.add('hidden');
  $('#lockCard').classList.remove('hidden');
  $('#lockDate').value = '';
  updateDateLabel();
  $('#usNavIco').textContent = '🔒';
}
new IntersectionObserver(([e]) => { if (!e.isIntersecting) lockUs(); }).observe($('#us'));

/* iPhone shows an empty date box with no hint, so overlay a label until a date is picked */
function updateDateLabel() { $('.date-field').classList.toggle('has-value', !!$('#lockDate').value); }
['input', 'change', 'blur'].forEach((ev) => $('#lockDate').addEventListener(ev, updateDateLabel));
updateDateLabel();

/* Video loading spinner — the videos are large, so show progress instead of a frozen frame */
document.querySelectorAll('.video-frame').forEach((frame) => {
  const v = frame.querySelector('video');
  const spin = document.createElement('div');
  spin.className = 'video-loading hidden';
  spin.innerHTML = '<span class="spinner"></span><span>Loading video…</span>';
  frame.appendChild(spin);
  const showSpin = () => { if (!v.paused) spin.classList.remove('hidden'); };
  const hideSpin = () => spin.classList.add('hidden');
  v.addEventListener('waiting', showSpin);
  v.addEventListener('play', () => { if (v.readyState < 3) spin.classList.remove('hidden'); });
  ['playing', 'canplay', 'pause', 'error', 'emptied'].forEach((ev) => v.addEventListener(ev, hideSpin));
});

/* Gentle fade-in of each section's content as it scrolls into view */
const revealEls = document.querySelectorAll('.block > *, .finale > *');
revealEls.forEach((el) => el.classList.add('reveal'));
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach((el) => revealObs.observe(el));

/* Reading progress bar */
const progressBar = $('#progress');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });
