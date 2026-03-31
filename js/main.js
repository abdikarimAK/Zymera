// Mobile Login Button Handler - NEW ADDITION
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
    // window.location.href = './html/Login-Register.html';
}

// Add the existing main.js content here...
document.addEventListener('DOMContentLoaded', function() {
    // ========== PRELOADER ============= //
    initPreloader();

    // ========== HEADER ACTIVE STARTS ============= //
    initStickyHeader();

    // ========== SIDEBAR/SEARCH AREA ============= //
    initSearchFunctionality();

    // ========== PAGE PROGRESS STARTS ============= //
    initProgressIndicator();

    // ========== VIDEO POPUP STARTS ============= //
    initVideoPopup();

    // ========== COUNTER UP ============= //
    initCounterAnimation();

    // ========== TESTIMONIAL SLIDER ============= //
    initTestimonialSlider();

    // ========== UPDATED MOBILE MENU ============= //
    initUniversalMobileMenu();

    // ========== PROPERTY LIKE BUTTON ============= //
    initLikeButtons();

    // ========== TABS FUNCTIONALITY ============= //
    initTabs();

    // ========== SCROLL ANIMATIONS ============= //
    initScrollAnimations();

    // ========== ABOUT SECTION ANIMATIONS ============= //
    initAboutSectionAnimations();

    // ========== ENHANCED HERO SECTION ANIMATIONS ============= //
    initHeroSectionAnimations();

    // ========== PROPERTY CARD ANIMATIONS ============= //
    initPropertyCardAnimations();

    // ========== BLOG CARD ANIMATIONS ============= //
    initBlogCardAnimations();

    // ========== FOOTER ANIMATIONS ============= //
    initFooterAnimations();

    // ========== PROPERTY CAROUSEL ============= //
    initPropertyCarousel();
});

// Rest of the existing functions remain the same...
// (All your existing functions from initPreloader to initFooterAnimations)
// ==================== INITIALIZATION FUNCTIONS ====================

function initPreloader() {
    setTimeout(function() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            preloader.style.transition = 'opacity 0.8s ease';
            setTimeout(() => {
                preloader.style.display = 'none';
                // Animate main content after preloader disappears
                animatePageEntrance();
            }, 800);
        }
    }, 1000);
}

function animatePageEntrance() {
    // Animate the hero section with a staggered effect
    const heroElements = document.querySelectorAll('.hero-left > div, .hero-right, .stats-row');
    heroElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 200 * index);
    });
}

function initStickyHeader() {
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function() {
            const scroll = window.scrollY;
            const headerArea = document.querySelector('.header-area');

            if (scroll < 1) {
                headerArea.classList.remove('sticky');
            } else {
                headerArea.classList.add('sticky');
            }
        });
    }
}

function initSearchFunctionality() {
    const searchBtn = document.querySelector('.header-search-btn');
    const searchClose = document.querySelector('.tx-search-close');
    const searchForm = document.querySelector('.header-search-form-wrapper');
    const bodyOverlay = document.querySelector('.body-overlay');

    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            searchForm.classList.add('open');
            const searchInput = searchForm.querySelector('input[type="search"]');
            if (searchInput) searchInput.focus();
            if (bodyOverlay) bodyOverlay.classList.add('active');
        });
    }

    if (searchClose) {
        searchClose.addEventListener('click', function(e) {
            e.preventDefault();
            searchForm.classList.remove('open');
            document.body.classList.remove('active');
            if (bodyOverlay) bodyOverlay.classList.remove('active');
        });
    }
}

function initProgressIndicator() {
    const progressWrap = document.querySelector('.progress-wrap');
    const progressPath = document.querySelector('.progress-wrap path');

    if (progressPath) {
        const pathLength = progressPath.getTotalLength();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
        progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';

        const updateProgress = function() {
            const scroll = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const progress = pathLength - (scroll * pathLength) / height;
            progressPath.style.strokeDashoffset = progress;
        };

        updateProgress();
        window.addEventListener('scroll', updateProgress);

        const offset = 50;

        window.addEventListener('scroll', function() {
            if (this.scrollY > offset) {
                progressWrap.classList.add('active-progress');
            } else {
                progressWrap.classList.remove('active-progress');
            }
        });

        progressWrap.addEventListener('click', function(event) {
            event.preventDefault();
            scrollToTop(550);
            return false;
        });
    }
}

