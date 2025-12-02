<template>
  <div class="w-full flex items-center justify-center py-6">
    <div class="flex items-center gap-3">
      <span class="loader-dot"></span>
      <span class="loader-dot"></span>
      <span class="loader-dot"></span>
      <span v-if="message" class="text-sm text-gray-600">{{ message }}</span>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  message: { 
    type: String, 
    default: 'Loading data...' 
  }
});
</script>

<style scoped>
.loader-dot {
  width: 8px;
  height: 8px;
  background-color: #4b5563;
  border-radius: 50%;
  display: inline-block;
  animation: loader-blink 1.2s infinite ease-in-out;
}
.loader-dot:nth-child(1) { animation-delay: 0s; }
.loader-dot:nth-child(2) { animation-delay: 0.15s; }
.loader-dot:nth-child(3) { animation-delay: 0.3s; }

@keyframes loader-blink {
  0%   { opacity: 0.2; transform: scale(0.85); }
  50%  { opacity: 1;   transform: scale(1.15); }
  100% { opacity: 0.2; transform: scale(0.85); }
}
</style>
