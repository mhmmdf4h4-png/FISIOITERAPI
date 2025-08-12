<template>
    <div class="bg-slate-50 font-sans text-slate-800">
        <div class="flex h-screen">
            <sidebarAdmin @navigate="handleNavigation" />

            <div class="flex-1 flex flex-col overflow-hidden">
                <main class="flex-1 overflow-y-auto p-6 md:p-8">
                    <Transition name="fade-up" mode="out-in">
                        <div :key="activeMenu">
                            <div v-if="activeMenu === 'dashboard'" class="space-y-8">
                                <div class="flex justify-between items-center">
                                    <div>
                                        <h1 class="text-3xl font-bold text-slate-900">Dashboard</h1>
                                        <p class="text-slate-500 mt-1">Selamat datang kembali, Admin!</p>
                                    </div>

                                    <router-link to="/admin/DataKunjungan" class="btn btn-primary">
                                        <i class="fas fa-plus mr-2"></i> Buat Asesmen Baru
                                    </router-link>

                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    <div v-for="stat in stats" :key="stat.title" class="stat-card">
                                        <div class="flex items-center justify-between">
                                            <div>
                                                <p class="text-sm font-medium text-slate-500">{{ stat.title }}</p>
                                                <p class="text-3xl font-bold text-slate-900">{{ stat.value }}</p>
                                            </div>
                                            <div class="stat-icon" :class="stat.iconBg">
                                                <i class="text-2xl" :class="[stat.icon, stat.iconColor]"></i>
                                            </div>
                                        </div>
                                        <div class="mt-4 flex items-center text-sm" :class="stat.changeColor">
                                            <i class="fa-solid fa-arrow-trend-up mr-1.5" v-if="stat.change > 0"></i>
                                            <i class="fa-solid fa-arrow-trend-down mr-1.5" v-if="stat.change < 0"></i>
                                            <span><span class="font-semibold">{{ stat.changeText }}</span> vs bulan
                                                lalu</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="bg-white rounded-xl shadow-sm border border-slate-200">
                                    <div class="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                                        <h3 class="text-lg font-semibold text-slate-900">Asesmen Terbaru</h3>
                                        <a href="#" class="text-sm font-medium text-sky-600 hover:text-sky-800">Lihat
                                            Semua</a>
                                    </div>
                                    <div class="overflow-x-auto">
                                        <table class="min-w-full">
                                            <thead class="bg-slate-50">
                                                <tr>
                                                    <th class="th-cell">Pasien</th>
                                                    <th class="th-cell">Keluhan Utama</th>
                                                    <th class="th-cell text-center">Tingkat Nyeri</th>
                                                    <th class="th-cell">Tanggal</th>
                                                    <th class="th-cell">Status</th>
                                                    <th class="th-cell text-right">Aksi</th>
                                                </tr>
                                            </thead>
                                            <tbody class="divide-y divide-slate-200">
                                                <tr v-for="assessment in recentAssessments" :key="assessment.id"
                                                    class="hover:bg-slate-50 transition-colors duration-200">
                                                    <td class="td-cell">
                                                        <div class="flex items-center">

                                                            <div>
                                                                <div class="font-semibold text-slate-900">{{
                                                                    assessment.nama }}</div>
                                                                <div class="text-xs text-slate-500">{{ assessment.email
                                                                    }}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td class="td-cell">
                                                        <div class="text-sm text-slate-600 max-w-xs truncate"
                                                            :title="assessment.keluhanUtama">{{ assessment.keluhanUtama
                                                            }}</div>
                                                    </td>
                                                    <td class="td-cell text-center">
                                                        <span class="status-pill text-sm"
                                                            :class="getPainLevelClass(assessment.tingkatNyeri)">
                                                            {{ assessment.tingkatNyeri }}/10
                                                        </span>
                                                    </td>
                                                    <td class="td-cell text-sm text-slate-500">
                                                        {{ formatDate(assessment.tanggal) }}
                                                    </td>
                                                    <td class="td-cell">
                                                        <span class="status-pill text-xs"
                                                            :class="getStatusClass(assessment.status)">
                                                            {{ assessment.status }}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <button @click="toggleMenu(assessment.id)"
                                                            class="action-button text-slate-500 hover:bg-slate-200 rounded p-2">
                                                            <i class="fas fa-ellipsis-h"></i>
                                                        </button>
                                                        <div v-if="menuOpen === assessment.id"
                                                            class="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg z-50">
                                                            <button @click="setStatus(assessment.id, 'Diproses')"
                                                                class="w-full text-left px-4 py-2 hover:bg-slate-100">
                                                                Proses
                                                            </button>
                                                            <button @click="setStatus(assessment.id, 'Selesai')"
                                                                class="w-full text-left px-4 py-2 hover:bg-slate-100">
                                                                Selesai
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            <div v-if="activeMenu === 'packages'" class="space-y-8">
                                <h1 class="text-3xl font-bold text-slate-900">Manajemen Paket</h1>
                                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <div v-for="pkg in packages" :key="pkg.id" class="package-card"
                                        :class="{ 'popular': pkg.isPopular }">
                                        <div v-if="pkg.isPopular" class="popular-badge">Paling Populer</div>

                                        <div class="flex justify-between items-start mb-4">
                                            <h3 class="text-xl font-bold text-slate-900">{{ pkg.name }}</h3>
                                            <div class="text-right">
                                                <span class="text-4xl font-bold text-sky-600">{{ pkg.price }}</span>
                                                <span class="text-slate-500 text-sm">/bulan</span>
                                            </div>
                                        </div>
                                        <p class="text-slate-600 mb-6 flex-grow">{{ pkg.description }}</p>
                                        <ul class="space-y-3 mb-8">
                                            <li v-for="feature in pkg.features" :key="feature"
                                                class="flex items-center text-sm text-slate-700">
                                                <i class="fas fa-check-circle text-green-500 mr-3"></i> {{ feature }}
                                            </li>
                                        </ul>
                                        <div
                                            class="mt-auto pt-4 border-t border-slate-200 flex justify-between items-center">
                                            <span class="text-sm font-medium text-slate-500">{{ pkg.subscribers }}
                                                pelanggan</span>
                                            <div class="flex space-x-2">
                                                <button
                                                    class="action-button-solid bg-sky-100 text-sky-700 hover:bg-sky-200">
                                                    <i class="fas fa-edit"></i> <span
                                                        class="hidden sm:inline ml-1">Edit</span>
                                                </button>
                                                <button
                                                    class="action-button-solid bg-red-100 text-red-700 hover:bg-red-200">
                                                    <i class="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div v-if="activeMenu === 'reports'" class="space-y-6">
                                <div
                                    class="bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center h-[70vh]">
                                    <div class="text-center p-10">
                                        <img src="https://raw.githubusercontent.com/google/gemini-pro-systems/main/vision/docs/images/undraw_Analytics_re_dkf8.svg"
                                            alt="Under Construction" class="mx-auto w-64 mb-6">
                                        <h3 class="text-2xl font-bold text-slate-800">Laporan & Analitik Segera Hadir
                                        </h3>
                                        <p class="text-slate-500 mt-2 max-w-md mx-auto">Kami sedang bekerja keras untuk
                                            menyiapkan fitur analitik yang canggih untuk Anda. Pantau terus!</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Transition>
                </main>
            </div>
        </div>
    </div>
