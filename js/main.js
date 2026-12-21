const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }));
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  const status = document.querySelector('#formStatus');
  const validators = {
    fullName: value => value.trim().length >= 2 ? '' : 'Please enter at least 2 characters.',
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : 'Please enter a valid email address.',
    message: value => value.trim().length >= 10 ? '' : 'Please enter at least 10 characters.'
  };
  function validateField(field) {
    const validator = validators[field.name];
    if (!validator) return true;
    const error = validator(field.value);
    const message = field.parentElement.querySelector('.error-message');
    field.classList.toggle('invalid', Boolean(error));
    field.setAttribute('aria-invalid', String(Boolean(error)));
    if (message) message.textContent = error;
    return !error;
  }
  Object.keys(validators).forEach(name => {
    const field = contactForm.elements[name];
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => { if (field.classList.contains('invalid')) validateField(field); });
  });
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const fieldsValid = Object.keys(validators).map(name => validateField(contactForm.elements[name])).every(Boolean);
    if (!fieldsValid) {
      status.textContent = 'Please check the highlighted fields and try again.';
      status.className = 'form-status error';
      contactForm.querySelector('.invalid')?.focus();
      return;
    }
    status.textContent = 'Thanks! Your enquiry has been validated. This demo does not send data to a server.';
    status.className = 'form-status success';
    contactForm.reset();
    Object.keys(validators).forEach(name => {
      const field = contactForm.elements[name];
      field.classList.remove('invalid');
      field.removeAttribute('aria-invalid');
      field.parentElement.querySelector('.error-message').textContent = '';
    });
  });
}
