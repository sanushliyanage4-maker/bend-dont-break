const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canAnimate = () => window.gsap && window.ScrollTrigger && !reducedMotion;

const finished = new Set();

function stampDone(sectionId) {
  if (finished.has(sectionId)) return;
  finished.add(sectionId);
  $('#' + sectionId).insertAdjacentHTML('beforeend', '<span class="stamp" aria-hidden="true">Done</span>');
  if (window.gsap && !reducedMotion) {
    gsap.from('#' + sectionId + ' .stamp', { scale: 2.4, opacity: 0, rotation: -24, duration: 0.45, ease: 'back.out(2.2)' });
  }
}

function randomPick(list, count) {
  const numbers = crypto.getRandomValues(new Uint32Array(count));
  return [...numbers].map((n) => list[n % list.length]);
}


const passwordInput = $('#pw');
const commonWords = ['password', 'qwerty', 'letmein', 'iloveyou', 'admin', 'welcome', 'monkey', 'dragon', 'football', 'cricket', 'colombo', 'lanka', 'school', '123456', 'abc123'];
const keyboardPattern = /(.)\1\1|0123|1234|2345|abcd|qwer|asdf|zxcv/;

function undoSymbolSwaps(text) {
  return text
    .replace(/[@4]/g, 'a')
    .replace(/0/g, 'o')
    .replace(/3/g, 'e')
    .replace(/[1!]/g, 'i')
    .replace(/[$5]/g, 's');
}

function thiefNotes(password) {
  const lower = password.toLowerCase();
  const plainWord = commonWords.find((word) => lower.includes(word));
  const disguisedWord = commonWords.find((word) => undoSymbolSwaps(lower).includes(word));
  const notes = [];

  if (password.length < 8) notes.push('Short. I’ll just try every one.');
  if (/^\d+$/.test(password)) notes.push('Only numbers? That’s a PIN, not a password.');
  if (plainWord) notes.push('“' + plainWord + '”. That’s on page one of my list.');
  else if (disguisedWord) notes.push('Swapping letters for symbols? I try that too.');
  if (/(19|20)\d\d/.test(password)) notes.push('A year. Birthday? I check those early.');
  if (/^[A-Z][a-z]+[\d\W]+$/.test(password)) notes.push('Capital first, number at the end. Everyone does that.');
  if (keyboardPattern.test(lower)) notes.push('A keyboard pattern. Saw that coming.');

  return notes;
}

function updatePassword() {
  const password = passwordInput.value;
  let notes;

  if (!password) {
    notes = ['Nothing yet. Go on, type something.'];
  } else {
    notes = thiefNotes(password);
    if (notes.length === 0 && password.length >= 14) {
      notes = ['Long, and none of the usual habits. Ugh. I’ll go rob someone else.'];
      stampDone('lock');
    } else if (notes.length === 0) {
      notes = ['No obvious habits. Still short enough to try.'];
    }
  }

  $('#tn').innerHTML = notes.map((note) => '<li>' + note + '</li>').join('');
}

passwordInput.addEventListener('input', updatePassword);


const fridgeWords = [
  'banana', 'rocket', 'teapot', 'cactus', 'pillow', 'tiger', 'ladder', 'mango', 'violin', 'puddle',
  'lantern', 'pickle', 'walrus', 'helmet', 'noodle', 'comet', 'kettle', 'parrot', 'button', 'glacier',
  'pepper', 'turtle', 'anchor', 'muffin', 'saddle', 'zebra', 'candle', 'cobweb', 'dragonfruit', 'elbow',
  'feather', 'goblin', 'hammock', 'igloo', 'jelly', 'kayak', 'lemon', 'meteor', 'nugget', 'octopus',
  'pebble', 'quilt', 'radish', 'sandal', 'tractor', 'umbrella', 'velvet', 'waffle', 'yak', 'zipper',
  'bucket', 'canyon', 'donkey', 'engine', 'forest', 'gravy', 'harbor', 'island', 'jungle', 'koala',
  'lobster', 'marble', 'needle', 'orchid', 'peanut', 'rabbit', 'scooter', 'thunder', 'unicorn', 'volcano',
  'wizard', 'yogurt', 'blanket', 'crayon', 'dolphin', 'eclipse', 'fossil', 'giraffe', 'honey', 'iceberg',
  'jigsaw', 'kitten', 'lizard', 'monsoon', 'nectar', 'oyster', 'penguin', 'riddle', 'sardine', 'tornado',
  'waterfall', 'biscuit', 'chimney', 'drizzle', 'falcon', 'gumboot', 'hedgehog', 'jasmine', 'lagoon', 'mustard'
];
let fridgePhrase = '';

