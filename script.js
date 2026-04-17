/* ─────────────────────────────────────────
   script.js — NexCore
   ───────────────────────────────────────── */

/* ── Animaciones de entrada al hacer scroll ── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));


/* ── Scroll suave al contacto (botón nav) ── */
function scrollToContact() {
  document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
}


/* ── Manejo del formulario de contacto ── */
function handleFormSubmit() {
  const name    = document.querySelector('input[type="text"]').value.trim();
  const email   = document.querySelector('input[type="email"]').value.trim();
  const service = document.querySelector('select').value;
  const message = document.querySelector('textarea').value.trim();

  if (!name || !email) {
    alert('Por favor completa al menos tu nombre y correo electrónico.');
    return;
  }

  if (!email.includes('@')) {
    alert('Por favor ingresa un correo electrónico válido.');
    return;
  }

  // Aquí puedes conectar con un servicio de email como EmailJS, Formspree, etc.
  alert(`¡Gracias, ${name}! Recibimos tu mensaje y te contactaremos pronto. 🚀`);
}


/* ── Resaltado activo en el nav al hacer scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#fff';
    }
  });
});