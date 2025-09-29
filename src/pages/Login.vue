  <script setup>
import { ref, computed } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import { setUser } from "@/store/useStore";

const router = useRouter();

// ==================================================
// UI state
// ==================================================
const currentPage = ref("login");
const previousPage = ref("");
const loading = ref(false);
const error = ref("");

// ==================================================
// Forms
// ==================================================
const login = ref({
  email: "",
  password: "",
});

const signup = ref({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});

const forgot = ref({
  email: "",
});

// ==================================================
// Computed page title
// ==================================================
const currentPageTitle = computed(() => {
  const titles = {
    login: "Login",
    signup: "Sign Up",
    forgot: "Reset Password",
    terms: "Terms of Service",
    privacy: "Privacy Policy",
  };
  return titles[currentPage.value] || "";
});

// ==================================================
// Navigation helpers
// ==================================================
function switchToPage(page) {
  previousPage.value = currentPage.value;
  currentPage.value = page;
  error.value = "";
}

function goBack() {
  if (previousPage.value) {
    currentPage.value = previousPage.value;
    previousPage.value = "";
  } else {
    currentPage.value = "login";
  }
}

// ==================================================
// API calls
// (Adjust baseURL if Laravel runs on another port)
// ==================================================
axios.defaults.baseURL = "http://localhost:8000/api";
axios.defaults.withCredentials = true;

async function handleLogin() {
  error.value = "";
  if (!login.value.email || !login.value.password) {
    error.value = "Please fill in all fields";
    return;
  }

  try {
    loading.value = true;
    const  res = await axios.post("/login", {
      email: login.value.email,
      password: login.value.password,
    });

    if (!res.data.token) {
      throw new Error("No token returned from server");
    }
     
    setUser(res.data.user,res.data.token); 
    //  user.value = res.data.user;
    alert("Login successful!");
    router.push("/"); // redirect to home
  } catch (e) {
    error.value = e.response?.data?.message || "Login failed";
  } finally {
    loading.value = false;
  }
}

async function handleSignup() {
  error.value = "";
  if (
    !signup.value.name ||
    !signup.value.email ||
    !signup.value.password ||
    !signup.value.confirmPassword
  ) {
    error.value = "Please fill in all fields";
    return;
  }

  if (signup.value.password !== signup.value.confirmPassword) {
    error.value = "Passwords do not match";
    return;
  }

  try {
    loading.value = true;
    const { data } = await axios.post("/register", {
      name: signup.value.name,
      email: signup.value.email,
      password: signup.value.password,
      password_confirmation: signup.value.confirmPassword,
    });
    localStorage.setItem("token", data.token);
    alert("Account created successfully!");
    router.push("/");
  } catch (e) {
    error.value = e.response?.data?.message || "Registration failed";
  } finally {
    loading.value = false;
  }
}

async function handleForgotPassword() {
  error.value = "";
  if (!forgot.value.email) {
    error.value = "Please enter your email address";
    return;
  }

  try {
    loading.value = true;
    await axios.post("/forgot-password", {
      email: forgot.value.email,
    });
    alert("Password reset link sent! Check your email.");
    switchToPage("login");
  } catch (e) {
    error.value = e.response?.data?.message || "Request failed";
  } finally {
    loading.value = false;
  }
}
</script>






