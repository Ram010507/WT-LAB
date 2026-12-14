/* ==========================================================================
   Andhrudi Sampadha — Interactive Museum & Booking Engine
   ========================================================================== */

(function () {
  'use strict';

  const data = window.ANDHRA_DATA || {};

  // DOM References
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const heroMedia = document.getElementById('hero-media');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const trailsGrid = document.getElementById('trails-grid');
  const tasteGrid = document.getElementById('taste-grid');
  const galleryGrid = document.getElementById('gallery-grid');
  const testimonialsGrid = document.getElementById('testimonials-grid');
  const bookingForm = document.getElementById('booking-form');
  const packageSelect = document.getElementById('booking-package');
  const dateInput = document.getElementById('booking-date');
  const copyrightYear = document.getElementById('copyright-year');

  // Modals
  const trailModal = document.getElementById('trail-modal');
  const trailModalBody = document.getElementById('trail-modal-body');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const confirmModal = document.getElementById('confirm-modal');
  const confirmRef = document.getElementById('confirm-ref');
  const confirmSummary = document.getElementById('confirm-summary');

  let activeLightboxIndex = 0;
  let visibleGalleryItems = [];

  /* ------------------------------------------------------------------------
     1. Dynamic Rendering from Curated Registry
     ------------------------------------------------------------------------ */
  function renderTrails() {
    if (!trailsGrid || !Array.isArray(data.trails)) return;
    trailsGrid.innerHTML = data.trails
      .map(
        (trail) => `
        <article class="trail-card reveal" data-category="${trail.category}" data-trail-id="${trail.id}">
          <div class="trail-card__media">
            <img src="${trail.image}" alt="${trail.alt}" loading="lazy" />
            <div class="trail-card__scrim"></div>
            <div class="trail-card__badges">
              <span class="badge-glass">${trail.category === 'coastal' ? 'Coastal & River' : trail.category === 'hills' ? 'Hills & Tribal' : 'Royal & Sacred'}</span>
              <span class="badge-glass badge-duration">${trail.duration}</span>
            </div>
            <div class="trail-card__region-overlay">${trail.region}</div>
          </div>
          <div class="trail-card__body">
            <h3 class="trail-card__title">${trail.name}</h3>
            <p class="trail-card__desc">${trail.description}</p>
            <div class="trail-card__tags">
              ${trail.highlights.slice(0, 3).map((tag) => `<span class="trail-tag">${tag}</span>`).join('')}
            </div>
            <div class="trail-card__food">
              <strong>Culinary Highlights</strong>
              ${trail.foodHighlights}
            </div>
            <div class="trail-card__actions">
              <span class="trail-card__price">${trail.price}</span>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline-dark btn-sm js-trail-details" data-id="${trail.id}">Details</button>
                <button type="button" class="btn btn-primary btn-sm js-trail-book" data-name="${trail.name}">Book Trail</button>
              </div>
            </div>
          </div>
        </article>`
      )
      .join('');
  }

  function renderDishes() {
    if (!tasteGrid || !Array.isArray(data.dishes)) return;
    tasteGrid.innerHTML = data.dishes
      .map(
        (dish, idx) => `
        <article class="dish-card reveal" style="transition-delay:${(idx % 4) * 70}ms">
          <div class="dish-card__media">
            <img src="${dish.image}" alt="${dish.name} — authentic cuisine from ${dish.region}" loading="lazy" />
            <span class="dish-card__region">${dish.region}</span>
          </div>
          <div class="dish-card__body">
            <span class="dish-card__te" lang="te">${dish.telugu}</span>
            <h3 class="dish-card__title">${dish.name}</h3>
            <p class="dish-card__desc">${dish.description}</p>
            <div class="dish-card__heritage">
              <span>Heritage Significance</span>
              ${dish.heritage}
            </div>
          </div>
        </article>`
      )
      .join('');
  }

  function renderGallery() {
    if (!galleryGrid || !Array.isArray(data.gallery)) return;
    galleryGrid.innerHTML = data.gallery
      .map(
        (item, index) => `
        <figure class="gallery-item ${item.layout} reveal" data-category="${item.category}" data-index="${index}" tabindex="0" role="button" aria-label="View ${item.title} in full screen">
          <img src="${item.image}" alt="${item.title} — ${item.caption}" loading="lazy" />
          <figcaption class="gallery-item__overlay">
            <span class="gallery-item__cat">${item.categoryLabel}</span>
            <h3 class="gallery-item__title">${item.title}</h3>
            <p class="gallery-item__caption">${item.caption}</p>
          </figcaption>
        </figure>`
      )
      .join('');
    visibleGalleryItems = data.gallery.map((_, i) => i);
  }

  function renderTestimonials() {
    if (!testimonialsGrid || !Array.isArray(data.testimonials)) return;
    testimonialsGrid.innerHTML = data.testimonials
      .map(
        (item, idx) => `
        <article class="testimonial-card reveal" style="transition-delay:${idx * 80}ms">
          <span class="testimonial-card__theme">${item.theme}</span>
          <div class="testimonial-card__stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote class="testimonial-card__quote">“${item.quote}”</blockquote>
          <div class="testimonial-card__author">
            <div class="testimonial-card__avatar" aria-hidden="true">${item.initials}</div>
            <div>
              <div class="testimonial-card__name">${item.name}</div>
              <div class="testimonial-card__meta">${item.meta}</div>
            </div>
          </div>
        </article>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     2. Scroll Progress, Sticky Header, Hero Parallax & Active Nav Link
     ------------------------------------------------------------------------ */
  let ticking = false;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navItems = Array.from(document.querySelectorAll('.nav-link'));

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

      if (progressBar) {
        progressBar.style.width = `${progress.toFixed(2)}%`;
      }

      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 48);
      }

      if (heroMedia && !prefersReducedMotion && scrollY < window.innerHeight * 1.2) {
        heroMedia.style.transform = `translate3d(0, ${(scrollY * 0.24).toFixed(1)}px, 0) scale(1.06)`;
      }

      // Highlight active navigation link
      let currentId = '';
      for (const sec of sections) {
        if (scrollY >= sec.offsetTop - 160) {
          currentId = sec.id;
        }
      }
      navItems.forEach((link) => {
        const href = link.getAttribute('href') || '';
        link.classList.toggle('is-active', href === `#${currentId}`);
      });

      ticking = false;
    });
  }

  /* ------------------------------------------------------------------------
     3. Reveal Observer & Animated Statistics Counters
     ------------------------------------------------------------------------ */
  function initObservers() {
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      const counterEls = document.querySelectorAll('.js-counter');
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counterEls.forEach((el) => counterObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      document.querySelectorAll('.js-counter').forEach(animateCounter);
    }
  }

  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    if (prefersReducedMotion || !target) {
      el.textContent = `${target.toLocaleString()}${suffix}`;
      return;
    }
    const duration = 1700;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current.toLocaleString()}${suffix}`;
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target.toLocaleString()}${suffix}`;
      }
    }
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     4. Filters (Heritage Trails & Cultural Gallery)
     ------------------------------------------------------------------------ */
  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
      const targetType = group.dataset.filterGroup;
      const buttons = group.querySelectorAll('.filter-pill');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.dataset.filter;
          buttons.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');

          if (targetType === 'trails' && trailsGrid) {
            trailsGrid.classList.toggle('is-filtered', filter !== 'all');
            trailsGrid.querySelectorAll('.trail-card').forEach((card) => {
              const show = filter === 'all' || card.dataset.category === filter;
              card.classList.toggle('is-hidden', !show);
              if (show) card.classList.add('is-visible');
            });
          }

          if (targetType === 'gallery' && galleryGrid) {
            visibleGalleryItems = [];
            galleryGrid.querySelectorAll('.gallery-item').forEach((item) => {
              const show = filter === 'all' || item.dataset.category === filter;
              item.classList.toggle('is-hidden', !show);
              if (show) {
                item.classList.add('is-visible');
                visibleGalleryItems.push(Number(item.dataset.index));
              }
            });
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Modals (Trail Detail, Lightbox, Booking Confirmation)
     ------------------------------------------------------------------------ */
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openTrailDetails(trailId) {
    const trail = (data.trails || []).find((t) => t.id === trailId);
    if (!trail || !trailModalBody) return;

    trailModalBody.innerHTML = `
      <img class="modal-trail__img" src="${trail.image}" alt="${trail.alt}" />
      <div class="modal-trail__body">
        <div class="modal-trail__meta">
          <span class="trail-tag">${trail.region}</span>
          <span class="trail-tag">${trail.duration}</span>
          <span class="trail-tag">${trail.price}</span>
        </div>
        <h3 class="modal-trail__title">${trail.name}</h3>
        <p class="modal-trail__desc">${trail.description}</p>
        <ul class="modal-trail__highlights">
          ${trail.highlights.map((h) => `<li>✦ ${h}</li>`).join('')}
        </ul>
        <div class="trail-card__food" style="margin-bottom:1.5rem;">
          <strong>Curated Culinary Tasting</strong>
          ${trail.foodHighlights}
        </div>
        <div style="display:flex;justify-content:flex-end;gap:0.75rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline-dark btn-sm js-modal-close">Close</button>
          <button type="button" class="btn btn-primary btn-sm js-modal-book" data-name="${trail.name}">Reserve This Trail</button>
        </div>
      </div>
    `;
    openModal(trailModal);
  }

  function openLightbox(index) {
    const item = (data.gallery || [])[index];
    if (!item) return;
    activeLightboxIndex = index;
    lightboxImg.src = item.image;
    lightboxImg.alt = `${item.title} — ${item.caption}`;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
    openModal(lightboxModal);
  }

  function stepLightbox(direction) {
    if (!visibleGalleryItems.length) return;
    const currentPos = visibleGalleryItems.indexOf(activeLightboxIndex);
    const nextPos = (currentPos + direction + visibleGalleryItems.length) % visibleGalleryItems.length;
    openLightbox(visibleGalleryItems[nextPos]);
  }

  function selectPackageAndScroll(packageName) {
    if (packageSelect) {
      const matched = Array.from(packageSelect.options).find((opt) => opt.value === packageName);
      if (matched) packageSelect.value = matched.value;
    }
    closeModal(trailModal);
    const bookSection = document.getElementById('book');
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
    const nameInput = document.getElementById('booking-name');
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 550);
    }
  }

  /* ------------------------------------------------------------------------
     6. Booking Form Validation & Confirmation
     ------------------------------------------------------------------------ */
  function initBookingForm() {
    if (!bookingForm) return;

    // Default minimum date to today
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const fields = [
        { id: 'booking-name', msg: 'Please enter your full name.' },
        { id: 'booking-phone', msg: 'Please enter a valid 10+ digit mobile number.', pattern: /^[+]?[\d\s()-]{10,16}$/ },
        { id: 'booking-email', msg: 'Please enter a valid email address.', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
        { id: 'booking-package', msg: 'Please select a heritage trail package.' },
        { id: 'booking-date', msg: 'Please choose your preferred travel date.' },
        { id: 'booking-travellers', msg: 'Please enter at least 1 traveller.' },
        { id: 'booking-food', msg: 'Please select your culinary preference.' },
        { id: 'booking-budget', msg: 'Please select an approximate budget range.' }
      ];

      fields.forEach(({ id, msg, pattern }) => {
        const input = document.getElementById(id);
        const errorEl = document.getElementById(`${id}-error`);
        if (!input) return;

        const val = input.value.trim();
        let fieldOk = Boolean(val);
        if (fieldOk && pattern) {
          fieldOk = pattern.test(val);
        }
        if (fieldOk && id === 'booking-travellers' && Number(val) < 1) {
          fieldOk = false;
        }

        input.classList.toggle('is-invalid', !fieldOk);
        if (errorEl) errorEl.textContent = fieldOk ? '' : msg;
        if (!fieldOk) isValid = false;
      });

      if (!isValid) {
        const firstInvalid = bookingForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const summaryData = {
        name: document.getElementById('booking-name').value.trim(),
        phone: document.getElementById('booking-phone').value.trim(),
        email: document.getElementById('booking-email').value.trim(),
        trail: document.getElementById('booking-package').value,
        date: document.getElementById('booking-date').value,
        travellers: document.getElementById('booking-travellers').value,
        food: document.getElementById('booking-food').value,
        budget: document.getElementById('booking-budget').value,
        notes: document.getElementById('booking-notes').value.trim()
      };

      const refCode = `AS-${Math.floor(100000 + Math.random() * 900000)}`;
      if (confirmRef) confirmRef.textContent = `Reference ID: ${refCode}`;
      if (confirmSummary) {
        confirmSummary.innerHTML = `
          <div><strong>Guest:</strong> ${escapeHtml(summaryData.name)} (${escapeHtml(summaryData.phone)})</div>
          <div><strong>Trail Selected:</strong> ${escapeHtml(summaryData.trail)}</div>
          <div><strong>Departure Date:</strong> ${escapeHtml(summaryData.date)} • <strong>Travellers:</strong> ${escapeHtml(summaryData.travellers)}</div>
          <div><strong>Culinary Preference:</strong> ${escapeHtml(summaryData.food)}</div>
          <div><strong>Budget Tier:</strong> ${escapeHtml(summaryData.budget)}</div>
          ${summaryData.notes ? `<div><strong>Notes:</strong> ${escapeHtml(summaryData.notes)}</div>` : ''}
        `;
      }

      openModal(confirmModal);
      bookingForm.reset();
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     7. Global Event Delegation & Mobile Navigation
     ------------------------------------------------------------------------ */
  function initEvents() {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (navToggle && navLinks) {
      navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
      });

      navLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          navLinks.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    document.addEventListener('click', (e) => {
      const detailBtn = e.target.closest('.js-trail-details');
      if (detailBtn) {
        openTrailDetails(detailBtn.dataset.id);
        return;
      }

      const bookBtn = e.target.closest('.js-trail-book, .js-modal-book');
      if (bookBtn) {
        selectPackageAndScroll(bookBtn.dataset.name);
        return;
      }

      const galleryCard = e.target.closest('.gallery-item');
      if (galleryCard) {
        openLightbox(Number(galleryCard.dataset.index));
        return;
      }

      if (e.target.closest('.js-modal-close') || e.target.classList.contains('modal')) {
        closeModal(trailModal);
        closeModal(lightboxModal);
        closeModal(confirmModal);
      }
    });

    if (galleryGrid) {
      galleryGrid.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const card = e.target.closest('.gallery-item');
          if (card) {
            e.preventDefault();
            openLightbox(Number(card.dataset.index));
          }
        }
      });
    }

    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal(trailModal);
        closeModal(lightboxModal);
        closeModal(confirmModal);
      } else if (lightboxModal && lightboxModal.classList.contains('is-open')) {
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    if (copyrightYear) {
      copyrightYear.textContent = String(new Date().getFullYear());
    }
    renderTrails();
    renderDishes();
    renderGallery();
    renderTestimonials();
    initFilters();
    initBookingForm();
    initEvents();
    initObservers();
  });
})();
