// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  // Add routes to the router
  router
    .addRoute('/login', (container) => {
      const loginPage = new Login();
      loginPage.render(container);
    })
    .addRoute('/register', (container) => {
      const registerPage = new Register();
      registerPage.render(container);
    });

  // Initialize the router
  router.init();

  // Handle link clicks for navigation
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link && link.getAttribute('href')) {
      const href = link.getAttribute('href');
      // Handle both regular and hash-based routes
      if (href.startsWith('/') || href.startsWith('#/')) {
        e.preventDefault();
        router.navigate(href);
      }
    }
  });
});