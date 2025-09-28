<script setup>
import { ref , onMounted} from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import axios from "axios";
const categories = ref([]);
const loading = ref(true)
const error = ref(null)

// Fetch categories from API on component mount
const fetchCategories = async () => {
  loading.value = true
  try {
    const response = await axios.get("http://localhost:8000/api/category"); // replace with your API URL
    categories.value = response.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
  }
  finally {
    loading.value = false
  }
};

onMounted(() => {
  fetchCategories();
});

// Sample data
const slides = [
  {
    bg: "https://fastly.picsum.photos/id/866/1200/600.jpg?hmac=rcadCENKh4rD6MAp6V_ma-AyWv641M4iiOpe1RyFHeI",
    title: "Welcome to",
    brand: "NoumiMart",
    subtitle: "Best products at the best prices. Shop now!",
    cta: "Shop Now",
    link: "#",
  },
  {
    bg: "https://images.unsplash.com/photo-1707856191983-5f11c95b842b?q=80&w=1200",
    title: "Discover",
    brand: "NoumiMart",
    subtitle: "Amazing deals every week!",
    cta: "Browse Deals",
    link: "#",
  },
  {
    bg: "https://plus.unsplash.com/premium_photo-1690303193898-f9c721d0770b?q=80&w=1200",
    title: "Check Out",
    brand: "NoumiMart",
    subtitle: "Latest arrivals in our store.",
    cta: "Explore Now",
    link: "#",
  },
];

// const categories = [
//   { id: 1, name: "Electronics", image: "https://via.placeholder.com/300x200" },
//   { id: 2, name: "Fashion", image: "https://via.placeholder.com/300x200" },
//   { id: 3, name: "Home & Garden", image: "https://via.placeholder.com/300x200" },
// ];

const featuredProducts = [
  { id: 1, name: "Product One", price: "$25", image: "https://via.placeholder.com/200" },
  { id: 2, name: "Product Two", price: "$30", image: "https://via.placeholder.com/200" },
  { id: 3, name: "Product Three", price: "$15", image: "https://via.placeholder.com/200" },
  { id: 4, name: "Product Four", price: "$50", image: "https://via.placeholder.com/200" },
];

// State
const menuOpen = ref(false);
const cartOpen = ref(false);
const cartItems = ref([]);
const totalItems = ref(0);

function addToCart(product) {
  const existing = cartItems.value.find((p) => p.id === product.id);
  if (existing) existing.quantity++;
  else cartItems.value.push({ ...product, quantity: 1 });
  totalItems.value = cartItems.value.reduce((sum, p) => sum + p.quantity, 0);
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">   

    <!-- Hero Swiper -->
    <section class="relative w-full h-[500px] md:h-[600px] m-0 p-0">
  <Swiper
    :modules="[Autoplay]"
    :autoplay="{ delay: 3000, disableOnInteraction: false }"
    loop
    slides-per-view="1"
    class="h-full w-full"
  >
    <SwiperSlide v-for="(slide, index) in slides" :key="index" class="relative h-full w-full">
      <!-- Background -->
      <div
        class="absolute inset-0 bg-cover bg-center w-full h-full"
        :style="{ backgroundImage: `url('${slide.bg}')` }"
      ></div>
      <div class="absolute inset-0 bg-black/30"></div>

      <!-- Text -->
      <div class="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 text-white">
        <h1 class="text-4xl md:text-5xl font-extrabold mb-4">
          {{ slide.title }} <span class="text-yellow-400">{{ slide.brand }}</span>
        </h1>
        <p class="text-lg mb-6">{{ slide.subtitle }}</p>
        <a :href="slide.link" class="px-6 py-3 bg-white text-blue-600 font-bold rounded hover:bg-gray-200">
          {{ slide.cta }}
        </a>
      </div>
    </SwiperSlide>
  </Swiper>
</section>

    <!-- Categories -->
    <section class="container mx-auto py-12">
    <h2 class="text-2xl font-bold mb-6 text-center">Shop by Category</h2>
    <div v-if="loading">Loading categories...</div>
<div v-if="error">{{ error }}</div>
    <div class="flex flex-wrap justify-center gap-8">
      <div
        v-for="category in categories"
        :key="category.id"
        class="bg-white rounded-lg shadow-md p-4 w-56 flex flex-col items-center"
      >
        <img :src="`${category.image}`" class="w-full h-40 object-cover rounded mb-2" />
        <h3 class="font-bold text-lg text-center">{{ category.name }}</h3>
      </div>
    </div>
  </section>

    <!-- Featured Products -->
    <section class="container mx-auto py-12">
      <h2 class="text-2xl font-bold mb-6 text-center">Featured Products</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="product in featuredProducts" :key="product.id" class="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
          <img :src="product.image" class="w-full h-40 object-cover rounded mb-4" />
          <h3 class="font-bold text-lg text-center">{{ product.name }}</h3>
          <p class="text-gray-700">{{ product.price }}</p>
          <button @click="addToCart(product)" class="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 w-full">Add to Cart</button>
        </div>
      </div>
    </section>
  </div>
</template>
