/* ==========================================
   DINESH M — Portfolio JS
   ========================================== */

// ==============================
// CUSTOM CURSOR
// ==============================
const cursor = document.createElement('div');
cursor.className = 'cursor';
const cursorRing = document.createElement('div');
cursorRing.className = 'cursor-ring';
document.body.append(cursor, cursorRing);

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX - 5 + 'px';
  cursor.style.top = mouseY - 5 + 'px';
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX - 18 + 'px';
  cursorRing.style.top = ringY - 18 + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(2.5)';
    cursorRing.style.transform = 'scale(1.4)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
    cursorRing.style.transform = 'scale(1)';
  });
});

// ==============================
// WAVE CANVAS
// ==============================
const canvas = document.getElementById('waveCanvas');
const ctx = canvas.getContext('2d');

let W, H, time = 0;

function resize() {
  W = canvas.width = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
resize();
window.addEventListener('resize', resize);

function drawWave(yBase, amplitude, frequency, speed, color, alpha) {
  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let x = 0; x <= W; x++) {
    const y = yBase + Math.sin((x * frequency) + time * speed) * amplitude
                    + Math.sin((x * frequency * 0.5) + time * speed * 1.3) * (amplitude * 0.4);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function animate() {
  ctx.clearRect(0, 0, W, H);

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#0a0a0f');
  grad.addColorStop(1, '#0f0f18');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Right-side ambient glow
  const radGrad = ctx.createRadialGradient(W * 0.85, H * 0.5, 0, W * 0.85, H * 0.5, W * 0.6);
  radGrad.addColorStop(0, 'rgba(168,85,247,0.12)');
  radGrad.addColorStop(0.5, 'rgba(217,70,239,0.06)');
  radGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = radGrad;
  ctx.fillRect(0, 0, W, H);

  time += 0.008;

  // Waves — layered purples/magentas building from bottom-right
  drawWave(H * 0.78, 55, 0.006, 0.7, '#7c3aed', 0.5);
  drawWave(H * 0.82, 45, 0.0075, 0.9, '#a855f7', 0.45);
  drawWave(H * 0.86, 38, 0.009, 1.1, '#c026d3', 0.4);
  drawWave(H * 0.89, 30, 0.011, 0.8, '#d946ef', 0.35);
  drawWave(H * 0.92, 22, 0.013, 1.3, '#ec4899', 0.3);

  requestAnimationFrame(animate);
}
animate();

// ==============================
// NAV SCROLL
// ==============================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ==============================
// HAMBURGER MENU
// ==============================
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
  spans[0].style.transform = isOpen ? 'translateY(6.5px) rotate(45deg)' : '';
  spans[1].style.opacity = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'translateY(-6.5px) rotate(-45deg)' : '';
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ==============================
// SCROLL REVEAL
// ==============================
const revealEls = document.querySelectorAll(
  '.skill-card, .timeline-item, .project-card, .cert-item, .contact-card'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay ? parseInt(el.dataset.delay) * 100 : 0;
      setTimeout(() => el.classList.add('visible'), delay);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// Add visible class for non-skill-card items that don't have delay
document.querySelectorAll('.contact-card, .cert-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s, transform 0.5s';
});

const observer2 = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 60);
      observer2.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.contact-card, .cert-item').forEach(el => observer2.observe(el));

// ==============================
// SMOOTH ANCHOR SCROLL
// ==============================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ==============================
// SECTION TITLE ANIMATION
// ==============================
const sectionTitles = document.querySelectorAll('.section-title');
const titleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'slideUp 0.8s ease forwards';
      titleObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

sectionTitles.forEach(t => {
  t.style.opacity = '0';
  titleObserver.observe(t);
});
