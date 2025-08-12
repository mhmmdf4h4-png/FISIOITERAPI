<template>
    <aside :class="[
        'bg-cyan-800 text-white flex flex-col fixed md:relative h-screen z-50 transition-all duration-300 ease-in-out',
        isOpen ? 'w-64' : 'w-20'
    ]">
        <!-- Header -->
        <div class="h-16 flex items-center justify-between bg-cyan-900 shadow-md px-4">
            <div class="flex items-center space-x-2 overflow-hidden">
                <i class="fa-solid fa-spa text-teal-400 text-2xl"></i>
                <h1 v-if="isOpen" class="text-lg font-bold text-center">
                    ADMIN FISIOTERAPI
                </h1>
            </div>

            <!-- Tombol Toggle -->
            <button @click="toggleSidebar" class="p-1 rounded hover:bg-cyan-700">
                <i v-if="isOpen" class="fa-solid fa-angle-left text-xl"></i>
                <i v-else class="fa-solid fa-angle-right text-xl"></i>
            </button>
        </div>

        <!-- Menu -->
        <nav class="flex-1 px-2 py-6 space-y-2">
            <a v-for="item in menuItems" :key="item.name" href="#" @click.prevent="goTo(item.target)" :class="[
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                item.target === activeItem ? 'bg-teal-600 font-bold' : 'hover:bg-cyan-900'
            ]">
                <i :class="[item.icon, 'w-5 text-center']"></i>
                <span v-if="isOpen">{{ item.name }}</span>
            </a>
        </nav>

        <!-- Footer -->
        <div class="p-4 border-t border-gray-700 text-center">
            <p v-if="isOpen" class="text-sm text-gray-400">
                © {{ new Date().getFullYear() }} Fisioterapi App
            </p>
        </div>
    </aside>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

const isOpen = ref(true);
const activeItem = ref(route.path);

const toggleSidebar = () => {
    isOpen.value = !isOpen.value;
};

const goTo = (path) => {
    activeItem.value = path;
    router.push(path);
};

const menuItems = ref([
    { name: 'Dashboard', target: '/admin/dashboard', icon: 'fa-solid fa-gauge' },
    { name: 'Paket Layanan', target: '/admin/layananAdmin', icon: 'fa-solid fa-box' },
    { name: 'Riwayat Pasien', target: '/admin/RiwayatPasien', icon: 'fa-solid fa-users' },
    { name: 'Data Kunjungan', target: '/admin/DataKunjungan', icon: 'fa-solid fa-notes-medical' },
    { name: 'Keuangan', target: '/admin/keuangan', icon: 'fa-solid fa-coins' },
    { name: 'Jadwal', target: '/admin/JadwalAdmin', icon: 'fa-solid fa-calendar' },
    { name: 'Absen', target: '/admin/Absen', icon: 'fa-solid fa-book' },
    { name: 'Data Absensi', target: '/admin/DataAbsensi', icon: 'fa-solid fa-book' },
]);
</script>