function shakeFridge() {
  const words = randomPick(fridgeWords, 4);
  fridgePhrase = words.join(' ');
  $('#mg').innerHTML = words.map((word) => '<span class="magnet">' + word + '</span>').join('');
}

$('#shake').addEventListener('click', shakeFridge);
$('#use').addEventListener('click', () => {
  if (!fridgePhrase) shakeFridge();
  passwordInput.value = fridgePhrase;
  updatePassword();
  passwordInput.focus();
});


const scamHooks = [
  ['The sender', 'Real couriers have a name, not a random number.'],
  ['The deadline', 'The rush is the point. It stops you thinking.'],
  ['The link', 'Read links from the end. No courier lives at .top.'],
  ['The code request', 'An OTP is your key. Nobody real asks for it.']
];
const innocentPart = ['The fee', 'This bit sounds normal. That’s the trick.'];
let hooksFound = 0;

$$('.c').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.s) return;
    button.dataset.s = '1';

    const isInnocent = button.dataset.i === 'd';
    const [title, reason] = isInnocent ? innocentPart : scamHooks[button.dataset.i];
    button.classList.add(isInnocent ? 'miss' : 'found');
    $('#lg').insertAdjacentHTML('afterbegin', '<li><b>' + title + '.</b> ' + reason + '</li>');
    if (isInnocent) return;

    hooksFound++;
    $('#sc').textContent = hooksFound + ' of 4 hooks found';
    if (hooksFound === 4) {
      $('#vd').textContent = 'Got them all. Don’t reply. Open the real app, then block and report.';
      stampDone('click');
    }
  });
});


const screenSlider = $('#s1');
const tradeSlider = $('#s2');
let ringProgress = 1;

function updateScreenTime() {
  const hours = +screenSlider.value;
  const traded = Math.min(+tradeSlider.value, hours);
  const sleepEnd = 120 * ringProgress;
  const screenEnd = (120 + hours * 15) * ringProgress;

  $('#o1').textContent = hours;
  $('#o2').textContent = traded;
  $('#rv').textContent = hours + ' h';
  $('#ring').style.background =
    'radial-gradient(circle,#e9e0c9 0 57%,transparent 57.5%),' +
    'conic-gradient(rgba(22,19,15,.2) 0 ' + sleepEnd + 'deg,#cf3a21 ' + sleepEnd + 'deg ' + screenEnd + 'deg,transparent ' + screenEnd + 'deg)';
  $('#res').textContent = 'That’s ' + Math.round(hours * 365 / 24) + ' whole days a year. Take ' + traded + ' h back and you win ' + Math.round(traded * 365 / 24) + ' days.';
}

screenSlider.addEventListener('input', updateScreenTime);
tradeSlider.addEventListener('input', () => {
  updateScreenTime();
  stampDone('balance');
});


const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const nameInput = $('#nm');

function updateRules() {
  const picked = $$('#rl input:checked');
  const name = nameInput.value.trim();

  $$('#rl input:not(:checked)').forEach((box) => (box.disabled = picked.length >= 3));
  $('#cn').textContent = name ? name + '’s' : 'My';
  $('#cdt').textContent = today;
  $('#co').innerHTML = picked.map((box) => '<li>' + box.parentElement.textContent + '</li>').join('') || '<li>Pick three rules to begin.</li>';
  if (picked.length === 3) stampDone('vow');

  try {
    localStorage.setItem('bdb', JSON.stringify({ n: name, p: picked.map((box) => box.value) }));
  } catch (e) {}
}

