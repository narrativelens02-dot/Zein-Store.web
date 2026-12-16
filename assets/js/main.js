/* =============================================
   ZEIN STORE – Main JavaScript
   ============================================= */

// ── Mobile nav toggle ──────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.textContent = '☰';
    });
  });
}

// ── Navbar scroll shadow ───────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(0,0,0,.35)'
      : '0 2px 16px rgba(0,0,0,.3)';
  });
}

// ── Produk filter (produk.html) ────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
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
        if (match) card.style.animation = 'fadeIn .3s ease';
      });
    });
  });
}

// ── Smooth entrance animation on scroll ───────
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .produk-card, .produk-page-card, .cat-card, .keunggulan-item, .tip-card')
  .forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .4s ease, transform .4s ease';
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
}
