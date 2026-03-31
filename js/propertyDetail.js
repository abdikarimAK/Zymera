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
  setTimeout(() => {
    window.location.href = '../html/Login-Register.html';
  }, 300);
}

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
    } else if (currentPath.includes('blog.html') && linkPath.includes('blog.html')) {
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

// Newsletter Form Functionality
function initNewsletterForm() {
  const newsletterForm = document.querySelector('.newsletter-form');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput.value.trim();
      const submitButton = this.querySelector('button[type="submit"]');

      if (validateEmail(email)) {
        // Show loading state
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = 'Subscribing... <i class="fa-solid fa-spinner fa-spin"></i>';
        submitButton.disabled = true;

        // Simulate API call
        setTimeout(() => {
          emailInput.value = '';
          submitButton.innerHTML = originalText;
          submitButton.disabled = false;

          // Show success message
          showNotification('Thank you for subscribing to our newsletter!', 'success');
        }, 1500);
      } else {
        showNotification('Please enter a valid email address.', 'error');
      }
    });
  }
}

// Footer Animations
function initFooterAnimations() {
  const footer = document.querySelector('.site-footer');
  if (!footer) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const footerElements = entry.target.querySelectorAll('.footer-about, .footer-links, .footer-contact');
        footerElements.forEach((element, index) => {
          element.style.opacity = '0';
          element.style.transform = 'translateY(30px)';
          element.style.transition = 'all 0.6s ease';

          setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
          }, index * 150);
        });

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(footer);
}