try {
  const saved = JSON.parse(localStorage.getItem('bdb') || 'null');
  if (saved) {
    nameInput.value = saved.n || '';
    $$('#rl input').forEach((box) => (box.checked = (saved.p || []).includes(box.value)));
  }
} catch (e) {}

$('#rl').addEventListener('change', updateRules);
nameInput.addEventListener('input', updateRules);

$('#cpy').addEventListener('click', async () => {
  const button = $('#cpy');
  const rules = $$('#co li').map((item, i) => i + 1 + '. ' + item.textContent).join('\n');
  try {
    await navigator.clipboard.writeText($('#cn').textContent + ' digital rules\n' + rules);
    button.textContent = 'Copied';
  } catch (e) {
    button.textContent = 'Copy blocked, select the card instead';
  }
  setTimeout(() => (button.textContent = 'Copy my rules'), 2200);
});

updatePassword();
updateScreenTime();
updateRules();


function tornEdges() {
  const top = [];
  const bottom = [];
  for (let x = 0; x <= 100; x += 2.5) {
    top.push(x + '% ' + (1 + Math.random() * 14).toFixed(1) + 'px');
    bottom.unshift(x + '% calc(100% - ' + (1 + Math.random() * 11).toFixed(1) + 'px)');
  }
  return 'polygon(' + top.concat(bottom).join(',') + ')';
}

$$('.sheet').forEach((sheet) => (sheet.style.clipPath = tornEdges()));


const headline = $('#hl');
let isWide;

function bentLetters(line, isRed) {
  const letters = [...line];
  const last = letters.length - 1;
  return letters.map((letter, i) => {
    if (letter === ' ') return '<span class="sp"></span>';
    const t = last ? i / last : 0.5;
    const lift = (-Math.sin(Math.PI * t) * 0.14).toFixed(3);
    const tilt = (-Math.cos(Math.PI * t) * 7).toFixed(2);
    const red = isRed && isRed(i) ? ' r' : '';
    return '<span class="ch' + red + '" style="--y:' + lift + 'em;--r:' + tilt + 'deg">' + letter + '</span>';
  }).join('');
}

function buildHeadline() {
  const wide = innerWidth / innerHeight > 1.1;
  if (wide === isWide) return false;
  isWide = wide;

  const full = 'Bend, don’t break.';
  const lines = wide
    ? [[full, (i) => i >= full.indexOf('break')]]
    : [['Bend,'], ['don’t break.', (i) => i >= 6]];

  headline.innerHTML =
    '<div class="row tag"><span class="tape">Phone buzzing?</span></div>' +
    lines.map(([text, isRed]) => '<div class="row big"><div class="pc">' + bentLetters(text, isRed) + '</div></div>').join('');
  return true;
}

function fitHeadline() {
  const maxWidth = headline.clientWidth * 0.96;
  const rows = $$('#hl .row.big');
  const size = Math.min(...rows.map((row) => {
    const line = row.querySelector('.pc');
    line.style.fontSize = '100px';
    return Math.min(100 * maxWidth / (line.offsetWidth + 8), 100 * row.clientHeight / (line.offsetHeight * 1.2 + 10));
  }));
  rows.forEach((row) => (row.querySelector('.pc').style.fontSize = size + 'px'));
}

buildHeadline();
fitHeadline();
document.fonts?.ready.then(() => {
  fitHeadline();
  window.ScrollTrigger?.refresh();
});

const bandWords = ['Pause.', 'Read the link.', 'Open the app yourself.', 'Report, don’t forward.', 'Sleep first.'];
let bandHtml = '';
for (let round = 0; round < 3; round++) {
  bandWords.forEach((word, i) => {
    const colour = i % 3 === 1 ? ' r' : i % 3 === 2 ? ' k' : '';
    bandHtml += '<span class="strip' + colour + '">' + word + '</span>';
  });
}
$('#track').innerHTML = bandHtml;


