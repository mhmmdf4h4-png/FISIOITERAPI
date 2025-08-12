<template>
  <div class="min-h-screen bg-white flex">
    <!-- Sidebar Admin -->
    <sidebarAdmin @navigate="handleNavigation" />

    <!-- Konten Absensi -->
    <div class="flex-1 flex items-center justify-center p-4">
      <div class="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg overflow-hidden">
        <!-- Header -->
        <h2 class="text-3xl font-extrabold mb-4 text-center text-cyan-700 tracking-tight">
          📸 Absensi Harian
        </h2>
        <p class="text-center text-gray-600 mb-6">
          Silakan ambil selfie untuk melakukan absensi
        </p>

        <!-- Webcam & Selfie -->
        <transition name="fade">
          <div class="space-y-4">
            <video ref="video" autoplay playsinline class="w-full rounded-lg shadow-md border"></video>

            <div v-if="selfiePreview" class="mt-2">
              <img :src="selfiePreview" alt="Preview" class="rounded-lg shadow-md" />
            </div>

            <div class="flex gap-3">
              <button
                @click="takeSelfie"
                class="flex-1 py-2 bg-cyan-700 hover:bg-cyan-600 transition text-white rounded-lg shadow"
              >
                📷 Ambil Selfie
              </button>
              <button
                v-if="selfiePreview"
                @click="submitAbsensi"
                class="flex-1 py-2 bg-blue-600 hover:bg-blue-700 transition text-white rounded-lg shadow"
              >
                ✅ Simpan Absen
              </button>
            </div>
          </div>
        </transition>

        <!-- QR Code -->
        <transition name="fade">
          <div v-if="qrCodeData" class="mt-6 text-center">
            <img :src="qrCodeData" alt="QR Code" class="mx-auto w-32 h-32 animate-pulse" />
            <p class="mt-2 text-gray-500 text-sm">Scan untuk autentikasi</p>
          </div>
        </transition>

        <!-- Daftar Absensi -->
        <div class="mt-8">
          <h3 class="font-semibold text-lg mb-2">📋 Absensi Hari Ini</h3>
          <transition-group name="list" tag="ul">
            <li
              v-for="(entry, index) in absensi"
              :key="index"
              class="flex items-center gap-3 bg-gray-50 p-2 rounded-lg shadow-sm mb-2"
            >
              <img :src="entry.photo" class="w-10 h-10 rounded-full border shadow" />
              <div class="flex-1">
                <p class="font-medium">{{ entry.name }}</p>
                <p class="text-sm text-green-600">{{ entry.time }}</p>
              </div>
            </li>
            <li
              v-if="absensi.length === 0"
              key="empty"
              class="py-2 text-gray-400 text-center"
            >
              Belum ada absen hari ini
            </li>
          </transition-group>
        </div>

        <!-- Toast -->
        <transition name="fade">
          <div
            v-if="toastMessage"
            class="fixed bottom-5 right-5 bg-black text-white px-4 py-2 rounded-lg shadow-lg"
          >
            {{ toastMessage }}
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import QRCode from "qrcode";
import sidebarAdmin from '@/components/sidebarAdmin.vue';

// Refs & Data
const video = ref(null);
const selfiePreview = ref(null);
const absensi = ref([]);
const qrCodeData = ref(null);
const toastMessage = ref("");
const defaultName = "Pengunjung"; // Nama default

// Fungsi untuk navigasi sidebar
function handleNavigation(page) {
  console.log("Navigasi ke:", page);
}

// Aktifkan kamera
onMounted(async () => {
  try {
    if (navigator.mediaDevices?.getUserMedia) {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      video.value.srcObject = stream;
    } else {
      showToast("Kamera tidak tersedia di perangkat ini");
    }
  } catch (err) {
    console.error("Gagal mengakses kamera:", err);
    showToast("Gagal mengakses kamera");
  }
  generateQr();
});

// Ambil foto dari video
function takeSelfie() {
  if (!video.value) return;
  const canvas = document.createElement("canvas");
  canvas.width = video.value.videoWidth;
  canvas.height = video.value.videoHeight;
  canvas.getContext("2d").drawImage(video.value, 0, 0);
  selfiePreview.value = canvas.toDataURL("image/png");
}

// Simpan absensi
function submitAbsensi() {
  if (!selfiePreview.value) return;
  const now = new Date();
  const time = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  absensi.value.unshift({
    name: defaultName,
    time,
    photo: selfiePreview.value,
  });
  selfiePreview.value = null;
  showToast("✅ Absensi berhasil!");
}

// Buat QR Code
async function generateQr() {
  const data = `ABSEN:${defaultName}:${new Date().toISOString().slice(0, 10)}`;
  qrCodeData.value = await QRCode.toDataURL(data);
}

// Tampilkan toast
function showToast(msg) {
  toastMessage.value = msg;
  setTimeout(() => {
    toastMessage.value = "";
  }, 2000);
}
</script>

<style scoped>
/* Animasi fade */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
/* Animasi list */
.list-enter-active, .list-leave-active {
  transition: all 0.3s ease;
}
.list-enter-from {
  opacity: 0;
  transform: translateY(5px);
}
.list-leave-to {
  opacity: 0;
  transform: translateY(5px);
}
</style>
