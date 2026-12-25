const $ = id => document.getElementById(id);
const bg = $('bg'), song = $('song'), VOL = { bg: .3, song: .7 };
let active = bg, wanted = false, timers = [], typer, party;

const later = (fn, ms) => timers.push(setTimeout(fn, ms));

function fade(a, to, done) {
  clearInterval(a.fader);
  const from = a.volume; let i = 0;
  a.fader = setInterval(() => {
    a.volume = Math.min(1, Math.max(0, from + (to - from) * ++i / 16));
    if (i >= 16) { clearInterval(a.fader); if (done) done(); }
  }, 50);
}
function play(a) {
  if (a.paused) a.volume = 0;
  a.play().then(() => fade(a, VOL[a.id])).catch(() => {});
}
const stop = a => fade(a, 0, () => a.pause());
function label() { $('music').textContent = wanted ? '⏸ music' : '▶ music'; }

$('music').onclick = () => {
  wanted = !wanted; label();
  wanted ? play(active) : stop(active);
};

function burst(n, icons = ['💗', '✨', '🌸', '⭐']) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.className = 'bit';
    s.textContent = icons[i % icons.length];
    s.style.cssText = `left:${20 + Math.random() * 60}vw;top:${40 + Math.random() * 30}vh;--x:${Math.random() * 40 - 20}vw;--y:${-Math.random() * 55}vh`;
    document.body.append(s);
    setTimeout(() => s.remove(), 3100);
  }
}

function show(n) {
  timers.forEach(clearTimeout); timers = [];
  clearTimeout(typer); clearInterval(party);
  document.querySelectorAll('.stage').forEach(s => s.classList.toggle('active', s.id === 's' + n));
  scrollTo(0, 0);
  if (n !== 5 && active === song) leaveSong();
  if (n === 2) wishes();
  if (n === 3) writeLetter();
  if (n === 4) memories();
}
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => show(+b.dataset.go));

$('open').onclick = () => {
  $('open').disabled = true;
  wanted = true; active = bg; $('music').hidden = false; label(); play(bg);
  $('s1').classList.add('opened'); burst(30);
  later(() => show(2), 1500);
};

function wishes() {
  $('wishes').replaceChildren(...CONTENT.wishes.map((text, i) => {
    const li = document.createElement('li');
    li.textContent = text; li.style.animationDelay = i * 1.1 + 's';
    return li;
  }));
  burst(14, ['🎈', '💗', '🌸']);
}

// Splits emojis correctly
const chars = window.Intl && Intl.Segmenter
  ? Array.from(new Intl.Segmenter().segment(CONTENT.letter), s => s.segment)
  : Array.from(CONTENT.letter);

function writeLetter() {
  const text = document.createTextNode(''), pen = document.createElement('span');
  pen.className = 'pen'; pen.textContent = '✒️';
  $('letter').replaceChildren(text, pen);
  $('full').hidden = false; $('next').hidden = true;
  let i = 0;
  const finish = () => {
    clearTimeout(typer);
    text.data = CONTENT.letter; pen.remove();
    $('full').hidden = true; $('next').hidden = false;
  };
  $('full').onclick = finish;
  (function type() {
    if (i >= chars.length) return finish();
    const c = chars[i++];
    text.appendData(c);
    const y = pen.getBoundingClientRect().bottom;
    if (y > innerHeight - 90 && y < innerHeight + 60) scrollBy(0, 34);
    typer = setTimeout(type, '.!?\n'.includes(c) ? 140 : 24);
  })();
}

function memories() {
  $('wait').hidden = false; $('memories').hidden = true;
  later(() => {
    $('wait').hidden = true; $('memories').hidden = false;
    $('gallery').replaceChildren(...CONTENT.captions.map((caption, i) => {
      const name = `memory-${String(i + 1).padStart(2, '0')}.jpg`;
      const f = document.createElement('figure'), img = new Image(), cap = document.createElement('figcaption');
      f.style.animationDelay = i * .25 + 's';
      img.alt = caption; cap.textContent = caption;
      img.onerror = () => {
        const box = document.createElement('div');
        box.className = 'missing';
        box.textContent = "🎀";
        img.replaceWith(box);
      };
      img.src = 'photos/' + name;
      f.append(img, cap);
      return f;
    }));
  }, 2400);
}

function missingSong() {
  $('s5').classList.remove('playing');
  $('note').textContent = 'Song file not found. Add music/personal-dedication-song.mp3';
  active = bg;
  if (wanted) play(bg);
}

$('songBtn').onclick = () => {
  show(5);
  $('dedication').hidden = false; $('finale').hidden = true;
  $('note').textContent = 'Bas sambhal... Saku ni pasand 🎶';
  $('bar').value = 0;
  wanted = true; active = song; label();
  // Pause the background song right away (it keeps its place), then start the dedication song
  clearInterval(bg.fader); bg.pause();
  song.currentTime = 0; song.volume = 0;
  song.play().then(() => { if (active === song) fade(song, VOL.song); else song.pause(); })
             .catch(() => { if (active === song) missingSong(); });
};
song.ontimeupdate = () => { if (song.duration) $('bar').value = song.currentTime / song.duration; };
song.onplay = () => $('s5').classList.add('playing');
song.onpause = () => $('s5').classList.remove('playing');

// Stops the dedication song and picks the background song up where it was paused
function leaveSong() {
  clearInterval(song.fader); song.pause();
  if (active === song) { active = bg; if (wanted) play(bg); }
}

function finale() {
  if (!$('finale').hidden) return;
  leaveSong();
  $('dedication').hidden = true; $('finale').hidden = false;
  scrollTo(0, 0);
  const confetti = () => burst(18, ['🎊', '💗', '⭐', '🎀', '✨']);
  confetti(); party = setInterval(confetti, 2500);
}
song.onended = $('done').onclick = finale;

function restart(autoOpen) {
  $('s1').classList.remove('opened'); $('open').disabled = false;
  show(1);
  if (autoOpen) later(() => $('open').click(), 900);
}
$('replay').onclick = () => restart(true);
$('home').onclick = () => restart(false);
