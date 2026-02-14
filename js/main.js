/* =============================================
   MAIN JAVASCRIPT — Brew Haven Café
   ============================================= */

/**
 * Loads an HTML partial from the sections/ folder
 * and injects it into the placeholder element.
 */
async function loadSection(id, file) {
  const el = document.getElementById(id);
  if (!el) return;
  try {
    const res = await fetch(file);
    if (!res.ok) throw new Error(`${file} → ${res.status}`);
    el.innerHTML = await res.text();
  } catch (err) {
    console.error('Failed to load section:', err);
  }
}

/**
 * Load all sections in order, then initialise
 * scroll behaviour, nav highlighting, etc.
 */
async function init() {
  // 1. Load every section partial (order matters for layout)
  await loadSection('section-navbar',  'sections/navbar.html');
  await loadSection('section-hero',    'sections/hero.html');
  await loadSection('section-about',   'sections/about.html');
  await loadSection('section-menu',    'sections/menu.html');
  await loadSection('section-gallery', 'sections/gallery.html');
  await loadSection('section-contact', 'sections/contact.html');
  await loadSection('section-footer',  'sections/footer.html');

  // 2. Now that DOM is populated, grab references
  const navbar      = document.getElementById('mainNav');
  const backToTop   = document.getElementById('backToTop');
  const sections    = document.querySelectorAll('section[id]');
  const navLinks    = document.querySelectorAll('.nav-link');
  const navCollapse = document.getElementById('navMenu');
  const banner      = document.getElementById('discountBanner');
  const closeBanner = document.getElementById('closeBanner');

  // ---- Discount banner dismiss ----
  if (closeBanner && banner) {
    closeBanner.addEventListener('click', () => {
      banner.classList.add('hidden');
      navbar.style.top = '0';
    });
  }

  // ---- Navbar shrink & Back-to-top on scroll ----
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      backToTop.classList.add('show');
    } else {
      navbar.classList.remove('scrolled');
      backToTop.classList.remove('show');
    }
  });

  // ---- Active nav-link highlight on scroll ----
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  });

  // ---- Close mobile nav on link click ----
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
      if (bsCollapse) bsCollapse.hide();
    });
  });
}

// Run everything once the DOM shell is ready
document.addEventListener('DOMContentLoaded', init);
