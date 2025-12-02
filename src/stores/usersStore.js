import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUsersStore = defineStore('users', () => {
  const users = ref([]);
  const fields = ref([]);
  const loading = ref(false);

  async function fetchUsers(searchName = '', selectFieldsArg = ['firstName','lastName','age']) {
    try {
      loading.value = true;
      const fieldsArray = Array.isArray(selectFieldsArg)
        ? selectFieldsArg
        : String(selectFieldsArg).split(',').map(s => s.trim()).filter(Boolean);

      const selectParam = fieldsArray.join(',') || 'firstName,lastName';

      const url = searchName
        ? `https://dummyjson.com/users/search?q=${searchName}&select=${selectParam}`
        : `https://dummyjson.com/users?select=${selectParam}`;

      const res = await fetch(url);
      const data = await res.json();
      users.value = data.users || [];

      if (users.value.length) {
        fields.value = Object.keys(users.value[0]);
      } else {
        fields.value = fieldsArray;
      }
    } catch (err) {
      console.error('fetchUsers error', err);
      users.value = [];
      fields.value = [];
    } finally {
      loading.value = false;
    }
  }

  function filterByStart(prefix = '') {
    if (!prefix) return users.value;
    const p = prefix.toLowerCase();
    return users.value.filter(u => (u.firstName || '').toLowerCase().startsWith(p));
  }

  function sortByField(data, key, direction = 'asc') {
    if (!key) return data;

    return [...data].sort((a, b) => {
      if (direction === 'asc') {
        return (a[key] ?? 0) - (b[key] ?? 0);
      } else {
        return (b[key] ?? 0) - (a[key] ?? 0);
      }
    });

  }

  return { 
    loading,
    users,
    fields,
    fetchUsers,
    filterByStart,
    sortByField
  };
});
