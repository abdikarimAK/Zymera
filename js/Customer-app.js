// Main application logic

// App state
const state = {
  activeTab: 'villas',
  mobileMenuOpen: false,
  searchTerm: '',
  selectedVilla: null,
  bookings: [...mockBookings], // Start with a copy of the mock data
  editingBooking: null
};

// DOM elements
const customerApp = {
  mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
  sidebar: document.getElementById('sidebar'),
  navItems: document.getElementById('nav-items'),
  mainContent: document.getElementById('main-content'),
  modalContainer: document.getElementById('modal-container')
};

// Navigation items
const navItems = [
  {
    id: 'villas',
    label: 'Villas',
    icon: 'home'
  },
  {
    id: 'bookings',
    label: 'My Bookings',
    icon: 'calendar'
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: 'user'
  }
];

// Initialize the application
function init() {
  renderNavItems();
  setupEventListeners();
  renderContent();
  refreshIcons();
}

// Set up global event listeners
function setupEventListeners() {
  // Mobile menu toggle
  customerApp.mobileMenuToggle.addEventListener('click', toggleMobileMenu);

  // Close modal when clicking outside content
  customerApp.modalContainer.addEventListener('click', (e) => {
    if (e.target === customerApp.modalContainer) {
      closeModal();
    }
  });

  // Handle escape key for modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !customerApp.modalContainer.classList.contains('hidden')) {
      closeModal();
    }
  });

  // Add logout button functionality
  const logoutButton = document.querySelector('.logout-container button');
  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      window.location.href = 'Login-Register.html';
    });
  }

  // Close sidebar when clicking overlay
  const sidebarOverlay = document.getElementById('sidebar-overlay');
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeMobileMenu);
  }
}

// Toggle mobile menu
// Update only the toggleMobileMenu function to handle the sticky sidebar properly

// Toggle mobile menu
function toggleMobileMenu() {
  const sidebar = customerApp.sidebar;
  const overlay = document.getElementById('sidebar-overlay');

  state.mobileMenuOpen = !state.mobileMenuOpen;

  if (state.mobileMenuOpen) {
    // Show sidebar and overlay (slide from right to left)
    sidebar.classList.remove('translate-x-full');
    overlay.classList.remove('hidden');

    // Switch icon from menu to x
    customerApp.mobileMenuToggle.innerHTML = '<i data-lucide="x"></i>';
  } else {
    // Hide sidebar and overlay (slide from left to right)
    sidebar.classList.add('translate-x-full');
    overlay.classList.add('hidden');

    // Switch icon from x to menu
    customerApp.mobileMenuToggle.innerHTML = '<i data-lucide="menu"></i>';
  }

  refreshIcons();
}

// Close mobile menu
function closeMobileMenu() {
  if (state.mobileMenuOpen) {
    const sidebar = customerApp.sidebar;
    const overlay = document.getElementById('sidebar-overlay');

    sidebar.classList.add('translate-x-full');
    overlay.classList.add('hidden');
    customerApp.mobileMenuToggle.innerHTML = '<i data-lucide="menu"></i>';

    state.mobileMenuOpen = false;
    refreshIcons();
  }
}
// Render navigation items
function renderNavItems() {
  customerApp.navItems.innerHTML = navItems.map(item => `
    <li>
      <button 
        data-tab="${item.id}" 
        class="nav-item w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors 
        ${state.activeTab === item.id ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}"
      >
        <i data-lucide="${item.icon}" class="${state.activeTab === item.id ? 'text-blue-700' : 'text-gray-500'}"></i>
        <span class="font-medium">${item.label}</span>
      </button>
    </li>
  `).join('');

  // Add event listeners to nav items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      state.activeTab = item.dataset.tab;
      closeMobileMenu();
      renderNavItems(); // Re-render with updated active state
      renderContent();
      refreshIcons();
    });
  });
}

// Render main content based on active tab
function renderContent() {
  switch (state.activeTab) {
    case 'villas':
      renderVillaListing();
      break;
    case 'bookings':
      renderBookingsList();
      break;
    case 'profile':
      renderProfile();
      break;
  }
}

