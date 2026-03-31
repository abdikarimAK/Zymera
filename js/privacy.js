document.addEventListener('DOMContentLoaded', () => {
    // Initialize mobile menu
    initUniversalMobileMenu();

    // Navigation functionality
    initSectionNavigation();

    // Smooth scrolling for anchor links
    initSmoothScrolling();

    // Scroll-based navigation highlighting
    initScrollSpy();

    // Button interactions
    initButtonInteractions();

    // Fixed header on scroll
    initScrollHeader();

    // Add animation to sections as they come into view
    initScrollAnimations();

    // Newsletter form
    initNewsletterForm();
});

// Section Navigation
function initSectionNavigation() {
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all items
            navItems.forEach(navItem => navItem.classList.remove('active'));

            // Add active class to clicked item
            item.classList.add('active');

            // Scroll to target section
            const targetId = item.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerOffset = 100;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll spy for navigation highlighting
function initScrollSpy() {
    const sections = document.querySelectorAll('.privacy-section-item');
    const navItems = document.querySelectorAll('.nav-item');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetId = entry.target.id;

                // Remove active class from all nav items
                navItems.forEach(item => item.classList.remove('active'));

                // Add active class to corresponding nav item
                const activeNavItem = document.querySelector(`.nav-item[href="#${targetId}"]`);
                if (activeNavItem) {
                    activeNavItem.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
}

// Button interactions
function initButtonInteractions() {
    // Print button
    const printBtn = document.querySelector('.print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }

    // Feedback button
    const feedbackBtn = document.querySelector('.feedback-btn');
    if (feedbackBtn) {
        feedbackBtn.addEventListener('click', () => {
            showFeedbackModal();
        });
    }
}

// Show feedback modal
function showFeedbackModal() {
    // Remove existing modal
    const existingModal = document.querySelector('.feedback-modal');
    if (existingModal) {
        existingModal.remove();
    }

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'feedback-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Send Feedback</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p>We'd love to hear your thoughts about our Privacy Policy.</p>
                    <form class="feedback-form">
                        <div class="form-group">
                            <label for="feedback-type">Feedback Type</label>
                            <select id="feedback-type" required>
                                <option value="">Select type...</option>
                                <option value="suggestion">Suggestion</option>
                                <option value="question">Question</option>
                                <option value="concern">Concern</option>
                                <option value="compliment">Compliment</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="feedback-message">Your Message</label>
                            <textarea id="feedback-message" rows="4" placeholder="Please share your feedback..." required></textarea>
                        </div>
                        <div class="form-group">
                            <label for="feedback-email">Email (optional)</label>
                            <input type="email" id="feedback-email" placeholder="your.email@example.com">
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn-secondary" onclick="closeFeedbackModal()">Cancel</button>
                            <button type="submit" class="btn-primary">Send Feedback</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;

    // Style the modal
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    document.body.appendChild(modal);

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .modal-content {
            background: white;
            border-radius: 12px;
            width: 100%;
            max-width: 500px;
            max-height: 90vh;
            overflow-y: auto;
            transform: scale(0.9);
            transition: transform 0.3s ease;
        }
        
        .feedback-modal[style*="opacity: 1"] .modal-content {
            transform: scale(1);
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 24px;
            border-bottom: 1px solid var(--gray-200);
        }
        
        .modal-header h3 {
            margin: 0;
            color: var(--gray-800);
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 24px;
            color: var(--gray-500);
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        
        .modal-close:hover {
            background: var(--gray-100);
            color: var(--gray-700);
        }
        
        .modal-body {
            padding: 24px;
        }
        
        .modal-body p {
            margin-bottom: 20px;
            color: var(--gray-600);
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 500;
            color: var(--gray-700);
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid var(--gray-300);
            border-radius: 8px;
            font-size: 14px;
            transition: border-color 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: var(--emerald-700);
            box-shadow: 0 0 0 2px var(--emerald-100);
        }
        
        .form-actions {
            display: flex;
            gap: 12px;
            justify-content: flex-end;
            margin-top: 24px;
        }
        
        .btn-secondary {
            padding: 12px 24px;
            border: 1px solid var(--gray-300);
            background: white;
            color: var(--gray-700);
            border-radius: 8px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .btn-secondary:hover {
            background: var(--gray-50);
            border-color: var(--gray-400);
        }
        
        .btn-primary {
            padding: 12px 24px;
            border: none;
            background: var(--emerald-700);
            color: white;
            border-radius: 8px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
            background: var(--emerald-800);
        }
    `;
    document.head.appendChild(style);

    // Show modal
    requestAnimationFrame(() => {
        modal.style.opacity = '1';
    });

    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');

    closeBtn.addEventListener('click', closeFeedbackModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeFeedbackModal();
        }
    });

    // Form submission
    const form = modal.querySelector('.feedback-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const feedbackData = {
            type: document.getElementById('feedback-type').value,
            message: document.getElementById('feedback-message').value,
            email: document.getElementById('feedback-email').value
        };

        // Here you would normally send the feedback to a server
        console.log('Feedback submitted:', feedbackData);

        showNotification('Thank you for your feedback!');
        closeFeedbackModal();
    });

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

// Close feedback modal
function closeFeedbackModal() {
    const modal = document.querySelector('.feedback-modal');
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    // Restore body scroll
    document.body.style.overflow = '';
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;

    // Style the notification
    const bgColor = type === 'success' ? 'var(--emerald-700)' : 'var(--gray-700)';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
    });

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Newsletter form
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value.trim();

            if (email && isValidEmail(email)) {
                showNotification('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            } else {
                showNotification('Please enter a valid email address.', 'error');
                emailInput.style.borderColor = '#ef4444';
            }
        });
    }
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Fixed header on scroll
function initScrollHeader() {
    const header = document.querySelector('.header-area');
    let lastScrollTop = 0;
    let ticking = false;

    function updateHeader() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling down
            if (header) header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            if (header) header.style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    });
}

// Add animation to sections as they come into view
function initScrollAnimations() {
    const sections = document.querySelectorAll('.privacy-section-item');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transition = 'opacity 0.6s ease-in-out, transform 0.6s ease-in-out';
        section.style.transform = 'translateY(30px)';
        observer.observe(section);
    });

    // Add the animation style
    const style = document.createElement('style');
    style.textContent = `
        .animate-fade-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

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

    // Redirect to login page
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
        link.addEventListener('click', () => {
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

        if (currentPath.includes('privacy.html') && linkPath.includes('privacy.html')) {
            link.classList.add('active');
        }
    });
}

// Reinitialize on window resize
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