// Login page functionality
class Login {
  constructor() {
    this.authLayout = new LoginRegisterAuthLayout('login');
    this.email = '';
    this.password = '';
    this.role = 'customer'; // Default role
    this.showPassword = false;
    this.errors = {
      email: '',
      password: '',
      role: ''
    };
  }

  // Validate form inputs
  validateForm() {
    let valid = true;
    const newErrors = {
      email: '',
      password: '',
      role: ''
    };

    if (!this.email) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(this.email)) {
      newErrors.email = 'Email is invalid';
      valid = false;
    }

    if (!this.password) {
      newErrors.password = 'Password is required';
      valid = false;
    }

    if (!this.role) {
      newErrors.role = 'Please select a role';
      valid = false;
    }

    this.errors = newErrors;
    this.updateErrorMessages();
    return valid;
  }

  // Update error messages in the DOM
  updateErrorMessages() {
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const roleError = document.getElementById('role-error');

    if (emailError) {
      emailError.textContent = this.errors.email;
      emailError.style.display = this.errors.email ? 'block' : 'none';
      document.getElementById('email').classList.toggle('border-red-500', !!this.errors.email);
    }

    if (passwordError) {
      passwordError.textContent = this.errors.password;
      passwordError.style.display = this.errors.password ? 'block' : 'none';
      document.getElementById('password').classList.toggle('border-red-500', !!this.errors.password);
    }

    if (roleError) {
      roleError.textContent = this.errors.role;
      roleError.style.display = this.errors.role ? 'block' : 'none';
      document.getElementById('role').classList.toggle('border-red-500', !!this.errors.role);
    }
  }

  // Toggle password visibility
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
    const passwordInput = document.getElementById('password');
    const toggleButton = document.getElementById('toggle-password');

    if (passwordInput) {
      passwordInput.type = this.showPassword ? 'text' : 'password';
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

  // Handle form submission
  handleSubmit(e) {
    e.preventDefault();
    if (this.validateForm()) {
      // In a real application, you would verify credentials with backend
      console.log('Login submitted:', {
        email: this.email,
        password: this.password,
        role: this.role
      });

      // Redirect based on role
      if (this.role === 'customer') {
        window.location.href = 'customerDashboard.html';
      } else if (this.role === 'owner') {
        window.location.href = 'OwnerDashboard.html';
      }
    }
  }

  // Add event listeners to form elements
  addEventListeners() {
    const form = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const roleSelect = document.getElementById('role');
    const toggleButton = document.getElementById('toggle-password');

    if (emailInput) {
      emailInput.addEventListener('input', (e) => {
        this.email = e.target.value;
      });
    }

    if (passwordInput) {
      passwordInput.addEventListener('input', (e) => {
        this.password = e.target.value;
      });
    }

    if (roleSelect) {
      roleSelect.addEventListener('change', (e) => {
        this.role = e.target.value;
      });
    }

    if (toggleButton) {
      toggleButton.addEventListener('click', () => this.togglePasswordVisibility());
    }

    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  // Render the login page
  render(container) {
    const content = `
      <div class="w-full space-y-6">
        <div>
          <h2 class="text-3xl font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
          <p class="mt-3 text-base text-gray-600">
            Welcome back! Please enter your details to continue.
          </p>
        </div>
        <form id="login-form" class="space-y-6">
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
                <input id="password" name="password" type="password" autocomplete="current-password" required
                  class="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter your password">
                <button id="toggle-password" type="button" class="absolute inset-y-0 right-0 flex items-center justify-center px-3 py-0">
                  <i data-lucide="eye" class="h-5 w-5 text-gray-500"></i>
                </button>
                <p id="password-error" class="mt-2 text-sm text-red-600" style="display: none;"></p>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <input id="remember-me" name="remember-me" type="checkbox"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded transition-colors">
              <label for="remember-me" class="ml-2 block text-sm text-gray-700">
                Remember me
              </label>
            </div>
            <a href="#" class="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors">
              Forgot password?
            </a>
          </div>
          <div class="space-y-4">
            <button type="submit"
              class="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
              Sign in
            </button>
            
          </div>
        </form>
        <div class="text-center">
          <p class="text-sm text-gray-600 mb-4">
            Don't have an account? <a href="#/register" class="font-medium text-blue-600 hover:text-blue-500 transition-colors">Sign up now</a>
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