const revealButton = document.querySelector('#revealButton');
const announcement = document.querySelector('#announcement');

revealButton.addEventListener('click', () => {
  announcement.classList.add('is-visible');
  announcement.scrollIntoView({ behavior: 'smooth', block: 'center' });
  revealButton.innerHTML = 'The surprise is open <span>♥</span>';
});

const sections = document.querySelectorAll('.family, .sweet-section, .footer');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

sections.forEach((section) => observer.observe(section));
