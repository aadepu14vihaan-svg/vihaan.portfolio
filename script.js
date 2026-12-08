const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
const type = document.getElementById('type');
const estimate = document.getElementById('estimate');
const inr = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n));
type.addEventListener('change', () => { estimate.innerHTML = Number(type.value) > 0 ? `${inr(type.value)} <small>starting estimate</small>` : `Let’s talk <small>scope and quote after discussion</small>`; });
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name')).trim();
  const feedback = document.getElementById('feedback');
  feedback.textContent = name ? `Thanks, ${name}. This is only a preview — your message has not been sent or saved.` : 'Please complete all fields.';
  event.currentTarget.reset();
});
// Contact form is intentionally a demo until a secure backend is connected.
