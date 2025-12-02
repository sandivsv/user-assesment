<template>
  <div class="min-h-screen flex items-center justify-center">
    <div class="w-full max-w-md p-6 bg-white rounded shadow">
      <h2 class="text-xl font-semibold mb-4">Login</h2>

      <form @submit.prevent="onSubmit" class="space-y-4">
        <input v-model="username" placeholder="username" class="w-full px-3 py-2 border rounded" />
        <input v-model="password" type="password" placeholder="password" class="w-full px-3 py-2 border rounded" />
        <button type="submit" class="w-full bg-gray-700 text-white py-2 rounded">Login</button>

        <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>

        <div class="text-xs text-gray-500 mt-2">
          Use <span class="font-medium">UserID: admin, Password: admin123</span> to login.
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '@/stores/authStore';
import { useRouter } from 'vue-router';

const username = ref('');
const password = ref('');
const error = ref('');
const auth = useAuthStore();
const router = useRouter();

function onSubmit() {
  error.value = '';
  const ok = auth.login(username.value.trim(), password.value);
  if (ok) {
    router.push({ name: 'search' });
  } else {
    error.value = 'Invalid credentials';
  }
}
</script>
