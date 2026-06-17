/* ============================================================
   PORTFOLIO — LÉO PERIOU
   Scroll Animations, Navbar, Lightbox Gallery
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- NAVBAR SCROLL EFFECT ---
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- SMOOTH SCROLL FOR NAV LINKS ---
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        document.querySelector('.nav-links').classList.remove('open');
        document.querySelector('.nav-toggle').classList.remove('open');
      }
    });
  });

  // --- MOBILE MENU TOGGLE ---
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      menu.classList.toggle('open');
    });
  }

  // --- SCROLL REVEAL (Intersection Observer) ---
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // --- HERO SCROLL INDICATOR FADE ---
  const scrollIndicator = document.querySelector('.hero-scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      scrollIndicator.style.opacity = Math.max(0, 1 - window.scrollY / 400);
    }, { passive: true });
  }

  // --- SMOOTH CTA BUTTONS ---
  document.querySelectorAll('[data-scroll-to]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(btn.getAttribute('data-scroll-to'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ============================================================
  //  LIGHTBOX GALLERY — Project image viewer
  // ============================================================

  // Gallery data — each project maps to an array of image URLs
  // MODIFIABLE : Remplacer les URLs placehold.co par vos vraies images
  const projectGalleries = {
    'cartographie': [
      'rover_c.jpg',
      'cartographie.jpg',
    ],
    'ia-entretien': [
      'ia_interface.png',
    ],
    'cozmo': [
    ],
    'pong': [
    ],
    'cosmos': [
      'jeu.webp',
    ],
    'lifequest': [
      'appli_flutter.webp',
    ],
  };

  // Lightbox elements
  const lightbox = document.getElementById('lightbox');
  const lbBackdrop = lightbox.querySelector('.lightbox-backdrop');
  const lbTitle = lightbox.querySelector('.lightbox-title');
  const lbImage = lightbox.querySelector('.lightbox-carousel img');
  const lbPrev = lightbox.querySelector('.lightbox-prev');
  const lbNext = lightbox.querySelector('.lightbox-next');
  const lbDotsContainer = lightbox.querySelector('.lightbox-footer');
  const lbCounter = lightbox.querySelector('.lightbox-counter');
  const lbClose = lightbox.querySelector('.lightbox-close');

  let currentGallery = [];
  let currentIndex = 0;

  // Open lightbox
  function openLightbox(projectId, projectTitle) {
    currentGallery = projectGalleries[projectId] || [];
    if (currentGallery.length === 0) return;

    currentIndex = 0;
    lbTitle.textContent = projectTitle;
    renderLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Close lightbox
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Render current slide
  function renderLightbox() {
    lbImage.style.opacity = '0';
    setTimeout(() => {
      lbImage.src = currentGallery[currentIndex];
      lbImage.alt = `Image ${currentIndex + 1}`;
      lbImage.style.opacity = '1';
    }, 150);

    lbCounter.textContent = `${currentIndex + 1} / ${currentGallery.length}`;

    // Render dots
    const dotsHTML = currentGallery.map((_, i) =>
      `<button class="lightbox-dot${i === currentIndex ? ' active' : ''}" data-index="${i}"></button>`
    ).join('');
    // Keep counter, replace dots
    lbDotsContainer.innerHTML = dotsHTML + `<span class="lightbox-counter">${currentIndex + 1} / ${currentGallery.length}</span>`;

    // Re-attach dot listeners
    lbDotsContainer.querySelectorAll('.lightbox-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        currentIndex = parseInt(dot.dataset.index);
        renderLightbox();
      });
    });
  }

  // Navigate
  function nextSlide() {
    currentIndex = (currentIndex + 1) % currentGallery.length;
    renderLightbox();
  }
  function prevSlide() {
    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    renderLightbox();
  }

  // Event listeners
  lbClose.addEventListener('click', closeLightbox);
  lbBackdrop.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', prevSlide);
  lbNext.addEventListener('click', nextSlide);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  });

  // Attach click listeners to project cards
  document.querySelectorAll('.project-card[data-project]').forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.dataset.project;
      const projectTitle = card.querySelector('h3').textContent;
      openLightbox(projectId, projectTitle);
    });
  });

});
