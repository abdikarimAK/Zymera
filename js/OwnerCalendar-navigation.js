// OwnerCalendar-navigation.js

// Function to handle calendar navigation
function setupCalendarNavigation() {
    // Get month navigation buttons
    const prevMonthBtn = document.getElementById('prev-month-btn');
    const nextMonthBtn = document.getElementById('next-month-btn');
    const todayBtn = document.getElementById('today-btn');

    // Track current date
    let currentDate = new Date();
    let currentYear = currentDate.getFullYear();
    let currentMonth = currentDate.getMonth();

    // Month names for display
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    // Add event listeners
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            navigateMonth(-1);
        });
    }

    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', () => {
            navigateMonth(1);
        });
    }

    if (todayBtn) {
        todayBtn.addEventListener('click', () => {
            currentYear = new Date().getFullYear();
            currentMonth = new Date().getMonth();
            updateCalendar();
        });
    }

    // Function to navigate months
    function navigateMonth(direction) {
        currentMonth += direction;

        // Handle year change
        if (currentMonth < 0) {
            currentMonth = 11; // December
            currentYear--;
        } else if (currentMonth > 11) {
            currentMonth = 0; // January
            currentYear++;
        }

        updateCalendar();
    }

    // Function to update calendar display
    function updateCalendar() {
        // Update the month/year heading
        const monthYearHeading = document.querySelector('.calendar-header + h3') ||
            document.querySelector('h3.text-lg.font-medium');

        if (monthYearHeading) {
            monthYearHeading.textContent = `${monthNames[currentMonth]} ${currentYear}`;
        }

        // Get calendar data for the new month
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const today = new Date();

        // Generate calendar days
        const calendarDays = document.querySelector('.calendar-days');
        if (calendarDays) {
            calendarDays.innerHTML = '';

            // Create 42 day cells (6 weeks)
            for (let i = 0; i < 42; i++) {
                const dayNum = i - firstDay + 1;
                const inMonth = dayNum > 0 && dayNum <= daysInMonth;
                const isToday = inMonth &&
                    dayNum === today.getDate() &&
                    currentMonth === today.getMonth() &&
                    currentYear === today.getFullYear();

                // Create day cell
                const dayCell = document.createElement('div');
                dayCell.className = `calendar-day border border-gray-200 p-2 ${inMonth ? '' : 'bg-gray-50'} ${isToday ? 'bg-blue-50' : ''}`;

                // Add content for days in the current month
                if (inMonth) {
                    // The only modification needed here is to update the Today marker color
                    let dayContent = `
              <div class="flex justify-between mb-1">
                <span class="calendar-day-number text-sm font-medium ${isToday ? 'text-blue-600' : ''}">${dayNum}</span>
                ${isToday ? '<span class="today-marker text-xs bg-blue-600 text-white rounded px-1">Today</span>' : ''}
              </div>
            `;

                    // Add sample events based on dayNum (customize as needed)
                    // This recreates similar mock events as in the original code
                    if (dayNum === 3) {
                        dayContent += `
                <div class="calendar-event check-in mb-1">
                  <div class="font-medium text-sm">Check-in: Ocean View Condo</div>
                  <div class="text-xs">Alice Brown</div>
                </div>`;
                    }

                    if (dayNum === 8) {
                        dayContent += `
                <div class="calendar-event check-out mb-1">
                  <div class="font-medium text-sm">Check-out: Ocean View Condo</div>
                  <div class="text-xs">Alice Brown</div>
                </div>`;
                    }

                    if (dayNum === 15) {
                        dayContent += `
                <div class="calendar-event maintenance mb-1">
                  <div class="font-medium text-sm">Maintenance: City Penthouse</div>
                  <div class="text-xs">8:00 AM - 11:00 AM</div>
                </div>`;
                    }

                    dayCell.innerHTML = dayContent;
                }

                calendarDays.appendChild(dayCell);
            }
        }

        // Refresh icons if using Lucide
        if (window.lucide) {
            lucide.createIcons();
        }
    }
}

// Initialize when document is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit to ensure the main script has created the calendar first
    setTimeout(() => {
        setupCalendarNavigation();
    }, 100);
});

// Also initialize when the calendar tab is clicked
document.addEventListener('click', event => {
    if (event.target.closest('[data-tab="calendar"]')) {
        // Wait for the calendar to be rendered
        setTimeout(() => {
            setupCalendarNavigation();
        }, 300);
    }
});