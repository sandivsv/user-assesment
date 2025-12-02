import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '@/views/LoginView.vue';
import SearchUsersView from '@/views/SearchUsersView.vue';
import { useAuthStore } from '@/stores/authStore';


const routes = [
  { path: '/', redirect: '/search' },
  { path: '/login', name: 'login', component: LoginView },
  {
    path: '/search',
    name: 'search',
    component: SearchUsersView,
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login' };
  }

  if (to.name === 'login' && auth.isAuthenticated) {
    return { name: 'search' };
  }

  return true;
});

export default router;
