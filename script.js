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

const type = document.getElementById('type');
const estimate = document.getElementById('estimate');
const inr = n => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
}).format(Number(n));
if (type && estimate) {
  const updateEstimate = () => {
    estimate.innerHTML = Number(type.value) > 0
      ? `${inr(type.value)} <small>starting estimate</small>`
      : `Let’s talk <small>scope and quote after discussion</small>`;
  };
  type.addEventListener('change', updateEstimate);
  updateEstimate();
}
document.getElementById('year').textContent = new Date().getFullYear();

/*
 * Supabase public client configuration.
 * Fill these with the portfolio project's Project URL and publishable key
 * after the dedicated portfolio database is created. Never put a secret
 * or service_role key in this browser file.
 */
const PORTFOLIO_BACKEND = {
  supabaseUrl: '',
  publishableKey: ''
};

const contactForm = document.getElementById('contactForm');
const feedback = document.getElementById('feedback');
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const data = new FormData(contactForm);
  if (String(data.get('website') || '').trim()) return; // honeypot
  const payload = {
    name: String(data.get('name') || '').trim(),
    email: String(data.get('email') || '').trim(),
    project_type: String(data.get('projectType') || '').trim() || null,
    message: String(data.get('message') || '').trim()
  };

  if (!PORTFOLIO_BACKEND.supabaseUrl || !PORTFOLIO_BACKEND.publishableKey) {
    feedback.textContent = 'The contact database is not connected yet. Your message has not been sent or stored.';
    feedback.dataset.state = 'warning';
    return;
  }

  submitButton.disabled = true;
  submitButton.querySelector('span').textContent = 'Sending…';
  feedback.textContent = 'Sending your enquiry securely…';
  feedback.dataset.state = 'loading';

  try {
    const response = await fetch(`${PORTFOLIO_BACKEND.supabaseUrl}/rest/v1/portfolio_enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': PORTFOLIO_BACKEND.publishableKey,
        'Authorization': `Bearer ${PORTFOLIO_BACKEND.publishableKey}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`Submission failed (${response.status})`);
    feedback.textContent = 'Thanks! Your enquiry has been received. I’ll review it and get back to you.';
    feedback.dataset.state = 'success';
    contactForm.reset();
  } catch (error) {
    feedback.textContent = 'Sorry, your enquiry could not be sent. Please try again later.';
    feedback.dataset.state = 'error';
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector('span').textContent = 'Send enquiry';
  }
});