function scrollToTop(duration) {
    const start = window.scrollY;
    const startTime = 'now' in window.performance ? performance.now() : new Date().getTime();

    function scrollStep() {
        const currentTime = 'now' in window.performance ? performance.now() : new Date().getTime();
        const elapsed = currentTime - startTime;

        window.scrollTo(0, easeInOutQuad(elapsed, start, -start, duration));

        if (elapsed < duration) {
            requestAnimationFrame(scrollStep);
        }
    }

    function easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(scrollStep);
}

function initVideoPopup() {
    const videoPopups = document.querySelectorAll('.popup-youtube, .play-video');
    if (videoPopups.length > 0) {
        videoPopups.forEach(popup => {
            popup.addEventListener('click', function(e) {
                e.preventDefault();
                const videoUrl = this.getAttribute('href') || 'https://www.youtube.com/embed/dQw4w9WgXcQ';
                const modalId = 'video-popup-modal';

                let modal = document.getElementById(modalId);
                if (!modal) {
                    modal = document.createElement('div');
                    modal.id = modalId;
                    modal.classList.add('video-popup-modal');
                    modal.innerHTML = `
                        <div class="modal-content">
                            <span class="close-video">&times;</span>
                            <div class="video-container">
                                <iframe width="100%" height="100%" src="" frameborder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowfullscreen></iframe>
                            </div>
                        </div>
                    `;
                    document.body.appendChild(modal);

                    const closeBtn = modal.querySelector('.close-video');
                    closeBtn.addEventListener('click', function() {
                        closeVideoModal(modal);
                    });

                    window.addEventListener('click', function(event) {
                        if (event.target === modal) {
                            closeVideoModal(modal);
                        }
                    });

                    if (!document.getElementById('video-popup-styles')) {
                        const style = document.createElement('style');
                        style.id = 'video-popup-styles';
                        style.textContent = `
                            .video-popup-modal {
                                display: none;
                                position: fixed;
                                z-index: 9999;
                                left: 0;
                                top: 0;
                                width: 100%;
                                height: 100%;
                                background-color: rgba(0,0,0,0.8);
                                align-items: center;
                                justify-content: center;
                                opacity: 0;
                                transition: opacity 0.3s ease;
                            }
                            .video-popup-modal.visible {
                                opacity: 1;
                            }
                            .video-popup-modal .modal-content {
                                position: relative;
                                width: 90%;
                                max-width: 900px;
                                max-height: 90vh;
                                transform: scale(0.8);
                                transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                            }
                            .video-popup-modal.visible .modal-content {
                                transform: scale(1);
                            }
                            .video-popup-modal .close-video {
                                position: absolute;
                                top: -40px;
                                right: 0;
                                color: white;
                                font-size: 30px;
                                font-weight: bold;
                                cursor: pointer;
                                transition: transform 0.3s ease;
                            }
                            .video-popup-modal .close-video:hover {
                                transform: rotate(90deg);
                            }
                            .video-popup-modal .video-container {
                                position: relative;
                                padding-bottom: 56.25%;
                                height: 0;
                                overflow: hidden;
                                border-radius: 8px;
                                box-shadow: 0 15px 30px rgba(0,0,0,0.3);
                            }
                            .video-popup-modal .video-container iframe {
                                position: absolute;
                                top: 0;
                                left: 0;
                                width: 100%;
                                height: 100%;
                                border-radius: 8px;
                            }
                        `;
                        document.head.appendChild(style);
                    }
                }

                const iframe = modal.querySelector('iframe');
                iframe.src = videoUrl.includes('youtube.com') ? videoUrl : 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';

                modal.style.display = 'flex';
                setTimeout(() => {
                    modal.classList.add('visible');
                }, 10);
            });
        });
    }
}

