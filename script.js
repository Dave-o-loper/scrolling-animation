// Grab all elements with the "hidden" class
const hiddenElements = document.querySelectorAll('.hidden');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Add show with delay (cascade effect)
      setTimeout(() => {
        entry.target.classList.add('show');
      }, index * 200);
    } else {
      // Remove show when scrolling back up
      entry.target.classList.remove('show');
    }
  });
}, { threshold: 0.2 });

hiddenElements.forEach(el => observer.observe(el));

// Fade out hero text on scroll
const heroText = document.querySelector('.hero h1');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const fadePoint = 200; // pixels to start fading
  heroText.style.opacity = Math.max(1 - scrollY / fadePoint, 0);
});
