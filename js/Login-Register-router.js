// Simple vanilla JavaScript router
class LoginRegisterRouter {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.root = document.getElementById('root');

    // Handle navigation with hashchange event
    window.addEventListener('hashchange', () => {
      console.log("Hash changed to:", window.location.hash);
      this.navigate(this.getPath());
    });
  }

  // Get current path from hash
  getPath() {
    return window.location.hash.slice(1) || '/login';
  }

  // Add a route with a handler function
  addRoute(path, handler) {
    this.routes[path] = handler;
    return this;
  }

  // Navigate to a specific path
  navigate(path) {
    // Default to login if no path is provided
    if (!path || path === '/') {
      path = '/login';
    }

    console.log("Navigating to:", path);

    // Get the handler for the current path or use a 404 handler
    const handler = this.routes[path] || this.routes['/login'] || this.notFound;

    // Clear the root element
    this.root.innerHTML = '';

    // Call the handler to render the page
    this.currentRoute = path;
    handler(this.root);

    // Update the browser URL
    if (window.location.hash !== '#' + path) {
      window.location.hash = path;
    }

    return this;
  }

  // Handler for not found routes - redirects to login
  notFound(container) {
    container.innerHTML = `
      <div class="flex items-center justify-center h-screen bg-gray-100">
        <div class="text-center p-8 bg-white rounded-lg shadow-md">
          <h1 class="text-4xl font-bold text-gray-800 mb-4">404</h1>
          <p class="text-xl text-gray-600 mb-6">Page not found</p>
          <a href="#/login" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
            Go to Login
          </a>
        </div>
      </div>
    `;
  }

  // Initialize the router with the current path
  init() {
    // Global click handler for navigation links
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href) return;

      console.log("Link clicked:", href);

      // Handle hash-based routing
      if (href.startsWith('#/')) {
        e.preventDefault();
        const path = href.substring(1);
        console.log("Navigating to path:", path);
        this.navigate(path);
      }
    });

    // Initialize with current path
    this.navigate(this.getPath());
  }
}

// Create the router instance and make it globally available
const router = new LoginRegisterRouter();
window.router = router;

// Add routes to the router
router.addRoute('/login', (container) => {
  const login = new Login();
  login.render(container);
});

router.addRoute('/register', (container) => {
  const register = new Register();
  register.render(container);
});

// Initialize the router after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log("DOM loaded, initializing router");
  router.init();
});