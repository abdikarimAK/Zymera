// Create the LoginRegisterAuthLayout component
class LoginRegisterAuthLayout {
    constructor(type = 'login') {
        this.type = type;
        this.isRegisterPage = type === 'register';
    }

    // Render the layout with the provided content
    render(contentHTML) {
        const layout = document.createElement('div');
        layout.className = 'relative min-h-screen w-full bg-gray-50';

        layout.innerHTML = `
      <div class="absolute inset-0 lg:grid lg:grid-cols-5 overflow-y-auto">
        <!-- Image Section -->
        <div class="hidden lg:block col-span-3 relative">
          <div class="absolute inset-0 bg-cover bg-center" style="
            background-image: url('${this.isRegisterPage ?
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80' :
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80'}')
          "></div>
          <!-- Darker Gradient Solution -->
          <div class="absolute inset-0 bg-gradient-to-br from-black via-black/90 to-transparent"></div>
          <!-- Additional Darkness Overlay -->
          <div class="absolute inset-0 bg-black opacity-20"></div>
          <!-- Branding Section -->
          <div class="absolute top-8 left-8 flex items-center space-x-3 z-10">
            <div class="bg-white p-2 rounded-lg shadow-lg">
              <i data-lucide="building" class="h-8 w-8" style="color: #00CC99;"></i>
            </div>
            <div class="text-white">
              <h1 class="text-2xl font-bold tracking-tight" style="color: #00CC99;">Zymera</h1>
              <p class="text-sm text-white/80">Find your perfect space</p>
            </div>
          </div>
          <!-- Content Section -->
          <div class="absolute bottom-0 left-0 right-0 p-20 z-10">
            <h2 class="text-white text-5xl font-bold mb-6 leading-tight max-w-xl">
              ${this.isRegisterPage ? 'Begin your journey to finding home' : 'Welcome back to your home journey'}
            </h2>
            <p class="text-white text-xl max-w-lg leading-relaxed">
              ${this.isRegisterPage ?
            'Join thousands of happy renters who found their dream home through our platform.' :
            'Access your personalized dashboard and continue your search for the perfect home.'}
            </p>
            <!-- Stats Section -->
            <div class="mt-12 flex space-x-12">
              <div>
                <p class="text-4xl font-bold text-white">2M+</p>
                <p class="text-white mt-1">Active Users</p>
              </div>
              <div>
                <p class="text-4xl font-bold text-white">10k+</p>
                <p class="text-white mt-1">Properties</p>
              </div>
              <div>
                <p class="text-4xl font-bold text-white">99%</p>
                <p class="text-white mt-1">Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
        <!-- Form Section -->
        <div class="col-span-2 min-h-screen flex flex-col overflow-y-auto">
          <main class="flex-1 flex items-center justify-center p-8 sm:px-12 lg:px-16">
            <div class="w-full max-w-sm">
              <!-- Mobile Logo -->
              <div class="lg:hidden flex items-center justify-center space-x-3 mb-8">
                <div class="bg-white p-2 rounded-lg shadow-lg">
                  <i data-lucide="building" class="h-8 w-8" style="color: #00CC99;"></i>
                </div>
                <div>
                  <h1 class="text-2xl font-bold tracking-tight" style="color: #00CC99;">
                    Zymera
                  </h1>
                  <p class="text-sm text-gray-600">
                    Find your perfect space
                  </p>
                </div>
              </div>
              ${contentHTML}
            </div>
          </main>
        </div>
      </div>
    `;

        return layout;
    }
}