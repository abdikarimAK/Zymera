// Owner Profile Data
const ownerProfile = {
  id: 1,
  displayName: "Jackie Chan",
  email: "jackieChan@gmail.com",
  password: "********", // Hidden for security
  role: "Property Owner",
  phone: "+47 565 65 599",
  accountCreationDate: "2022-03-15",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John&backgroundColor=b6e3f4&clothesColor=3c4858&eyebrowType=default&eyeType=happy&facialHairType=blank&hairColor=724133&hatColor=ff488e&mouthType=smile&skinColor=fdbcb4&topType=shortHairDreads01",
  yearsOfExperience: 5
};

// Mock data for demonstration
const mockStats = {
  totalRevenue: 128400,
  totalBookings: 78,
  activeProperties: 3,
  averageOccupancy: 74
};
const mockProperties = [{
  id: 1,
  name: "Ocean View Condo",
  location: "Miami, FL",
  status: "active",
  image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  price: 250,
  occupancyRate: 82,
  totalBookings: 45,
  upcomingBookings: []
}, {
  id: 2,
  name: "Mountain Cabin",
  location: "Aspen, CO",
  status: "maintenance",
  image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  price: 150,
  occupancyRate: 55,
  totalBookings: 32,
  upcomingBookings: []
}, {
  id: 3,
  name: "City Penthouse",
  location: "New York, NY",
  status: "inactive",
  image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  price: 320,
  occupancyRate: 90,
  totalBookings: 68,
  upcomingBookings: []
}];


const mockBookings = [{
  id: 101,
  guestName: "Alice Brown",
  propertyId: 1,
  propertyName: "Ocean View Condo",
  checkIn: new Date().getFullYear() + "-" + String(new Date().getMonth() + 1).padStart(2, '0') + "-03",
  checkOut: new Date().getFullYear() + "-" + String(new Date().getMonth() + 1).padStart(2, '0') + "-08",
  guests: 2,
  status: "confirmed",
  amount: 1200
}, {
  id: 102,
  guestName: "Bob Smith",
  propertyId: 1,
  propertyName: "Ocean View Condo",
  checkIn: new Date().getFullYear() + "-" + String(new Date().getMonth() + 1).padStart(2, '0') + "-07",
  checkOut: new Date().getFullYear() + "-" + String(new Date().getMonth() + 1).padStart(2, '0') + "-10",
  guests: 4,
  status: "pending",
  amount: 900
}, {
  id: 103,
  guestName: "Carol Jones",
  propertyId: 2,
  propertyName: "Mountain Cabin",
  checkIn: new Date().getFullYear() + "-" + String(new Date().getMonth() + 1).padStart(2, '0') + "-12",
  checkOut: new Date().getFullYear() + "-" + String(new Date().getMonth() + 1).padStart(2, '0') + "-15",
  guests: 3,
  status: "confirmed",
  amount: 1500
}];
// Link upcoming bookings to properties
mockProperties[0].upcomingBookings = [mockBookings[0], mockBookings[1]];
mockProperties[1].upcomingBookings = [mockBookings[2]];
mockProperties[2].upcomingBookings = [];
// Application state and element references
const state = {
  activeTab: 'dashboard',
  mobileMenuOpen: false,
  expandedProperty: null,
  addPropertyModalOpen: false,
  deleteConfirmationOpen: false,
  propertyToDelete: null
};


function init() {
  // Get element references after DOM is loaded
  const app = {
    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    sidebar: document.getElementById('sidebar'),
    navItems: document.getElementById('nav-items'),
    mainContent: document.getElementById('main-content'),
    modalContainer: document.getElementById('modal-container')
  };

  // Setup event listeners
  setupEventListeners(app);

  // Make Zymera logos clickable
  makeOwnerLogosClickable();

  // Render initial content
  renderContent(app);

  // Initialize icons
  refreshIcons();

  handleResponsiveLayout();
  window.addEventListener('resize', handleResponsiveLayout);
  window.addEventListener('orientationchange', () => {
    setTimeout(handleResponsiveLayout, 100);
  });
}


function toggleMobileMenu(app) {
  const sidebar = app.sidebar;
  const overlay = document.getElementById('sidebar-overlay');
  const mobileMenuToggle = app.mobileMenuToggle;

  console.log('toggleMobileMenu called'); // Debug log
  console.log('Current state:', state.mobileMenuOpen); // Debug log

  state.mobileMenuOpen = !state.mobileMenuOpen;

  if (state.mobileMenuOpen) {
    // Show sidebar and overlay (slide from right to left)
    console.log('Opening menu'); // Debug log
    sidebar.classList.remove('translate-x-full');
    overlay.classList.remove('hidden');

    // Switch icon from menu to x
    if (mobileMenuToggle) {
      mobileMenuToggle.innerHTML = '<i data-lucide="x"></i>';
    }
  } else {
    // Hide sidebar and overlay (slide from left to right)
    console.log('Closing menu'); // Debug log
    sidebar.classList.add('translate-x-full');
    overlay.classList.add('hidden');

    // Switch icon from x to menu
    if (mobileMenuToggle) {
      mobileMenuToggle.innerHTML = '<i data-lucide="menu"></i>';
    }
  }

  refreshIcons();
}

function closeMobileMenu(app) {
  console.log('closeMobileMenu called'); // Debug log

  if (state.mobileMenuOpen) {
    const sidebar = app.sidebar;
    const overlay = document.getElementById('sidebar-overlay');
    const mobileMenuToggle = app.mobileMenuToggle;

    sidebar.classList.add('translate-x-full');
    overlay.classList.add('hidden');

    if (mobileMenuToggle) {
      mobileMenuToggle.innerHTML = '<i data-lucide="menu"></i>';
    }

    state.mobileMenuOpen = false;
    refreshIcons();
  }
}



