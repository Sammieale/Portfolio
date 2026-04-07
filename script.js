(function () {

  /* 1 ── THEME ─────────────────────────────────────────── */
  var html     = document.documentElement;
  var themeBtn = document.getElementById('themeToggle');

  function applyTheme(t) {
    html.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
  }

  // Load saved preference, or detect OS preference
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  applyTheme(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  // Sync if OS preference changes and user hasn't manually set one
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    var stored = null;
    try { stored = localStorage.getItem('theme'); } catch (ex) {}
    if (!stored) applyTheme(e.matches ? 'dark' : 'light');
  });

  themeBtn.addEventListener('click', function () {
    applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });


  /* 2 ── MOBILE MENU ───────────────────────────────────── */
  var hamburger  = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', function (e) {
    e.stopPropagation();
    mobileMenu.classList.toggle('open');
  });

  // Close when a link is tapped
  mobileMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { mobileMenu.classList.remove('open'); });
  });

  // Close when clicking anywhere outside
  document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
    }
  });


  /* 3 ── ACTIVE NAV LINK ───────────────────────────────── */
  var sections = document.querySelectorAll('section[id]');
  var navAs    = document.querySelectorAll('.nav-links a');

  function setActive() {
    var cur = '';
    sections.forEach(function (s) {
      if (window.scrollY >= s.offsetTop - 140) cur = s.id;
    });
    navAs.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
    });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

})();

/* 4 ── TYPEWRITER ─────────────────────────────────────── */
var roles   = ['Fullstack Developer', 'UI/UX Enthusiast', 'API Architect', 'Creative Coder'];
var rIdx = 0, cIdx = 0, del = false;
var typedEl = document.getElementById('typed-role');

function tick() {
  var w = roles[rIdx];
  if (!del) {
    typedEl.textContent = w.slice(0, ++cIdx);
    if (cIdx === w.length) { del = true; setTimeout(tick, 1800); return; }
  } else {
    typedEl.textContent = w.slice(0, --cIdx);
    if (cIdx === 0) { del = false; rIdx = (rIdx + 1) % roles.length; }
  }
  setTimeout(tick, del ? 52 : 90);
}
setTimeout(tick, 800);

/* 5 ── CUSTOM CURSOR ──────────────────────────────────── */
var dot  = document.getElementById('cursorDot');
var ring = document.getElementById('cursorRing');
var ringX = 0, ringY = 0, dotX = 0, dotY = 0;

document.addEventListener('mousemove', function(e) {
  dotX = e.clientX; dotY = e.clientY;
  dot.style.left = dotX + 'px';
  dot.style.top  = dotY + 'px';
});

// Ring follows with a smooth lag
function animateRing() {
  ringX += (dotX - ringX) * 0.12;
  ringY += (dotY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Expand cursor when hovering buttons and links
document.querySelectorAll('a, button, .tech-card, .project-card').forEach(function(el) {
  el.addEventListener('mouseenter', function() {
    dot.classList.add('hovering');
    ring.classList.add('hovering');
  });
  el.addEventListener('mouseleave', function() {
    dot.classList.remove('hovering');
    ring.classList.remove('hovering');
  });
});

/* 6 ── COUNTER ────────────────────────────────────────── */
var counters = document.querySelectorAll('.count-num');
var cntObs   = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    var el     = entry.target;
    var target = +el.dataset.target;
    var cur    = 0;
    var step   = Math.max(1, Math.ceil(target / 40));
    var t = setInterval(function () {
      cur = Math.min(cur + step, target);
      el.textContent = cur;
      if (cur >= target) clearInterval(t);
    }, 35);
    cntObs.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(function (c) { cntObs.observe(c); });

/* 8 ── TECH STACK FILTER ──────────────────────────────── */
var pills     = document.querySelectorAll('.cat-pill');
var techCards = document.querySelectorAll('.tech-card');

pills.forEach(function(pill) {
  pill.addEventListener('click', function() {
    pills.forEach(function(p) { p.classList.remove('active'); });
    pill.classList.add('active');
    var f = pill.dataset.filter;
    techCards.forEach(function(c) {
      c.style.display = (f === 'all' || c.dataset.cat === f) ? '' : 'none';
    });
  });
});


/* 9 ── SCROLL REVEAL ───────────────────────────────────── */
var revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

var revObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    } else {
      entry.target.classList.remove('revealed');
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(function(el) { revObs.observe(el); });

/* 10 ── 3D CARD TILT ──────────────────────────────────── */
document.querySelectorAll('.project-card').forEach(function(card) {
  card.addEventListener('mousemove', function(e) {
    var r = card.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width  - 0.5;
    var y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform =
      'perspective(800px) rotateY(' + (x * 11) + 'deg) rotateX(' + (-y * 11) + 'deg) translateZ(8px)';
  });
  card.addEventListener('mouseleave', function() {
    card.style.transform = '';
  });
});

/* 11 ── RESUME BUTTON ─────────────────────────────────── */
document.getElementById('resumeBtn').addEventListener('click', function(e) {
  e.preventDefault();
  alert('Resume coming soon! Check back later.');
});