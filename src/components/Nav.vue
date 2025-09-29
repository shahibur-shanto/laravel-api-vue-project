<script setup>
import { ref, computed } from "vue";
import { RouterLink, RouterView, useRouter } from "vue-router";
import { isLoggedIn, user, logout } from "@/store/useStore";

const isOpen = ref(false);      // Mobile menu toggle
const router = useRouter();




const userName = computed(() => user.value?.name || "");

// onMounted(() => {
//   const savedUser = localStorage.getItem("user");
//   const savedToken = localStorage.getItem("token");
//   if (savedUser && savedToken) {
//     const user = JSON.parse(savedUser);
//     userName.value = user.name;   // 👈 get the name
//     isLoggedIn.value = true;
//   }
// });

function toggleLogin() {
  isLoggedIn.value = !isLoggedIn.value;
  isOpen.value = false; // close mobile menu if open
}


</script>

<template>
  <header class="bg-white shadow-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16 relative">
        
        <!-- Logo -->
        <RouterLink to="/" class="text-2xl font-bold text-blue-600">
          MyLogo
        </RouterLink>

        <!-- Desktop Centered Menu -->
        <nav class="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:flex space-x-8">
          <RouterLink to="/" class="text-gray-700 hover:text-blue-600 transition hover:underline">
            Home
          </RouterLink>
          <RouterLink to="/about" class="text-gray-700 hover:text-blue-600 transition hover:underline">
            About
          </RouterLink>
          <RouterLink to="/services" class="text-gray-700 hover:text-blue-600 transition hover:underline">
            Services
          </RouterLink>
          <RouterLink to="/contact" class="text-gray-700 hover:text-blue-600 transition hover:underline">
            Contact
          </RouterLink>
        </nav>

        <!-- Right Side User Section -->
        <div class="hidden md:flex items-center space-x-4">
          <!-- Show when logged OUT -->
          <div v-if="!isLoggedIn">
            <RouterLink
              to="/login"
              class="inline-block px-4 py-2 bg-blue-600 text-white font-medium rounded-md 
                     hover:bg-blue-700 transition-colors duration-200 cursor-pointer"
            >
              Login
            </RouterLink>
          </div>

          <!-- Show when logged IN -->
          <div v-else>
            <div class="flex items-center space-x-4">
              <span class="text-gray-700">
                Hello, <span class="font-semibold">{{ userName.charAt(0).toUpperCase() + userName.slice(1) }}</span>
              </span>
              <button
                @click="logout"
                class="inline-block px-4 py-2 bg-blue-600 text-white font-medium rounded-md 
                       hover:bg-blue-700 transition-colors duration-200 cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>
        </div> <!-- Closing user section div -->

        <!-- Mobile Hamburger -->
        <div class="flex md:hidden items-center">
          <button
            @click="isOpen = !isOpen"
            class="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
          >
            <svg
              v-if="!isOpen"
              class="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg
              v-else
              class="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div> <!-- Closing main flex container -->
    </div> <!-- Closing max-w-7xl container -->

    <!-- Mobile Dropdown -->
    <div v-if="isOpen" class="md:hidden bg-white border-t border-gray-200">
  <nav class="px-4 pt-3 pb-4 space-y-2 text-center">
    <RouterLink to="/" class="block py-2 text-gray-700 hover:text-blue-600" @click="isOpen = false">Home</RouterLink>
    <RouterLink to="/about" class="block py-2 text-gray-700 hover:text-blue-600" @click="isOpen = false">About</RouterLink>
    <RouterLink to="/services" class="block py-2 text-gray-700 hover:text-blue-600" @click="isOpen = false">Services</RouterLink>
    <RouterLink to="/contact" class="block py-2 text-gray-700 hover:text-blue-600" @click="isOpen = false">Contact</RouterLink>

    <div v-if="isLoggedIn" class="flex items-center justify-center space-x-4 mt-2">
      <span class="text-gray-700">
        Hello, <span class="font-semibold">{{ userName.charAt(0).toUpperCase() + userName.slice(1) }}</span>
      </span>
      <button
        @click="logout"
        class="inline-block px-4 py-2 bg-blue-600 text-white font-medium rounded-md 
               hover:bg-blue-700 transition-colors duration-200 cursor-pointer"
      >
        Logout
      </button>
    </div>

    <div v-else class="mt-2">
      <RouterLink
        to="/login"
        class="inline-block px-4 py-2 bg-blue-600 text-white font-medium rounded-md 
               hover:bg-blue-700 transition-colors duration-200 cursor-pointer"
        @click="isOpen = false"
      >
        Login
      </RouterLink>
    </div>
  </nav>
</div>
  </header>

  <main>
    <RouterView />
  </main>
</template>
