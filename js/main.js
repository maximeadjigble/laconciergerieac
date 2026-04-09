document.addEventListener('DOMContentLoaded', () => {
  // ===========================
  // Hamburger Menu
  // ===========================
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  hamburger.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  mainNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // ===========================
  // Header Scroll Effect
  // ===========================
  const header = document.getElementById('header');
  const scrollTop = document.getElementById('scrollTop');

  function onScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 50);
    scrollTop.classList.toggle('visible', scrollY > 500);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ===========================
  // Active Nav Link on Scroll
  // ===========================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    let currentId = '';

    sections.forEach(section => {
      if (scrollY >= section.offsetTop) {
        currentId = section.id;
      }
    });

    const idMap = { home: '#home', about: '#about', services: '#services', clients: '#clients', contact: '#contact' };

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === idMap[currentId]);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ===========================
  // Scroll to Top
  // ===========================
  scrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===========================
  // Crossfade Carousel
  // ===========================
  const track = document.getElementById('carouselTrack');
  const dots = document.querySelectorAll('.dot');
  const slides = track.querySelectorAll('.carousel-slide');
  const totalSlides = slides.length;
  let currentSlide = 0;
  let autoplayTimer;
  let touchStartX = 0;

  function goToSlide(index) {
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
      slide.setAttribute('aria-hidden', i !== currentSlide ? 'true' : 'false');
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
      dot.setAttribute('aria-current', i === currentSlide ? 'true' : 'false');
    });
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, 7000);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.slide, 10));
      startAutoplay();
    });
  });

  // Pause on hover
  const carousel = document.getElementById('carousel');
  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);

  // Touch swipe
  carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  carousel.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
      startAutoplay();
    }
  }, { passive: true });

  startAutoplay();

  // ===========================
  // Contact Form Validation
  // ===========================
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  form.addEventListener('submit', (e) => {
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    formStatus.textContent = '';
    formStatus.className = 'form-status';

    let isValid = true;

    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        field.classList.add('error');
        isValid = false;
      }
    });

    const emailField = form.querySelector('#email');
    if (emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
      emailField.classList.add('error');
      isValid = false;
    }

    const captcha = form.querySelector('#captcha');
    if (captcha.value.trim() !== '8') {
      captcha.classList.add('error');
      formStatus.textContent = 'Please solve the equation correctly (5 + 3 = ?).';
      formStatus.classList.add('error-msg');
      isValid = false;
    }

    if (!isValid) {
      e.preventDefault();
      if (!formStatus.textContent) {
        formStatus.textContent = 'Please fill in all required fields correctly.';
        formStatus.classList.add('error-msg');
      }
      return;
    }

    if (!window.location.hostname.includes('netlify')) {
      e.preventDefault();
      formStatus.textContent = 'Thank you! Your message has been sent. We will get back to you shortly.';
      formStatus.classList.add('success');
      form.reset();
    }
  });

  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.classList.remove('error');
    });
  });

  // ===========================
  // Scroll Reveal Animations
  // ===========================
  const revealElements = document.querySelectorAll('.reveal');

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }
});
