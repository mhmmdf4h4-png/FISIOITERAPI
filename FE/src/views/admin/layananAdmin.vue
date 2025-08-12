<template>
    <div class="bg-slate-100 font-sans ">
        <div class="flex h-screen">
            <sidebarAdmin @navigate="handleNavigation" />


            <div class="flex-1 flex flex-col overflow-hidden">
                <main class="flex-1 overflow-y-auto p-6 md:p-8">
                    <div class="p-6 flex-grow">
                        <header class="mb-12 text-center">
                            <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-gray-800">
                                Manajemen Paket Layanan
                            </h1>
                            <p class="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
                                Kelola paket fisioterapi dengan antarmuka yang bersih, profesional, dan intuitif.
                            </p>
                        </header>

                        <!-- tombol tambah -->
                        <div class="mb-10 flex justify-end">
                            <button @click="openAddModal" type="button"
                                class="flex items-center gap-2 px-5 py-3 rounded-lg shadow-sm text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-300 transition-all duration-300 transform hover:scale-105">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20"
                                    fill="currentColor">
                                    <path
                                        d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
                                </svg>
                                <span>Tambah Paket</span>
                            </button>
                        </div>

                        <!-- LIST PAKET -->
                        <TransitionGroup v-if="packages.length > 0" name="list" tag="div"
                            class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <div v-for="(pkg, index) in packages" :key="pkg.id"
                                class="bg-white rounded-xl border border-gray-200 flex flex-col transition-all duration-500 ease-out hover:border-teal-400 hover:shadow-lg relative"
                                :class="isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'"
                                :style="{ transitionDelay: `${index * 100}ms` }">
                                <div v-if="pkg.isPopular"
                                    class="absolute top-0 left-0 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg shadow">
                                    POPULER
                                </div>

                                <div class="p-6 text-center border-b border-gray-200">
                                    <h3 class="text-xl font-bold text-gray-800">{{ pkg.name }}</h3>
                                    <p class="mt-4">
                                        <span class="text-4xl font-extrabold text-gray-900 tracking-tight">
                                            {{ formatCurrency(pkg.price, true) }}
                                        </span>
                                        <span class="text-base font-medium text-gray-500">/{{ pkg.period }}</span>
                                    </p>
                                </div>

                                <div class="p-6 flex-grow">
                                    <p class="text-sm text-gray-500 mb-5 text-center">{{ pkg.description }}</p>
                                    <ul class="space-y-3 text-gray-600">
                                        <li v-for="(feature, idx) in pkg.features" :key="idx" class="flex items-start">
                                            <svg class="h-5 w-5 text-teal-500 mr-3 flex-shrink-0 mt-0.5" fill="none"
                                                viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                    d="M4.5 12.75l6 6 9-13.5" />
                                            </svg>
                                            <span>{{ feature }}</span>
                                        </li>
                                    </ul>
                                </div>

                                <div class="bg-gray-50 p-4 mt-auto rounded-b-xl">
                                    <div class="flex justify-center items-center gap-4">
                                        <button @click="openEditModal(pkg)"
                                            class="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-teal-600 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20"
                                                fill="currentColor">
                                                <path
                                                    d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                                                <path fill-rule="evenodd"
                                                    d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                            <span>Edit</span>
                                        </button>
                                        <span class="text-gray-300">|</span>
                                        <button @click="deletePackage(pkg.id)"
                                            class="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-red-600 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20"
                                                fill="currentColor">
                                                <path fill-rule="evenodd"
                                                    d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                            <span>Hapus</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </TransitionGroup>

                        <!-- EMPTY STATE -->
                        <div v-else class="text-center py-20 px-6 bg-white rounded-xl border border-gray-200">
                            <svg xmlns="http://www.w3.org/2000/svg" class="mx-auto h-16 w-16 text-gray-300" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                            </svg>
                            <h3 class="mt-4 text-lg font-semibold text-gray-800">Daftar Paket Kosong</h3>
                            <p class="mt-2 text-sm text-gray-500">Mulai dengan menambahkan paket layanan pertama Anda.
                            </p>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import sidebarAdmin from '@/components/sidebarAdmin.vue';

const isMounted = ref(false);
const packages = ref([
    { id: 2, name: "Paket Bulanan", description: "Pilihan terbaik untuk hasil yang signifikan.", price: 850000, period: "bulan", features: ["10 Sesi Terpandu", "Laporan Progres Detail", "Konsultasi Personal"], isPopular: true },
    { id: 1, name: "Paket Mingguan", description: "Ideal untuk uji coba atau kebutuhan jangka pendek.", price: 250000, period: "minggu", features: ["2 Sesi Terpandu", "Laporan Progres Mingguan"], isPopular: false },
    { id: 3, name: "Paket Tahunan", description: "Komitmen penuh untuk transformasi total.", price: 9000000, period: "tahun", features: ["Sesi Tak Terbatas", "Analisis Tahunan", "Prioritas Jadwal"], isPopular: false }
]);

const isModalOpen = ref(false);
const isEditing = ref(false);
const defaultPackage = { id: null, name: '', description: '', price: 0, period: '', features: [], isPopular: false };
const currentPackage = ref({ ...defaultPackage });

onMounted(() => {
    setTimeout(() => { isMounted.value = true; }, 100);
});

const featuresAsText = computed({
    get: () => currentPackage.value.features.join('\n'),
    set: (value) => { currentPackage.value.features = value.split('\n').filter(f => f.trim() !== ''); }
});

const formatCurrency = (value, compact = false) => {
    if (compact) {
        if (value >= 1000000) return `Rp${value / 1000000}jt`;
        if (value >= 1000) return `Rp${value / 1000}rb`;
    }
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
};

const openAddModal = () => {
    isEditing.value = false;
    currentPackage.value = { ...defaultPackage };
    isModalOpen.value = true;
};

const openEditModal = (pkg) => {
    isEditing.value = true;
    currentPackage.value = JSON.parse(JSON.stringify(pkg));
    isModalOpen.value = true;
};

const closeModal = () => { isModalOpen.value = false; };

const savePackage = () => {
    if (isEditing.value) {
        const index = packages.value.findIndex(p => p.id === currentPackage.value.id);
        if (index !== -1) packages.value[index] = { ...currentPackage.value };
    } else {
        currentPackage.value.id = Date.now();
        packages.value.unshift({ ...currentPackage.value });
    }
    closeModal();
};

const deletePackage = (packageId) => {
    if (confirm('Apakah Anda yakin ingin menghapus paket ini?')) {
        packages.value = packages.value.filter(p => p.id !== packageId);
    }
};

const handleNavigation = (route) => {
    // Disini bisa disesuaikan sesuai kebutuhan navigasi Inertia atau Vue Router
    console.log('Navigasi ke:', route);
};
</script>