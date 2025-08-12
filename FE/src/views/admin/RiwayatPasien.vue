<template>
    <div class="bg-slate-50 font-sans text-slate-800 min-h-screen flex">
        <!-- Sidebar -->
        <sidebarAdmin @navigate="handleNavigation" />

        <!-- Main Content -->
        <div class="flex-1 p-6 flex flex-col space-y-6">
            <!-- Header -->
            <div class="flex items-center justify-between">
                <div>
                    <h1 class="text-3xl font-bold text-slate-900">Daftar Riwayat Pasien</h1>
                    <p class="text-slate-500 mt-1">Kelola data dan lihat riwayat medis semua pasien terdaftar.</p>
                </div>
                <button class="btn btn-primary">
                    <i class="fas fa-plus mr-2"></i> Tambah Pasien Baru
                </button>
            </div>

            <!-- Search & Filter -->
            <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center">
                <div class="relative w-full max-w-sm">
                    <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                    <input v-model="searchQuery" type="text" placeholder="Cari berdasarkan nama atau NIK..."
                        class="input-control pl-9" />
                </div>
                <div class="flex items-center space-x-4">
                    <label for="statusFilter" class="text-sm font-medium text-slate-600">Status:</label>
                    <select v-model="statusFilter" id="statusFilter" class="input-control">
                        <option>Semua</option>
                        <option>Aktif</option>
                        <option>Tidak Aktif</option>
                    </select>
                </div>
            </div>

            <!-- Table -->
            <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="min-w-full table-fixed border-collapse">
                        <thead class="bg-slate-50">
                            <tr>
                                <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700 w-48">Pasien</th>
                                <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700 w-40">Kontak</th>
                                <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700 w-32">Tgl.
                                    Registrasi</th>
                                <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700 w-56">Riwayat
                                    Terakhir</th>
                                <th class="px-4 py-3 text-center text-sm font-semibold text-slate-700 w-28">Status</th>
                                <th class="px-4 py-3 text-right text-sm font-semibold text-slate-700 w-20">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-200">
                            <tr v-for="pasien in paginatedPatients" :key="pasien.id"
                                class="hover:bg-slate-50 transition-colors duration-200">

                                <!-- Nama & NIK -->
                                <td class="px-4 py-3 break-words">
                                    <div class="font-semibold text-slate-900">{{ pasien.nama }}</div>
                                    <div class="text-xs text-slate-500 font-mono">NIK: {{ pasien.nik }}</div>
                                </td>

                                <!-- Kontak -->
                                <td class="px-4 py-3 text-sm text-slate-600 break-words">
                                    {{ pasien.kontak }}
                                </td>

                                <!-- Tanggal Registrasi -->
                                <td class="px-4 py-3 text-sm text-slate-500 whitespace-nowrap">
                                    {{ formatDate(pasien.tanggalRegistrasi) }}
                                </td>

                                <!-- Riwayat Terakhir -->
                                <td class="px-4 py-3 break-words">
                                    <div v-if="pasien.riwayatKunjungan.length > 0">
                                        <div class="text-sm text-slate-800 break-words">
                                            {{ pasien.riwayatKunjungan[0].keluhanUtama }}
                                        </div>
                                        <div class="text-xs text-slate-500 whitespace-nowrap">
                                            {{ formatDate(pasien.riwayatKunjungan[0].tanggal) }}
                                        </div>
                                    </div>
                                    <div v-else class="text-xs text-slate-400 italic">
                                        Belum ada riwayat
                                    </div>
                                </td>

                                <!-- Status -->
                                <td class="px-4 py-3 text-center whitespace-nowrap">
                                    <span class="status-pill text-xs" :class="getStatusClass(pasien.status)">
                                        {{ pasien.status }}
                                    </span>
                                </td>

                                <!-- Aksi -->
                                <td class="px-4 py-3 text-right whitespace-nowrap">
                                    <button @click="openDetailModal(pasien)"
                                        class="action-button text-slate-500 hover:bg-sky-100 hover:text-sky-600"
                                        title="Lihat Detail">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                    <button class="action-button text-slate-500 hover:bg-slate-200 ml-1" title="Edit">
                                        <i class="fas fa-pen"></i>
                                    </button>
                                </td>
                            </tr>

                            <!-- Jika tidak ada data -->
                            <tr v-if="paginatedPatients.length === 0">
                                <td colspan="6" class="text-center py-10 text-slate-500">
                                    <i class="fas fa-folder-open text-4xl mb-3 text-slate-300"></i>
                                    <p>Data tidak ditemukan.</p>
                                    <p class="text-sm">Coba ubah kata kunci pencarian atau filter Anda.</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>



            <Transition name="modal-fade">
                <div v-if="selectedPatient" @click.self="closeDetailModal"
                    class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50">
                    <div class="bg-slate-50 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
                        <div class="p-6 border-b border-slate-200 flex justify-between items-start">
                            <div class="flex items-center">
                                <div>
                                    <h2 class="text-2xl font-bold text-slate-900">{{ selectedPatient.nama }}</h2>
                                    <p class="text-slate-500 font-mono">NIK: {{ selectedPatient.nik }}</p>
                                </div>
                            </div>
                            <button @click="closeDetailModal"
                                class="action-button text-2xl text-slate-500 hover:bg-slate-200">&times;</button>
                        </div>

                        <div class="p-6 flex-1 overflow-y-auto space-y-6">
                            <div class="bg-white p-4 rounded-lg border border-slate-200">
                                <h3 class="font-semibold text-slate-800 mb-3">Biodata Pasien</h3>
                                <div class="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                                    <div><span class="text-slate-500">Tanggal Lahir:</span> <span
                                            class="font-medium text-slate-700">{{
                                                formatDate(selectedPatient.tanggalLahir) }}</span></div>
                                    <div><span class="text-slate-500">Jenis Kelamin:</span> <span
                                            class="font-medium text-slate-700">{{ selectedPatient.jenisKelamin }}</span>
                                    </div>
                                    <div><span class="text-slate-500">Kontak:</span> <span
                                            class="font-medium text-slate-700">{{ selectedPatient.kontak }}</span></div>
                                    <div><span class="text-slate-500">Terdaftar Sejak:</span> <span
                                            class="font-medium text-slate-700">{{
                                                formatDate(selectedPatient.tanggalRegistrasi) }}</span></div>
                                </div>
                            </div>

                            <div>
                                <h3 class="font-semibold text-slate-800 mb-3">Riwayat Kunjungan Medis</h3>
                                <div class="space-y-4">
                                    <div v-if="selectedPatient.riwayatKunjungan.length === 0"
                                        class="text-center text-slate-500 py-6 bg-white rounded-lg border border-slate-200">
                                        <p>Belum ada riwayat kunjungan untuk pasien ini.</p>
                                    </div>
                                    <div v-else v-for="riwayat in selectedPatient.riwayatKunjungan" :key="riwayat.id"
                                        class="bg-white p-4 rounded-lg border border-slate-200">
                                        <div class="flex justify-between items-center mb-2">
                                            <p class="font-semibold text-sky-700">{{ riwayat.keluhanUtama }}</p>
                                            <span class="status-pill text-xs" :class="getStatusClass(riwayat.status)">{{
                                                riwayat.status }}</span>
                                        </div>
                                        <div class="flex justify-between items-end text-sm">
                                            <p class="text-slate-500">Tanggal: <span
                                                    class="font-medium text-slate-600">{{ formatDate(riwayat.tanggal)
                                                    }}</span></p>
                                            <div class="text-right">
                                                <span class="text-slate-500">Tingkat Nyeri: </span>
                                                <span class="status-pill text-xs"
                                                    :class="getPainLevelClass(riwayat.tingkatNyeri)">{{
                                                        riwayat.tingkatNyeri }}/10</span>
                                            </div>
                                        </div>
                                        <div v-if="riwayat.catatanDokter"
                                            class="mt-3 pt-3 border-t border-slate-200 text-sm text-slate-600">
                                            <p class="font-semibold text-slate-700 mb-1">Catatan:</p>
                                            <p class="italic">"{{ riwayat.catatanDokter }}"</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Transition>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import sidebarAdmin from '@/components/sidebarAdmin.vue';