// Render villa listing
function renderVillaListing() {
  const filteredVillas = mockVillas.filter(villa =>
    villa.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
    villa.location.toLowerCase().includes(state.searchTerm.toLowerCase())
  );

  customerApp.mainContent.innerHTML = `
    <div>
      <div class="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <h1 class="text-2xl font-bold text-gray-800 mb-4 md:mb-0">
          Available Villas
        </h1>
        <div class="relative max-w-xs md:max-w-md">
          <i data-lucide="search" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          <input 
            id="search-input"
            type="text" 
            placeholder="Search villas by name or location..." 
            value="${state.searchTerm}" 
            class="pl-10 pr-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>
      
      ${filteredVillas.length === 0 ? `
        <div class="text-center py-10">
          <p class="text-gray-500">No villas match your search criteria.</p>
        </div>
      ` : `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="villas-grid">
          ${filteredVillas.map(villa => renderVillaCard(villa)).join('')}
        </div>
      `}
    </div>
  `;

  // Add event listener to search input
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', (e) => {
    state.searchTerm = e.target.value;
    renderVillaListing();
  });

  // Add event listeners to book buttons
  filteredVillas.forEach(villa => {
    const bookButton = document.getElementById(`book-villa-${villa.id}`);
    if (bookButton) {
      bookButton.addEventListener('click', () => {
        state.selectedVilla = villa;
        showBookingForm(villa);
      });
    }
  });

  refreshIcons();
}

// Render a villa card
function renderVillaCard(villa) {
  return `
    <div class="bg-white rounded-xl overflow-hidden shadow-sm border hover:shadow-md transition-shadow">
      <div class="relative h-48">
        <img src="${villa.image}" alt="${villa.name}" class="w-full h-full object-cover" />
        <div class="absolute top-3 right-3 bg-white px-2 py-1 rounded-md shadow-sm flex items-center">
          <i data-lucide="star" class="text-yellow-500 mr-1"></i>
          <span class="font-medium text-sm">${villa.rating}</span>
        </div>
      </div>
      <div class="p-4">
        <h3 class="font-semibold text-lg text-gray-800">${villa.name}</h3>
        <div class="flex items-center mt-1 text-gray-500">
          <i data-lucide="map-pin" class="mr-1"></i>
          <span class="text-sm">${villa.location}</span>
        </div>
        <div class="flex flex-wrap gap-3 mt-3">
          <div class="flex items-center text-gray-700">
            <i data-lucide="bed-double" class="mr-1"></i>
            <span class="text-sm">
              ${villa.bedrooms} ${villa.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
            </span>
          </div>
          <div class="flex items-center text-gray-700">
            <i data-lucide="bath" class="mr-1"></i>
            <span class="text-sm">
              ${villa.bathrooms} ${villa.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}
            </span>
          </div>
          <div class="flex items-center text-gray-700">
            <i data-lucide="users" class="mr-1"></i>
            <span class="text-sm">Up to ${villa.capacity} guests</span>
          </div>
        </div>
        ${villa.amenities.includes('wifi') ? `
          <div class="mt-3 flex items-center text-green-600">
            <i data-lucide="wifi" class="mr-1"></i>
            <span class="text-sm">Free WiFi</span>
          </div>
        ` : ''}
        <div class="flex items-center justify-between mt-4 pt-3 border-t">
          <div>
            <span class="font-bold text-lg">$${villa.price}</span>
            <span class="text-gray-500 text-sm"> / night</span>
          </div>
          <button 
            id="book-villa-${villa.id}"
            class="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  `;
}

