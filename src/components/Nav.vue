<script setup>
import { ref } from "vue";
import { RouterLink, RouterView } from "vue-router";

const isOpen = ref(false);      // Mobile menu toggle
const isLoggedIn = ref(false);  // Fake auth state
const name = "Noumi";           // Replace with dynamic name if needed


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
    <span v-if="isLoggedIn" class="text-gray-700">
      Hello, <span class="font-semibold">{{ name }}</span>
    </span>
    <button
      @click="toggleLogin"
      class="rounded-full bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 transition"
    >
      {{ isLoggedIn ? 'Logout' : 'Login' }}
    </button>
  </div>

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
      </div>
    </div>

    <!-- Mobile Dropdown -->
    <div v-if="isOpen" class="md:hidden bg-white border-t border-gray-200">
      <nav class="px-4 pt-3 pb-4 space-y-2 text-center">
        <RouterLink
          to="/"
          class="block py-2 text-gray-700 hover:text-blue-600"
          @click="isOpen = false"
        >
          Home
        </RouterLink>
        <RouterLink
          to="/about"
          class="block py-2 text-gray-700 hover:text-blue-600"
          @click="isOpen = false"
        >
          About
        </RouterLink>
        <RouterLink
          to="/services"
          class="block py-2 text-gray-700 hover:text-blue-600"
          @click="isOpen = false"
        >
          Services
        </RouterLink>
        <RouterLink
          to="/contact"
          class="block py-2 text-gray-700 hover:text-blue-600"
          @click="isOpen = false"
        >
          Contact
        </RouterLink>

        <div class="border-t border-gray-200 mt-3 pt-3">
          <span v-if="isLoggedIn" class="block mb-2 text-gray-700">
            Hello, <span class="font-semibold">{{ name }}</span>
          </span>
          <button
            @click="toggleLogin"
            class="rounded-full bg-blue-600 text-white px-6 py-2 hover:bg-blue-700 transition"
          >
            {{ isLoggedIn ? 'Logout' : 'Login' }}
          </button>
        </div>
      </nav>
    </div>
  </header>

  <main>
    <RouterView />
  </main>
</template>
