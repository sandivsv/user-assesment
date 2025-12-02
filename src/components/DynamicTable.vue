<template>
  <div class="overflow-auto bg-white rounded shadow">
    <table class="min-w-full text-sm border-collapse">
      <thead class="bg-gray-800 text-white">
        <tr>
          <th
            v-for="field in fields"
            :key="field"
            class="px-3 py-2 text-left capitalize"
          >
            {{ field }}
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-if="loading">
          <td :colspan="fields.length" class="p-6 text-center text-gray-500">
            <Loader :message="loadingMessage" />
          </td>
        </tr>

        <tr v-else-if="!data || data.length === 0">
          <td :colspan="fields.length" class="p-4 text-center text-sm text-gray-500">
            No results.
          </td>
        </tr>

        <tr
          v-else
          v-for="(row, idx) in data"
          :key="idx"
          class="odd:bg-white even:bg-gray-50 transition duration-150 ease-in-out hover:bg-blue-50"
        >
          <td v-for="field in fields" :key="field" class="px-3 py-2 align-top">
            <div v-if="field === 'image' && row[field]" class="w-12 h-12 overflow-hidden rounded">
              <img :src="row[field]" alt="img" class="w-full h-full object-cover" />
            </div>

            <div v-else class="truncate max-w-xs">
              {{ formatCell(row[field]) }}
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { defineProps } from "vue";
import Loader from '@/components/Loader.vue';

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  fields: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  loadingMessage: {
    type: String,
    default: 'Loading data...'
  }
});

function formatCell(value) {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "object") {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
  return value;
}
</script>

<style scoped>
.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>