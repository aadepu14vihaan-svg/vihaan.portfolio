const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
}

menu.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
  menu.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Contact form is intentionally disabled until a secure backend is configured.
// It never displays a false success message or pretends that a message was sent.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const feedback = document.getElementById('feedback');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.setAttribute('aria-disabled', 'true');
  if (feedback) {
    feedback.textContent = 'The contact form is not connected yet. Messages cannot be sent through this form until its backend is configured.';
    feedback.dataset.state = 'warning';
  }
}