// Render bookings list
function renderBookingsList() {
  customerApp.mainContent.innerHTML = `
    <div>
      <h1 class="text-2xl font-bold text-gray-800 mb-6">My Bookings</h1>
      
      ${state.bookings.length === 0 ? `
        <div class="bg-white rounded-lg shadow-sm p-8 text-center">
          <i data-lucide="calendar" class="mx-auto text-gray-400 mb-3"></i>
          <h3 class="text-xl font-medium text-gray-700 mb-2">
            No bookings yet
          </h3>
          <p class="text-gray-500 mb-4">
            Browse available villas and book your next stay!
          </p>
          <button id="find-villas-btn" class="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
            Find Villas
          </button>
        </div>
      ` : `
        <div class="space-y-4" id="bookings-list">
          ${state.bookings.map(booking => renderBookingItem(booking)).join('')}
        </div>
      `}
    </div>
  `;

  // Add event listeners to booking actions
  state.bookings.forEach(booking => {
    // Edit booking
    const editButton = document.getElementById(`edit-booking-${booking.id}`);
    if (editButton) {
      editButton.addEventListener('click', () => {
        state.editingBooking = booking;
        showBookingForm(booking.villa, booking);
      });
    }

    // Delete booking
    const deleteButton = document.getElementById(`delete-booking-${booking.id}`);
    if (deleteButton) {
      deleteButton.addEventListener('click', () => {
        const confirmDeleteButton = document.getElementById(`confirm-delete-${booking.id}`);
        const cancelDeleteButton = document.getElementById(`cancel-delete-${booking.id}`);

        if (confirmDeleteButton.classList.contains('hidden')) {
          // Show confirmation buttons
          confirmDeleteButton.classList.remove('hidden');
          cancelDeleteButton.classList.remove('hidden');
          deleteButton.classList.add('hidden');
        }
      });
    }

    // Confirm delete
    const confirmDeleteButton = document.getElementById(`confirm-delete-${booking.id}`);
    if (confirmDeleteButton) {
      confirmDeleteButton.addEventListener('click', () => {
        state.bookings = state.bookings.filter(b => b.id !== booking.id);
        renderBookingsList();
      });
    }

    // Cancel delete
    const cancelDeleteButton = document.getElementById(`cancel-delete-${booking.id}`);
    if (cancelDeleteButton) {
      cancelDeleteButton.addEventListener('click', () => {
        const deleteButton = document.getElementById(`delete-booking-${booking.id}`);

        // Hide confirmation buttons
        confirmDeleteButton.classList.add('hidden');
        cancelDeleteButton.classList.add('hidden');
        deleteButton.classList.remove('hidden');
      });
    }
  });

  // Add event listener to "Find Villas" button
  const findVillasBtn = document.getElementById('find-villas-btn');
  if (findVillasBtn) {
    findVillasBtn.addEventListener('click', () => {
      state.activeTab = 'villas';
      renderNavItems();
      renderContent();
    });
  }

  refreshIcons();
}

