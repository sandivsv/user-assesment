<template>
  <div class="p-4 sm:p-6 max-w-6xl mx-auto">
    
    <!-- header: view toggle + logout -->
    <div class="flex items-start sm:items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-3">
        <button :class="viewMode === 'table' ? activeBtn : inactiveBtn" @click="viewMode = 'table'">
          Table View
        </button>

        <button :class="viewMode === 'card' ? activeBtn : inactiveBtn" @click="viewMode = 'card'">
          Card View
        </button>
      </div>

      <div class="flex items-center gap-3">
        <button @click="doLogout" class="px-3 py-2 border rounded">Logout</button>
      </div>
    </div>

    <div class="text-2xl font-semibold mb-6">Search Users</div>
    <!-- buttons to switch panels on small screens -->
    <div class="flex gap-2 mb-4 sm:hidden">
      <button :class="mobilePanel === 'global' ? activeBtn : inactiveBtn"
        class="flex-1" @click="mobilePanel = 'global'"
      >
        Global Search
      </button>
      <button :class="mobilePanel === 'table' ? activeBtn : inactiveBtn"
        class="flex-1" @click="mobilePanel = 'table'"
      >
        Table Controls
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
      <!-- Global search and field selection -->
      <div
        class="col-span-1 lg:col-span-2"
        :class="{ 'hidden': isMobile && mobilePanel === 'table' }"
      >
        <div class="bg-white p-4 rounded shadow">
          <div class="mb-2 text-sm text-gray-600">
            <span class="font-medium">Selected fields will be requested from API:</span>
          </div>

          <!-- selected fields checkboxes -->
          <div class="mt-2 flex flex-wrap gap-2">
            <template v-for="opt in fieldOptions" :key="opt.value">
              <label class="inline-flex items-center gap-2 mr-2">
                <input type="checkbox" :value="opt.value" v-model="selectedFields" class="w-4 h-4" />
                <span class="text-sm capitalize">{{ opt.label }}</span>
              </label>
            </template>
          </div>

          <!-- Search input -->
          <div class="mt-3">
            <input v-model="searchQuery" placeholder="Search name (e.g., James)" class="w-full px-3 py-2 border rounded" />
          </div>

          <div class="mt-3 flex items-center justify-start gap-3">
            <button @click="getData" class="bg-gray-800 text-white px-4 py-2 rounded">Get Data</button>
            <button @click="clearSelection" class="px-3 py-2 border rounded">Clear Selection</button>
          </div>

          <div class="mt-3 text-xs text-gray-500">
            <strong>Note:</strong> Clicking <span class="font-medium">Get Data</span> will call the API and researchQueryuest only the checked fields.
          </div>
        </div>
      </div>

      <!-- Filter and sort (for fetched data) -->
      <div
        class="col-span-1"
        :class="{ 'hidden': isMobile && mobilePanel === 'global' }"
      >
        <div class="p-4 bg-white rounded shadow">
          <div class="mb-2 text-sm font-medium">Filter (applied on fetched data)</div>
          <input v-model="filterPrefix" placeholder="Starts with..." class="w-full px-3 py-2 border rounded mb-3" />

          <div class="mb-2 text-sm font-medium">Sort (client-side)</div>
          <select v-model="sortKey" class="w-full px-3 py-2 border rounded mb-2">
            <option value="">Sort by (none)</option>
            <option key="id" value="id">ID</option>
          </select>
          <select v-model="sortDir" class="w-full px-3 py-2 border rounded">
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>

          <div class="mt-3 flex gap-2">
            <button @click="applyFilterSort" class="bg-gray-700 text-white px-3 py-2 rounded flex-1">Apply</button>
            <button @click="resetView" class="px-3 py-2 border rounded">Reset</button>
          </div>

          <div class="mt-3 text-xs text-gray-500">
            <strong>Note:</strong> Filter & Sort are <em>client-side</em> operations — they work on the data already fetched from the API.
          </div>
        </div>
      </div>
    </div>




    <!-- results -->
    <div v-if="viewMode === 'table'">
      <DynamicTable :data="displayed" :fields="usersStore.fields" :loading="loading" />
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <Loader v-if="loading" class="col-span-3" />
      <UserCard v-else-if="displayed.length" v-for="(data, idx) in displayed" :key="idx" :user="data" :fields="usersStore.fields" :loading="loading" />
      <div v-if="displayed.length === 0" class="text-gray-500">No results.</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, onUnmounted } from 'vue';
import { useUsersStore } from '@/stores/usersStore';
import { useAuthStore } from '@/stores/authStore';
import { useRouter } from 'vue-router';
import DynamicTable from '@/components/DynamicTable.vue';
import UserCard from '@/components/UserCard.vue';
import Loader from '@/components/Loader.vue';

const usersStore = useUsersStore();
const auth = useAuthStore();
const router = useRouter();
const loading = computed(() => usersStore.loading);

// UI state
const searchQuery = ref('');
const filterPrefix = ref('');
const sortKey = ref('');
const sortDir = ref('asc');
const viewMode = ref('table');

// mobile panel state: 'global' shows search+fields, 'table' shows filter/sort
const mobilePanel = ref('global');

// reactive mobile detector
const isMobile = ref(window.innerWidth < 640); // sm breakpoint

function onResize() {
  isMobile.value = window.innerWidth < 640;
}
window.addEventListener('resize', onResize);

onUnmounted(() => {
  window.removeEventListener('resize', onResize);
});

const activeBtn = "px-3 py-2 bg-gray-800 text-white rounded";
const inactiveBtn = "px-3 py-2 bg-gray-200 rounded text-gray-700";

const displayed = ref([]);

// options for selection (label & value)
const fieldOptions = [
  { label: 'first name', value: 'firstName' },
  { label: 'last name', value: 'lastName' },
  { label: 'gender', value: 'gender' },
  { label: 'phone', value: 'phone' },
  { label: 'email', value: 'email' },
  { label: 'image', value: 'image' }
];

// default selected fields
const selectedFields = ref(['firstName', 'lastName']);

// initial fetch
onMounted(async () => {
  try {
    await usersStore.fetchUsers('', selectedFields.value);
    displayed.value = usersStore.users.slice();
  } catch (err) {
    console.error('Initial Fetch Error:', err);
  }
});

watch(usersStore.users,
  (newUsers) => {
    displayed.value = newUsers.slice();
  },
  { deep: true }
);

async function getData() {
  try {
    if (!selectedFields.value || !selectedFields.value.length) {
      alert('Please select at least one field to fetch.');
      return;
    }

    await usersStore.fetchUsers(searchQuery.value.trim(), selectedFields.value);

    // reset client-side filters/sorts state after fetch
    filterPrefix.value = '';
    sortKey.value = '';
    sortDir.value = 'asc';
    displayed.value = usersStore.users.slice();

    if (isMobile.value) mobilePanel.value = 'table';
  } catch (err) {
    console.error('Get Data Error:', err);
  }
}


function clearSelection() {
  selectedFields.value = [];
}

// apply filter and sort on current users
function applyFilterSort() {
  let data = usersStore.filterByStart(filterPrefix.value);

  if (sortKey.value) {
    data = usersStore.sortByField(data, sortKey.value, sortDir.value);
  }

  displayed.value = data;
}

function resetView() {
  filterPrefix.value = '';
  sortKey.value = '';
  sortDir.value = 'asc';
  displayed.value = usersStore.users.slice();
  selectedFields.value = usersStore.fields.slice();
}

function doLogout() {
  auth.logout();
  router.push({ name: 'login' });
}
</script>