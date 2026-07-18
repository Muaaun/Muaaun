// ===== Mobile nav toggle =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ===== Nav shadow on scroll =====
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 12) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ===== Pricing monthly/yearly toggle =====
const toggle = document.getElementById('priceToggle');
const toggleLabels = document.querySelectorAll('.toggle-wrap span');
const priceEls = document.querySelectorAll('[data-monthly]');

function setPricing(yearly) {
  priceEls.forEach(el => {
    const val = yearly ? el.dataset.yearly : el.dataset.monthly;
    el.textContent = val;
  });
  document.querySelectorAll('.unit').forEach(u => {
    u.textContent = yearly ? '/ سنوياً' : '/ شهرياً';
  });
  toggleLabels.forEach((l, i) => l.classList.toggle('active', yearly ? i === 1 : i === 0));
}

if (toggle) {
  toggle.addEventListener('click', () => {
    const isOn = toggle.classList.toggle('on');
    setPricing(isOn);
  });
  setPricing(false);
}

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => io.observe(el));

// ===== Current year in footer =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
