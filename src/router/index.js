
import { createRouter, createWebHistory } from "vue-router";

import Home from "@/pages/Home.vue";
import About from "@/pages/About.vue";
import Contact from "@/pages/Contact.vue";
import Service from "@/pages/Service.vue";
import Login from "@/pages/Login.vue";

const routes = [
    {path:'/', component:Home, name:'Home'},
    {path:'/about', component:About, name:'About'},
    { path: "/services", component: Service, name:'Service' },
    { path: "/contact", component: Contact, name:'Contact' },
    { path: "/login", component: Login, name:'Login' },
]

const router = createRouter({
    history:createWebHistory(),
    routes,
});

export default router;