// --- DATA DUMMY PASIEN (STRUKTUR DIPERBARUI) ---
const allPatients = ref([
    {
        id: 'P001', nik: '3573011203950001', nama: 'Budi Santoso', kontak: '081234567890', tanggalLahir: '1995-03-12', jenisKelamin: 'Pria', tanggalRegistrasi: '2024-05-20', status: 'Aktif',
        riwayatKunjungan: [
            { id: 'R001A', tanggal: '2025-08-10', keluhanUtama: 'Nyeri punggung bawah', tingkatNyeri: 8, status: 'Selesai', catatanDokter: 'Diberikan resep anti-inflamasi dan disarankan fisioterapi 2x seminggu.' },
            { id: 'R001B', tanggal: '2025-07-15', keluhanUtama: 'Cedera engkel ringan', tingkatNyeri: 4, status: 'Selesai', catatanDokter: 'Kompres es dan istirahat cukup. Kembali jika tidak membaik dalam 3 hari.' }
        ]
    },
    {
        id: 'P002', nik: '3573022507920002', nama: 'Citra Lestari', kontak: 'citra.l@example.com', tanggalLahir: '1992-07-25', jenisKelamin: 'Wanita', tanggalRegistrasi: '2024-05-22', status: 'Aktif',
        riwayatKunjungan: [
            { id: 'R002A', tanggal: '2025-08-10', keluhanUtama: 'Sakit kepala sebelah (migrain)', tingkatNyeri: 6, status: 'Diproses', catatanDokter: 'Pasien melaporkan migrain kambuh. Direncanakan pemeriksaan lanjutan untuk menyingkirkan penyebab lain.' }
        ]
    },
    {
        id: 'P003', nik: '3573030808880003', nama: 'Agus Wijaya', kontak: '085678901234', tanggalLahir: '1988-08-08', jenisKelamin: 'Pria', tanggalRegistrasi: '2024-06-01', status: 'Tidak Aktif',
        riwayatKunjungan: [
            { id: 'R003A', tanggal: '2025-08-09', keluhanUtama: 'Nyeri pergelangan tangan', tingkatNyeri: 7, status: 'Selesai', catatanDokter: 'Hasil rontgen menunjukkan fraktur ringan. Telah dipasang gips.' }
        ]
    }
    // ...tambahkan data pasien lainnya
]);

