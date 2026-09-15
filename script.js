/**
 * UCK DESIGNS — PORTFOLIO JAVASCRIPT
 * Designer: Uğur Can Kaya
 * Brand: UCK Designs
 * 
 * Performance & Motion Engine:
 * - Buttery-smooth anchor scroll with ease-out cubic curve
 * - Staggered IntersectionObserver for gentle section & element reveals
 * - Soft parallax for hero and project artworks (desktop only)
 * - Full prefers-reduced-motion & touch device accommodations
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. DYNAMIC COPYRIGHT YEAR
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. HEADER SCROLL EFFECT (Soft Transition)
  const header = document.getElementById('main-header');
  let isHeaderScrolled = false;

  const handleHeaderScroll = () => {
    const shouldBeScrolled = window.pageYOffset > 40;
    if (shouldBeScrolled !== isHeaderScrolled) {
      isHeaderScrolled = shouldBeScrolled;
      if (header) {
        if (isHeaderScrolled) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      }
    }
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // 3. SECTION REVEAL ANIMATIONS (IntersectionObserver with subtle stagger)
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    // Automatically apply subtle stagger delay (60–100ms) to sibling/group items
    const staggerContainers = document.querySelectorAll('.services-list, .work-duo-row, .about-credo, .contact-info-layout');
    staggerContainers.forEach(container => {
      const items = container.querySelectorAll('.reveal, .service-item');
      items.forEach((item, idx) => {
        if (!item.style.transitionDelay) {
          item.style.transitionDelay = `${idx * 80}ms`;
        }
      });
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback or prefers-reduced-motion: show immediately
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  // 4. ACTIVE NAVIGATION LINK ON SCROLL
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const updateActiveNavLink = () => {
    const scrollY = window.pageYOffset + 140;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  // 5. BUTTERY-SMOOTH ANCHOR SCROLLING
  // Custom, lightweight, cubic-eased RAF smooth scroll for anchor clicks
  function smoothScrollTo(targetY, duration = 750) {
    if (prefersReducedMotion) {
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.pageYOffset;
    const distance = targetY - startY;
    if (Math.abs(distance) < 4) return;

    // Cubic-bezier(0.22, 1, 0.36, 1) approximation for natural organic deceleration
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const startTime = performance.now();
    let isInterrupted = false;

    // Interrupt smoothly if user manually scrolls or touches screen
    const cancelInterruption = () => { isInterrupted = true; };
    window.addEventListener('wheel', cancelInterruption, { passive: true, once: true });
    window.addEventListener('touchstart', cancelInterruption, { passive: true, once: true });

    function step(currentTime) {
      if (isInterrupted) return;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);

      window.scrollTo(0, startY + (distance * easedProgress));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        window.removeEventListener('wheel', cancelInterruption);
        window.removeEventListener('touchstart', cancelInterruption);
      }
    }

    requestAnimationFrame(step);
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 72;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const targetPosition = elementPosition + window.pageYOffset - headerOffset;

        smoothScrollTo(targetPosition, 750);
      }
    });
  });

  // 6. VERY SUBTLE PARALLAX (Desktop only, Disabled on Reduced Motion)
  const isTouchDevice = ('ontouchstart' in window) || (window.innerWidth < 992);
  
  if (!prefersReducedMotion && !isTouchDevice) {
    const heroSection = document.getElementById('hero');
    const projectArtworks = document.querySelectorAll('.project-artwork');

    let ticking = false;

    const onParallaxScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.pageYOffset;

          // Subtle hero background shift (moves at ~0.1x scroll speed)
          if (heroSection && scrollY <= heroSection.offsetHeight + 100) {
            heroSection.style.backgroundPositionY = `calc(50% + ${(scrollY * 0.1).toFixed(1)}px)`;
          }

          // Subtle project artwork shift (-7px to +7px)
          projectArtworks.forEach(art => {
            const rect = art.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              const centerOffset = (rect.top + rect.height / 2) - (window.innerHeight / 2);
              const translateY = (centerOffset / window.innerHeight) * -8;
              art.style.setProperty('--parallax-y', `${translateY.toFixed(1)}px`);
            }
          });

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onParallaxScroll, { passive: true });
    onParallaxScroll(); // Initialize
  }

  // 7. MOBILE DRAWER MENU
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-cta');

  const openDrawer = () => {
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerClose) {
    drawerClose.addEventListener('click', closeDrawer);
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Close drawer on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  // 8. VERIFIED CONTACT DATA STRUCTURE & DYNAMIC INTEGRATION
  const contact = {
    email: "ugurcankaya@ultraslanlise.org",
    phone: "+90 552 390 11 36",
    instagramPersonal: "https://www.instagram.com/ugurrcnkaya/",
    instagramUCK: "https://www.instagram.com/uckdesigns/",
    armut: "https://armut.com/hizmetveren/ugur-can-kaya-istanbul-sancaktepe-sosyal-medya-tasarim_83168092",
    location: "",
    behance: "",
    linkedin: "",
    dribbble: ""
  };

  // Strictly enforce that any field with an empty value is NEVER rendered in the DOM
  const contactContainer = document.getElementById('contact-info-layout');
  if (contactContainer) {
    Object.entries(contact).forEach(([key, value]) => {
      if (!value || typeof value !== 'string' || value.trim() === '') {
        const unverifiedElements = contactContainer.querySelectorAll(
          `[data-field="${key}"], .field-${key}, .contact-col-${key}`
        );
        unverifiedElements.forEach(el => el.remove());
      }
    });
  }
});