// Email validation function
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll('.notification');
  existingNotifications.forEach(notification => notification.remove());

  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

  // Add notification styles
  const notificationStyles = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            z-index: 10000;
            min-width: 300px;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        }
        .notification.show {
            opacity: 1;
            transform: translateX(0);
        }
        .notification-success {
            border-left: 4px solid #00CC99;
            color: #00CC99;
        }
        .notification-error {
            border-left: 4px solid #f44336;
            color: #f44336;
        }
        .notification-close {
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            color: inherit;
            opacity: 0.7;
            transition: opacity 0.2s;
        }
        .notification-close:hover {
            opacity: 1;
        }
    `;

  // Add styles if not already added
  if (!document.getElementById('notification-styles')) {
    const styleElement = document.createElement('style');
    styleElement.id = 'notification-styles';
    styleElement.textContent = notificationStyles;
    document.head.appendChild(styleElement);
  }

  // Add to document
  document.body.appendChild(notification);

  // Show notification
  setTimeout(() => notification.classList.add('show'), 100);

  // Auto-hide after 5 seconds
  const autoHideTimer = setTimeout(() => {
    hideNotification(notification);
  }, 5000);

  // Close button functionality
  const closeButton = notification.querySelector('.notification-close');
  closeButton.addEventListener('click', () => {
    clearTimeout(autoHideTimer);
    hideNotification(notification);
  });
}

function hideNotification(notification) {
  notification.classList.remove('show');
  setTimeout(() => {
    if (notification.parentNode) {
      notification.parentNode.removeChild(notification);
    }
  }, 300);
}

// DOM Elements
const viewAllPhotosBtn = document.getElementById('viewAllPhotos');
const photoGalleryModal = document.getElementById('photoGalleryModal');
const closeModalBtn = document.getElementById('closeModal');
const prevPhotoBtn = document.getElementById('prevPhoto');
const nextPhotoBtn = document.getElementById('nextPhoto');
const modalImage = document.getElementById('modalImage');
const currentImageNum = document.getElementById('currentImageNum');
const favoriteBtn = document.getElementById('favoriteBtn');
const heartIcon = document.getElementById('heartIcon');

// Property images array
const propertyImages = [
  '../image/home31.png',
  '../image/home32.png',
  '../image/home33.png',
  '../image/home34.png',
  '../image/home35.png'
];

let currentImageIndex = 0;

// Property cards hover animations
const propertyCards = document.querySelectorAll('.property-card-small');
propertyCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.cursor = 'pointer';
  });

  card.addEventListener('click', () => {
    // This would navigate to the property detail page
    // window.location.href = `/property/${card.dataset.id}`;
    // For demo purposes, just show an alert
    alert('Navigating to property details page');
  });
});

// Initialize gallery modal
function initGalleryModal() {
  if (document.getElementById('totalImages')) {
    document.getElementById('totalImages').textContent = propertyImages.length;
  }
}

// Open gallery modal with smooth animation
function openGalleryModal() {
  photoGalleryModal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Add a slight delay for the fade-in effect
  setTimeout(() => {
    photoGalleryModal.style.opacity = '1';
  }, 10);

  updateModalImage();
}

// Close gallery modal with smooth animation
function closeGalleryModal() {
  photoGalleryModal.style.opacity = '0';

  // Wait for animation to complete before removing the active class
  setTimeout(() => {
    photoGalleryModal.classList.remove('active');
    document.body.style.overflow = '';
  }, 300);
}

// Update modal image with smooth transition
function updateModalImage() {
  // Fade out
  modalImage.style.opacity = '0';

  // Change source and fade in after a short delay
  setTimeout(() => {
    modalImage.src = propertyImages[currentImageIndex];
    if (currentImageNum) {
      currentImageNum.textContent = currentImageIndex + 1;
    }

    // Ensure the image is loaded before fading in
    modalImage.onload = () => {
      modalImage.style.opacity = '1';
    };
  }, 200);
}

// Navigate to previous image with animation
function showPreviousImage() {
  currentImageIndex = (currentImageIndex - 1 + propertyImages.length) % propertyImages.length;
  updateModalImage();
}

// Navigate to next image with animation
function showNextImage() {
  currentImageIndex = (currentImageIndex + 1) % propertyImages.length;
  updateModalImage();
}

// Toggle favorite with heart animation
function toggleFavorite() {
  const isFavorited = favoriteBtn.classList.toggle('active');

  if (isFavorited) {
    heartIcon.classList.remove('far');
    heartIcon.classList.add('fas');

    // Add a pulse animation
    heartIcon.classList.add('pulse-animation');
    setTimeout(() => {
      heartIcon.classList.remove('pulse-animation');
    }, 500);
  } else {
    heartIcon.classList.remove('fas');
    heartIcon.classList.add('far');
  }
}

function validateForm() {
  let isValid = true;
  const errorMessages = [];

  // Validate name, email, and phone fields (if they exist)
  const fullName = document.querySelector('.booking-field:nth-child(1) input');
  const email = document.querySelector('.booking-field:nth-child(2) input');
  const phone = document.querySelector('.booking-field:nth-child(3) input');

  if (fullName && !fullName.value.trim()) {
    errorMessages.push('Please enter your full name.');
    isValid = false;
    fullName.classList.add('error');
  } else if (fullName) {
    fullName.classList.remove('error');
  }

  if (email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      errorMessages.push('Please enter your email address.');
      isValid = false;
      email.classList.add('error');
    } else if (!emailPattern.test(email.value)) {
      errorMessages.push('Please enter a valid email address.');
      isValid = false;
      email.classList.add('error');
    } else {
      email.classList.remove('error');
    }
  }

  if (phone && !phone.value.trim()) {
    errorMessages.push('Please enter your phone number.');
    isValid = false;
    phone.classList.add('error');
  } else if (phone) {
    phone.classList.remove('error');
  }

  if (errorMessages.length > 0) {
    showFormError(errorMessages[0]);
  } else {
    clearFormErrors();
  }

  return isValid;
}

// Show form error message
function showFormError(message) {
  clearFormErrors();

  const errorDiv = document.createElement('div');
  errorDiv.className = 'form-error';
  errorDiv.textContent = message;

  const bookButton = document.querySelector('.book-now-btn');
  if (bookButton && bookButton.parentNode) {
    bookButton.parentNode.insertBefore(errorDiv, bookButton);
  }
}

// Clear all form errors
function clearFormErrors() {
  const errorMessages = document.querySelectorAll('.form-error');
  errorMessages.forEach(el => el.remove());
}

// Keyboard navigation
function handleKeyDown(e) {
  if (!photoGalleryModal || !photoGalleryModal.classList.contains('active')) return;

  switch (e.key) {
    case 'ArrowLeft':
      showPreviousImage();
      break;
    case 'ArrowRight':
      showNextImage();
      break;
    case 'Escape':
      closeGalleryModal();
      break;
  }
}

// Add smooth scroll for neighborhood link
function scrollToNeighborhood() {
  const neighborhoodSection = document.querySelector('.property-card:nth-of-type(2)');
  if (neighborhoodSection) {
    neighborhoodSection.scrollIntoView({ behavior: 'smooth' });
  }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Initialize mobile menu first
  initUniversalMobileMenu();

  // Initialize footer functionality
  initFooterAnimations();
  initNewsletterForm();

  // Initialize components
  initGalleryModal();

  // Add CSS transitions to modal
  if (photoGalleryModal) {
    photoGalleryModal.style.transition = 'opacity 0.3s ease';
  }

  if (modalImage) {
    modalImage.style.transition = 'opacity 0.2s ease';
  }

  // Gallery modal
  if (viewAllPhotosBtn) {
    viewAllPhotosBtn.addEventListener('click', openGalleryModal);
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeGalleryModal);
  }

  if (prevPhotoBtn) {
    prevPhotoBtn.addEventListener('click', showPreviousImage);
  }

  if (nextPhotoBtn) {
    nextPhotoBtn.addEventListener('click', showNextImage);
  }

  // Favorite toggle
  if (favoriteBtn) {
    favoriteBtn.addEventListener('click', toggleFavorite);
  }

  // Neighborhood link
  const neighborhoodLink = document.querySelector('.view-neighborhood');
  if (neighborhoodLink) {
    neighborhoodLink.addEventListener('click', scrollToNeighborhood);
  }

  // Keyboard navigation
  document.addEventListener('keydown', handleKeyDown);

  // Form submission
  const bookNowBtn = document.querySelector('.book-now-btn');
  if (bookNowBtn) {
    bookNowBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (validateForm()) {
        // Show a success indicator
        bookNowBtn.innerHTML = '<i class="fas fa-check"></i> Request Submitted!';
        bookNowBtn.style.backgroundColor = '#4CAF50';

        // Reset after 3 seconds
        setTimeout(() => {
          bookNowBtn.innerHTML = '<i class="fas fa-check"></i> Book now';
          bookNowBtn.style.backgroundColor = '';
        }, 3000);
      }
    });
  }

  // Sticky header
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
    });
  }

  // Social links with analytics tracking (optional)
  document.addEventListener('click', function(e) {
    if (e.target.closest('.social-links a')) {
      const link = e.target.closest('.social-links a');
      const platform = link.querySelector('i').className;

      // You can add analytics tracking here
      console.log(`Social link clicked: ${platform}`);

      // Add visual feedback
      link.style.transform = 'translateY(-3px) scale(1.1)';
      setTimeout(() => {
        link.style.transform = '';
      }, 200);
    }
  });
});