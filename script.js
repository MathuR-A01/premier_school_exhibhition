'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     1. PAGE LOAD – Animate sections into view (IntersectionObserver)
  ============================================================ */
  const animatedEls = document.querySelectorAll('[data-animate]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    animatedEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: just show them all
    animatedEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ============================================================
     2. LEAD FORM – Validation & Submission
  ============================================================ */
  const form = document.getElementById('lead-form');
  const successBox = document.getElementById('lead-success');

  if (!form) return;

  const nameInput = document.getElementById('f-name');
  const phoneInput = document.getElementById('f-phone');
  const gradeInput = document.getElementById('f-grade');

  const nameErr = document.getElementById('f-name-err');
  const phoneErr = document.getElementById('f-phone-err');
  const gradeErr = document.getElementById('f-grade-err');

  /* ── Validators ── */
  function validateName() {
    const v = nameInput.value.trim();
    if (!v) {
      showError(nameInput, nameErr, "Parent's name is required.");
      return false;
    }
    if (v.length < 2) {
      showError(nameInput, nameErr, 'Name must be at least 2 characters.');
      return false;
    }
    clearError(nameInput, nameErr);
    return true;
  }

  function validatePhone() {
    const v = phoneInput.value.trim();
    const re = /^[6-9]\d{9}$/;
    if (!v) {
      showError(phoneInput, phoneErr, 'Phone number is required.');
      return false;
    }
    if (!re.test(v)) {
      showError(phoneInput, phoneErr, 'Enter a valid 10-digit Indian mobile number.');
      return false;
    }
    clearError(phoneInput, phoneErr);
    return true;
  }

  function validateGrade() {
    const v = gradeInput.value.trim();
    if (!v) {
      showError(gradeInput, gradeErr, 'Please specify the grade you are looking for.');
      return false;
    }
    clearError(gradeInput, gradeErr);
    return true;
  }

  function showError(input, errEl, msg) {
    errEl.textContent = msg;
    input.classList.add('error');
  }

  function clearError(input, errEl) {
    errEl.textContent = '';
    input.classList.remove('error');
  }

  /* ── Real-time inline validation on blur ── */
  nameInput.addEventListener('blur', validateName);
  phoneInput.addEventListener('blur', validatePhone);
  gradeInput.addEventListener('blur', validateGrade);

  /* Clear error as user types after an error was shown */
  nameInput.addEventListener('input', () => { if (nameInput.classList.contains('error')) validateName(); });
  phoneInput.addEventListener('input', () => { if (phoneInput.classList.contains('error')) validatePhone(); });
  gradeInput.addEventListener('input', () => { if (gradeInput.classList.contains('error')) validateGrade(); });

  /* ── Submit handler ── */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const ok = [validateName(), validatePhone(), validateGrade()].every(Boolean);

    if (!ok) {
      // Focus first invalid field
      [nameInput, phoneInput, gradeInput].find(f => f.classList.contains('error'))?.focus();
      return;
    }

    // Collect data
    const payload = {
      parentName: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      grade: gradeInput.value.trim(),
      timestamp: new Date().toISOString(),
    };

    console.info('[PSE] Lead captured:', payload);

    // Show success state
    form.hidden = true;
    successBox.hidden = false;
    successBox.setAttribute('tabindex', '-1');
    successBox.focus();
  });

  /* ============================================================
     3. SWIPER - Must-Visit Feature Slider
  ============================================================ */
  if (typeof Swiper !== 'undefined') {
    new Swiper('.must-visit-swiper', {
      slidesPerView: 1.2,
      spaceBetween: 20,
      grabCursor: true,
      loop: false,
      navigation: {
        nextEl: '.must-visit-btn--next',
        prevEl: '.must-visit-btn--prev',
      },
      breakpoints: {
        // Mobile / Small screen
        480: {
          slidesPerView: 1.3,
          spaceBetween: 20,
        },
        // Tablet
        768: {
          slidesPerView: 2.1,
          spaceBetween: 24,
        },
        // Laptop
        992: {
          slidesPerView: 3.1,
          spaceBetween: 24,
        },
        // Desktop
        1200: {
          slidesPerView: 4.1,
          spaceBetween: 24,
        }
      }
    });
  }

  /* ============================================================
     4. EXHIBITION CAROUSEL NAVIGATION
  ============================================================ */
  const cardsWrapper = document.querySelector('.cards-wrapper');
  const btnLeft = document.querySelector('.btn-left');
  const btnRight = document.querySelector('.btn-right');

  if (cardsWrapper && btnLeft && btnRight) {
    btnLeft.addEventListener('click', () => {
      cardsWrapper.scrollBy({
        left: -315,
        behavior: 'smooth'
      });
    });

    btnRight.addEventListener('click', () => {
      cardsWrapper.scrollBy({
        left: 315,
        behavior: 'smooth'
      });
    });
  }

});