// Render a booking item
function renderBookingItem(booking) {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return `
    <div class="bg-white rounded-lg shadow-sm border overflow-hidden">
      <div class="md:flex">
        <div class="md:w-1/4 h-48 md:h-auto">
          <img src="${booking.villa.image}" alt="${booking.villa.name}" class="w-full h-full object-cover" />
        </div>
        <div class="p-5 md:flex-1">
          <div class="flex flex-wrap items-start justify-between">
            <div>
              <h3 class="font-semibold text-lg text-gray-800">
                ${booking.villa.name}
              </h3>
              <div class="flex items-center mt-1 text-gray-500">
                <i data-lucide="map-pin" class="mr-1"></i>
                <span class="text-sm">${booking.villa.location}</span>
              </div>
            </div>
            <div class="mt-2 md:mt-0 text-right">
              <div class="font-bold text-lg">$${booking.totalPrice}</div>
              <div class="text-gray-500 text-sm">Total</div>
            </div>
          </div>
          <div class="flex flex-wrap gap-4 mt-4">
            <div>
              <div class="text-sm text-gray-500">Check-in</div>
              <div class="flex items-center text-gray-700 mt-1">
                <i data-lucide="calendar" class="mr-1"></i>
                <span>${formatDate(booking.checkIn)}</span>
              </div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Check-out</div>
              <div class="flex items-center text-gray-700 mt-1">
                <i data-lucide="calendar" class="mr-1"></i>
                <span>${formatDate(booking.checkOut)}</span>
              </div>
            </div>
            <div>
              <div class="text-sm text-gray-500">Guests</div>
              <div class="flex items-center text-gray-700 mt-1">
                <i data-lucide="users" class="mr-1"></i>
                <span>
                  ${booking.guests} ${booking.guests === 1 ? 'guest' : 'guests'}
                </span>
              </div>
            </div>
          </div>
          <div class="flex space-x-3 mt-5 pt-4 border-t">
            <button 
              id="edit-booking-${booking.id}" 
              class="px-4 py-2 flex items-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <i data-lucide="edit" class="mr-2"></i>
              Edit
            </button>
            <button 
              id="delete-booking-${booking.id}"
              class="px-4 py-2 flex items-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <i data-lucide="trash" class="mr-2"></i>
              Cancel
            </button>
            <button 
              id="confirm-delete-${booking.id}"
              class="hidden px-4 py-2 flex items-center bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <i data-lucide="trash" class="mr-2"></i>
              Confirm Delete
            </button>
            <button 
              id="cancel-delete-${booking.id}"
              class="hidden px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Never mind
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Render profile
// Render profile
function renderProfile() {
  customerApp.mainContent.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold text-gray-800 mb-6">Profile Settings</h1>
      
      <!-- Profile Card -->
      <div class="bg-white rounded-xl shadow-sm border overflow-hidden">
        <!-- Profile Header -->
        <div class="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8">
          <div class="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
            <div class="relative">
              <img src="${customerProfile.avatar}" alt="Profile" class="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover">
              <button id="change-avatar-btn" class="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors">
                <i data-lucide="camera" class="w-4 h-4 text-gray-600"></i>
              </button>
            </div>
            <div class="text-center md:text-left">
              <h2 class="text-2xl font-bold text-white">${customerProfile.displayName}</h2>
              <p class="text-blue-100">${customerProfile.email}</p>
              <div class="flex items-center justify-center md:justify-start mt-2 text-blue-100">
                <i data-lucide="shield-check" class="w-4 h-4 mr-1"></i>
                <span class="text-sm">${customerProfile.role}</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Profile Form -->
        <div class="p-6">
          <form id="profile-form">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Display Name -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Display Name
                </label>
                <div class="relative">
                  <i data-lucide="user" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="text" 
                    id="display-name" 
                    value="${customerProfile.displayName}" 
                    class="pl-10 pr-4 py-3 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500" 
                    disabled
                  />
                </div>
              </div>
              
              <!-- Email -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div class="relative">
                  <i data-lucide="mail" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="email" 
                    id="email" 
                    value="${customerProfile.email}" 
                    class="pl-10 pr-4 py-3 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500" 
                    disabled
                  />
                </div>
              </div>
              
              <!-- Password -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div class="relative">
                  <i data-lucide="lock" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="password" 
                    id="password" 
                    value="${customerProfile.password}" 
                    class="pl-10 pr-12 py-3 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500" 
                    disabled
                  />
                  <button type="button" id="toggle-password" class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 disabled:cursor-not-allowed" disabled>
                    <i data-lucide="eye-off"></i>
                  </button>
                </div>
              </div>
              
              <!-- Role -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Account Role
                </label>
                <div class="relative">
                  <i data-lucide="shield-check" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="text" 
                    id="role" 
                    value="${customerProfile.role}" 
                    class="pl-10 pr-4 py-3 w-full border rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed" 
                    disabled
                    readonly
                  />
                </div>
              </div>
              
              <!-- Account Creation Date -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Account Created
                </label>
                <div class="relative">
                  <i data-lucide="calendar" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="date" 
                    id="creation-date" 
                    value="${customerProfile.accountCreationDate}" 
                    class="pl-10 pr-4 py-3 w-full border rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed" 
                    disabled
                    readonly
                  />
                </div>
              </div>
            </div>
            
            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t">
              <button 
                type="button" 
                id="edit-profile-btn" 
                class="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                <i data-lucide="edit" class="mr-2"></i>
                Edit Profile
              </button>
              
              <button 
                type="submit" 
                id="save-profile-btn" 
                class="hidden px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <i data-lucide="check" class="mr-2"></i>
                Save Changes
              </button>
              
              <button 
                type="button" 
                id="cancel-edit-btn" 
                class="hidden px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
              >
                <i data-lucide="x" class="mr-2"></i>
                Cancel
              </button>
              
              <button 
                type="button" 
                id="delete-account-btn" 
                class="px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center ml-auto"
              >
                <i data-lucide="trash-2" class="mr-2"></i>
                Delete Account
              </button>
            </div>
          </form>
        </div>
      </div>
      
      <!-- Account Statistics -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div class="bg-white rounded-lg shadow-sm border p-6">
          <div class="flex items-center">
            <div class="bg-blue-100 rounded-lg p-3">
              <i data-lucide="calendar-check" class="w-6 h-6 text-blue-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Total Bookings</p>
              <p class="text-2xl font-bold text-gray-900">${state.bookings.length}</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-sm border p-6">
          <div class="flex items-center">
            <div class="bg-green-100 rounded-lg p-3">
              <i data-lucide="dollar-sign" class="w-6 h-6 text-green-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Total Spent</p>
              <p class="text-2xl font-bold text-gray-900">$${state.bookings.reduce((sum, booking) => sum + booking.totalPrice, 0)}</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-sm border p-6">
          <div class="flex items-center">
            <div class="bg-purple-100 rounded-lg p-3">
              <i data-lucide="clock" class="w-6 h-6 text-purple-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Member Since</p>
              <p class="text-2xl font-bold text-gray-900">${new Date(customerProfile.accountCreationDate).getFullYear()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Add event listeners for profile functionality
  setupProfileEventListeners();
  refreshIcons();
}

// Setup profile event listeners
function setupProfileEventListeners() {
  let isEditing = false;
  let originalData = { ...customerProfile };

  // Edit Profile Button
  const editBtn = document.getElementById('edit-profile-btn');
  const saveBtn = document.getElementById('save-profile-btn');
  const cancelBtn = document.getElementById('cancel-edit-btn');
  const deleteBtn = document.getElementById('delete-account-btn');

  // Form inputs
  const displayNameInput = document.getElementById('display-name');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const togglePasswordBtn = document.getElementById('toggle-password');

  // Edit Profile
  editBtn?.addEventListener('click', () => {
    isEditing = true;
    originalData = { ...customerProfile };

    // Enable inputs
    displayNameInput.disabled = false;
    emailInput.disabled = false;
    passwordInput.disabled = false;
    passwordInput.type = 'text';
    passwordInput.value = 'newpassword123'; // Show editable password
    togglePasswordBtn.disabled = false;

    // Show/hide buttons
    editBtn.classList.add('hidden');
    saveBtn.classList.remove('hidden');
    cancelBtn.classList.remove('hidden');

    // Focus first input
    displayNameInput.focus();
  });

  // Save Changes
  saveBtn?.addEventListener('click', (e) => {
    e.preventDefault();

    // Update profile data
    customerProfile.displayName = displayNameInput.value;
    customerProfile.email = emailInput.value;
    customerProfile.password = '********'; // Hide password again

    // Disable inputs
    displayNameInput.disabled = true;
    emailInput.disabled = true;
    passwordInput.disabled = true;
    passwordInput.type = 'password';
    passwordInput.value = '********';
    togglePasswordBtn.disabled = true;

    // Show/hide buttons
    editBtn.classList.remove('hidden');
    saveBtn.classList.add('hidden');
    cancelBtn.classList.add('hidden');

    isEditing = false;

    // Show success message
    showNotification('Profile updated successfully!', 'success');
  });

  // Cancel Edit
  cancelBtn?.addEventListener('click', () => {
    // Restore original data
    displayNameInput.value = originalData.displayName;
    emailInput.value = originalData.email;
    passwordInput.value = '********';
    passwordInput.type = 'password';

    // Disable inputs
    displayNameInput.disabled = true;
    emailInput.disabled = true;
    passwordInput.disabled = true;
    togglePasswordBtn.disabled = true;

    // Show/hide buttons
    editBtn.classList.remove('hidden');
    saveBtn.classList.add('hidden');
    cancelBtn.classList.add('hidden');

    isEditing = false;
  });

  // Toggle Password Visibility
  togglePasswordBtn?.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      togglePasswordBtn.innerHTML = '<i data-lucide="eye"></i>';
    } else {
      passwordInput.type = 'password';
      togglePasswordBtn.innerHTML = '<i data-lucide="eye-off"></i>';
    }
    refreshIcons();
  });

  // Delete Account
  deleteBtn?.addEventListener('click', () => {
    showDeleteAccountModal();
  });

  // Change Avatar
  const changeAvatarBtn = document.getElementById('change-avatar-btn');
  changeAvatarBtn?.addEventListener('click', () => {
    showNotification('Avatar change functionality would be implemented here', 'info');
  });
}

// Show notification
function showNotification(message, type = 'info') {
  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500'
  };

  const notification = document.createElement('div');
  notification.className = `fixed top-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300`;
  notification.innerHTML = `
    <div class="flex items-center">
      <span>${message}</span>
      <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>
  `;

  document.body.appendChild(notification);
  refreshIcons();

  // Slide in
  setTimeout(() => {
    notification.classList.remove('translate-x-full');
  }, 100);

  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.classList.add('translate-x-full');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Show delete account modal
function showDeleteAccountModal() {
  customerApp.modalContainer.classList.remove('hidden');
  document.body.classList.add('modal-open');

  customerApp.modalContainer.innerHTML = `
    <div class="bg-white rounded-xl shadow-lg max-w-md w-full">
      <div class="p-6">
        <div class="flex items-center mb-4">
          <div class="bg-red-100 rounded-full p-3 mr-4">
            <i data-lucide="alert-triangle" class="w-6 h-6 text-red-600"></i>
          </div>
          <h3 class="text-lg font-semibold text-gray-900">Delete Account</h3>
        </div>
        
        <p class="text-gray-600 mb-6">
          Are you sure you want to delete your account? This action cannot be undone and will permanently remove all your data, including bookings and profile information.
        </p>
        
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Type "DELETE" to confirm:
          </label>
          <input 
            type="text" 
            id="delete-confirmation" 
            placeholder="Type DELETE here..."
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
        
        <div class="flex space-x-3">
          <button 
            id="confirm-delete-account" 
            class="flex-1 px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            disabled
          >
            Delete Account
          </button>
          <button 
            id="cancel-delete-account" 
            class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  `;

  refreshIcons();

  // Enable delete button only when "DELETE" is typed
  const confirmationInput = document.getElementById('delete-confirmation');
  const confirmDeleteBtn = document.getElementById('confirm-delete-account');

  confirmationInput.addEventListener('input', (e) => {
    confirmDeleteBtn.disabled = e.target.value !== 'DELETE';
  });

  // Confirm delete
  confirmDeleteBtn.addEventListener('click', () => {
    // In a real app, this would make an API call
    alert('Account deletion would be processed here. Redirecting to login...');
    window.location.href = 'Login-Register.html';
  });

  // Cancel delete
  document.getElementById('cancel-delete-account').addEventListener('click', closeModal);
}

// Show booking form modal
function showBookingForm(villa, existingBooking = null) {
  const isEditing = Boolean(existingBooking);
  const today = new Date().toISOString().split('T')[0];

  const formData = {
    checkIn: existingBooking?.checkIn || '',
    checkOut: existingBooking?.checkOut || '',
    guests: existingBooking?.guests || 1,
    totalPrice: existingBooking?.totalPrice || villa.price
  };

  customerApp.modalContainer.classList.remove('hidden');
  document.body.classList.add('modal-open');

  customerApp.modalContainer.innerHTML = `
    <div class="bg-white rounded-xl shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
      <div class="flex justify-between items-center p-5 border-b">
        <h2 class="text-xl font-semibold text-gray-800">
          ${isEditing ? 'Edit Booking' : 'Book Your Stay'}
        </h2>
        <button id="close-modal" class="p-1 rounded-full hover:bg-gray-100">
          <i data-lucide="x"></i>
        </button>
      </div>
      <div class="p-5">
        <div class="flex items-center mb-4 pb-4 border-b">
          <img src="${villa.image}" alt="${villa.name}" class="w-16 h-16 object-cover rounded-md mr-3" />
          <div>
            <h3 class="font-medium text-gray-800">${villa.name}</h3>
            <p class="text-gray-500 text-sm">${villa.location}</p>
            <p class="text-gray-700 mt-1">$${villa.price} per night</p>
          </div>
        </div>
        <form id="booking-form">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Check-in Date
              </label>
              <div class="relative">
                <i data-lucide="calendar" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input 
                  type="date" 
                  id="check-in-date" 
                  value="${formData.checkIn}" 
                  min="${today}" 
                  required 
                  class="pl-10 pr-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Check-out Date
              </label>
              <div class="relative">
                <i data-lucide="calendar" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input 
                  type="date" 
                  id="check-out-date" 
                  value="${formData.checkOut}" 
                  min="${formData.checkIn || today}" 
                  required 
                  class="pl-10 pr-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Number of Guests
              </label>
              <div class="relative">
                <i data-lucide="users" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input 
                  type="number" 
                  id="guests-count" 
                  value="${formData.guests}" 
                  min="1" 
                  max="${villa.capacity}" 
                  required 
                  class="pl-10 pr-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
              <p class="text-sm text-gray-500 mt-1">
                Maximum capacity: ${villa.capacity} guests
              </p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg mt-4">
              <div class="flex justify-between">
                <span class="font-medium">Total Price:</span>
                <span class="font-bold" id="total-price">$${formData.totalPrice}</span>
              </div>
            </div>
          </div>
          <div class="mt-6">
            <button type="submit" class="w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
              ${isEditing ? 'Update Booking' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Add icons to the modal
  refreshIcons();

  // Add event listeners for the modal
  document.getElementById('close-modal').addEventListener('click', closeModal);

  // Form submission
  const bookingForm = document.getElementById('booking-form');
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const checkIn = document.getElementById('check-in-date').value;
    const checkOut = document.getElementById('check-out-date').value;
    const guests = parseInt(document.getElementById('guests-count').value);
    const totalPriceElement = document.getElementById('total-price');
    const totalPrice = parseInt(totalPriceElement.textContent.substring(1)); // Remove $ and parse

    if (isEditing) {
      // Update existing booking
      const updatedBooking = {
        ...existingBooking,
        checkIn,
        checkOut,
        guests,
        totalPrice
      };

      state.bookings = state.bookings.map(booking =>
        booking.id === updatedBooking.id ? updatedBooking : booking
      );

      state.editingBooking = null;
    } else {
      // Create new booking
      const newBooking = {
        id: Date.now(), // Generate a unique ID
        villa,
        checkIn,
        checkOut,
        guests,
        totalPrice
      };

      state.bookings.push(newBooking);
    }

    closeModal();

    // If we're editing from the bookings tab, refresh the bookings list
    if (state.activeTab === 'bookings') {
      renderBookingsList();
    } else {
      // Show a success message or redirect to bookings
      alert(isEditing ? 'Booking updated successfully!' : 'Booking confirmed successfully!');
    }
  });

  // Calculate total price when dates change
  const checkInInput = document.getElementById('check-in-date');
  const checkOutInput = document.getElementById('check-out-date');
  const totalPriceElement = document.getElementById('total-price');

  // Function to update total price
  const updateTotalPrice = () => {
    if (checkInInput.value && checkOutInput.value) {
      const checkInDate = new Date(checkInInput.value);
      const checkOutDate = new Date(checkOutInput.value);
      const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));

      if (nights > 0) {
        const totalPrice = villa.price * nights;
        totalPriceElement.textContent = `$${totalPrice}`;
      }
    }
  };

  // Add event listeners to update price
  checkInInput.addEventListener('change', () => {
    // Update min date for checkout
    checkOutInput.min = checkInInput.value;

    // If checkout is before checkin, reset it
    if (checkOutInput.value && new Date(checkOutInput.value) < new Date(checkInInput.value)) {
      checkOutInput.value = checkInInput.value;
    }

    updateTotalPrice();
  });

  checkOutInput.addEventListener('change', updateTotalPrice);
}

// Close modal
function closeModal() {
  customerApp.modalContainer.classList.add('hidden');
  document.body.classList.remove('modal-open');
  state.editingBooking = null;
}

// Refresh Lucide icons
function refreshIcons() {
  lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', function() {
  // Simple approach - add event listeners to all h1 elements containing "Zymera"
  setTimeout(() => {
    document.querySelectorAll('h1').forEach(h1 => {
      if (h1.textContent.includes('Zymera')) {
        h1.style.cursor = 'pointer';
        h1.addEventListener('click', function() {
          window.location.href = '../index.html'; // Go up one level from js folder
        });
      }
    });
  }, 500);
});

// Initialize the customerApp when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);
