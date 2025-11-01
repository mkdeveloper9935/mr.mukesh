// Basic interactive behaviours: mobile menu, theme toggle, form validation, smooth scroll

// DOM elements
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const themeToggle = document.getElementById('themeToggle');
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const yearSpan = document.getElementById('year');

// set year in footer
yearSpan.textContent = new Date().getFullYear();

// Mobile menu toggle
menuBtn && menuBtn.addEventListener('click', () => {
  const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('open');
});

// Theme toggle: remember choice in localStorage
const THEME_KEY = 'site-theme';
function applyTheme(theme) {
  if (theme === 'dark') document.body.classList.add('dark');
  else document.body.classList.remove('dark');

  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}
const saved = localStorage.getItem(THEME_KEY) || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(saved);

themeToggle.addEventListener('click', () => {
  const now = document.body.classList.contains('dark') ? 'dark' : 'light';
  const next = now === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
});

// Smooth scroll for nav links (modern browsers)
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      // close mobile nav after clicking
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });
});

// Simple form validation & "fake" submit
form && form.addEventListener('submit', (e) => {
  e.preventDefault();
  // clear errors
  document.querySelectorAll('.error').forEach(el => el.textContent = '');
  formStatus.textContent = '';

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  let ok = true;

  if (name.length < 2) {
    ok = false;
    showError('name', 'Name must be at least 2 characters.');
  }
  if (!validateEmail(email)) {
    ok = false;
    showError('email', 'Please enter a valid email.');
  }
  if (message.length < 8) {
    ok = false;
    showError('message', 'Message should be at least 8 characters.');
  }

  if (!ok) return;

  // Simulate a submit (replace with real fetch to server if needed)
  formStatus.textContent = 'Sending...';
  setTimeout(() => {
    formStatus.textContent = 'Message sent! Thank you.';
    form.reset();
  }, 700);
});

function showError(fieldName, text){
  const el = document.querySelector(`.error[data-for="${fieldName}"]`);
  if (el) el.textContent = text;
}

function validateEmail(email){
  // simple regex (good enough for basic validation)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