let peel;

function setupPeel() {
  if (!canAnimate()) return;
  peel?.scrollTrigger?.kill();
  peel?.kill();

  peel = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.4 } });
  $$('#hl .row').forEach((row, i) => {
    const side = i % 2 ? 1 : -1;
    peel.to(row, {
      x: side * innerWidth * (0.35 + 0.12 * i),
      y: -innerHeight * (0.08 + 0.05 * i),
      rotation: side * (8 + 4 * i),
      ease: 'power1.in'
    }, 0);
  });
  peel.to('.meta', { y: -60, opacity: 0, ease: 'none' }, 0);
}

function playIntro(instant) {
  const speed = instant ? 0 : 1;
  gsap.fromTo('#hl .tape', { scaleX: 0 }, { scaleX: 1, duration: 0.45 * speed, ease: 'power2.out', clearProps: 'transform' });
  gsap.fromTo('#hl .ch', { yPercent: -90, opacity: 0 }, {
    yPercent: 0, opacity: 1, duration: 0.5 * speed, delay: 0.3 * speed, stagger: 0.035 * speed,
    ease: 'back.out(2.2)', clearProps: 'transform,opacity'
  });
}

addEventListener('resize', () => {
  if (buildHeadline()) {
    setupPeel();
    if (canAnimate()) {
      playIntro(true);
      ScrollTrigger.refresh();
    }
  }
  fitHeadline();
});

