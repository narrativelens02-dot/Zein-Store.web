/* =============================================
   ZEIN STORE – Main JavaScript
   ============================================= */

// ── Mobile nav toggle ──────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.textContent = isOpen ? '✕' : '☰';
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.textContent = '☰';
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.textContent = '☰';
    }
  });
}

// ── Active nav link by current page ───────────
(function highlightNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop().split('#')[0];
    if (href === path) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
})();

// ── Navbar scroll shadow ───────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  const updateNavShadow = () => {
    navbar.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(0,0,0,.35)'
      : '0 2px 16px rgba(0,0,0,.3)';
  };
  window.addEventListener('scroll', updateNavShadow, { passive: true });
}

// ── Back-to-top button ─────────────────────────
const btt = document.createElement('button');
btt.id = 'back-to-top';
btt.setAttribute('aria-label', 'Kembali ke atas');
btt.innerHTML = '↑';
btt.style.cssText = `
  position: fixed; bottom: 28px; right: 28px; z-index: 999;
  width: 46px; height: 46px; border-radius: 50%; border: none;
  background: var(--gold); color: var(--green-dark);
  font-size: 20px; font-weight: 700; cursor: pointer;
  box-shadow: 0 4px 16px rgba(0,0,0,.2);
  opacity: 0; transform: translateY(16px);
  transition: opacity .3s, transform .3s;
  font-family: 'Poppins', sans-serif;
`;
document.body.appendChild(btt);

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    btt.style.opacity = '1';
    btt.style.transform = 'translateY(0)';
  } else {
    btt.style.opacity = '0';
    btt.style.transform = 'translateY(16px)';
  }
}, { passive: true });

btt.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Produk filter (produk.html) ────────────────
const filterBtns  = document.querySelectorAll('.filter-btn');
const produkCards = document.querySelectorAll('.produk-page-card');

if (filterBtns.length && produkCards.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      produkCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
        if (match) {
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = 'fadeInUp .35s ease';
        }
      });
    });
  });
}

// ── Scroll entrance animation ──────────────────
const observerOpts = { threshold: 0.08, rootMargin: '0px 0px -32px 0px' };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOpts);

const animTargets = document.querySelectorAll(
  '.card, .produk-card, .produk-page-card, .cat-card, .keunggulan-item, .tip-card, .frozen-card, .menu-item, .compare-col'
);
animTargets.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity .4s ease ${(i % 4) * 0.07}s, transform .4s ease ${(i % 4) * 0.07}s`;
  observer.observe(el);
});

// ── WhatsApp CTA form ──────────────────────────
const ctaInput  = document.querySelector('.cta-form input');
const ctaButton = document.querySelector('.cta-form button');

if (ctaInput && ctaButton) {
  ctaButton.addEventListener('click', () => {
    const msg = ctaInput.value.trim();
    const phone = '62xxxxxxxxxx'; // Ganti dengan nomor WA aktif
    const url = msg
      ? `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`
      : `https://wa.me/${phone}`;
    window.open(url, '_blank');
  });

  ctaInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') ctaButton.click();
  });
}

// Keyframe for filter animation
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
