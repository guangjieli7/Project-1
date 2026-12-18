const navTab = document.querySelectorAll('nav a');

navTab.forEach(tab => {
  tab.addEventListener('click', function() {
    navTab.forEach(item => item.classList.remove('active'));
    this.classList.add('active');
  });
});