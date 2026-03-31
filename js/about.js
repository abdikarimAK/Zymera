// Clean About Page JavaScript - Complete Version with New Hamburger Menu
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initUniversalMobileMenu();
    initStatsAnimation();
    initHeaderEffects();
    initSmoothScroll();
    initNewsletterForm();
    initScrollAnimations();
    initOfficeSlider();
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
    // window.location.href = 'Login-Register.html';
}

// ==================== UNIVERSAL MOBILE MENU ====================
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

// ==================== STATS ANIMATION ====================
function initStatsAnimation() {
    const statsSection = document.querySelector('.achievements');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    if (!statsSection || !statNumbers.length) return;

    function animateStats() {
        if (isInViewport(statsSection) && !animated) {
            statNumbers.forEach(statNumber => {
                const target = parseFloat(statNumber.textContent.replace(/[^\d.-]/g, ''));
                const suffix = statNumber.textContent.replace(/[\d.-]/g, '');
                const duration = 2000;
                const startTime = Date.now();

                function updateCounter() {
                    const currentTime = Date.now();
                    const elapsedTime = currentTime - startTime;

                    if (elapsedTime < duration) {
                        const progress = elapsedTime / duration;
                        const currentValue = Math.round(progress * target);
                        statNumber.textContent = currentValue + suffix;
                        requestAnimationFrame(updateCounter);
                    } else {
                        statNumber.textContent = target + suffix;
                    }
                }

                updateCounter();
            });

            animated = true;
        }
    }

    window.addEventListener('scroll', animateStats);
    animateStats();
}

