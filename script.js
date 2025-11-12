// Smooth reveal on scroll
const revealEls = Array.from(document.querySelectorAll('.reveal'));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach((el) => revealObserver.observe(el));

// Animate progress bars when visible
const barFills = Array.from(document.querySelectorAll('.bar-fill'));
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const pct = Number(target.getAttribute('data-progress')) || 0;
      requestAnimationFrame(() => {
        target.style.width = pct + '%';
      });
      barObserver.unobserve(target);
    }
  });
}, { threshold: 0.4 });
barFills.forEach((el) => barObserver.observe(el));

// Countdown removed per request