// --- STATE UNTUK FITUR INTERAKTIF ---
const searchQuery = ref('');
const statusFilter = ref('Semua');
const currentPage = ref(1);
const itemsPerPage = ref(5);

// --- STATE UNTUK MODAL ---
const selectedPatient = ref(null); // Menyimpan data pasien yang akan ditampilkan di modal

// --- FUNGSI UNTUK MODAL ---
const openDetailModal = (pasien) => {
    selectedPatient.value = pasien;
};

const closeDetailModal = () => {
    selectedPatient.value = null;
};

// Menambahkan listener keyboard 'Escape' untuk menutup modal
const handleKeydown = (e) => {
    if (e.key === 'Escape' && selectedPatient.value) {
        closeDetailModal();
    }
};

watch(selectedPatient, (newVal) => {
    if (newVal) {
        window.addEventListener('keydown', handleKeydown);
    } else {
        window.removeEventListener('keydown', handleKeydown);
    }
});


// --- COMPUTED PROPERTIES & FUNGSI BANTU (TETAP SAMA) ---
const filteredPatients = computed(() => {
    return allPatients.value
        .filter(p => statusFilter.value === 'Semua' || p.status === statusFilter.value)
        .filter(p => {
            const query = searchQuery.value.toLowerCase();
            return p.nama.toLowerCase().includes(query) || p.nik.toLowerCase().includes(query)
        });
});
const totalPages = computed(() => Math.ceil(filteredPatients.value.length / itemsPerPage.value));
const paginatedPatients = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value;
    return filteredPatients.value.slice(start, start + itemsPerPage.value);
});
const formatDate = (dateString) => {
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
};
const getStatusClass = (status) => {
    const map = {
        'Aktif': 'status-aktif',
        'Tidak Aktif': 'status-tidak-aktif',
        'Selesai': 'status-selesai',
        'Diproses': 'status-diproses',
    }
    return map[status] || 'bg-slate-100 text-slate-800';
};
const getPainLevelClass = (level) => {
    if (level >= 7) return 'pain-high';
    if (level >= 4) return 'pain-medium';
    return 'pain-low';
};
const goToPage = (page) => {
    if (page >= 1 && page <= totalPages.value) currentPage.value = page;
};
</script>

<style scoped>
/* Semua style lama tetap berlaku, tambahkan style untuk modal */
.status-selesai {
    @apply bg-green-100 text-green-800;
}

.status-diproses {
    @apply bg-yellow-100 text-yellow-800;
}

.pain-low {
    @apply bg-blue-100 text-blue-800;
}

.pain-medium {
    @apply bg-orange-100 text-orange-800;
}

.pain-high {
    @apply bg-red-100 text-red-800;
}

/* Animasi Transisi Modal */
.modal-fade-enter-active,
.modal-fade-leave-active {
    transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
    opacity: 0;
}
</style>