function updateActiveNavItem() {
  document.querySelectorAll('.nav-item').forEach(item => {
    const isActive = item.dataset.tab === state.activeTab;
    if (isActive) {
      item.classList.add('bg-blue-50', 'text-blue-700');
      item.classList.remove('text-gray-600', 'hover:bg-gray-100');
      const icon = item.querySelector('i');
      if (icon) {
        icon.classList.add('text-blue-700');
        icon.classList.remove('text-gray-500');
      }
    } else {
      item.classList.remove('bg-blue-50', 'text-blue-700');
      item.classList.add('text-gray-600', 'hover:bg-gray-100');
      const icon = item.querySelector('i');
      if (icon) {
        icon.classList.remove('text-blue-700');
        icon.classList.add('text-gray-500');
      }
    }
  });
}
function renderContent(app) {
  switch (state.activeTab) {
    case 'dashboard':
      renderDashboard(app);
      break;
    case 'properties':
      renderProperties(app);
      break;
    case 'bookings':
      renderBookings(app);
      break;
    case 'calendar':
      renderCalendar(app);
      break;
    case 'analytics':
      renderAnalytics(app);
      break;
    case 'settings':
      renderSettings(app);
      break;
  }
}
// Render Dashboard view
function renderDashboard(app) {
  app.mainContent.innerHTML = `
    <div class="space-y-6">
      <!-- Quick Stats -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div class="flex items-center">
            <div class="p-3 bg-blue-50 rounded-lg">
              <i data-lucide="dollar-sign" class="text-blue-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-gray-500 text-sm">Total Revenue</p>
              <h3 class="text-2xl font-bold text-gray-800">$${mockStats.totalRevenue.toLocaleString()}</h3>
            </div>
          </div>
          <div class="mt-4">
            <div class="text-green-600 text-sm flex items-center">
              <span class="font-medium">+12.5%</span>
              <span class="ml-1">from last year</span>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div class="flex items-center">
            <div class="p-3 bg-purple-50 rounded-lg">
              <i data-lucide="calendar" class="text-purple-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-gray-500 text-sm">Total Bookings</p>
              <h3 class="text-2xl font-bold text-gray-800">${mockStats.totalBookings}</h3>
            </div>
          </div>
          <div class="mt-4">
            <div class="text-green-600 text-sm flex items-center">
              <span class="font-medium">+8.3%</span>
              <span class="ml-1">from last month</span>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div class="flex items-center">
            <div class="p-3 bg-green-50 rounded-lg">
              <i data-lucide="home" class="text-green-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-gray-500 text-sm">Active Properties</p>
              <h3 class="text-2xl font-bold text-gray-800">${mockStats.activeProperties}</h3>
            </div>
          </div>
          <div class="mt-4">
            <div class="text-yellow-600 text-sm flex items-center">
              <span class="font-medium">-1</span>
              <span class="ml-1">from last month</span>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div class="flex items-center">
            <div class="p-3 bg-yellow-50 rounded-lg">
              <i data-lucide="users" class="text-yellow-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-gray-500 text-sm">Average Occupancy</p>
              <h3 class="text-2xl font-bold text-gray-800">${mockStats.averageOccupancy}%</h3>
            </div>
          </div>
          <div class="mt-4">
            <div class="text-green-600 text-sm flex items-center">
              <span class="font-medium">+4.2%</span>
              <span class="ml-1">from last month</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-semibold text-gray-800">Revenue Overview</h3>
            <div class="flex space-x-2">
              <button class="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-md">Monthly</button>
              <button class="px-3 py-1 text-sm text-gray-500 hover:bg-gray-100 rounded-md">Yearly</button>
            </div>
          </div>
          <div class="chart-container" style="height: 250px;">
            <canvas id="revenueChart"></canvas>
          </div>
        </div>
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-semibold text-gray-800">Occupancy Rate</h3>
            <div class="flex space-x-2">
              <button class="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-md">Monthly</button>
              <button class="px-3 py-1 text-sm text-gray-500 hover:bg-gray-100 rounded-md">Yearly</button>
            </div>
          </div>
          <div class="chart-container" style="height: 250px;">
            <canvas id="occupancyChart"></canvas>
          </div>
        </div>
      </div>
      
      <!-- Booking Status and Upcoming Bookings -->
      <div class="dashboard-bottom-grid grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 class="text-lg font-semibold text-gray-800 mb-4 md:mb-6">Booking Status</h3>
          <div class="booking-status-container flex justify-center" style="height: 200px;">
            <div class="w-full max-w-[200px]">
              <canvas id="bookingStatusChart"></canvas>
            </div>
          </div>
          <div class="booking-legend flex justify-around flex-wrap mt-4 gap-2">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
              <span class="text-sm text-gray-600">Confirmed</span>
            </div>
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
              <span class="text-sm text-gray-600">Pending</span>
            </div>
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
              <span class="text-sm text-gray-600">Cancelled</span>
            </div>
          </div>
        </div>
        
        <div class="lg:col-span-2 bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-4 md:mb-6 gap-3">
            <h3 class="text-lg font-semibold text-gray-800">Upcoming Bookings</h3>
            <button class="flex items-center text-sm text-blue-600 hover:text-blue-700 self-start sm:self-auto">
              <span>View All</span>
              <i data-lucide="chevron-down" class="ml-1 w-4 h-4"></i>
            </button>
          </div>
          <div class="bookings-table-container overflow-x-auto">
            <table class="bookings-table min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                ${mockProperties.map(p => p.upcomingBookings.map(booking => `
                  <tr>
                    <td class="px-3 py-3 whitespace-nowrap">
                      <div class="text-sm font-medium text-gray-900">${booking.guestName}</div>
                    </td>
                    <td class="px-3 py-3 whitespace-nowrap">
                      <div class="text-sm text-gray-900">${p.name}</div>
                    </td>
                    <td class="px-3 py-3 whitespace-nowrap">
                      <div class="text-sm text-gray-900">${new Date(booking.checkIn).toLocaleDateString()} - ${new Date(booking.checkOut).toLocaleDateString()}</div>
                    </td>
                    <td class="px-3 py-3 whitespace-nowrap">
                      <span class="status-badge ${booking.status === 'confirmed' ? 'confirmed' : booking.status === 'pending' ? 'pending' : 'cancelled'}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
                    </td>
                    <td class="px-3 py-3 whitespace-nowrap">
                      <div class="text-sm font-medium text-gray-900">$${booking.amount}</div>
                    </td>
                  </tr>
                `).join('')).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;

  // Initialize Dashboard charts with Chart.js
  const revCtx = document.getElementById('revenueChart').getContext('2d');
  const occCtx = document.getElementById('occupancyChart').getContext('2d');
  const statusCtx = document.getElementById('bookingStatusChart').getContext('2d');
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  new Chart(revCtx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: 'Revenue',
        data: [4200, 5100, 4800, 5600, 6000, 6300, 5800, 6600, 7200, 7500, 7900, 8300],
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        borderColor: 'rgba(37, 99, 235, 1)',
        borderWidth: 2,
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });

  new Chart(occCtx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: 'Occupancy %',
        data: [70, 72, 68, 75, 78, 80, 85, 82, 88, 90, 87, 85],
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        borderColor: 'rgba(16, 185, 129, 1)',
        borderWidth: 2,
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });

  new Chart(statusCtx, {
    type: 'doughnut',
    data: {
      labels: ['Confirmed', 'Pending', 'Cancelled'],
      datasets: [{
        data: [
          mockBookings.filter(b => b.status === 'confirmed').length,
          mockBookings.filter(b => b.status === 'pending').length,
          mockBookings.filter(b => b.status === 'cancelled').length || 1
        ],
        backgroundColor: ['#22C55E', '#FACC15', '#EF4444']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      cutout: '50%',
      plugins: {
        legend: {
          display: false // Hide default legend since we're using custom
        }
      }
    }
  });

  refreshIcons();
}
// Render Properties view
function renderProperties(app) {
  app.mainContent.innerHTML = `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h2 class="text-2xl font-bold text-gray-800">My Properties</h2>
        <div class="flex space-x-3">
          <button id="filter-properties-btn" class="flex items-center px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <i data-lucide="filter" class="mr-2 w-4 h-4"></i>
            <span>Filter</span>
          </button>
          <button id="add-property-btn" class="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <i data-lucide="plus" class="mr-2 w-4 h-4"></i>
            <span>Add Property</span>
          </button>
        </div>
      </div>
      <div class="space-y-4" id="properties-list">${mockProperties.map(property => `
        <div class="property-card border bg-white rounded-xl overflow-hidden">
          <div class="flex flex-col md:flex-row">
            <div class="md:w-64 h-48 md:h-auto">
              <img src="${property.image}" alt="${property.name}" class="w-full h-full object-cover" />
            </div>
            <div class="flex-1 p-6">
              <div class="flex flex-col md:flex-row md:items-start justify-between">
                <div>
                  <div class="flex items-center">
                    <h3 class="text-xl font-semibold text-gray-800">${property.name}</h3>
                    <span class="ml-3 status-badge ${property.status}">${property.status.charAt(0).toUpperCase() + property.status.slice(1)}</span>
                  </div>
                  <p class="text-gray-500 mt-1">${property.location}</p>
                </div>
                <div class="mt-4 md:mt-0 flex items-center space-x-4">
                  <button class="edit-property-btn px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors" data-property-id="${property.id}">
                    Edit Property
                  </button>
                  <button class="toggle-property-expand-btn p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors" data-property-id="${property.id}">
                    <i data-lucide="chevron-down" class="w-5 h-5"></i>
                  </button>
                </div>
              </div>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div>
                  <p class="text-gray-500 text-sm">Daily Rate</p>
                  <p class="text-lg font-semibold text-gray-800">$${property.price}</p>
                </div>
                <div>
                  <p class="text-gray-500 text-sm">Occupancy Rate</p>
                  <p class="text-lg font-semibold text-gray-800">${property.occupancyRate}%</p>
                </div>
                <div>
                  <p class="text-gray-500 text-sm">Total Bookings</p>
                  <p class="text-lg font-semibold text-gray-800">${property.totalBookings}</p>
                </div>
                <div>
                  <p class="text-gray-500 text-sm">Status</p>
                  <p class="text-lg font-semibold text-gray-800 capitalize">${property.status}</p>
                </div>
              </div>
              <!-- Expanded details section -->
              <div id="property-expanded-${property.id}" class="property-expanded hidden mt-6">
                <h4 class="text-md font-semibold text-gray-800 mb-3">Upcoming Bookings</h4>
                <div class="space-y-2">${property.upcomingBookings && property.upcomingBookings.length ? property.upcomingBookings.map(booking => `
                    <div class="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                      <div>
                        <p class="text-sm text-gray-700">${new Date(booking.checkIn).toLocaleDateString()} - ${new Date(booking.checkOut).toLocaleDateString()}</p>
                        <p class="text-sm text-gray-500">${booking.guestName}</p>
                      </div>
                      <span class="status-badge ${booking.status === 'confirmed' ? 'confirmed' : booking.status === 'pending' ? 'pending' : 'cancelled'}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
                    </div>`).join('') : `
                    <div class="p-3 bg-gray-50 rounded-lg text-center">
                      <p class="text-gray-600">No upcoming bookings</p>
                    </div>`}
                </div>
                <div class="flex justify-end mt-6 space-x-3">
                  <button class="generate-report-btn px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors" data-property-id="${property.id}">
                    Generate Report
                  </button>
                  <button class="manage-calendar-btn px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors" data-property-id="${property.id}">
                    Manage Calendar
                  </button>
                  <button class="view-bookings-btn px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors" data-property-id="${property.id}">
                    View All Bookings
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  `;
  // Add event listeners for property card actions
  document.querySelectorAll('.toggle-property-expand-btn').forEach(button => {
    button.addEventListener('click', () => {
      const propertyId = parseInt(button.dataset.propertyId);
      togglePropertyExpand(propertyId);
    });
  });
  document.getElementById('add-property-btn').addEventListener('click', () => {
    showAddPropertyModal(app);
  });
  refreshIcons();
}
function togglePropertyExpand(propertyId) {
  const expandedSection = document.getElementById(`property-expanded-${propertyId}`);
  const button = document.querySelector(`.toggle-property-expand-btn[data-property-id="${propertyId}"]`);
  const icon = button.querySelector('i');
  if (expandedSection.classList.contains('hidden')) {
    document.querySelectorAll('.property-expanded').forEach(section => {
      if (section.id !== `property-expanded-${propertyId}` && !section.classList.contains('hidden')) {
        section.classList.add('hidden');
        const otherPropertyId = section.id.replace('property-expanded-', '');
        const otherBtn = document.querySelector(`.toggle-property-expand-btn[data-property-id="${otherPropertyId}"]`);
        if (otherBtn) {
          const otherIcon = otherBtn.querySelector('i');
          otherIcon.setAttribute('data-lucide', 'chevron-down');
        }
      }
    });
    expandedSection.classList.remove('hidden');
    icon.setAttribute('data-lucide', 'chevron-up');
    state.expandedProperty = propertyId;
  } else {
    expandedSection.classList.add('hidden');
    icon.setAttribute('data-lucide', 'chevron-down');
    state.expandedProperty = null;
  }
  refreshIcons();
}
function showAddPropertyModal(app) {
  state.addPropertyModalOpen = true;
  const modalContainer = document.getElementById('modal-container');
  modalContainer.classList.remove('hidden');
  document.body.classList.add('modal-open');
  modalContainer.innerHTML = `
    <div class="bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div class="flex justify-between items-center p-5 border-b">
        <h2 class="text-xl font-semibold text-gray-800">Add New Property</h2>
        <button id="close-modal" class="p-1 rounded-full hover:bg-gray-100">
          <i data-lucide="x"></i>
        </button>
      </div>
      <div class="p-5">
        <form id="add-property-form">
          <div class="mb-6">
            <h3 class="font-medium text-gray-800 mb-4">Basic Information</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Property Name</label>
                <input type="text" name="property-name" required class="px-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter property name" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input type="text" name="property-location" required class="px-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="City, State/Province, Country" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
                <select name="property-type" required class="px-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select property type</option>
                  <option value="villa">Villa</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="condo">Condo</option>
                  <option value="cabin">Cabin</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Daily Rate (USD)</label>
                <input type="number" name="property-price" required min="1" class="px-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter daily rate" />
              </div>
            </div>
          </div>
          <div class="mb-6">
            <h3 class="font-medium text-gray-800 mb-4">Property Details</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
                <input type="number" name="property-bedrooms" required min="1" class="px-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
                <input type="number" name="property-bathrooms" required min="1" step="0.5" class="px-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Max Guests</label>
                <input type="number" name="property-capacity" required min="1" class="px-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
          </div>
          <div class="mb-6">
            <h3 class="font-medium text-gray-800 mb-4">Amenities</h3>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
              <div class="flex items-center">
                <input type="checkbox" id="amenity-wifi" name="amenities[]" value="wifi" class="mr-2" />
                <label for="amenity-wifi">WiFi</label>
              </div>
              <div class="flex items-center">
                <input type="checkbox" id="amenity-pool" name="amenities[]" value="pool" class="mr-2" />
                <label for="amenity-pool">Pool</label>
              </div>
              <div class="flex items-center">
                <input type="checkbox" id="amenity-hot-tub" name="amenities[]" value="hot-tub" class="mr-2" />
                <label for="amenity-hot-tub">Hot Tub</label>
              </div>
              <div class="flex items-center">
                <input type="checkbox" id="amenity-kitchen" name="amenities[]" value="kitchen" class="mr-2" />
                <label for="amenity-kitchen">Kitchen</label>
              </div>
              <div class="flex items-center">
                <input type="checkbox" id="amenity-beach" name="amenities[]" value="beach-access" class="mr-2" />
                <label for="amenity-beach">Beach Access</label>
              </div>
              <div class="flex items-center">
                <input type="checkbox" id="amenity-gym" name="amenities[]" value="gym" class="mr-2" />
                <label for="amenity-gym">Gym</label>
              </div>
            </div>
          </div>
          <div class="mb-6">
            <h3 class="font-medium text-gray-800 mb-4">Property Photos</h3>
            <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <i data-lucide="upload-cloud" class="mx-auto text-gray-400 mb-3 w-10 h-10"></i>
              <p class="text-gray-700 mb-2">Drag and drop your photos here</p>
              <p class="text-gray-500 text-sm mb-4">or</p>
              <button type="button" class="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">Browse Files</button>
              <input type="file" multiple accept="image/*" class="hidden" />
              <p class="text-gray-500 text-sm mt-2">Upload at least 5 high-quality photos</p>
            </div>
          </div>
          <div class="flex justify-end">
            <button type="submit" class="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">Create Property</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.getElementById('close-modal').addEventListener('click', closeModal);
  document.getElementById('add-property-form').addEventListener('submit', e => {
    e.preventDefault();
    alert('Property created successfully.');
    closeModal();
  });
  refreshIcons();
}
// Render Bookings view
function renderBookings(app) {
  app.mainContent.innerHTML = `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h2 class="text-2xl font-bold text-gray-800">Bookings</h2>
        <div class="flex space-x-3">
          <div class="relative">
            <div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <i data-lucide="search" class="text-gray-400 w-4 h-4"></i>
            </div>
            <input type="text" id="search-bookings-input" placeholder="Search bookings..." class="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <button id="filter-bookings-btn" class="flex items-center px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <i data-lucide="filter" class="mr-2 w-4 h-4"></i>
            <span>Filter</span>
          </button>
        </div>
      </div>
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="flex p-4 border-b border-gray-100 bg-gray-50">
          <button id="bookings-filter-all" class="bookings-filter-btn px-4 py-2 bg-blue-600 text-white rounded-lg">All</button>
          <button id="bookings-filter-confirmed" class="bookings-filter-btn px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg ml-2">Confirmed</button>
          <button id="bookings-filter-pending" class="bookings-filter-btn px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg ml-2">Pending</button>
          <button id="bookings-filter-cancelled" class="bookings-filter-btn px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg ml-2">Cancelled</button>
        </div>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check In</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check Out</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guests</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">${mockBookings.map(booking => `
                <tr>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">#${booking.id}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-medium text-gray-900">${booking.guestName}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${booking.propertyName}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${new Date(booking.checkIn).toLocaleDateString()}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${new Date(booking.checkOut).toLocaleDateString()}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${booking.guests}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="status-badge ${booking.status === 'confirmed' ? 'confirmed' : booking.status === 'pending' ? 'pending' : 'cancelled'}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-medium text-gray-900">$${booking.amount}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex space-x-2">
                      <button class="view-booking-btn p-1 text-blue-600 hover:text-blue-800" title="View Details" data-booking-id="${booking.id}">
                        <i data-lucide="eye" class="w-4 h-4"></i>
                      </button>
                      ${booking.status === 'pending' ? `
                        <button class="approve-booking-btn p-1 text-green-600 hover:text-green-800" title="Approve" data-booking-id="${booking.id}">
                          <i data-lucide="check-circle" class="w-4 h-4"></i>
                        </button>
                      ` : ''}
                      ${booking.status !== 'cancelled' ? `
                        <button class="cancel-booking-btn p-1 text-red-600 hover:text-red-800" title="Cancel" data-booking-id="${booking.id}">
                          <i data-lucide="alert-triangle" class="w-4 h-4"></i>
                        </button>
                      ` : ''}
                    </div>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="px-6 py-4 flex items-center justify-between border-t border-gray-200">
          <div class="text-sm text-gray-700">
            Showing <span class="font-medium">1</span> to <span class="font-medium">${mockBookings.length}</span> of <span class="font-medium">25</span> results
          </div>
          <div class="flex space-x-2">
            <button class="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-50">Previous</button>
            <button class="px-3 py-1 bg-blue-50 text-blue-600 border border-blue-200 rounded-md">1</button>
            <button class="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-50">2</button>
            <button class="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-50">3</button>
            <button class="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.querySelectorAll('.view-booking-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const bookingId = parseInt(btn.dataset.bookingId);
      showBookingDetails(bookingId);
    });
  });
  document.querySelectorAll('.approve-booking-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const bookingId = parseInt(btn.dataset.bookingId);
      approveBooking(bookingId);
    });
  });
  document.querySelectorAll('.cancel-booking-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const bookingId = parseInt(btn.dataset.bookingId);
      showCancelBookingConfirmation(bookingId);
    });
  });
  document.querySelectorAll('.bookings-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.bookings-filter-btn').forEach(b => {
        b.classList.remove('bg-blue-600', 'text-white');
        b.classList.add('text-gray-600', 'hover:bg-gray-100');
      });
      btn.classList.remove('text-gray-600', 'hover:bg-gray-100');
      btn.classList.add('bg-blue-600', 'text-white');
      // In a real customerApp, filter functionality would be implemented here
    });
  });
  refreshIcons();
}
// Render Calendar view
function renderCalendar(app) {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  app.mainContent.innerHTML = `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h2 class="text-2xl font-bold text-gray-800">Availability Calendar</h2>
        <div class="flex space-x-3">
          <button id="filter-calendar-btn" class="flex items-center px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <i data-lucide="filter" class="mr-2 w-4 h-4"></i>
            <span>Filter Properties</span>
          </button>
          <button id="block-dates-btn" class="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <i data-lucide="plus" class="mr-2 w-4 h-4"></i>
            <span>Block Dates</span>
          </button>
        </div>
      </div>
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div class="flex items-center justify-between mb-6">
          <div class="flex space-x-2">
            <button id="view-month-btn" class="px-4 py-2 bg-blue-600 text-white rounded-lg">Month</button>
            <button id="view-week-btn" class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Week</button>
            <button id="view-day-btn" class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Day</button>
          </div>
          <div class="flex items-center space-x-4">
            <button id="prev-month-btn" class="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
              <i data-lucide="chevron-left" class="w-5 h-5"></i>
            </button>
            <h3 class="text-lg font-medium">${monthNames[currentMonth]} ${currentYear}</h3>
            <button id="next-month-btn" class="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
              <i data-lucide="chevron-right" class="w-5 h-5"></i>
            </button>
          </div>
          <button id="today-btn" class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Today</button>
        </div>
        <div class="calendar-header grid grid-cols-7 font-medium text-gray-600 mb-2">
          ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => `<div class="text-center">${day}</div>`).join('')}
        </div>
        <div class="calendar-days grid grid-cols-7">
          ${Array.from({
    length: 42
  }, (_, index) => {
    const dayNum = index - firstDay + 1;
    const inMonth = dayNum > 0 && dayNum <= daysInMonth;
    const isToday = inMonth && dayNum === currentDate.getDate();
    return `
              <div class="calendar-day border border-gray-200 p-2 ${inMonth ? '' : 'bg-gray-50'} ${isToday ? 'bg-blue-50' : ''}">
                ${inMonth ? `
                  <div class="flex justify-between mb-1">
                    <span class="calendar-day-number text-sm font-medium ${isToday ? 'text-blue-600' : ''}">${dayNum}</span>
                    ${isToday ? '<span class="today-marker text-xs bg-blue-600 text-white rounded px-1">Today</span>' : ''}
                  </div>
                  ${dayNum === 3 ? `
                    <div class="calendar-event check-in mb-1">
                      <div class="font-medium text-sm">Check-in: Ocean View Condo</div>
                      <div class="text-xs">${mockBookings[0].guestName}</div>
                    </div>` : ''}
                  ${dayNum === 8 ? `
                    <div class="calendar-event check-out mb-1">
                      <div class="font-medium text-sm">Check-out: Ocean View Condo</div>
                      <div class="text-xs">${mockBookings[0].guestName}</div>
                    </div>` : ''}
                  ${dayNum === 5 ? `
                    <div class="calendar-event maintenance mb-1">
                      <div class="font-medium text-sm">Maintenance: City Penthouse</div>
                      <div class="text-xs">8:00 AM - 11:00 AM</div>
                    </div>` : ''}
                  ${dayNum === 12 ? `
                    <div class="calendar-event check-in mb-1">
                      <div class="font-medium text-sm">Check-in: Mountain Cabin</div>
                      <div class="text-xs">${mockBookings[2].guestName}</div>
                    </div>` : ''}
                  ${dayNum === 7 ? `
                    <div class="calendar-event pending mb-1">
                      <div class="font-medium text-sm">Pending: Ocean View Condo</div>
                      <div class="text-xs">${mockBookings[1].guestName}</div>
                    </div>` : ''}
                ` : ''}
              </div>`;
  }).join('')}
        </div>
      </div>
    </div>
  `;
  refreshIcons();
}
// Render Analytics view
function renderAnalytics(app) {
  app.mainContent.innerHTML = `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h2 class="text-2xl font-bold text-gray-800">Analytics</h2>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Revenue by Property</h3>
          <div style="height: 300px;">
            <canvas id="revenueByPropertyChart"></canvas>
          </div>
        </div>
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Occupancy by Property</h3>
          <div style="height: 300px;">
            <canvas id="occupancyByPropertyChart"></canvas>
          </div>
        </div>
      </div>
    </div>
  `;
  // Chart: revenue per property
  const revPropCtx = document.getElementById('revenueByPropertyChart').getContext('2d');
  new Chart(revPropCtx, {
    type: 'bar',
    data: {
      labels: mockProperties.map(p => p.name),
      datasets: [{
        label: 'Revenue',
        data: mockProperties.map(p => p.price * p.totalBookings),
        backgroundColor: 'rgba(79, 70, 229, 0.8)',
        borderRadius: 4
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false
    }
  });
  // Chart: occupancy per property
  const occPropCtx = document.getElementById('occupancyByPropertyChart').getContext('2d');
  new Chart(occPropCtx, {
    type: 'bar',
    data: {
      labels: mockProperties.map(p => p.name),
      datasets: [{
        label: 'Occupancy %',
        data: mockProperties.map(p => p.occupancyRate),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderRadius: 4
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false
    }
  });
}


// Render Settings view
function renderSettings(app) {
  app.mainContent.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <h2 class="text-2xl font-bold text-gray-800">Profile & Settings</h2>
      
      <!-- Profile Section -->
      <div class="bg-white rounded-xl shadow-sm border overflow-hidden">
        <!-- Profile Header -->
        <div class="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8">
          <div class="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
            <div class="relative">
              <img src="${ownerProfile.avatar}" alt="Profile" class="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover">
              <button id="change-avatar-btn" class="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors">
                <i data-lucide="camera" class="w-4 h-4 text-gray-600"></i>
              </button>
            </div>
            <div class="text-center md:text-left">
              <h2 class="text-2xl font-bold text-white">${ownerProfile.displayName}</h2>
              <p class="text-blue-100">${ownerProfile.email}</p>
              <div class="flex items-center justify-center md:justify-start mt-2 text-blue-100">
                <i data-lucide="briefcase" class="w-4 h-4 mr-1"></i>
                <span class="text-sm">${ownerProfile.role}</span>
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
                <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <div class="relative">
                  <i data-lucide="user" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="text" 
                    id="display-name" 
                    value="${ownerProfile.displayName}" 
                    class="pl-10 pr-4 py-3 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500" 
                    disabled
                  />
                </div>
              </div>
              
              <!-- Email -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <div class="relative">
                  <i data-lucide="mail" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="email" 
                    id="email" 
                    value="${ownerProfile.email}" 
                    class="pl-10 pr-4 py-3 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500" 
                    disabled
                  />
                </div>
              </div>
              
              <!-- Phone -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <div class="relative">
                  <i data-lucide="phone" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="tel" 
                    id="phone" 
                    value="${ownerProfile.phone}" 
                    class="pl-10 pr-4 py-3 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-500" 
                    disabled
                  />
                </div>
              </div>
              
              <!-- Password -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div class="relative">
                  <i data-lucide="lock" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="password" 
                    id="password" 
                    value="${ownerProfile.password}" 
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
                <label class="block text-sm font-medium text-gray-700 mb-2">Account Role</label>
                <div class="relative">
                  <i data-lucide="briefcase" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="text" 
                    id="role" 
                    value="${ownerProfile.role}" 
                    class="pl-10 pr-4 py-3 w-full border rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed" 
                    disabled
                    readonly
                  />
                </div>
              </div>
              
              <!-- Account Creation Date -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Account Created</label>
                <div class="relative">
                  <i data-lucide="calendar" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input 
                    type="date" 
                    id="creation-date" 
                    value="${ownerProfile.accountCreationDate}" 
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
                id="export-data-btn" 
                class="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
              >
                <i data-lucide="download" class="mr-2"></i>
                Export Data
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
      
      <!-- Business Statistics -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="bg-white rounded-lg shadow-sm border p-6">
          <div class="flex items-center">
            <div class="bg-blue-100 rounded-lg p-3">
              <i data-lucide="home" class="w-6 h-6 text-blue-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Total Properties</p>
              <p class="text-2xl font-bold text-gray-900">${mockProperties.length}</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-sm border p-6">
          <div class="flex items-center">
            <div class="bg-green-100 rounded-lg p-3">
              <i data-lucide="calendar-check" class="w-6 h-6 text-green-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Total Bookings</p>
              <p class="text-2xl font-bold text-gray-900">${mockStats.totalBookings}</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-sm border p-6">
          <div class="flex items-center">
            <div class="bg-purple-100 rounded-lg p-3">
              <i data-lucide="dollar-sign" class="w-6 h-6 text-purple-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Total Revenue</p>
              <p class="text-2xl font-bold text-gray-900">$${mockStats.totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-sm border p-6">
          <div class="flex items-center">
            <div class="bg-yellow-100 rounded-lg p-3">
              <i data-lucide="clock" class="w-6 h-6 text-yellow-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Years Active</p>
              <p class="text-2xl font-bold text-gray-900">${ownerProfile.yearsOfExperience}</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Settings Sections -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Notification Settings -->
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Notification Preferences</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <label class="font-medium text-gray-700">Email Notifications</label>
                <p class="text-sm text-gray-500">Receive booking updates via email</p>
              </div>
              <input type="checkbox" id="notify-email" class="toggle-switch" checked />
            </div>
            <div class="flex items-center justify-between">
              <div>
                <label class="font-medium text-gray-700">SMS Notifications</label>
                <p class="text-sm text-gray-500">Receive urgent updates via SMS</p>
              </div>
              <input type="checkbox" id="notify-sms" class="toggle-switch" />
            </div>
            <div class="flex items-center justify-between">
              <div>
                <label class="font-medium text-gray-700">Push Notifications</label>
                <p class="text-sm text-gray-500">Browser push notifications</p>
              </div>
              <input type="checkbox" id="notify-push" class="toggle-switch" checked />
            </div>
          </div>
          <button id="save-notification-prefs" class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Preferences</button>
        </div>

        <!-- Payment Settings -->
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Payment Settings</h3>
          <div class="space-y-4">
            <div>
              <p class="text-gray-700 font-medium">Default Payout Method: <span class="font-semibold">Bank Transfer</span></p>
              <button id="add-payment-method-btn" class="mt-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">Add Payment Method</button>
            </div>
            <div>
              <h4 class="text-md font-medium text-gray-800 mb-2">Payout Schedule</h4>
              <div class="space-y-2">
                <div class="flex items-center">
                  <input type="radio" id="payout-monthly" name="payout-schedule" class="mr-2" />
                  <label for="payout-monthly">Monthly</label>
                </div>
                <div class="flex items-center">
                  <input type="radio" id="payout-biweekly" name="payout-schedule" class="mr-2" />
                  <label for="payout-biweekly">Bi-weekly</label>
                </div>
                <div class="flex items-center">
                  <input type="radio" id="payout-weekly" name="payout-schedule" checked class="mr-2" />
                  <label for="payout-weekly">Weekly</label>
                </div>
              </div>
            </div>
          </div>
          <button id="save-payment-settings" class="mt-4 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700">Save Changes</button>
        </div>
      </div>
    </div>
  `;

  // Add event listeners for profile functionality
  setupProfileEventListeners();

  // Keep existing settings event listeners
  document.getElementById('save-notification-prefs').addEventListener('click', () => {
    showNotification('Notification preferences saved successfully!', 'success');
  });

  document.getElementById('save-payment-settings').addEventListener('click', () => {
    showNotification('Payment settings saved successfully!', 'success');
  });

  document.getElementById('add-payment-method-btn').addEventListener('click', () => {
    showNotification('Add payment method feature would be implemented here', 'info');
  });

  refreshIcons();
}


// Modal functions
function showBookingDetails(bookingId) {
  const booking = mockBookings.find(b => b.id === bookingId);
  const property = mockProperties.find(p => p.id === booking.propertyId);
  if (!booking) return;
  const modalContainer = document.getElementById('modal-container');
  modalContainer.classList.remove('hidden');
  document.body.classList.add('modal-open');
  modalContainer.innerHTML = `
    <div class="bg-white rounded-xl shadow-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
      <div class="flex justify-between items-center p-5 border-b">
        <h2 class="text-xl font-semibold text-gray-800">Booking Details</h2>
        <button id="close-modal" class="p-1 rounded-full hover:bg-gray-100">
          <i data-lucide="x"></i>
        </button>
      </div>
      <div class="p-5">
        <div class="flex items-center mb-4 pb-4 border-b">
          <img src="${property.image}" alt="${property.name}" class="w-16 h-16 object-cover rounded-md mr-3" />
          <div>
            <h3 class="font-medium text-gray-800">${property.name}</h3>
            <p class="text-gray-500 text-sm">${property.location}</p>
          </div>
        </div>
        <div class="space-y-4">
          <div>
            <p class="text-sm text-gray-500">Booking ID</p>
            <p class="font-medium">#${booking.id}</p>
          </div>
          <div>
            <p class="text-sm text-gray-500">Guest Name</p>
            <p class="font-medium">${booking.guestName}</p>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-gray-500">Check-in Date</p>
              <p class="font-medium">${new Date(booking.checkIn).toLocaleDateString()}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500">Check-out Date</p>
              <p class="font-medium">${new Date(booking.checkOut).toLocaleDateString()}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-gray-500">Number of Guests</p>
              <p class="font-medium">${booking.guests}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500">Status</p>
              <span class="status-badge ${booking.status === 'confirmed' ? 'confirmed' : booking.status === 'pending' ? 'pending' : 'cancelled'}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
            </div>
          </div>
          <div>
            <p class="text-sm text-gray-500">Amount</p>
            <p class="font-medium">$${booking.amount}</p>
          </div>
        </div>
        <div class="flex items-center justify-end mt-6 space-x-3">
          ${booking.status === 'pending' ? `
            <button id="approve-booking-btn" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Approve Booking</button>
          ` : ''}
          <button id="close-booking-modal" class="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">Close</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('close-modal').addEventListener('click', closeModal);
  if (document.getElementById('approve-booking-btn')) {
    document.getElementById('approve-booking-btn').addEventListener('click', () => {
      approveBooking(booking.id);
      closeModal();
    });
  }
  document.getElementById('close-booking-modal').addEventListener('click', closeModal);
  refreshIcons();
}
function approveBooking(bookingId) {
  alert('Booking #' + bookingId + ' approved');
  // In a real customerApp, update booking status and refresh data
}
function showCancelBookingConfirmation(bookingId) {
  closeModal();
  const modalContainer = document.getElementById('modal-container');
  modalContainer.classList.remove('hidden');
  document.body.classList.add('modal-open');
  modalContainer.innerHTML = `
    <div class="bg-white rounded-xl shadow-lg max-w-sm w-full">
      <div class="p-5">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">Cancel Booking</h2>
        <p class="text-gray-700 mb-6">Are you sure you want to cancel booking #${bookingId}? This action cannot be undone.</p>
        <div class="flex justify-end space-x-3">
          <button id="confirm-cancel-booking" class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">Yes, Cancel</button>
          <button id="cancel-cancel-booking" class="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">No, Go Back</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('confirm-cancel-booking').addEventListener('click', () => {
    alert('Booking #' + bookingId + ' has been cancelled');
    closeModal();
  });
  document.getElementById('cancel-cancel-booking').addEventListener('click', closeModal);
  refreshIcons();
}
function closeModal() {
  const modalContainer = document.getElementById('modal-container');
  modalContainer.classList.add('hidden');
  document.body.classList.remove('modal-open');
}
function refreshIcons() {
  if (window.lucide) {
    lucide.createIcons();
  }
}

function setupEventListeners(app) {
  // Mobile menu toggle (only one now)
  if (app.mobileMenuToggle) {
    app.mobileMenuToggle.addEventListener('click', () => toggleMobileMenu(app));
  }

  // Close sidebar when clicking overlay
  const sidebarOverlay = document.getElementById('sidebar-overlay');
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => closeMobileMenu(app));
  }

  // Navigation item clicks
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      state.activeTab = item.dataset.tab;
      const label = item.querySelector('span')?.textContent?.trim();
      const subtitle = document.getElementById('sidebar-subtitle');
      if (subtitle && label) {
        subtitle.textContent = label;
      }
      closeMobileMenu(app);
      updateActiveNavItem();
      renderContent(app);
      refreshIcons();
    });
  });

  // Logout button functionality
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      window.location.href = 'Login-Register.html';
    });
  }

  // Close modal on outside click
  app.modalContainer.addEventListener('click', e => {
    if (e.target === app.modalContainer) {
      closeModal();
    }
  });

  // Close modal on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !app.modalContainer.classList.contains('hidden')) {
      closeModal();
    }
  });
}
// Setup profile event listeners
function setupProfileEventListeners() {
  let isEditing = false;
  let originalData = { ...ownerProfile };

  // Get form elements
  const editBtn = document.getElementById('edit-profile-btn');
  const saveBtn = document.getElementById('save-profile-btn');
  const cancelBtn = document.getElementById('cancel-edit-btn');
  const deleteBtn = document.getElementById('delete-account-btn');
  const exportBtn = document.getElementById('export-data-btn');

  // Form inputs - simplified list
  const editableInputs = [
    'display-name', 'email', 'phone', 'password'
  ];

  // Edit Profile
  editBtn?.addEventListener('click', () => {
    isEditing = true;
    originalData = { ...ownerProfile };

    // Enable editable inputs
    editableInputs.forEach(inputId => {
      const input = document.getElementById(inputId);
      if (input && !input.readOnly) {
        input.disabled = false;
      }
    });

    // Show editable password
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
      passwordInput.type = 'text';
      passwordInput.value = 'newpassword123';
    }

    const togglePasswordBtn = document.getElementById('toggle-password');
    if (togglePasswordBtn) {
      togglePasswordBtn.disabled = false;
    }

    // Show/hide buttons
    editBtn.classList.add('hidden');
    saveBtn.classList.remove('hidden');
    cancelBtn.classList.remove('hidden');

    // Focus first input
    document.getElementById('display-name')?.focus();
  });

  // Save Changes
  saveBtn?.addEventListener('click', (e) => {
    e.preventDefault();

    // Update profile data (simplified)
    ownerProfile.displayName = document.getElementById('display-name').value;
    ownerProfile.email = document.getElementById('email').value;
    ownerProfile.phone = document.getElementById('phone').value;

    // Disable inputs
    editableInputs.forEach(inputId => {
      const input = document.getElementById(inputId);
      if (input) {
        input.disabled = true;
      }
    });

    // Hide password again
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
      passwordInput.type = 'password';
      passwordInput.value = '********';
    }

    const togglePasswordBtn = document.getElementById('toggle-password');
    if (togglePasswordBtn) {
      togglePasswordBtn.disabled = true;
    }

    // Show/hide buttons
    editBtn.classList.remove('hidden');
    saveBtn.classList.add('hidden');
    cancelBtn.classList.add('hidden');

    isEditing = false;
    showNotification('Profile updated successfully!', 'success');
  });

  // Cancel Edit
  cancelBtn?.addEventListener('click', () => {
    // Restore original values
    document.getElementById('display-name').value = originalData.displayName;
    document.getElementById('email').value = originalData.email;
    document.getElementById('phone').value = originalData.phone;
    document.getElementById('password').value = '********';

    // Disable inputs
    editableInputs.forEach(inputId => {
      const input = document.getElementById(inputId);
      if (input) {
        input.disabled = true;
      }
    });

    const passwordInput = document.getElementById('password');
    if (passwordInput) {
      passwordInput.type = 'password';
    }

    const togglePasswordBtn = document.getElementById('toggle-password');
    if (togglePasswordBtn) {
      togglePasswordBtn.disabled = true;
    }

    // Show/hide buttons
    editBtn.classList.remove('hidden');
    saveBtn.classList.add('hidden');
    cancelBtn.classList.add('hidden');

    isEditing = false;
  });

  // Toggle Password Visibility
  const togglePasswordBtn = document.getElementById('toggle-password');
  togglePasswordBtn?.addEventListener('click', () => {
    const passwordInput = document.getElementById('password');
    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      togglePasswordBtn.innerHTML = '<i data-lucide="eye"></i>';
    } else {
      passwordInput.type = 'password';
      togglePasswordBtn.innerHTML = '<i data-lucide="eye-off"></i>';
    }
    refreshIcons();
  });

  // Export Data
  exportBtn?.addEventListener('click', () => {
    showNotification('Data export functionality would be implemented here', 'info');
  });

  // Delete Account
  deleteBtn?.addEventListener('click', () => {
    showDeleteAccountModal();
  });

  // Change Avatar
  const changeAvatarBtn = document.getElementById('change-avatar-btn');
  changeAvatarBtn?.addEventListener('click', () => {
    showAvatarSelectionModal();
  });
}



// Show notification function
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
  const modalContainer = document.getElementById('modal-container');
  modalContainer.classList.remove('hidden');
  document.body.classList.add('modal-open');

  modalContainer.innerHTML = `
    <div class="bg-white rounded-xl shadow-lg max-w-md w-full">
      <div class="p-6">
        <div class="flex items-center mb-4">
          <div class="bg-red-100 rounded-full p-3 mr-4">
            <i data-lucide="alert-triangle" class="w-6 h-6 text-red-600"></i>
          </div>
          <h3 class="text-lg font-semibold text-gray-900">Delete Account</h3>
        </div>
        
        <p class="text-gray-600 mb-6">
          Are you sure you want to delete your account? This action cannot be undone and will permanently remove all your data, including properties, bookings, and financial records.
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
    alert('Account deletion would be processed here. Redirecting to login...');
    window.location.href = 'Login-Register.html';
  });

  // Cancel delete
  document.getElementById('cancel-delete-account').addEventListener('click', closeModal);
}

// Show avatar selection modal
function showAvatarSelectionModal() {
  const avatarOptions = [
    {
      name: "Professional",
      url: "https://api.dicebear.com/7.x/avataaars/svg?seed=John&backgroundColor=b6e3f4&clothesColor=3c4858&eyebrowType=default&eyeType=happy&facialHairType=blank&hairColor=724133&hatColor=ff488e&mouthType=smile&skinColor=fdbcb4&topType=shortHairDreads01"
    },
    {
      name: "Business",
      url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Business&backgroundColor=00cc99&clothesColor=262e33&eyebrowType=default&eyeType=default&facialHairType=blank&hairColor=2c1b18&mouthType=default&skinColor=ae5d29&topType=shortHairShortFlat"
    },
    {
      name: "Executive",
      url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Executive&backgroundColor=d1d4f9&clothesColor=3c4858&eyebrowType=raisedExcited&eyeType=happy&facialHairType=blank&hairColor=4a312c&mouthType=smile&skinColor=f8cecc&topType=shortHairSides"
    },
    {
      name: "Casual",
      url: "https://api.dicebear.com/7.x/big-smile/svg?seed=Casual&backgroundColor=00cc99,ffd93d,6c5ce7&radius=50"
    },
    {
      name: "Modern",
      url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Modern&backgroundColor=b6e3f4,c0aede,d1d4f9&eyeColor=brown&hairColor=brown&skinColor=f8cecc"
    },
    {
      name: "Tech Style",
      url: "https://api.dicebear.com/7.x/personas/svg?seed=Tech&backgroundColor=00cc99&beard=variant01&body=checkered&eyes=variant26&face=variant24&hair=fonze&mouth=smile"
    }
  ];

  const modalContainer = document.getElementById('modal-container');
  modalContainer.classList.remove('hidden');
  document.body.classList.add('modal-open');

  modalContainer.innerHTML = `
    <div class="bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
      <div class="flex justify-between items-center p-6 border-b">
        <h2 class="text-xl font-semibold text-gray-800">Choose Your Avatar</h2>
        <button id="close-avatar-modal" class="p-1 rounded-full hover:bg-gray-100">
          <i data-lucide="x"></i>
        </button>
      </div>
      
      <div class="p-6">
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          ${avatarOptions.map((avatar, index) => `
            <div class="text-center">
              <button 
                class="avatar-option w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-colors group"
                data-avatar-url="${avatar.url}"
              >
                <img src="${avatar.url}" alt="${avatar.name}" class="w-20 h-20 mx-auto rounded-full mb-2">
                <p class="text-sm text-gray-600 group-hover:text-blue-600">${avatar.name}</p>
              </button>
            </div>
          `).join('')}
        </div>
        
        <div class="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 class="font-medium text-gray-800 mb-2">Generate Random Avatar</h3>
          <p class="text-sm text-gray-600 mb-3">Click below to generate a new random professional avatar</p>
          <button id="generate-random-avatar" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <i data-lucide="shuffle" class="mr-2"></i>
            Generate Random
          </button>
        </div>
      </div>
    </div>
  `;

  refreshIcons();

  // Close modal
  document.getElementById('close-avatar-modal').addEventListener('click', closeModal);

  // Avatar selection
  document.querySelectorAll('.avatar-option').forEach(button => {
    button.addEventListener('click', () => {
      const newAvatarUrl = button.dataset.avatarUrl;
      ownerProfile.avatar = newAvatarUrl;

      // Update the avatar in the profile immediately
      const profileAvatar = document.querySelector('.bg-gradient-to-r img');
      if (profileAvatar) {
        profileAvatar.src = newAvatarUrl;
      }

      closeModal();
      showNotification('Avatar updated successfully!', 'success');
    });
  });

  // Generate random avatar
  document.getElementById('generate-random-avatar').addEventListener('click', () => {
    const randomSeed = Math.random().toString(36).substring(7);
    const styles = ['avataaars', 'adventurer', 'personas'];
    const randomStyle = styles[Math.floor(Math.random() * styles.length)];
    const colors = ['00cc99', 'b6e3f4', 'c0aede', 'd1d4f9'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newAvatarUrl = `https://api.dicebear.com/7.x/${randomStyle}/svg?seed=${randomSeed}&backgroundColor=${randomColor}`;
    ownerProfile.avatar = newAvatarUrl;

    // Update the avatar in the profile immediately
    const profileAvatar = document.querySelector('.bg-gradient-to-r img');
    if (profileAvatar) {
      profileAvatar.src = newAvatarUrl;
    }

    closeModal();
    showNotification('Random avatar generated!', 'success');
  });
}

// Add this function to make the Zymera logos clickable
function makeOwnerLogosClickable() {
  // Wait a bit to ensure DOM is fully rendered
  setTimeout(() => {
    // Make desktop sidebar logo clickable
    const sidebarHeader = document.querySelector('#sidebar .p-6.border-b');
    if (sidebarHeader) {
      sidebarHeader.style.cursor = 'pointer';
      sidebarHeader.addEventListener('click', () => {
        window.location.href = '../index.html'; // Go up one level from the current folder
      });
    }

    // Make mobile header logo clickable if it exists
    const mobileHeader = document.querySelector('.md\\:hidden h1');
    if (mobileHeader) {
      mobileHeader.style.cursor = 'pointer';
      mobileHeader.addEventListener('click', () => {
        window.location.href = '../index.html';
      });
    }

    // Also try alternative approach - find all h1 elements with "Zymera" text
    document.querySelectorAll('h1').forEach(h1 => {
      if (h1.textContent.includes('Zymera')) {
        h1.style.cursor = 'pointer';
        h1.addEventListener('click', function() {
          window.location.href = '../index.html';
        });
      }
    });
  }, 100);
}


function handleResponsiveLayout() {
  const isMobile = window.innerWidth <= 768;
  const isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;

  // Adjust grid layouts based on screen size
  if (isMobile) {
    // Force single column layouts on mobile
    document.querySelectorAll('.grid').forEach(grid => {
      if (grid.classList.contains('lg:grid-cols-4') ||
          grid.classList.contains('md:grid-cols-4')) {
        grid.style.gridTemplateColumns = 'repeat(2, 1fr)';
      }
      if (grid.classList.contains('lg:grid-cols-3')) {
        grid.style.gridTemplateColumns = '1fr';
      }
    });

    // Adjust table responsiveness
    document.querySelectorAll('table').forEach(table => {
      table.style.fontSize = '0.75rem';
    });
  }

  // Handle orientation changes
  if (isMobile && window.orientation !== undefined) {
    document.body.classList.toggle('landscape', Math.abs(window.orientation) === 90);
  }
}


// Initialize application when DOM content is loaded
document.addEventListener('DOMContentLoaded', init);


