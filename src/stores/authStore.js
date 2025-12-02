import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem("token") || null);

  function login(username, password) {
    if (username === 'admin' && password === 'admin123') {
      token.value = "test-token-123";
      localStorage.setItem("token", token.value);
      return true;
    }
    return false;
  }

  function logout() {
    token.value = null;
    localStorage.removeItem("token");
  }

  const isAuthenticated = computed(() => !!token.value);

  return { 
    token,
    login,
    logout,
    isAuthenticated
  };
});