if (canAnimate()) {
  gsap.registerPlugin(ScrollTrigger);
  playIntro(false);
  setupPeel();

  gsap.to('#bg', { scale: 1.14, yPercent: -4, ease: 'none', scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: true } });

  const manifesto = $('#mf');
  const underline = $('#mk');
  const splitIntoLetters = (node) => {
    if (node.nodeType === 3) {
      const pieces = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((word) => {
        if (!word) return;
        if (/^\s+$/.test(word)) return pieces.append(word);
        const wordSpan = document.createElement('span');
        wordSpan.className = 'wd';
        [...word].forEach((letter) => {
          const letterTag = document.createElement('i');
          letterTag.className = 'ch';
          letterTag.style.fontStyle = 'normal';
          letterTag.textContent = letter;
          wordSpan.append(letterTag);
        });
        pieces.append(wordSpan);
      });
      node.replaceWith(pieces);
    } else if (node.nodeType === 1 && node.tagName !== 'svg') {
      [...node.childNodes].forEach(splitIntoLetters);
    }
  };
  [...manifesto.childNodes].forEach(splitIntoLetters);
  manifesto.setAttribute('aria-label', manifesto.textContent.replace(/\s+/g, ' ').trim());

  const manifestoLetters = $$('#mf .ch');
  gsap.set(manifestoLetters, { opacity: 0.13 });
  const underlineLength = underline.getTotalLength();
  gsap.set(underline, { strokeDasharray: underlineLength, strokeDashoffset: underlineLength });
  gsap.timeline({ scrollTrigger: { trigger: '.man', start: 'top top', end: '+=170%', pin: true, scrub: 0.4 } })
    .fromTo('#mcard', { rotation: -5, xPercent: -6, y: 30 }, { rotation: 0, xPercent: 0, y: 0, ease: 'power2.out', duration: 1 }, 0)
    .to(manifestoLetters, { opacity: 1, stagger: { each: 1 / manifestoLetters.length, ease: 'none' }, duration: 0.02, ease: 'none' }, 0)
    .to(underline, { strokeDashoffset: 0, duration: 0.12, ease: 'none' }, '>');

  gsap.fromTo('#track', { xPercent: 0 }, { xPercent: -33.33, ease: 'none', scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });

  $$('h2').forEach((heading) => {
    const text = heading.textContent.trim();
    heading.setAttribute('aria-label', text);
    heading.innerHTML = text.split(/\s+/).map((word) => '<span class="strip" aria-hidden="true">' + word + '</span>').join('');
    gsap.from(heading.children, {
      scale: 1.6, opacity: 0, rotation: () => gsap.utils.random(-14, 14), duration: 0.5, ease: 'back.out(2)', stagger: 0.1,
      clearProps: 'transform,opacity', scrollTrigger: { trigger: heading, start: 'top 82%', once: true }
    });
  });

  const sheets = $$('.sheet');
  sheets.forEach((sheet, i) => {
    const next = sheets[i + 1];
    if (!next) return;
    const pin = ScrollTrigger.create({
      trigger: sheet,
      start: () => (sheet.offsetHeight <= innerHeight ? 'top top' : 'bottom bottom'),
      endTrigger: next,
      end: 'top top',
      pin: true,
      pinSpacing: false
    });
    sheet.addEventListener('focusin', () => {
      if (pin.isActive && scrollY > pin.start + 4) scrollTo({ top: pin.start, behavior: 'smooth' });
    });
    gsap.timeline({ scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true } })
      .to(sheet.querySelector('.in'), { scale: 0.93, rotation: i % 2 ? 1.2 : -1.2, ease: 'none' }, 0)
      .to(sheet, { '--dim': 0.55, ease: 'none' }, 0);
  });
  sheets.forEach((sheet) => gsap.from(sheet.querySelector('.in'), { y: 60, ease: 'none', scrollTrigger: { trigger: sheet, start: 'top bottom', end: 'top 30%', scrub: true } }));

  const handRise = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
    .from('.disc', { scale: 0, transformOrigin: '50% 50%', duration: 0.7 })
    .from('.hand', { yPercent: 70, rotation: -14, scale: 0.8, opacity: 0, transformOrigin: '60% 100%', duration: 1.1 }, '<.15')
    .from('.pl', { x: 70, opacity: 0, stagger: 0.18, duration: 0.6 }, '-=.6');
  let handPlayed = false;
  const playHand = () => {
    if (handPlayed) return;
    handPlayed = true;
    handRise.play();
  };
  ScrollTrigger.create({ trigger: '#pop', start: 'top 55%', once: true, onEnter: playHand });
  if ('IntersectionObserver' in window) {
    const watcher = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        playHand();
        watcher.disconnect();
      }
    }, { threshold: 0.35 });
    watcher.observe($('#pop'));
  }

  ringProgress = 0;
  updateScreenTime();
  const ring = { progress: 0 };
  ScrollTrigger.create({
    trigger: '#ring',
    start: 'top 75%',
    once: true,
    onEnter: () => gsap.to(ring, {
      progress: 1, duration: 1.4, ease: 'power2.inOut',
      onUpdate: () => {
        ringProgress = ring.progress;
        updateScreenTime();
      }
    })
  });

  $$('.msg,.ringwrap,.card,.before').forEach((piece) => gsap.from(piece, {
    y: 50, rotation: gsap.utils.random(-7, 7), opacity: 0, duration: 0.7, ease: 'power3.out',
    clearProps: 'transform,opacity', scrollTrigger: { trigger: piece, start: 'top 85%', once: true }
  }));

  const bendy = $$('#hl .pc, h2, .track');
  const setSkew = bendy.map((el) => gsap.quickSetter(el, 'skewX', 'deg'));
  const clampSkew = gsap.utils.clamp(-11, 11);
  const skew = { value: 0 };
  ScrollTrigger.create({
    onUpdate: (self) => {
      const value = clampSkew(self.getVelocity() / -260);
      if (Math.abs(value) <= Math.abs(skew.value)) return;
      skew.value = value;
      gsap.to(skew, {
        value: 0, duration: 0.9, ease: 'elastic.out(1,.35)', overwrite: true,
        onUpdate: () => setSkew.forEach((set) => set(skew.value))
      });
    }
  });

  ScrollTrigger.sort();
  addEventListener('load', () => ScrollTrigger.refresh());
}
