// 구글 시트에 연결하려면 Apps Script 웹 앱 배포 후 아래 URL을 교체하세요.
// (google-apps-script-setup.md 참고)
const SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbyXJ5tYT_KiIMF32yEXIZ1VTeAWBpbQlYIs5srBBGeFlZw33lHUKrwabS8g_qB4mn6AsQ/exec';


function sendToSheet(name, email, source) {
  if (!SHEET_WEBHOOK_URL.startsWith('https://script.google.com/')) return;
  fetch(SHEET_WEBHOOK_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ name, email, source }),
  }).catch(() => {});
}

function launchConfetti() {
  const colors = ['#a9744a', '#e0aa71', '#f2ddb8', '#6f4a2f', '#c0392b', '#fdf6ec'];

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const size = 6 + Math.random() * 6;
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * 1.6}px`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${2.5 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

const savedTheme = localStorage.getItem('theme')
  || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', nextTheme);
  applyTheme(nextTheme);
});

const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

function closeNav() {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.textContent = '☰';
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.textContent = isOpen ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });
}

document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});

const subscribeForm = document.getElementById('subscribe-form');

if (subscribeForm) {
  const successBox = document.getElementById('subscribe-success');
  const successText = document.getElementById('subscribe-success-text');
  const consentCheckbox = document.getElementById('subscribe-consent');
  const submitButton = document.getElementById('subscribe-submit');

  consentCheckbox.addEventListener('change', () => {
    submitButton.disabled = !consentCheckbox.checked;
  });

  subscribeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('subscribe-name').value.trim();
    const email = document.getElementById('subscribe-email').value.trim();
    sendToSheet(name, email, 'subscribe');
    successText.textContent = (name ? `${name}님, ` : '') +
      '신청해주셔서 감사합니다! 신메뉴, 클래스, 이벤트 소식이 생길 때마다 가장 먼저 알려드릴게요.';
    subscribeForm.hidden = true;
    successBox.hidden = false;
    launchConfetti();
  });
}

const newsletterForm = document.getElementById('newsletter-form');

if (newsletterForm) {
  const emailInput = document.getElementById('newsletter-email');
  const emailError = document.getElementById('newsletter-email-error');
  const successBox = document.getElementById('newsletter-success-box');
  const successText = document.getElementById('newsletter-success');
  const consentCheckbox = document.getElementById('newsletter-consent');
  const submitButton = document.getElementById('newsletter-submit');

  consentCheckbox.addEventListener('change', () => {
    submitButton.disabled = !consentCheckbox.checked;
  });

  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('newsletter-name').value.trim();
    const email = emailInput.value.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValidEmail) {
      emailError.hidden = false;
      return;
    }

    emailError.hidden = true;
    sendToSheet(name, email, 'newsletter');
    successText.textContent = `${name}님, 구독 신청이 완료됐습니다!`;
    newsletterForm.hidden = true;
    successBox.hidden = false;
    launchConfetti();
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
