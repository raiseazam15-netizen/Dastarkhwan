/* ===== DastarKhwan — Main JS (Shared) ===== */

/* ---- Navbar ---- */
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
}

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ---- Scroll Reveal ---- */
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      // Apply stagger to siblings
      const siblings = entry.target.parentElement.querySelectorAll('.reveal, .reveal-left, .reveal-right');
      siblings.forEach((el, i) => {
        el.style.transitionDelay = `${i * 0.1}s`;
      });
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ---- Active Nav Link ---- */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.style.color = 'var(--primary)';
    link.style.fontWeight = '600';
  }
});

/* ---- Footer Newsletter (shared) ---- */
const footerForm = document.getElementById('footer-newsletter-form');
if (footerForm) {
  footerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = footerForm.querySelector('button');
    btn.textContent = '✓ Subscribed!';
    btn.style.background = 'var(--accent)';
    setTimeout(() => {
      btn.textContent = 'Subscribe';
      btn.style.background = '';
      footerForm.reset();
    }, 3000);
  });
}

/* ---- Plan Toggle (shared) ---- */
function initPlanToggle(toggleSelector, pricesSelector) {
  const toggleBtns = document.querySelectorAll(toggleSelector + ' button');
  if (!toggleBtns.length) return;
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const plan = btn.dataset.plan;
      const priceEls = document.querySelectorAll(pricesSelector);
      priceEls.forEach(el => {
        const base = parseInt(el.dataset.base || el.textContent.replace(/[^0-9]/g, ''));
        el.dataset.base = base;
        let multiplier = 1;
        if (plan === 'weekly') multiplier = 5;
        if (plan === 'monthly') multiplier = 22;
        const newPrice = Math.round(base * multiplier);
        el.textContent = 'PKR ' + newPrice.toLocaleString();
        const unit = el.nextElementSibling;
        if (unit) {
          if (plan === 'daily') unit.textContent = '/meal';
          if (plan === 'weekly') unit.textContent = '/week';
          if (plan === 'monthly') unit.textContent = '/month';
        }
      });
    });
  });
}
