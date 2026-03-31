// Mobile Login Button Handler
function handleMobileLogin(e) {
  const button = e.currentTarget;

  // Create ripple effect
  const ripple = document.createElement('span');
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;

  ripple.style.cssText = `
    position: absolute;
    width: ${size}px;
    height: ${size}px;
    left: ${x}px;
    top: ${y}px;
    background: radial-gradient(circle, rgba(0, 204, 153, 0.3) 0%, transparent 70%);
    border-radius: 50%;
    transform: scale(0);
    animation: ripple 0.6s ease-out;
    pointer-events: none;
  `;

  button.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);

  // Scale animation
  button.style.transform = 'translateY(-2px) scale(0.98)';
  setTimeout(() => {
    button.style.transform = 'translateY(-2px)';
  }, 150);

  // Here you would add your actual login logic
  console.log('Mobile login button clicked!');

  // Example: redirect to login page
  window.location.href = 'Login-Register.html';
}

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
  // Initialize Universal Mobile Menu
  initUniversalMobileMenu();

  // Handle responsive behavior for old menu (keep for compatibility)
  function handleResize() {
    const mainNav = document.querySelector('.main-nav');
    if (window.innerWidth >= 768) {
      if (mainNav) {
        mainNav.style.display = 'flex';
        mainNav.style.flexDirection = '';
        mainNav.style.position = '';
        mainNav.style.top = '';
        mainNav.style.left = '';
        mainNav.style.right = '';
        mainNav.style.backgroundColor = '';
        mainNav.style.padding = '';
      }
    } else {
      if (mainNav) {
        mainNav.style.display = 'none';
      }
    }
  }

  // Initial call and add event listener
  handleResize();
  window.addEventListener('resize', handleResize);

  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      if (href !== '#') {
        e.preventDefault();

        const targetElement = document.querySelector(href);

        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 100,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Image lazy loading
  const images = document.querySelectorAll('img');

  if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    images.forEach(img => {
      img.loading = 'lazy';
    });
  } else {
    // Fallback for browsers that don't support lazy loading
    const lazyImages = Array.from(images);

    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const lazyImage = entry.target;
            lazyImage.src = lazyImage.dataset.src;
            imageObserver.unobserve(lazyImage);
          }
        });
      });

      lazyImages.forEach(lazyImage => {
        imageObserver.observe(lazyImage);
      });
    } else {
      // Fallback for older browsers
      let active = false;

      const lazyLoad = function() {
        if (active === false) {
          active = true;

          setTimeout(() => {
            lazyImages.forEach(lazyImage => {
              if ((lazyImage.getBoundingClientRect().top <= window.innerHeight && lazyImage.getBoundingClientRect().bottom >= 0) && getComputedStyle(lazyImage).display !== 'none') {
                lazyImage.src = lazyImage.dataset.src;
                lazyImages = lazyImages.filter(image => image !== lazyImage);

                if (lazyImages.length === 0) {
                  document.removeEventListener('scroll', lazyLoad);
                  window.removeEventListener('resize', lazyLoad);
                  window.removeEventListener('orientationchange', lazyLoad);
                }
              }
            });

            active = false;
          }, 200);
        }
      };

      document.addEventListener('scroll', lazyLoad);
      window.addEventListener('resize', lazyLoad);
      window.addEventListener('orientationchange', lazyLoad);
    }
  }
});

// Universal Mobile Menu JavaScript
function initUniversalMobileMenu() {
  const mobileMenuIcon = document.querySelector('.mobile-nav-icon');
  const mobileSidebar = document.querySelector('.mobile-sidebar');
  const menuClose = document.querySelector('.menu-close');
  const body = document.body;

  if (!mobileMenuIcon || !mobileSidebar || !menuClose) {
    console.log('Mobile menu elements not found');
    return;
  }

  // Open mobile menu
  mobileMenuIcon.addEventListener('click', function(e) {
    e.preventDefault();
    openMobileMenu();
  });

  // Close mobile menu
  menuClose.addEventListener('click', function(e) {
    e.preventDefault();
    closeMobileMenu();
  });

  // Close mobile menu when a navigation link is clicked
  const navLinks = document.querySelectorAll('.mobile-nav-list a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Don't prevent default for actual navigation
      closeMobileMenu();
    });
  });

  // Close menu when clicking overlay
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('mobile-overlay')) {
      closeMobileMenu();
    }
  });

  // Close menu with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileSidebar.classList.contains('active')) {
      closeMobileMenu();
    }
  });

  function openMobileMenu() {
    // Add active class to sidebar
    mobileSidebar.classList.add('active');

    // Prevent body scroll
    body.classList.add('menu-open');
    body.style.overflow = 'hidden';

    // Create and show overlay
    let overlay = document.querySelector('.mobile-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.classList.add('mobile-overlay');
      body.appendChild(overlay);
    }

    // Trigger overlay animation
    requestAnimationFrame(() => {
      overlay.classList.add('active');
    });

    // Add click listener to overlay
    overlay.addEventListener('click', closeMobileMenu);

    console.log('Mobile menu opened');
  }

  function closeMobileMenu() {
    const overlay = document.querySelector('.mobile-overlay');

    // Remove active class from sidebar
    mobileSidebar.classList.remove('active');

    // Restore body scroll
    body.classList.remove('menu-open');
    body.style.overflow = '';

    // Hide and remove overlay
    if (overlay) {
      overlay.classList.remove('active');
      setTimeout(() => {
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }, 300);
    }

    console.log('Mobile menu closed');
  }

  // Set active navigation item based on current page
  setActiveNavItem();
}

function setActiveNavItem() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.mobile-nav-list a');

  navLinks.forEach(link => {
    link.classList.remove('active');

    const linkPath = link.getAttribute('href');

    // Check if current page matches the link
    if (currentPath.includes('index.html') || currentPath === '/' || currentPath.endsWith('/')) {
      if (linkPath === '#' || linkPath === 'index.html' || linkPath === '../index.html') {
        link.classList.add('active');
      }
    } else if (currentPath.includes('about.html') && linkPath.includes('about.html')) {
      link.classList.add('active');
    } else if (currentPath.includes('property.html') && linkPath.includes('property.html')) {
      link.classList.add('active');
    } else if ((currentPath.includes('blog.html') || currentPath.includes('blogDetail.html')) && linkPath.includes('blog.html')) {
      link.classList.add('active');
    } else if (currentPath.includes('contact.html') && linkPath.includes('contact.html')) {
      link.classList.add('active');
    }
  });
}

// Reinitialize on window resize to handle responsive changes
window.addEventListener('resize', function() {
  const mobileSidebar = document.querySelector('.mobile-sidebar');
  if (mobileSidebar && mobileSidebar.classList.contains('active') && window.innerWidth > 992) {
    // Close mobile menu if window becomes large
    mobileSidebar.classList.remove('active');
    document.body.classList.remove('menu-open');
    document.body.style.overflow = '';

    const overlay = document.querySelector('.mobile-overlay');
    if (overlay) {
      overlay.remove();
    }
  }
});