function closeVideoModal(modal) {
    modal.classList.remove('visible');
    setTimeout(() => {
        modal.style.display = 'none';
        const iframe = modal.querySelector('iframe');
        iframe.src = '';
    }, 300);
}

function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter');
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseFloat(counter.textContent);
                    const isDecimal = counter.textContent.includes('.');
                    let count = 0;
                    const duration = 2000;
                    const frameDuration = 1000/60;
                    const totalFrames = Math.ceil(duration / frameDuration);

                    const easeOutQuad = t => t * (2 - t);

                    let frame = 0;
                    const countUp = () => {
                        frame++;
                        const progress = easeOutQuad(frame / totalFrames);
                        const currentCount = target * progress;

                        if (isDecimal) {
                            counter.textContent = currentCount.toFixed(1);
                        } else {
                            counter.textContent = Math.floor(currentCount);
                        }

                        if (frame < totalFrames) {
                            requestAnimationFrame(countUp);
                        } else {
                            counter.textContent = target.toString();
                        }
                    };

                    requestAnimationFrame(countUp);
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }
}

function initTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    let currentIndex = 0;
    let isAnimating = false;

    function updateActiveDot(index) {
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        dots[index].classList.add('active');
    }

    function showSlide(index) {
        if (isAnimating) return;
        isAnimating = true;

        slides.forEach(slide => {
            slide.style.opacity = '0';
            slide.style.transform = 'translateX(30px)';
            setTimeout(() => {
                slide.style.display = 'none';
                slide.classList.remove('active');
            }, 300);
        });

        setTimeout(() => {
            slides[index].style.display = 'block';
            setTimeout(() => {
                slides[index].style.opacity = '1';
                slides[index].style.transform = 'translateX(0)';
                slides[index].classList.add('active');
                updateActiveDot(index);
                setTimeout(() => {
                    isAnimating = false;
                }, 300);
            }, 50);
        }, 300);
    }

    function nextSlide() {
        currentIndex++;
        if (currentIndex >= slides.length) {
            currentIndex = 0;
        }
        showSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = slides.length - 1;
        }
        showSlide(currentIndex);
    }

    if (nextArrow) {
        nextArrow.addEventListener('click', () => {
            if (!isAnimating) nextSlide();
        });
    }

    if (prevArrow) {
        prevArrow.addEventListener('click', () => {
            if (!isAnimating) prevSlide();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            if (!isAnimating && currentIndex !== index) {
                currentIndex = index;
                showSlide(currentIndex);
            }
        });
    });

    let autoplayInterval = setInterval(() => {
        if (!isAnimating) nextSlide();
    }, 6000);

    const sliderContainer = document.querySelector('.testimonial-slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(autoplayInterval);
        });

        sliderContainer.addEventListener('mouseleave', () => {
            autoplayInterval = setInterval(() => {
                if (!isAnimating) nextSlide();
            }, 6000);
        });
    }

    slides.forEach((slide, index) => {
        if (index !== 0) {
            slide.style.display = 'none';
            slide.style.opacity = '0';
            slide.style.transform = 'translateX(30px)';
        } else {
            slide.classList.add('active');
        }
        slide.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    });

    slides[0].style.opacity = '1';
    slides[0].style.transform = 'translateX(0)';
    updateActiveDot(0);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            if (!isAnimating) nextSlide();
        } else if (e.key === 'ArrowLeft') {
            if (!isAnimating) prevSlide();
        }
    });
}

