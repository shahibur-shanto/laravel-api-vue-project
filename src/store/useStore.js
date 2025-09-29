import { ref, computed } from "vue";

export const user = ref(JSON.parse(localStorage.getItem("user")) || null);
export const token = ref(localStorage.getItem("token") || null);

export const isLoggedIn = computed(() => !!user.value);

export function setUser(u, t) {
  user.value = u;
  token.value = t;
  localStorage.setItem("user", JSON.stringify(u));
  localStorage.setItem("token", t);
}

export function logout() {
  user.value = null;
  token.value = null;
  localStorage.removeItem("user");
  localStorage.removeItem("token");
}