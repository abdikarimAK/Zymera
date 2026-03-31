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
    const sections = document.querySelectorAll('.terms-section-item');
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
    // Bookmark button
    const bookmarkBtn = document.querySelector('.bookmark-btn');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', () => {
            const isBookmarked = bookmarkBtn.classList.contains('bookmarked');

            if (isBookmarked) {
                bookmarkBtn.classList.remove('bookmarked');
                bookmarkBtn.innerHTML = '<i class="fas fa-bookmark"></i> Bookmark';
                showNotification('Bookmark removed');
            } else {
                bookmarkBtn.classList.add('bookmarked');
                bookmarkBtn.innerHTML = '<i class="fas fa-bookmark"></i> Bookmarked';
                showNotification('Page bookmarked');
            }
        });
    }

    // Share button
    const shareBtn = document.querySelector('.share-btn');
    if (shareBtn) {
        shareBtn.addEventListener('click', async () => {
            const url = window.location.href;
            const title = document.title;

            if (navigator.share) {
                try {
                    await navigator.share({
                        title: title,
                        url: url
                    });
                } catch (err) {
                    if (err.name !== 'AbortError') {
                        fallbackShare(url);
                    }
                }
            } else {
                fallbackShare(url);
            }
        });
    }
}

// Fallback share functionality
function fallbackShare(url) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link copied to clipboard');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = url;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showNotification('Link copied to clipboard');
        } catch (err) {
            showNotification('Failed to copy link');
        }
        document.body.removeChild(textArea);
    }
}

// Show notification
function showNotification(message) {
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
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--emerald-700);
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
    const sections = document.querySelectorAll('.terms-section-item');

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
        
        .bookmarked {
            background: var(--emerald-700) !important;
            color: white !important;
            border-color: var(--emerald-700) !important;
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

        if (currentPath.includes('terms.html') && linkPath.includes('terms.html')) {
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