// ========== UPDATED MOBILE MENU FUNCTION ============= //
function initUniversalMobileMenu() {
    const mobileMenuIcon = document.querySelector('.mobile-nav-icon');
    const mobileSidebar = document.querySelector('.mobile-sidebar');
    const menuClose = document.querySelector('.menu-close');
    const body = document.body;

    if (!mobileMenuIcon || !mobileSidebar || !menuClose) {
        console.log('Mobile menu elements not found');
        return;
    }

    mobileMenuIcon.addEventListener('click', function(e) {
        e.preventDefault();
        openMobileMenu();
    });

    menuClose.addEventListener('click', function(e) {
        e.preventDefault();
        closeMobileMenu();
    });

    const navLinks = document.querySelectorAll('.mobile-nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            closeMobileMenu();
        });
    });

    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('mobile-overlay')) {
            closeMobileMenu();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileSidebar.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    function openMobileMenu() {
        mobileSidebar.classList.add('active');
        body.classList.add('menu-open');
        body.style.overflow = 'hidden';

        let overlay = document.querySelector('.mobile-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.classList.add('mobile-overlay');
            body.appendChild(overlay);
        }

        requestAnimationFrame(() => {
            overlay.classList.add('active');
        });

        overlay.addEventListener('click', closeMobileMenu);
    }

    function closeMobileMenu() {
        const overlay = document.querySelector('.mobile-overlay');

        mobileSidebar.classList.remove('active');
        body.classList.remove('menu-open');
        body.style.overflow = '';

        if (overlay) {
            overlay.classList.remove('active');
            setTimeout(() => {
                if (overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
            }, 300);
        }
    }

    setActiveNavItem();

    window.addEventListener('resize', function() {
        if (mobileSidebar.classList.contains('active') && window.innerWidth > 992) {
            closeMobileMenu();
        }
    });
}

function setActiveNavItem() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.mobile-nav-list a');

    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkPath = link.getAttribute('href');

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

function initLikeButtons() {
    // Use event delegation to handle like buttons including dynamically created ones
    document.addEventListener('click', function(e) {
        if (e.target.closest('.like-btn')) {
            e.preventDefault();
            const button = e.target.closest('.like-btn');

            button.classList.toggle('active');

            if (button.querySelector('i.fa-regular.fa-heart')) {
                button.innerHTML = '<i class="fa-solid fa-heart"></i>';
                button.style.color = '#f44336';
                createHeartAnimation(button);
            } else if (button.querySelector('i.fa-solid.fa-heart')) {
                button.innerHTML = '<i class="fa-regular fa-heart"></i>';
                button.style.color = '';
            }
        }
    });
}

function createHeartAnimation(button) {
    for (let i = 0; i < 6; i++) {
        const heart = document.createElement('i');
        heart.classList.add('fa-solid', 'fa-heart', 'floating-heart');
        heart.style.position = 'absolute';
        heart.style.color = '#f44336';
        heart.style.fontSize = `${Math.random() * 10 + 10}px`;
        heart.style.opacity = '1';
        heart.style.zIndex = '999';
        heart.style.pointerEvents = 'none';

        const rect = button.getBoundingClientRect();
        heart.style.left = `${rect.left + rect.width / 2 + (Math.random() * 10 - 5)}px`;
        heart.style.top = `${rect.top + rect.height / 2 + (Math.random() * 10 - 5)}px`;

        document.body.appendChild(heart);

        const duration = Math.random() * 2000 + 1000;
        const xMove = Math.random() * 100 - 50;

        heart.animate([
            { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
            { transform: `translate(${xMove}px, -100px) scale(0.5) rotate(${Math.random() * 90 - 45}deg)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
        }).onfinish = () => {
            heart.remove();
        };
    }
}

function initTabs() {
    const tabButtons = document.querySelectorAll('.tab');

    tabButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('data-tab');
            const targetContent = document.getElementById(targetId + '-tab');

            if (targetContent) {
                document.querySelectorAll('.tab').forEach(tab => {
                    tab.classList.remove('active');
                });

                const allContents = document.querySelectorAll('.tab-content');
                allContents.forEach(content => {
                    content.style.opacity = '0';
                    setTimeout(() => {
                        content.classList.remove('active');
                    }, 300);
                });

                this.classList.add('active');

                setTimeout(() => {
                    targetContent.classList.add('active');
                    setTimeout(() => {
                        targetContent.style.opacity = '1';
                    }, 50);
                }, 300);
            }
        });
    });

    document.querySelectorAll('.tab-content').forEach(content => {
        content.style.transition = 'opacity 0.3s ease';
        if (content.classList.contains('active')) {
            content.style.opacity = '1';
        } else {
            content.style.opacity = '0';
        }
    });
}

function initScrollAnimations() {
    const animateElements = document.querySelectorAll('[data-aos]');

    if (animateElements.length > 0) {
        const animateOnScroll = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animation = element.getAttribute('data-aos');
                    const duration = element.getAttribute('data-aos-duration') || 800;
                    const delay = element.getAttribute('data-aos-delay') || 0;

                    setTimeout(() => {
                        element.style.transition = `all ${duration}ms cubic-bezier(0.215, 0.61, 0.355, 1)`;

                        switch (animation) {
                            case 'fade-up':
                                element.style.opacity = '1';
                                element.style.transform = 'translateY(0)';
                                break;
                            case 'fade-down':
                                element.style.opacity = '1';
                                element.style.transform = 'translateY(0)';
                                break;
                            case 'fade-left':
                                element.style.opacity = '1';
                                element.style.transform = 'translateX(0)';
                                break;
                            case 'fade-right':
                                element.style.opacity = '1';
                                element.style.transform = 'translateX(0)';
                                break;
                            case 'zoom-in':
                                element.style.opacity = '1';
                                element.style.transform = 'scale(1)';
                                break;
                            default:
                                element.style.opacity = '1';
                        }

                        animateOnScroll.unobserve(element);
                    }, delay);
                }
            });
        }, { threshold: 0.15 });

        animateElements.forEach(element => {
            const animation = element.getAttribute('data-aos');

            switch (animation) {
                case 'fade-up':
                    element.style.opacity = '0';
                    element.style.transform = 'translateY(30px)';
                    break;
                case 'fade-down':
                    element.style.opacity = '0';
                    element.style.transform = 'translateY(-30px)';
                    break;
                case 'fade-left':
                    element.style.opacity = '0';
                    element.style.transform = 'translateX(30px)';
                    break;
                case 'fade-right':
                    element.style.opacity = '0';
                    element.style.transform = 'translateX(-30px)';
                    break;
                case 'zoom-in':
                    element.style.opacity = '0';
                    element.style.transform = 'scale(0.9)';
                    break;
                default:
                    element.style.opacity = '0';
            }

            animateOnScroll.observe(element);
        });
    }
}

function initAboutSectionAnimations() {
    const aboutSection = document.querySelector('.about-section');
    const aboutImages = document.querySelectorAll('.about-img');
    const aboutContent = document.querySelector('.about-content');

    if(aboutSection && aboutImages.length) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                aboutImages.forEach((img, index) => {
                    img.style.opacity = '0';
                    img.style.transform = 'translateY(50px)';
                    img.style.transition = 'opacity 0.8s cubic-bezier(0.215, 0.61, 0.355, 1), transform 0.8s cubic-bezier(0.215, 0.61, 0.355, 1)';

                    setTimeout(() => {
                        img.style.opacity = '1';
                        img.style.transform = 'translateY(0)';
                    }, 300 + (index * 250));
                });

                if (aboutContent) {
                    const contentItems = [
                        aboutContent.querySelector('.content-header'),
                        aboutContent.querySelector('h2'),
                        aboutContent.querySelector('p'),
                        aboutContent.querySelector('.discover-btn')
                    ];

                    contentItems.forEach((item, index) => {
                        if (item) {
                            item.style.opacity = '0';
                            item.style.transform = 'translateX(30px)';
                            item.style.transition = 'opacity 0.8s cubic-bezier(0.215, 0.61, 0.355, 1), transform 0.8s cubic-bezier(0.215, 0.61, 0.355, 1)';

                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'translateX(0)';
                            }, 800 + (index * 200));
                        }
                    });
                }

                observer.unobserve(entries[0].target);
            }
        }, { threshold: 0.2 });

        observer.observe(aboutSection);

        aboutSection.addEventListener('mousemove', function(e) {
            if (window.innerWidth > 992) {
                const sectionRect = aboutSection.getBoundingClientRect();
                const centerX = sectionRect.width / 2;
                const centerY = sectionRect.height / 2;

                const moveX = (e.clientX - sectionRect.left - centerX) / centerX;
                const moveY = (e.clientY - sectionRect.top - centerY) / centerY;

                aboutImages.forEach((img, index) => {
                    const depthFactor = 1 - (index * 0.2);
                    const xMove = moveX * 15 * depthFactor;
                    const yMove = moveY * 15 * depthFactor;

                    img.style.transform = `translate(${xMove}px, ${yMove}px) scale(1)`;
                    img.style.transition = 'transform 0.5s cubic-bezier(0.215, 0.61, 0.355, 1)';
                });
            }
        });

        aboutSection.addEventListener('mouseleave', function() {
            aboutImages.forEach((img) => {
                img.style.transform = 'translate(0, 0) scale(1)';
            });
        });

        aboutImages.forEach(img => {
            img.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                this.style.zIndex = '10';
                this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.2)';
            });

            img.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.zIndex = '';
                this.style.boxShadow = '';
            });
        });

        const discoverBtn = aboutContent.querySelector('.discover-btn');
        if (discoverBtn) {
            discoverBtn.addEventListener('mouseenter', function() {
                this.querySelector('i').style.transform = 'translateX(8px)';
            });

            discoverBtn.addEventListener('mouseleave', function() {
                this.querySelector('i').style.transform = 'translateX(0)';
            });
        }
    }
}

function initPropertyCarousel() {
    const carousel = document.getElementById('propertyCarousel');
    const dots = document.querySelectorAll('.carousel-dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const autoProgress = document.getElementById('autoProgress');

    if (!carousel) {
        return;
    }

    const slides = carousel.querySelectorAll('.property-slide');
    let currentSlide = 0;
    let totalSlides = slides.length;
    let isAnimating = false;
    let autoPlayInterval = null;
    let progressInterval = null;
    const autoPlayDuration = 5000;

    // Check if mobile view (768px and below)
    const isMobile = () => window.innerWidth <= 768;

    // Count total individual cards for mobile
    let totalCards = 0;
    slides.forEach(slide => {
        totalCards += slide.querySelectorAll('.property-card').length;
    });

    function setupCarousel() {
        if (isMobile()) {
            // Mobile: Show individual cards (9 total)
            totalSlides = totalCards;
            carousel.style.width = `${totalCards * 100}%`;

            // Create individual slides for each card
            const allCards = [];
            slides.forEach(slide => {
                const cards = slide.querySelectorAll('.property-card');
                cards.forEach(card => allCards.push(card.cloneNode(true)));
            });

            // Clear carousel and add individual cards
            carousel.innerHTML = '';
            allCards.forEach((card, index) => {
                const newSlide = document.createElement('div');
                newSlide.classList.add('property-slide');
                newSlide.style.width = `${100 / totalCards}%`;
                newSlide.style.flexShrink = '0';
                newSlide.style.display = 'flex';
                newSlide.style.justifyContent = 'center';
                newSlide.style.padding = '0 10px';
                newSlide.appendChild(card);
                carousel.appendChild(newSlide);
            });

            // Update dots for mobile (9 dots)
            const dotsContainer = document.querySelector('.carousel-dots');
            if (dotsContainer) {
                dotsContainer.innerHTML = '';
                for (let i = 0; i < totalCards; i++) {
                    const dot = document.createElement('span');
                    dot.classList.add('carousel-dot');
                    if (i === 0) dot.classList.add('active');
                    dot.setAttribute('data-slide', i);
                    dotsContainer.appendChild(dot);
                }
            }
        } else {
            // Desktop: Show original 3 slides with 3 cards each
            totalSlides = 3;
            carousel.style.width = `${totalSlides * 100}%`;

            slides.forEach((slide, index) => {
                slide.style.width = `${100 / totalSlides}%`;
                slide.style.flexShrink = '0';
                slide.style.display = 'flex';
                slide.style.gap = '30px';
                slide.style.padding = '0 10px';
            });
        }

        carousel.style.display = 'flex';
        carousel.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    }

    function goToSlide(slideIndex) {
        if (slideIndex < 0 || slideIndex >= totalSlides || isAnimating) return;

        isAnimating = true;
        currentSlide = slideIndex;
        const translateX = -slideIndex * (100 / totalSlides);

        carousel.style.transform = `translateX(${translateX}%)`;
        updateDots();

        setTimeout(() => {
            isAnimating = false;
        }, 600);
    }

    function updateDots() {
        const currentDots = document.querySelectorAll('.carousel-dot');
        currentDots.forEach((dot, index) => {
            if (index === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        const next = (currentSlide + 1) % totalSlides;
        goToSlide(next);
    }

    function prevSlide() {
        const prev = (currentSlide - 1 + totalSlides) % totalSlides;
        goToSlide(prev);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            if (!isAnimating) {
                nextSlide();
            }
        }, autoPlayDuration);

        startProgressBar();
    }

    function startProgressBar() {
        if (!autoProgress) return;

        let progress = 0;
        const increment = 100 / (autoPlayDuration / 50);

        progressInterval = setInterval(() => {
            progress += increment;
            autoProgress.style.width = `${progress}%`;

            if (progress >= 100) {
                progress = 0;
            }
        }, 50);
    }

    function pauseAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
        if (progressInterval) {
            clearInterval(progressInterval);
            progressInterval = null;
        }
    }

    function resetAutoPlay() {
        pauseAutoPlay();
        if (autoProgress) {
            autoProgress.style.width = '0%';
        }
        setTimeout(() => {
            startAutoPlay();
        }, 1000);
    }

    // Event Listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (!isAnimating) {
                nextSlide();
                resetAutoPlay();
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (!isAnimating) {
                prevSlide();
                resetAutoPlay();
            }
        });
    }

    // Dot navigation with event delegation
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('carousel-dot')) {
            e.preventDefault();
            const index = parseInt(e.target.getAttribute('data-slide'));
            if (!isAnimating && index !== currentSlide) {
                goToSlide(index);
                resetAutoPlay();
            }
        }
    });

    const container = carousel.closest('.property-carousel-container');
    if (container) {
        container.addEventListener('mouseenter', () => {
            pauseAutoPlay();
        });

        container.addEventListener('mouseleave', () => {
            if (!autoPlayInterval) {
                startAutoPlay();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && !isAnimating) {
            prevSlide();
            resetAutoPlay();
        } else if (e.key === 'ArrowRight' && !isAnimating) {
            nextSlide();
            resetAutoPlay();
        }
    });

    let startX = 0;
    let endX = 0;

    if (container) {
        container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });

        container.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;

            if (Math.abs(diffX) > 50) {
                if (diffX > 0 && !isAnimating) {
                    nextSlide();
                    resetAutoPlay();
                } else if (diffX < 0 && !isAnimating) {
                    prevSlide();
                    resetAutoPlay();
                }
            }
        }, { passive: true });
    }

    // Handle window resize
    window.addEventListener('resize', function() {
        setupCarousel();
        currentSlide = 0;
        goToSlide(0);
        resetAutoPlay();
    });

    // Initialize
    setupCarousel();
    goToSlide(0);
    startAutoPlay();
}

function initHeroSectionAnimations() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const heroElements = entry.target.querySelectorAll('.hero-content, .hero-description, .hero-buttons, .hero-badge');
                heroElements.forEach((element, index) => {
                    element.style.opacity = '0';
                    element.style.transform = 'translateY(30px)';
                    element.style.transition = 'all 0.6s ease';

                    setTimeout(() => {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    }, index * 200);
                });

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    observer.observe(heroSection);
}

function initPropertyCardAnimations() {
    const propertyCards = document.querySelectorAll('.property-card');

    if (propertyCards.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    propertyCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

function initBlogCardAnimations() {
    const blogCards = document.querySelectorAll('.blog-card');

    if (blogCards.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    blogCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        card.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(card);
    });
}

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