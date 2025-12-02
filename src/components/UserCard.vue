<template>
  <div
    class="border rounded p-4 shadow bg-white flex flex-col cursor-pointer
           transition duration-300 ease-in-out hover:shadow-lg hover:scale-[1.02]"
  >
    <div class="flex items-center gap-3 mb-3">
      <div v-if="user.image" class="w-16 h-16 rounded overflow-hidden flex-shrink-0">
        <img :src="user.image" alt="avatar" class="w-full h-full object-cover" />
      </div>
      <h3 class="font-semibold text-lg">
        {{ user.firstName ?? '-' }} {{ user.lastName ?? '' }}
      </h3>
    </div>

    <div class="text-sm space-y-1 mt-auto">
      <p v-for="field in fieldsToShow" :key="field" class="truncate">
        <span class="font-medium capitalize mr-1">{{ field }}:</span>
        <span>{{ formatCell(user[field]) }}</span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { defineProps, computed } from 'vue';

const props = defineProps({
  user: {
    type: Object,
    required: true
  },
  fields: {
    type: Array,
    required: true
  }
});

const fieldsToShow = computed(() => {
  return props.fields.filter(f => f !== 'image');
});

function formatCell(value) {
  if (value === null || value === undefined || value === '') return '-';
  if (typeof value === 'object') {
    try { return JSON.stringify(value); } catch { return String(value); }
  }
  return value;
}
</script>