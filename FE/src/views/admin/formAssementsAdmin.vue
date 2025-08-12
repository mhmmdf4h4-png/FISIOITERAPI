<template>

    <div class="flex h-screen">
        <sidebarAdmin />


        <div class="flex-1 overflow-hidden">
            <div v-if="activeMenu === 'assessments'" class="space-y-6">
                <div class="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                        <h3 class="text-lg font-medium text-gray-900">Daftar Form Asesmen</h3>
                        <div class="flex space-x-2">
                            <input type="text" placeholder="Cari pasien..." v-model="searchTerm"
                                class="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <select v-model="statusFilter"
                                class="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="">Semua Status</option>
                                <option value="pending">Pending</option>
                                <option value="reviewed">Reviewed</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="min-w-full divide-y divide-gray-200">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th
                                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        ID</th>
                                    <th
                                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Pasien</th>
                                    <th
                                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Keluhan Utama</th>
                                    <th
                                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Lokasi Nyeri</th>
                                    <th
                                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Tingkat Nyeri</th>
                                    <th
                                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Jadwal</th>
                                    <th
                                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status</th>
                                    <th
                                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Aksi</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white divide-y divide-gray-200">
                                <tr v-for="assessment in filteredAssessments" :key="assessment.id">
                                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        #{{ assessment.id }}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm font-medium text-gray-900">{{ assessment.nama }}</div>
                                        <div class="text-sm text-gray-500">{{ assessment.email }}</div>
                                        <div class="text-sm text-gray-500">{{ assessment.telepon }}</div>
                                    </td>
                                    <td class="px-6 py-4">
                                        <div class="text-sm text-gray-900 max-w-xs">{{ assessment.keluhanUtama }}
                                        </div>
                                        <div class="text-sm text-gray-500">Durasi: {{ assessment.durasiKeluhan }}
                                        </div>
                                    </td>
                                    <td class="px-6 py-4">
                                        <div class="text-sm text-gray-900">{{ assessment.lokasiNyeri }}</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span
                                            class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                                            :class="getPainLevelClass(assessment.tingkatNyeri)">
                                            {{ assessment.tingkatNyeri }}/10
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="text-sm text-gray-900">{{ formatDate(assessment.tanggal) }}
                                        </div>
                                        <div class="text-sm text-gray-500">{{ assessment.waktu }}</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span
                                            class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                                            :class="getStatusClass(assessment.status)">
                                            {{ assessment.status }}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button @click="viewAssessment(assessment)"
                                            class="text-blue-600 hover:text-blue-900 mr-3">
                                            <i class="fas fa-eye"></i>
                                        </button>
                                        <button @click="editAssessment(assessment)"
                                            class="text-green-600 hover:text-green-900 mr-3">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button @click="deleteAssessment(assessment.id)"
                                            class="text-red-600 hover:text-red-900">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                        <div class="text-sm text-gray-700">
                            Menampilkan {{ filteredAssessments.length }} dari {{ assessments.length }} data
                        </div>
                        <div class="flex space-x-2">
                            <button
                                class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Sebelumnya</button>
                            <button class="px-3 py-1 bg-blue-600 text-white rounded text-sm">1</button>
                            <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">2</button>
                            <button
                                class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Selanjutnya</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            stats: {
                totalAssessments: 156,
                todayAssessments: 7
            },
            viewAssessment(assessment) {
                alert(`Melihat detail asesmen untuk: ${assessment.nama}\n\nKeluhan: ${assessment.keluhanUtama}\nTingkat Nyeri: ${assessment.tingkatNyeri}/10\nLokasi: ${assessment.lokasiNyeri}\nDurasi: ${assessment.durasiKeluhan}`);
            },
            editAssessment(assessment) {
                alert(`Mengedit asesmen ID: ${assessment.id} - ${assessment.nama}`);
            },
            deleteAssessment(id) {
                if (confirm('Apakah Anda yakin ingin menghapus asesmen ini?')) {
                    this.assessments = this.assessments.filter(assessment => assessment.id !== id);
                    alert('Asesmen berhasil dihapus');
                }
            }
        }
    },
    computed: {
        recentAssessments() {
            return this.assessments.slice(0, 5);
        },
        filteredAssessments() {
            let filtered = this.assessments;

            if (this.searchTerm) {
                filtered = filtered.filter(assessment =>
                    assessment.nama.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                    assessment.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                    assessment.keluhanUtama.toLowerCase().includes(this.searchTerm.toLowerCase())
                );
            }

            if (this.statusFilter) {
                filtered = filtered.filter(assessment => assessment.status === this.statusFilter);
            }

            return filtered;
        }
    },
    methods: {
        viewAssessment(assessment) {
            alert(`Melihat detail asesmen untuk: ${assessment.nama}\n\nKeluhan: ${assessment.keluhanUtama}\nTingkat Nyeri: ${assessment.tingkatNyeri}/10\nLokasi: ${assessment.lokasiNyeri}\nDurasi: ${assessment.durasiKeluhan}`);
        },
        editAssessment(assessment) {
            alert(`Mengedit asesmen ID: ${assessment.id} - ${assessment.nama}`);
        },
        deleteAssessment(id) {
            if (confirm('Apakah Anda yakin ingin menghapus asesmen ini?')) {
                this.assessments = this.assessments.filter(assessment => assessment.id !== id);
                alert('Asesmen berhasil dihapus');
            }
        }
    }
}
</script>