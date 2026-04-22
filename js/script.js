// ── PARTICLE SYSTEM ──
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let W, H;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', () => { resize(); initParticles(); });

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.size = Math.random() * 2 + 0.5;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = ['26,86,219','124,58,237','6,214,160'][Math.floor(Math.random()*3)];
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const count = Math.min(Math.floor(W * H / 15000), 120);
  for (let i = 0; i < count; i++) particles.push(new Particle());
}
initParticles();

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(26,86,219,${0.06 * (1 - dist/120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('light', window.scrollY > 500);
});

// ── MOBILE MENU ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobMenu').classList.toggle('open');
});
document.querySelectorAll('#mobMenu a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('mobMenu').classList.remove('open'));
});

// ── SCROLL REVEAL ──
const srObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      srObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.sr').forEach(el => srObserver.observe(el));

// ── COUNTER ANIMATION ──
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target; clearInterval(timer); return; }
    el.textContent = Math.floor(start);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.counter').forEach(el => {
        animateCounter(el, parseInt(el.closest('[data-target]').dataset.target));
      });
      // Hero counters
      animateCounter(document.getElementById('c1'), 10);
      animateCounter(document.getElementById('c2'), 500);
      animateCounter(document.getElementById('c3'), 100);
      counterObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
const statsBand = document.querySelector('.stats-band');
if (statsBand) counterObserver.observe(statsBand);

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── TICKER duplicate guard ──
const ticker = document.getElementById('ticker');
if (ticker) {
  ticker.addEventListener('animationiteration', () => {});
}

// ── CONTACT FORM ──
document.querySelector('.submit-btn')?.addEventListener('click', (e) => {
  e.target.textContent = '✓ Message Sent!';
  e.target.style.background = 'linear-gradient(135deg,#06d6a0,#0ea5e9)';
  setTimeout(() => {
    e.target.textContent = 'Send Message →';
    e.target.style.background = '';
  }, 3000);
});