</template>

<script>
import sidebarAdmin from '@/components/sidebarAdmin.vue';

export default {
    components: { sidebarAdmin },
    data() {
        return {
            menuOpen: null, // menyimpan ID pasien yang menunya terbuka
            activeMenu: 'dashboard',

            stats: [
                { title: 'Total Pasien', value: '1,284', change: 2.5, changeText: '+2.5%', icon: 'fas fa-users', iconBg: 'bg-sky-100', iconColor: 'text-sky-600', changeColor: 'text-green-600' },
                { title: 'Asesmen Selesai', value: '8,421', change: 1.8, changeText: '+1.8%', icon: 'fas fa-check-circle', iconBg: 'bg-green-100', iconColor: 'text-green-600', changeColor: 'text-green-600' },
                { title: 'Menunggu Diproses', value: '23', change: -5, changeText: '-5%', icon: 'fas fa-clock', iconBg: 'bg-yellow-100', iconColor: 'text-yellow-600', changeColor: 'text-red-600' },
                { title: 'Paket Aktif', value: '12', change: 0, changeText: '0%', icon: 'fas fa-box-open', iconBg: 'bg-indigo-100', iconColor: 'text-indigo-600', changeColor: 'text-slate-500' }
            ],

            recentAssessments: [
                { id: 1, nama: 'Budi Santoso', email: 'budi.s@example.com', keluhanUtama: 'Nyeri punggung bawah yang menjalar hingga ke kaki kanan.', tingkatNyeri: 8, tanggal: '2025-08-10', status: 'Baru' },
                { id: 2, nama: 'Citra Lestari', email: 'citra.l@example.com', keluhanUtama: 'Sakit kepala sebelah (migrain) yang sering kambuh.', tingkatNyeri: 6, tanggal: '2025-08-10', status: 'Diproses' },
                { id: 3, nama: 'Agus Wijaya', email: 'agus.w@example.com', keluhanUtama: 'Nyeri pada pergelangan tangan setelah jatuh.', tingkatNyeri: 7, tanggal: '2025-08-09', status: 'Selesai' },
                { id: 4, nama: 'Dewi Anggraini', email: 'dewi.a@example.com', keluhanUtama: 'Kesulitan tidur dan merasa cemas berlebihan.', tingkatNyeri: 4, tanggal: '2025-08-08', status: 'Selesai' }
            ],

            packages: [
                { id: 1, name: 'Paket Dasar', price: 'Rp150k', description: 'Konsultasi awal dan rencana penanganan dasar untuk keluhan ringan.', features: ['1x Sesi Konsultasi', 'Rencana Latihan Awal', 'Dukungan Email'], subscribers: 120, isPopular: false },
                { id: 2, name: 'Paket Standar', price: 'Rp450k', description: 'Penanganan komprehensif dengan beberapa sesi tindak lanjut.', features: ['4x Sesi Terapi', 'Rencana Latihan Kustom', 'Konsultasi Gizi', 'Dukungan Prioritas'], subscribers: 350, isPopular: true },
                { id: 3, name: 'Paket Premium', price: 'Rp900k', description: 'Program pemulihan lengkap dengan dukungan penuh dan fitur premium.', features: ['10x Sesi Terapi Intensif', 'Akses Alat Premium', 'Laporan Progres Bulanan', 'Dukungan 24/7'], subscribers: 85, isPopular: false }
            ]
        };
    },
    methods: {
        toggleMenu(id) {
            this.menuOpen = this.menuOpen === id ? null : id;
        },
        setStatus(id, status) {
            const pasien = this.recentAssessments.find(a => a.id === id);
            if (pasien) {
                pasien.status = status;
            }
            this.menuOpen = null;
        },
        handleNavigation(menu) {
            this.activeMenu = menu;
        },
        formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return new Date(dateString).toLocaleDateString('id-ID', options);
        },
        getPainLevelClass(level) {
            if (level >= 7) return 'pain-high';
            if (level >= 4) return 'pain-medium';
            return 'pain-low';
        },
        getStatusClass(status) {
            const statusMap = {
                'Selesai': 'status-selesai',
                'Diproses': 'status-diproses',
                'Baru': 'status-baru',
            };
            return statusMap[status] || '';
        }
    }
};
</script>

