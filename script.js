document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-target');

      
      sections.forEach(sec => sec.classList.remove('active'));

      
      document.getElementById(target).classList.add('active');

      
      links.forEach(nav => nav.classList.remove('active'));

      
      link.classList.add('active');
    });
  });
});