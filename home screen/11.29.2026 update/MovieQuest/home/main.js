const islands = Array.from(document.querySelectorAll('a.hotspot'), link => link.getAttribute('href'));
document.querySelector('.random').addEventListener('click', () => {
  location.assign(islands[Math.floor(Math.random() * islands.length)]);
});
