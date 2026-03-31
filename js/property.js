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

document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu first
    initUniversalMobileMenu();

    // Initialize footer functionality
    initFooterAnimations();
    initNewsletterForm();

    // Extended Property Data - 25+ properties for proper pagination
    const properties = [
        {
            id: 1,
            title: 'Cozy Cottage In Napa Valley',
            address: '8502 Preston Rd. Inglewood, Maine 98380',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1350&q=80',
            smallImages: [
                'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
                'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
                'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
            ],
            sqft: 1350,
            beds: 3,
            baths: 2,
            price: '$850',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 2,
            title: 'La Terra di Tranquillità',
            address: '6872 Becker Branch Suite 508, USA',
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1350&q=80',
            sqft: 1350,
            beds: 3,
            baths: 2,
            price: '$957',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 3,
            title: 'Palestinian Heritage Villa',
            address: 'Al-Manara Square 00970, Palestine',
            image: '../image/7.png',
            sqft: 1350,
            beds: 3,
            baths: 2,
            price: '$950',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 4,
            title: 'Arched Serenity Villa',
            address: '742 Evergreen Terrace, Apt 12B, Springfield',
            image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1350&q=80',
            sqft: 1350,
            beds: 3,
            baths: 2,
            price: '$857',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 5,
            title: 'The White Arch Sanctuary',
            address: '5781 Horizon Ridge, Hillside Estates',
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1350&q=80',
            sqft: 1350,
            beds: 3,
            baths: 2,
            price: '$850',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 6,
            title: 'Casa da Nobreza',
            address: '4567 Meadow Lane, Greenwood',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1350&q=80',
            sqft: 1350,
            beds: 3,
            baths: 2,
            price: '$950',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 7,
            title: 'Mo farah, ABDI HOUSE',
            address: '4567 Meadow Lane, Greenwood',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1350&q=80',
            sqft: 1350,
            beds: 3,
            baths: 2,
            price: '$450',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        // New properties added for pagination
        {
            id: 8,
            title: 'Modern Downtown Loft',
            address: '123 Urban Street, Downtown District',
            image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 900,
            beds: 2,
            baths: 1,
            price: '$1,200',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 9,
            title: 'Luxury Penthouse Suite',
            address: '456 Skyline Avenue, Metropolitan Heights',
            image: 'https://images.unsplash.com/photo-1565623833408-d77e39b88af6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 2500,
            beds: 4,
            baths: 3,
            price: '$1,550',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 10,
            title: 'Suburban Family Home',
            address: '789 Maple Drive, Pleasantville Suburbs',
            image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 1800,
            beds: 4,
            baths: 2,
            price: '$1,400',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 11,
            title: 'Beachfront Paradise',
            address: '321 Ocean View Boulevard, Coastal Bay',
            image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 2200,
            beds: 3,
            baths: 3,
            price: '$2,200',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 12,
            title: 'Historic Brownstone',
            address: '654 Heritage Lane, Old Town Quarter',
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 1600,
            beds: 3,
            baths: 2,
            price: '$875',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 13,
            title: 'Mountain Cabin Retreat',
            address: '987 Pine Ridge Trail, Alpine Valley',
            image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 1100,
            beds: 2,
            baths: 1,
            price: '$750',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 14,
            title: 'Contemporary Glass House',
            address: '147 Crystal Clear Avenue, Modern Hills',
            image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 3000,
            beds: 5,
            baths: 4,
            price: '$1,750',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 15,
            title: 'Garden Apartment Complex',
            address: '258 Flower Street, Botanical Gardens',
            image: 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 800,
            beds: 1,
            baths: 1,
            price: '$650',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 16,
            title: 'Riverside Townhouse',
            address: '369 Water Mill Road, Riverside Commons',
            image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 1450,
            beds: 3,
            baths: 2,
            price: '$1,100',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 17,
            title: 'Executive Business Suite',
            address: '741 Corporate Plaza, Financial District',
            image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 1200,
            beds: 2,
            baths: 2,
            price: '$1,800',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 18,
            title: 'Victorian Manor Estate',
            address: '852 Grandeur Boulevard, Heritage Hills',
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 4500,
            beds: 6,
            baths: 5,
            price: '$2,850',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 19,
            title: 'Studio Artist Loft',
            address: '963 Creative Arts Way, Bohemian Quarter',
            image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 600,
            beds: 1,
            baths: 1,
            price: '$550',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 20,
            title: 'Lakefront Log Cabin',
            address: '159 Serenity Lake Drive, Wilderness Area',
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 1300,
            beds: 2,
            baths: 2,
            price: '$950',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 21,
            title: 'Urban High-Rise Condo',
            address: '357 Tower Heights, City Center',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 1000,
            beds: 2,
            baths: 1,
            price: '$1,350',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 22,
            title: 'Country Farmhouse',
            address: '468 Rural Route 5, Countryside Acres',
            image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 2000,
            beds: 4,
            baths: 3,
            price: '$785',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 23,
            title: 'Mediterranean Villa',
            address: '579 Olive Grove Circle, Tuscan Hills',
            image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 2800,
            beds: 4,
            baths: 3,
            price: '$1,650',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 24,
            title: 'Industrial Warehouse Loft',
            address: '680 Factory District, converted Industrial Zone',
            image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 1800,
            beds: 3,
            baths: 2,
            price: '$1,250',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 25,
            title: 'Luxury Golf Course Estate',
            address: '791 Fairway Drive, Prestigious Golf Community',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 3500,
            beds: 5,
            baths: 4,
            price: '$2,450',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 26,
            title: 'Minimalist Zen House',
            address: '802 Peaceful Path, Tranquil Gardens',
            image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 1400,
            beds: 3,
            baths: 2,
            price: '$1,050',
            isForRent: true,
            link: 'propertyDetail.html'
        },
        {
            id: 27,
            title: 'Rooftop Terrace Apartment',
            address: '913 Skyview Terrace, Elevated Living',
            image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
            sqft: 1100,
            beds: 2,
            baths: 1,
            price: '$1,450',
            isForRent: true,
            link: 'propertyDetail.html'
        }
    ];

    // Pagination settings
    const PROPERTIES_PER_PAGE = 9;
    let currentPage = 1;
    let filteredProperties = [...properties];

    // Initialize the page
    renderPropertyGrid(currentPage);
    updatePaginationControls();
    setupEventListeners();

    /**
     * Renders the property grid for a specific page
     * @param {number} page - Page number to render
     */
    function renderPropertyGrid(page) {
        const propertyGrid = document.getElementById('property-grid');
        if (!propertyGrid) return;

        const startIndex = (page - 1) * PROPERTIES_PER_PAGE;
        const endIndex = startIndex + PROPERTIES_PER_PAGE;
        const pageProperties = filteredProperties.slice(startIndex, endIndex);

        propertyGrid.innerHTML = '';

        pageProperties.forEach(property => {
            propertyGrid.appendChild(createPropertyCard(property));
        });

        // Scroll to top of property grid
        propertyGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /**
     * Creates a property card element
     * @param {Object} property - Property object
     * @returns {HTMLElement} - Property card element
     */
    function createPropertyCard(property) {
        const card = document.createElement('div');
        card.className = 'property-card';

        // All properties link to propertyDetail.html
        const propertyLink = 'propertyDetail.html';

        // Create the label text
        const labelText = property.isForRent ? 'For Rent' : 'For Sale';

        // Create the button text
        const buttonText = property.isForRent ? 'Rent Now' : 'Buy Now';

        // Create the price display
        const priceDisplay = property.isForRent
            ? `<span class="price-period">/month</span>`
            : '';

        card.innerHTML = `
            <div class="property-card-image">
                <img src="${property.image}" alt="${property.title}">
                <div class="property-label">${labelText}</div>
            </div>
            <div class="property-card-content">
                <h3 class="property-title">${property.title}</h3>
                <div class="property-address">
                    <i class="fa-solid fa-location-dot"></i>
                    ${property.address}
                </div>
                <div class="property-features">
                    <div class="feature">
                        <i class="fa-solid fa-vector-square"></i>
                        <span>${property.sqft} sqft</span>
                    </div>
                    <div class="feature">
                        <i class="fa-solid fa-bed"></i>
                        <span>${property.beds} Beds</span>
                    </div>
                    <div class="feature">
                        <i class="fa-solid fa-bath"></i>
                        <span>${property.baths} Baths</span>
                    </div>
                </div>
                <div class="property-footer">
                    <div class="property-price">
                        ${property.price}${priceDisplay}
                    </div>
                    <a href="${propertyLink}" class="property-btn">${buttonText}</a>
                </div>
            </div>
        `;

        return card;
    }

    /**
     * Updates pagination controls based on current state
     */
    function updatePaginationControls() {
        const totalPages = Math.ceil(filteredProperties.length / PROPERTIES_PER_PAGE);
        const paginationContainer = document.querySelector('.pagination-controls');

        if (!paginationContainer) return;

        // Clear existing pagination
        paginationContainer.innerHTML = '';

        // Previous button
        const prevBtn = document.createElement('a');
        prevBtn.href = '#';
        prevBtn.className = `arrow-btn prev ${currentPage === 1 ? 'disabled' : ''}`;
        prevBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"></path></svg>';
        paginationContainer.appendChild(prevBtn);

        // Always show first few pages in sequence
        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement('a');
            pageBtn.href = '#';
            pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.setAttribute('data-page', i);
            paginationContainer.appendChild(pageBtn);
        }

        // Next button
        const nextBtn = document.createElement('a');
        nextBtn.href = '#';
        nextBtn.className = `arrow-btn next ${currentPage === totalPages ? 'disabled' : ''}`;
        nextBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"></path></svg>';
        paginationContainer.appendChild(nextBtn);

        // Event listeners are handled by event delegation, no need to re-attach
    }

    /**
     * Sets up event listeners for pagination
     */
    function setupPaginationEventListeners() {
        const paginationContainer = document.querySelector('.pagination-controls');
        if (!paginationContainer) return;

        // Use event delegation to handle all pagination clicks
        paginationContainer.addEventListener('click', function(e) {
            e.preventDefault();

            if (e.target.classList.contains('page-btn')) {
                // Page number clicked
                const page = parseInt(e.target.getAttribute('data-page'));
                if (page && page !== currentPage) {
                    currentPage = page;
                    renderPropertyGrid(currentPage);
                    updatePaginationControls();
                }
            } else if (e.target.closest('.arrow-btn.next')) {
                // Next button clicked
                const totalPages = Math.ceil(filteredProperties.length / PROPERTIES_PER_PAGE);
                if (currentPage < totalPages) {
                    currentPage++;
                    renderPropertyGrid(currentPage);
                    updatePaginationControls();
                }
            } else if (e.target.closest('.arrow-btn.prev')) {
                // Previous button clicked
                if (currentPage > 1) {
                    currentPage--;
                    renderPropertyGrid(currentPage);
                    updatePaginationControls();
                }
            }
        });
    }

    /**
     * Sets up event listeners for the page
     */
    function setupEventListeners() {
        // Search Button Only
        const searchButton = document.querySelector('.btn-search');
        if (searchButton) {
            searchButton.addEventListener('click', () => {
                const searchInput = document.querySelector('.search-input input');
                if (searchInput) {
                    handleSearch({ target: searchInput });
                }
            });
        }

        // Setup pagination event listeners (one time only)
        setupPaginationEventListeners();
    }

    /**
     * Handles search input
     * @param {Event} e - Input event
     */
    function handleSearch(e) {
        const searchTerm = e.target.value.toLowerCase();

        // Filter properties based on search term
        filteredProperties = properties.filter(property => {
            return (
                property.title.toLowerCase().includes(searchTerm) ||
                property.address.toLowerCase().includes(searchTerm)
            );
        });

        // Reset to first page after search
        currentPage = 1;

        // Render filtered properties
        renderPropertyGrid(currentPage);
        updatePaginationControls();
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