document.addEventListener('DOMContentLoaded', () => {
    // Initialize mobile menu
    initUniversalMobileMenu();

    // FAQ accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach((question, index) => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const icon = question.querySelector('i');

            // Toggle current FAQ item
            question.classList.toggle('active');
            answer.classList.toggle('hidden');

            // Update icon
            if (question.classList.contains('active')) {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            } else {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }

            // Close other FAQ items
            faqQuestions.forEach((otherQuestion, otherIndex) => {
                if (otherIndex !== index) {
                    const otherAnswer = otherQuestion.nextElementSibling;
                    const otherIcon = otherQuestion.querySelector('i');

                    otherQuestion.classList.remove('active');
                    otherAnswer.classList.add('hidden');
                    otherIcon.classList.remove('fa-chevron-up');
                    otherIcon.classList.add('fa-chevron-down');
                }
            });
        });
    });

    // Form validation
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Basic form validation
            let valid = true;
            const inputs = contactForm.querySelectorAll('input, textarea');

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    valid = false;
                    input.style.borderColor = '#ef4444';
                } else {
                    input.style.borderColor = '';
                }
            });

            if (valid) {
                // Here you would normally send the form data to a server
                // For demo purposes, we'll just show an alert
                alert('Form submitted successfully!');
                contactForm.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value.trim();

            if (email && isValidEmail(email)) {
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
                emailInput.style.borderColor = '#ef4444';
            }
        });
    }

    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Fixed header on scroll
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling down
            if (header) header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            if (header) header.style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop;
    });

    // Add animation to sections as they come into view
    const sections = document.querySelectorAll('section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transition = 'opacity 0.5s ease-in-out, transform 0.5s ease-in-out';
        section.style.transform = 'translateY(20px)';
        observer.observe(section);
    });

    // Add class to trigger animation
    document.documentElement.style.setProperty('--animate-fade-in', `
      opacity: 1;
      transform: translateY(0);
    `);

    // Add the animation style
    const style = document.createElement('style');
    style.textContent = `
      .animate-fade-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
    `;
    document.head.appendChild(style);
});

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