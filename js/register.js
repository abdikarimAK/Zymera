// Register page functionality
class Register {
  constructor() {
    this.authLayout = new LoginRegisterAuthLayout('register');
    this.formData = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'customer' // Default role
    };
    this.showPassword = false;
    this.errors = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: ''
    };
  }

  // Validate form inputs
  validateForm() {
    let valid = true;
    const newErrors = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: ''
    };

    if (!this.formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
      valid = false;
    }

    if (!this.formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
      valid = false;
    }

    if (!this.formData.email) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(this.formData.email)) {
      newErrors.email = 'Email is invalid';
      valid = false;
    }

    if (!this.formData.password) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (this.formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
      valid = false;
    }

    if (this.formData.password !== this.formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      valid = false;
    }

    if (!this.formData.role) {
      newErrors.role = 'Please select a role';
      valid = false;
    }

    this.errors = newErrors;
    this.updateErrorMessages();
    return valid;
  }

  // Update error messages in the DOM
  updateErrorMessages() {
    const errorFields = ['firstName', 'lastName', 'email', 'password', 'confirmPassword', 'role'];

    errorFields.forEach(field => {
      const errorElement = document.getElementById(`${field}-error`);
      const inputElement = document.getElementById(field);

      if (errorElement) {
        errorElement.textContent = this.errors[field];
        errorElement.style.display = this.errors[field] ? 'block' : 'none';
      }

      if (inputElement) {
        inputElement.classList.toggle('border-red-500', !!this.errors[field]);
      }
    });
  }

  // Toggle password visibility
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const toggleButton = document.getElementById('toggle-password');

    if (passwordInput) {
      passwordInput.type = this.showPassword ? 'text' : 'password';
    }

    if (confirmPasswordInput) {
      confirmPasswordInput.type = this.showPassword ? 'text' : 'password';
    }

    if (toggleButton) {
      toggleButton.innerHTML = this.showPassword ?
          '<i data-lucide="eye-off" class="h-5 w-5 text-gray-500"></i>' :
          '<i data-lucide="eye" class="h-5 w-5 text-gray-500"></i>';

      // Re-initialize the icon
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  }

  // Handle form input changes
  handleChange(e) {
    const { name, value } = e.target;
    this.formData[name] = value;
  }

  // Handle form submission
  handleSubmit(e) {
    e.preventDefault();
    if (this.validateForm()) {
      // In a real application, you would handle registration with a backend here
      console.log('Registration submitted:', this.formData);

      // Redirect based on selected role
      if (this.formData.role === 'customer') {
        window.location.href = 'customerDashboard.html';
      } else if (this.formData.role === 'owner') {
        window.location.href = 'OwnerDashboard.html';
      }
    }
  }

  // Add event listeners to form elements
  addEventListeners() {
    const form = document.getElementById('register-form');
    const inputFields = ['firstName', 'lastName', 'email', 'password', 'confirmPassword', 'role'];
    const toggleButton = document.getElementById('toggle-password');

    inputFields.forEach(field => {
      const input = document.getElementById(field);
      if (input) {
        if (field === 'role') {
          input.addEventListener('change', (e) => this.handleChange(e));
        } else {
          input.addEventListener('input', (e) => this.handleChange(e));
        }
      }
    });

    if (toggleButton) {
      toggleButton.addEventListener('click', () => this.togglePasswordVisibility());
    }

    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  // Render the register page
  render(container) {
    const content = `
      <div class="w-full space-y-6 pb-8">
        <div>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900">
            Create your account
          </h2>
          <p class="mt-3 text-base text-gray-600">
            Join thousands finding their perfect home. It only takes a few
            minutes.
          </p>
        </div>
        <form id="register-form" class="space-y-6">
          <div class="space-y-5">
            <div>
              <label for="role" class="block text-sm font-medium text-gray-700">
                I am a
              </label>
              <div class="mt-1.5">
                <select id="role" name="role" required
                  class="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                  <option value="customer">Customer</option>
                  <option value="owner">Owner</option>
                </select>
                <p id="role-error" class="mt-2 text-sm text-red-600" style="display: none;"></p>
              </div>
            </div>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label for="firstName" class="block text-sm font-medium text-gray-700">
                  First name
                </label>
                <div class="mt-1.5">
                  <input id="firstName" name="firstName" type="text" required
                    class="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your first name">
                  <p id="firstName-error" class="mt-2 text-sm text-red-600" style="display: none;"></p>
                </div>
              </div>
              <div>
                <label for="lastName" class="block text-sm font-medium text-gray-700">
                  Last name
                </label>
                <div class="mt-1.5">
                  <input id="lastName" name="lastName" type="text" required
                    class="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your last name">
                  <p id="lastName-error" class="mt-2 text-sm text-red-600" style="display: none;"></p>
                </div>
              </div>
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div class="mt-1.5">
                <input id="email" name="email" type="email" autocomplete="email" required
                  class="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter your email">
                <p id="email-error" class="mt-2 text-sm text-red-600" style="display: none;"></p>
              </div>
            </div>
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div class="mt-1.5 relative">
                <input id="password" name="password" type="password" required
                  class="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Create a password">
                <button id="toggle-password" type="button" class="absolute inset-y-0 right-0 flex items-center justify-center px-3 py-0">
                  <i data-lucide="eye" class="h-5 w-5 text-gray-500"></i>
                </button>
                <p id="password-error" class="mt-2 text-sm text-red-600" style="display: none;"></p>
              </div>
            </div>
            <div>
              <label for="confirmPassword" class="block text-sm font-medium text-gray-700">
                Confirm password
              </label>
              <div class="mt-1.5">
                <input id="confirmPassword" name="confirmPassword" type="password" required
                  class="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Confirm your password">
                <p id="confirmPassword-error" class="mt-2 text-sm text-red-600" style="display: none;"></p>
              </div>
            </div>
          </div>
          <div class="space-y-4">
            <button type="submit"
              class="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
              Create account
            </button>
            
          </div>
        </form>
        <div class="text-center mt-8">
          <p class="text-sm text-gray-600 mb-4">
            Already have an account? <a href="#/login" class="font-medium text-blue-600 hover:text-blue-500 transition-colors">Sign in</a>
          </p>
          <p class="text-sm text-gray-500 mt-8">
            © 2024 Zymera. All rights reserved.
          </p>
          <div class="flex justify-center space-x-6 text-sm text-gray-500 mt-4">
            <a href="#" class="hover:text-gray-900 transition-colors">Privacy</a>
            <a href="#" class="hover:text-gray-900 transition-colors">Terms</a>
            <a href="#" class="hover:text-gray-900 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    `;

    const layout = this.authLayout.render(content);
    container.appendChild(layout);

    // Initialize Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Add event listeners
    this.addEventListeners();
  }
}