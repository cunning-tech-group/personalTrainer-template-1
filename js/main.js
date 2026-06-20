const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

menuToggle?.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? 'Close' : 'Menu';
});

document.querySelectorAll('.mobile-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuToggle.textContent = 'Menu';
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: .14 });

document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

document.querySelector('.goal-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const loss = Number(form.loss.value || 0);
  const rate = Number(form.rate.value || 1);
  const weeks = Math.ceil(loss / rate);
  form.querySelector('.goal-result').textContent = `Demo estimate: about ${weeks} weeks at ${rate} lb/week. Always consult a qualified professional.`;
});

document.querySelector('.application-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  event.currentTarget.querySelector('.form-note').textContent = 'Demo application received. Connect this to your email, CRM, or booking tool.';
});
