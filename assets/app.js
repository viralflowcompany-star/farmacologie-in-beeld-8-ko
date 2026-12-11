(() => {
  'use strict';

  const offer = document.getElementById('aanbod');
  const sticky = document.querySelector('.sticky');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('a.hero-scroll[href="#aanbod"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (!offer) return;
      event.preventDefault();
      offer.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
    });
  });

  const faqItems = [...document.querySelectorAll('.faq-item')];
  function setFaq(item, open) {
    const button = item.querySelector('button');
    const panel = item.querySelector('.faq-answer');
    if (!button || !panel) return;
    item.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    const indicator = button.querySelector('span');
    if (indicator) indicator.textContent = open ? '−' : '+';
  }
  faqItems.forEach((item, index) => {
    const button = item.querySelector('button');
    const panel = item.querySelector('.faq-answer');
    if (!button || !panel) return;
    panel.id ||= `faq-answer-${index + 1}`;
    button.setAttribute('aria-controls', panel.id);
    setFaq(item, false);
    button.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      faqItems.forEach((other) => setFaq(other, false));
      if (willOpen) setFaq(item, true);
    });
  });

  if (sticky && offer) {
    let scheduled = false;
    const updateSticky = () => {
      scheduled = false;
      const offerRect = offer.getBoundingClientRect();
      const offerVisible = offerRect.top < window.innerHeight && offerRect.bottom > 0;
      sticky.classList.toggle('active', window.scrollY > 600 && !offerVisible);
      sticky.classList.toggle('after-offer', window.scrollY >= offer.offsetTop + offer.offsetHeight);
    };
    const scheduleSticky = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(updateSticky);
    };
    window.addEventListener('scroll', scheduleSticky, { passive: true });
    window.addEventListener('resize', scheduleSticky);
    window.addEventListener('load', scheduleSticky);
    updateSticky();
  }
})();
