/* Progressive enhancements. Existing booking handlers remain in control. */
(function () {
  'use strict';
  const isEnglish = () => document.documentElement.lang === 'en';
  const hero = document.querySelector('.hero');
  if (hero) {
    if (!hero.id) hero.id = 'guest-main';
    hero.setAttribute('tabindex', '-1');
    const skip = document.createElement('a');
    skip.className = 'guest-skip';
    skip.href = '#' + hero.id;
    const el = document.createElement('span'), en = document.createElement('span');
    el.className = 'lang-el'; el.textContent = 'Μετάβαση στο περιεχόμενο';
    en.className = 'lang-en'; en.textContent = 'Skip to content';
    skip.append(el, en);
    document.body.prepend(skip);
  }
  document.querySelectorAll('.gallery img, .property > img').forEach(img => {
    if (!img.hasAttribute('tabindex')) img.tabIndex = 0;
    if (!img.alt) img.alt = isEnglish() ? 'Accommodation photo' : 'Φωτογραφία καταλύματος';
    if (img.closest('.gallery')) img.setAttribute('role', 'button');
  });
  document.querySelectorAll('[data-guest-map]').forEach(box => {
    const button = box.querySelector('button');
    if (!button) return;
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.src = box.dataset.guestMap;
      frame.title = isEnglish() ? 'Google Maps location' : 'Τοποθεσία στο Google Maps';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.style.cssText = 'width:100%;height:380px;border:0;border-radius:14px';
      box.replaceWith(frame);
      frame.focus();
    });
  });
  document.querySelectorAll('form').forEach(form => {
    form.querySelectorAll('input, select, textarea').forEach(input => {
      if (!input.hasAttribute('autocomplete')) {
        const key = (input.name || '').toLowerCase();
        const values = {email:'email', firstname:'given-name', lastname:'family-name',
          phone:'tel', telephone:'tel'};
        if (values[key]) input.autocomplete = values[key];
      }
    });
  });
})();