<template>
    <div class="bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen flex items-center justify-center p-4">
    <div id="app" class="w-full max-w-md">
        <!-- Navigation -->
        <div v-if="currentPage !== 'login' && currentPage !== 'signup'" class="flex justify-between items-center mb-6">
            <button @click="goBack" class="flex items-center text-indigo-600 hover:text-indigo-800 transition">
                <i class="fas fa-arrow-left mr-2"></i> Back
            </button>
            <div class="text-sm text-gray-600">{{ currentPageTitle }}</div>
        </div>

        <!-- Toggle between Login and Signup (only show on auth pages) -->
        <div v-if="currentPage === 'login' || currentPage === 'signup'" class="flex justify-center mb-8">
            <div class="bg-white rounded-full p-1 shadow-md flex">
                <button 
                    @click="switchToPage('login')"
                    :class="{'bg-indigo-600 text-white': currentPage === 'login', 'text-gray-700': currentPage !== 'login'}"
                    class="px-6 py-2 rounded-full focus:outline-none btn-transition font-medium"
                >
                    Login
                </button>
                <button 
                    @click="switchToPage('signup')"
                    :class="{'bg-indigo-600 text-white': currentPage === 'signup', 'text-gray-700': currentPage !== 'signup'}"
                    class="px-6 py-2 rounded-full focus:outline-none btn-transition font-medium"
                >
                    Create New Account
                </button>
            </div>
        </div>

        <!-- Page Content -->
        <transition name="page-transition" mode="out-in">
            <!-- Login Page -->
            <div v-if="currentPage === 'login'" key="login" class="bg-white p-8 rounded-xl auth-card">
                <div class="text-center mb-8">
                    <div class="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto">
                        <i class="fas fa-lock text-white text-2xl"></i>
                    </div>
                    <h2 class="mt-4 text-2xl font-bold text-gray-800">Welcome Back</h2>
                    <p class="mt-2 text-gray-600">Sign in to access your account</p>
                </div>

                <form @submit.prevent="handleLogin" class="space-y-5">
                    <div>
                        <label for="login-email" class="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-envelope text-gray-400"></i>
                            </div>
                            <input 
                                id="login-email" 
                                v-model="login.email" 
                                type="email" 
                                required 
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                                placeholder="you@example.com"
                            >
                        </div>
                    </div>

                    <div>
                        <label for="login-password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-lock text-gray-400"></i>
                            </div>
                            <input 
                                id="login-password" 
                                v-model="login.password" 
                                type="password" 
                                required 
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                                placeholder="••••••••"
                            >
                        </div>
                        <div class="mt-1 text-right">
                            <a @click.prevent="switchToPage('forgot')" class="text-sm text-indigo-600 hover:text-indigo-500 cursor-pointer">Forgot password?</a>
                        </div>
                    </div>

                    <div class="flex items-center">
                        <input 
                            id="remember-me" 
                            type="checkbox" 
                            class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                        >
                        <label for="remember-me" class="ml-2 block text-sm text-gray-700">
                            Remember me
                        </label>
                    </div>

                    <button 
                        type="submit" 
                        class="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition font-medium"
                    >
                        Sign in
                    </button>
                </form>

                <div class="mt-6">
                    <div class="relative">
                        <div class="absolute inset-0 flex items-center">
                            <div class="w-full border-t border-gray-300"></div>
                        </div>
                        <div class="relative flex justify-center text-sm">
                            <span class="px-2 bg-white text-gray-500">Or continue with</span>
                        </div>
                    </div>

                    <div class="mt-6 grid grid-cols-2 gap-3">
                        <button class="btn-social bg-blue-600 hover:bg-blue-700">
                            <i class="fab fa-facebook-f text-white"></i>
                            <span class="ml-2 text-white">Facebook</span>
                        </button>
                        <button class="btn-social bg-white hover:bg-gray-50 border border-gray-300">
                            <i class="fab fa-google text-red-500"></i>
                            <span class="ml-2 text-gray-700">Google</span>
                        </button>
                    </div>
                </div>
                
                <div class="mt-8 text-center text-sm text-gray-600">
                    By signing in, you agree to our 
                    <a @click.prevent="switchToPage('terms')" class="text-indigo-600 hover:text-indigo-500 cursor-pointer">Terms</a> 
                    and 
                    <a @click.prevent="switchToPage('privacy')" class="text-indigo-600 hover:text-indigo-500 cursor-pointer">Privacy Policy</a>
                </div>
            </div>

            <!-- Signup Page -->
            <div v-else-if="currentPage === 'signup'" key="signup" class="bg-white p-8 rounded-xl auth-card">
                <div class="text-center mb-8">
                    <div class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                        <i class="fas fa-user-plus text-white text-2xl"></i>
                    </div>
                    <h2 class="mt-4 text-2xl font-bold text-gray-800">Create Account</h2>
                    <p class="mt-2 text-gray-600">Join us to get started</p>
                </div>

                <form @submit.prevent="handleSignup" class="space-y-5">
                    <div>
                        <label for="signup-name" class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-user text-gray-400"></i>
                            </div>
                            <input 
                                id="signup-name" 
                                v-model="signup.name" 
                                type="text" 
                                required 
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                                placeholder="John Doe"
                            >
                        </div>
                    </div>

                    <div>
                        <label for="signup-email" class="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-envelope text-gray-400"></i>
                            </div>
                            <input 
                                id="signup-email" 
                                v-model="signup.email" 
                                type="email" 
                                required 
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                                placeholder="you@example.com"
                            >
                        </div>
                    </div>

                    <div>
                        <label for="signup-password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-lock text-gray-400"></i>
                            </div>
                            <input 
                                id="signup-password" 
                                v-model="signup.password" 
                                type="password" 
                                required 
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                                placeholder="••••••••"
                            >
                        </div>
                    </div>

                    <div>
                        <label for="signup-confirm-password" class="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-lock text-gray-400"></i>
                            </div>
                            <input 
                                id="signup-confirm-password" 
                                v-model="signup.confirmPassword" 
                                type="password" 
                                required 
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                                placeholder="••••••••"
                            >
                        </div>
                    </div>

                    <div class="flex items-center">
                        <input 
                            id="terms" 
                            type="checkbox" 
                            class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                        >
                        <label for="terms" class="ml-2 block text-sm text-gray-700">
                            I agree to the <a @click.prevent="switchToPage('terms')" class="text-indigo-600 hover:text-indigo-500 cursor-pointer">Terms</a> and <a @click.prevent="switchToPage('privacy')" class="text-indigo-600 hover:text-indigo-500 cursor-pointer">Privacy Policy</a>
                        </label>
                    </div>

                    <button 
                        type="submit" 
                        class="w-full cursor-pointer bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition font-medium"
                    >
                        Create Account
                    </button>
                </form>

                <div class="mt-6 text-center">
                    <p class="text-sm text-gray-600">
                        Already have an account? 
                        <a @click.prevent="switchToPage('login')" class="text-indigo-600 hover:text-indigo-500 cursor-pointer font-medium">Sign in</a>
                    </p>
                </div>
            </div>





            <!-- Forgot Password Page -->
            <div v-else-if="currentPage === 'forgot'" key="forgot" class="bg-white p-8 rounded-xl auth-card">
                <div class="text-center mb-8">
                    <div class="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto">
                        <i class="fas fa-key text-white text-2xl"></i>
                    </div>
                    <h2 class="mt-4 text-2xl font-bold text-gray-800">Reset Password</h2>
                    <p class="mt-2 text-gray-600">Enter your email to reset your password</p>
                </div>

                <form @submit.prevent="handleForgotPassword" class="space-y-6">
                    <div>
                        <label for="forgot-email" class="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-envelope text-gray-400"></i>
                            </div>
                            <input 
                                id="forgot-email" 
                                v-model="forgot.email" 
                                type="email" 
                                required 
                                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                                placeholder="you@example.com"
                            >
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        class="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition font-medium"
                    >
                        Send Reset Link
                    </button>
                </form>

                <div class="mt-6 text-center">
                    <p class="text-sm text-gray-600">
                        Remember your password? 
                        <a @click.prevent="switchToPage('login')" class="text-indigo-600 hover:text-indigo-500 cursor-pointer font-medium">Sign in</a>
                    </p>
                </div>
            </div>

            <!-- Terms of Service Page -->
            <div v-else-if="currentPage === 'terms'" key="terms" class="bg-white p-8 rounded-xl auth-card">
                <h2 class="text-2xl font-bold text-gray-800 mb-6">Terms of Service</h2>
                
                <div class="prose prose-sm max-w-none text-gray-700">
                    <p class="font-semibold">Last updated: October 15, 2023</p>
                    
                    <h3 class="text-lg font-semibold mt-6">1. Agreement to Terms</h3>
                    <p>By accessing and using our services, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
                    
                    <h3 class="text-lg font-semibold mt-6">2. Use License</h3>
                    <p>Permission is granted to temporarily use our services for personal, non-commercial transitory viewing only.</p>
                    
                    <h3 class="text-lg font-semibold mt-6">3. Account Creation</h3>
                    <p>When you create an account with us, you must provide accurate and complete information. You are responsible for safeguarding your password.</p>
                    
                    <h3 class="text-lg font-semibold mt-6">4. User Content</h3>
                    <p>You retain all rights to any content you submit but grant us a license to use that content for providing our services.</p>
                    
                    <h3 class="text-lg font-semibold mt-6">5. Limitations</h3>
                    <p>In no event shall we be liable for any damages arising out of the use or inability to use our services.</p>
                    
                    <h3 class="text-lg font-semibold mt-6">6. Changes</h3>
                    <p>We reserve the right to modify these terms at any time. We will provide notice of significant changes.</p>
                </div>
                
                <div class="mt-8 text-center">
                    <p class="text-sm text-gray-600">
                        Have questions? Contact us at <span class="text-indigo-600">support@yourapp.com</span>
                    </p>
                </div>
            </div>

            <!-- Privacy Policy Page -->
            <div v-else-if="currentPage === 'privacy'" key="privacy" class="bg-white p-8 rounded-xl auth-card">
                <h2 class="text-2xl font-bold text-gray-800 mb-6">Privacy Policy</h2>
                
                <div class="prose prose-sm max-w-none text-gray-700">
                    <p class="font-semibold">Last updated: October 15, 2023</p>
                    
                    <h3 class="text-lg font-semibold mt-6">1. Information We Collect</h3>
                    <p>We collect information you provide directly to us, such as when you create an account, including your name, email address, and any other information you choose to provide.</p>
                    
                    <h3 class="text-lg font-semibold mt-6">2. How We Use Your Information</h3>
                    <p>We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to protect our users.</p>
                    
                    <h3 class="text-lg font-semibold mt-6">3. Sharing of Information</h3>
                    <p>We do not sell your personal information. We may share information with vendors and service providers who need access to provide services on our behalf.</p>
                    
                    <h3 class="text-lg font-semibold mt-6">4. Data Security</h3>
                    <p>We implement appropriate security measures to protect your personal information from unauthorized access.</p>
                    
                    <h3 class="text-lg font-semibold mt-6">5. Your Choices</h3>
                    <p>You may update or delete your account information at any time by signing into your account. You may also opt-out of receiving promotional communications.</p>
                    
                    <h3 class="text-lg font-semibold mt-6">6. Changes to This Policy</h3>
                    <p>We may change this privacy policy from time to time. We will post any changes on this page with an updated revision date.</p>
                </div>
                
                <div class="mt-8 text-center">
                    <p class="text-sm text-gray-600">
                        Have questions? Contact us at <span class="text-indigo-600">privacy@yourapp.com</span>
                    </p>
                </div>
            </div>
        </transition>
    </div>
</div>
</template>


    <style>
        .page-transition-enter-active, .page-transition-leave-active {
            transition: opacity 0.3s, transform 0.4s;
        }
        .page-transition-enter, .page-transition-leave-to {
            opacity: 0;
            transform: translateY(20px);
        }
        .btn-transition {
            transition: all 0.3s ease;
        }
        .auth-card {
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
    </style>