<style scoped>
.action-button {
    transition: background 0.2s;
}

/* Gunakan @apply untuk menjaga konsistensi dengan Tailwind */
.th-cell {
    @apply px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider;
}

.td-cell {
    @apply px-6 py-4 whitespace-nowrap;
}

.stat-card {
    @apply bg-white p-6 rounded-xl shadow-sm border border-slate-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-sky-300;
}

.stat-icon {
    @apply p-4 rounded-full;
}

.status-pill {
    @apply px-3 py-1 rounded-full font-semibold leading-tight;
}

/* Kelas untuk status asesmen */
.status-selesai {
    @apply bg-green-100 text-green-800;
}

.status-diproses {
    @apply bg-yellow-100 text-yellow-800;
}

.status-baru {
    @apply bg-sky-100 text-sky-800;
}

/* Kelas untuk tingkat nyeri */
.pain-low {
    /* 1-3 */
    @apply bg-blue-100 text-blue-800;
}

.pain-medium {
    /* 4-6 */
    @apply bg-orange-100 text-orange-800;
}

.pain-high {
    /* 7-10 */
    @apply bg-red-100 text-red-800;
}

.action-button {
    @apply h-8 w-8 rounded-full flex items-center justify-center transition-colors duration-200;
}

.action-button-solid {
    @apply px-3 py-1.5 rounded-lg flex items-center font-semibold text-sm transition-colors duration-200;
}

.btn {
    @apply px-4 py-2 rounded-lg font-semibold text-white transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50;
}

.btn-primary {
    @apply bg-sky-600 hover:bg-sky-700;
}

.package-card {
    @apply bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-2 relative;
}

.package-card.popular {
    @apply border-2 border-sky-500 shadow-sky-100 shadow-lg;
}

.popular-badge {
    @apply absolute -top-3 right-6 bg-sky-500 text-white text-xs font-bold px-3 py-1 rounded-full;
}


/* Animasi Transisi Halaman */
.fade-up-enter-active,
.fade-up-leave-active {
    transition: opacity 0.3s, transform 0.3s;
}

.fade-up-enter-from,
.fade-up-leave-to {
    opacity: 0;
    transform: translateY(15px);
}
</style>