// ==================== HEADER EFFECTS ====================
function initHeaderEffects() {
    const header = document.querySelector('.header');

    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// ==================== SMOOTH SCROLL ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==================== NEWSLETTER FORM ====================
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();

            if (validateEmail(email)) {
                emailInput.value = '';
                alert('Thank you for subscribing to our newsletter!');
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    if (animatedElements.length) {
        function checkElementsInViewport() {
            animatedElements.forEach(element => {
                if (isInViewport(element) && !element.classList.contains('animated')) {
                    element.classList.add('animated');
                }
            });
        }

        window.addEventListener('scroll', checkElementsInViewport);
        checkElementsInViewport();
    }
}

// ==================== OFFICE SLIDER ====================
function initOfficeSlider() {
    const backgrounds = document.querySelectorAll('.office-bg');
    const cards = document.querySelectorAll('.office-card');
    const dots = document.querySelectorAll('.slider-dots .dot');

    if (!cards.length || !dots.length) return;

    let currentSlide = 0;
    const totalSlides = Math.min(cards.length, dots.length);
    let isAnimating = false;
    let autoPlayInterval = null;
    const SLIDE_DURATION = 5000;
    let isMobile = window.innerWidth <= 768;

    // Update dots
    function updateDots(slideIndex) {
        dots.forEach((dot, index) => {
            dot.classList.remove('active');
        });

        if (dots[slideIndex]) {
            dots[slideIndex].classList.add('active');
        }
    }

    // Show slide
    function showSlide(index, direction = 'right', userTriggered = false) {
        if (isAnimating || index === currentSlide || index < 0 || index >= totalSlides) {
            return;
        }

        isAnimating = true;
        const oldCard = cards[currentSlide];
        const newCard = cards[index];
        const previousSlide = currentSlide;

        // Update currentSlide and dots immediately
        currentSlide = index;
        updateDots(currentSlide);

        // Handle desktop background transitions
        if (!isMobile && backgrounds.length > 0) {
            const oldBackground = backgrounds[previousSlide];
            const newBackground = backgrounds[index];

            if (oldBackground) {
                oldBackground.classList.remove('active');
            }

            setTimeout(() => {
                if (newBackground) {
                    newBackground.classList.add('active');
                }
            }, 100);
        }

        // Handle card transitions
        if (oldCard) {
            oldCard.classList.remove('active');
            if (!isMobile) {
                // Desktop animation
                if (direction === 'right') {
                    oldCard.style.transform = 'translateY(-50%) translateX(-100px)';
                } else {
                    oldCard.style.transform = 'translateY(-50%) translateX(100px)';
                }
                oldCard.style.opacity = '0';
            } else {
                // Mobile: just fade out
                oldCard.style.opacity = '0';
            }
        }

        if (newCard) {
            newCard.classList.remove('active');

            if (!isMobile) {
                // Desktop animation
                if (direction === 'right') {
                    newCard.style.transform = 'translateY(-50%) translateX(100px)';
                } else {
                    newCard.style.transform = 'translateY(-50%) translateX(-100px)';
                }
                newCard.style.opacity = '0';

                setTimeout(() => {
                    newCard.classList.add('active');
                    newCard.style.transform = 'translateY(-50%) translateX(0)';
                    newCard.style.opacity = '1';

                    const infoItems = newCard.querySelectorAll('.info-item');
                    infoItems.forEach((item, itemIndex) => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';

                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 100 + (itemIndex * 50));
                    });
                }, 200);
            } else {
                // Mobile: simple fade in
                setTimeout(() => {
                    newCard.classList.add('active');
                    newCard.style.opacity = '1';
                    newCard.style.transform = 'none';
                }, 300);
            }
        }

        setTimeout(() => {
            isAnimating = false;
            if (userTriggered) {
                resetAutoPlay();
            }
        }, 600);
    }

    // Auto play functions
    function nextSlideSequential() {
        const next = (currentSlide + 1) % totalSlides;
        showSlide(next, 'right', false);
    }

    function startAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }

        autoPlayInterval = setInterval(() => {
            if (!isAnimating) {
                nextSlideSequential();
            }
        }, SLIDE_DURATION);
    }

    function pauseAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    }

    function resetAutoPlay() {
        pauseAutoPlay();
        setTimeout(() => {
            startAutoPlay();
        }, 1000);
    }

    // Initialize slider
    function initializeSlider() {
        // Initialize backgrounds (desktop only)
        if (!isMobile && backgrounds.length > 0) {
            backgrounds.forEach((bg, index) => {
                if (index === currentSlide) {
                    bg.classList.add('active');
                } else {
                    bg.classList.remove('active');
                }
            });
        }

        // Initialize cards
        cards.forEach((card, index) => {
            if (index === currentSlide) {
                card.classList.add('active');
                card.style.opacity = '1';
                if (!isMobile) {
                    card.style.transform = 'translateY(-50%) translateX(0)';
                } else {
                    card.style.transform = 'none';
                }
            } else {
                card.classList.remove('active');
                card.style.opacity = '0';
                if (!isMobile) {
                    card.style.transform = 'translateY(-50%) translateX(100px)';
                } else {
                    card.style.transform = 'none';
                }
            }
        });

        updateDots(currentSlide);
    }

    // Event listeners
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function(e) {
            e.preventDefault();
            if (!isAnimating && index !== currentSlide && index < totalSlides) {
                const direction = index > currentSlide ? 'right' : 'left';
                showSlide(index, direction, true);
            }
        });
    });

    // Hover controls (desktop only)
    const sliderContainer = document.querySelector('.office-slider-wrapper');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            if (!isMobile) {
                pauseAutoPlay();
            }
        });

        sliderContainer.addEventListener('mouseleave', () => {
            if (!isMobile && !autoPlayInterval) {
                startAutoPlay();
            }
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && !isAnimating) {
            const prev = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(prev, 'left', true);
        } else if (e.key === 'ArrowRight' && !isAnimating) {
            const next = (currentSlide + 1) % totalSlides;
            showSlide(next, 'right', true);
        }
    });

    // Touch/Swipe support
    let startX = 0;
    let endX = 0;
    let startY = 0;
    let endY = 0;

    if (sliderContainer) {
        sliderContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });

        sliderContainer.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;

            const diffX = startX - endX;
            const diffY = startY - endY;

            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0 && !isAnimating) {
                    const next = (currentSlide + 1) % totalSlides;
                    showSlide(next, 'right', true);
                } else if (diffX < 0 && !isAnimating) {
                    const prev = (currentSlide - 1 + totalSlides) % totalSlides;
                    showSlide(prev, 'left', true);
                }
            }
        }, { passive: true });
    }

    // Window resize handler
    function checkMobile() {
        const wasMobile = isMobile;
        isMobile = window.innerWidth <= 768;

        if (wasMobile !== isMobile) {
            setTimeout(() => {
                initializeSlider();
            }, 100);
        }
    }

    window.addEventListener('resize', checkMobile);

    // Parallax effect (desktop only)
    if (sliderContainer && window.innerWidth > 768) {
        sliderContainer.addEventListener('mousemove', function(e) {
            const rect = sliderContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const percentX = (x - centerX) / centerX;
            const percentY = (y - centerY) / centerY;

            const activeBackground = document.querySelector('.office-bg.active');
            if (activeBackground) {
                const moveX = percentX * 10;
                const moveY = percentY * 10;
                activeBackground.style.transform = `scale(1.05) translate(${moveX}px, ${moveY}px)`;
            }
        });

        sliderContainer.addEventListener('mouseleave', function() {
            const activeBackground = document.querySelector('.office-bg.active');
            if (activeBackground) {
                activeBackground.style.transform = 'scale(1)';
            }
        });
    }

    // Start slider
    currentSlide = 0;
    initializeSlider();
    startAutoPlay();
}

// ==================== UTILITY FUNCTIONS ====================
function isInViewport(element) {
    if (!element) return false;
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}