<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Sidebar -->
    <sidebarAdmin @navigate="handleNavigation" />

    <!-- Konten -->
    <div class="flex-1 p-6">
      <h1 class="text-2xl font-bold text-gray-700 mb-4">📋 Data Absensi Karyawan</h1>

      <!-- Filter & Search -->
      <div class="flex flex-wrap gap-3 mb-4">
        <input
          type="date"
          v-model="filterDate"
          class="px-3 py-2 border rounded-lg shadow-sm"
        />
        <input
          type="text"
          v-model="searchName"
          placeholder="Cari nama karyawan..."
          class="flex-1 px-3 py-2 border rounded-lg shadow-sm"
        />
      </div>

      <!-- Tabel Absensi -->
      <div class="bg-white shadow-lg rounded-lg overflow-hidden">
        <table class="min-w-full text-sm">
          <thead class="bg-cyan-700 text-white">
            <tr>
              <th class="py-3 px-4 text-left">Foto</th>
              <th class="py-3 px-4 text-left">Nama</th>
              <th class="py-3 px-4 text-left">Tanggal</th>
              <th class="py-3 px-4 text-left">Waktu</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(absen, index) in filteredAbsensi"
              :key="index"
              class="border-b hover:bg-gray-50 transition"
            >
              <td class="py-2 px-4">
                <img
                  :src="absen.photo"
                  alt="Selfie"
                  class="w-12 h-12 rounded-full border shadow-sm"
                />
              </td>
              <td class="py-2 px-4 font-medium">{{ absen.name }}</td>
              <td class="py-2 px-4">{{ absen.date }}</td>
              <td class="py-2 px-4 text-green-600">{{ absen.time }}</td>
            </tr>
            <tr v-if="filteredAbsensi.length === 0">
              <td colspan="4" class="text-center text-gray-400 py-4">
                Tidak ada data absensi
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import sidebarAdmin from "@/components/sidebarAdmin.vue";

// Data dummy (nanti ganti dari API/backend)
const absensi = ref([
  {
    name: "Budi Santoso",
    date: "2025-08-12",
    time: "08:15",
    photo: "https://via.placeholder.com/100",
  },
  {
    name: "Siti Aisyah",
    date: "2025-08-12",
    time: "08:20",
    photo: "https://via.placeholder.com/100",
  },
  {
    name: "Rudi Hartono",
    date: "2025-08-11",
    time: "08:10",
    photo: "https://via.placeholder.com/100",
  },
]);

// Filter state
const filterDate = ref("");
const searchName = ref("");

// Filtered Data
const filteredAbsensi = computed(() => {
  return absensi.value.filter((a) => {
    const matchDate = filterDate.value ? a.date === filterDate.value : true;
    const matchName = a.name.toLowerCase().includes(searchName.value.toLowerCase());
    return matchDate && matchName;
  });
});

// Fungsi navigasi sidebar
function handleNavigation(page) {
  console.log("Navigasi ke:", page);
}
</script>

<style scoped>
table {
  border-collapse: collapse;
  width: 100%;
}
th,
td {
  text-align: left;
}
</style>
