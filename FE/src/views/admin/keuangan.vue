<template>
    <div class="flex min-h-screen bg-gray-50">
        <!-- Sidebar -->
        <sidebarAdmin @navigate="handleNavigation" />

        <!-- Main Content -->
        <div class="flex-1"> <!-- ml-64 untuk memberikan space untuk sidebar -->
            <div class="space-y-8 p-6 md:p-8">
                <div class="flex justify-between items-center">
                    <div>
                        <h1 class="text-3xl font-bold text-slate-900">Manajemen Keuangan</h1>
                        <p class="text-slate-500 mt-1">Pantau, catat, dan analisis semua aktivitas keuangan klinik Anda.
                        </p>
                    </div>
                    <div>
                        <!-- Tombol -->
                        <div class="flex space-x-2 mb-4">
                            <button @click="openModal('pengeluaran')" class="btn btn-secondary">
                                <i class="fas fa-plus mr-2"></i> Tambah Pengeluaran
                            </button>
                            <button @click="openModal('pemasukan')" class="btn btn-primary">
                                <i class="fas fa-plus mr-2"></i> Tambah Pemasukan
                            </button>
                        </div>

                        <!-- Modal -->
                        <div v-if="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                            <div class="bg-white rounded-lg p-6 w-[400px]">
                                <h2 class="text-lg font-semibold mb-4">
                                    {{ modalType === 'pengeluaran' ? 'Tambah Pengeluaran' : 'Tambah Pemasukan' }}
                                </h2>
                                <form @submit.prevent="submitForm">
                                    <div class="mb-3">
                                        <label class="block mb-1">Tanggal</label>
                                        <input v-model="formData.tanggal" type="date" class="w-full border p-2 rounded"
                                            required>
                                    </div>
                                    <div class="mb-3">
                                        <label class="block mb-1">Deskripsi</label>
                                        <input v-model="formData.deskripsi" type="text"
                                            class="w-full border p-2 rounded" required>
                                    </div>
                                    <div class="mb-3">
                                        <label class="block mb-1">Kategori</label>
                                        <input v-model="formData.kategori" type="text" class="w-full border p-2 rounded"
                                            required>
                                    </div>
                                    <div class="mb-3">
                                        <label class="block mb-1">Jumlah</label>
                                        <input v-model="formData.jumlah" type="number" class="w-full border p-2 rounded"
                                            required>
                                    </div>
                                    <div class="mb-3">
                                        <label class="block mb-1">Metode</label>
                                        <select v-model="formData.metode" class="w-full border p-2 rounded">
                                            <option>Tunai</option>
                                            <option>Transfer Bank</option>
                                            <option>QRIS</option>
                                        </select>
                                    </div>
                                    <div class="mb-4">
                                        <label class="block mb-1">Status</label>
                                        <select v-model="formData.status" class="w-full border p-2 rounded">
                                            <option>Lunas</option>
                                            <option>Belum Lunas</option>
                                        </select>
                                    </div>
                                    <div class="flex justify-end space-x-2">
                                        <button type="button" @click="closeModal"
                                            class="px-4 py-2 bg-gray-500 text-white rounded">Batal</button>
                                        <button type="submit"
                                            class="px-4 py-2 bg-blue-600 text-white rounded">Simpan</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="border-b border-slate-200">
                    <nav class="-mb-px flex space-x-6">
                        <button @click="activeTab = 'summary'"
                            :class="['tab-btn', { 'tab-btn-active': activeTab === 'summary' }]">
                            <i class="fas fa-chart-pie mr-2"></i> Ringkasan
                        </button>
                        <button @click="activeTab = 'transactions'"
                            :class="['tab-btn', { 'tab-btn-active': activeTab === 'transactions' }]">
                            <i class="fas fa-exchange-alt mr-2"></i> Riwayat Transaksi
                        </button>
                        <button @click="activeTab = 'reports'"
                            :class="['tab-btn', { 'tab-btn-active': activeTab === 'reports' }]">
                            <i class="fas fa-file-invoice-dollar mr-2"></i> Laporan
                        </button>
                    </nav>
                </div>

                <div class="mt-6">
                    <div v-if="activeTab === 'summary'" class="space-y-8">
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div class="kpi-card">
                                <i class="fas fa-dollar-sign kpi-icon bg-green-100 text-green-600"></i>
                                <p class="kpi-title">Pendapatan Bulan Ini</p>
                                <p class="kpi-value">{{ formatCurrency(kpiData.pendapatanBulanIni) }}</p>
                            </div>
                            <div class="kpi-card">
                                <i class="fas fa-arrow-down kpi-icon bg-red-100 text-red-600"></i>
                                <p class="kpi-title">Pengeluaran Bulan Ini</p>
                                <p class="kpi-value">{{ formatCurrency(kpiData.pengeluaranBulanIni) }}</p>
                            </div>
                            <div class="kpi-card">
                                <i class="fas fa-piggy-bank kpi-icon bg-sky-100 text-sky-600"></i>
                                <p class="kpi-title">Laba Bersih</p>
                                <p class="kpi-value">{{ formatCurrency(kpiData.labaBersih) }}</p>
                            </div>
                            <div class="kpi-card">
                                <i class="fas fa-hourglass-half kpi-icon bg-yellow-100 text-yellow-600"></i>
                                <p class="kpi-title">Tagihan Belum Lunas</p>
                                <p class="kpi-value">{{ formatCurrency(kpiData.tagihanBelumLunas) }}</p>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 lg:grid-cols-5 gap-6">
                            <div class="lg:col-span-3 chart-container">
                                <h3 class="chart-title">Pendapatan vs Pengeluaran (6 Bulan Terakhir)</h3>
                                <div class="h-80">
                                    <Bar :data="chartDataPendapatan" :options="chartOptions" />
                                </div>
                            </div>
                            <div class="lg:col-span-2 chart-container">
                                <h3 class="chart-title">Sumber Pendapatan</h3>
                                <div class="h-80">
                                    <Doughnut :data="chartDataKategori" :options="chartOptions" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="activeTab === 'transactions'" class="space-y-6">
                        <div
                            class="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
                            <div class="relative w-full md:w-auto md:flex-1">
                                <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                <input v-model="filters.searchQuery" type="text" placeholder="Cari deskripsi..."
                                    class="input-control pl-9 w-full">
                            </div>
                            <div class="flex w-full md:w-auto items-center space-x-4">
                                <select v-model="filters.type" class="input-control w-full">
                                    <option>Semua Tipe</option>
                                    <option>Pemasukan</option>
                                    <option>Pengeluaran</option>
                                </select>
                                <select v-model="filters.category" class="input-control w-full">
                                    <option>Semua Kategori</option>
                                    <option v-for="cat in uniqueCategories" :key="cat">{{ cat }}</option>
                                </select>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                            <div class="overflow-x-auto">
                                <table class="min-w-full">
                                    <thead class="bg-slate-50">
                                        <tr>
                                            <th class="th-cell">ID Transaksi</th>
                                            <th class="th-cell">Tanggal</th>
                                            <th class="th-cell">Deskripsi</th>
                                            <th class="th-cell">Kategori</th>
                                            <th class="th-cell text-center">Tipe</th>
                                            <th class="th-cell text-right">Jumlah</th>
                                            <th class="th-cell text-center">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-slate-200">
                                        <tr v-for="trx in paginatedTransactions" :key="trx.id"
                                            class="hover:bg-slate-50">
                                            <td class="td-cell font-mono text-xs text-slate-500">{{ trx.id }}</td>
                                            <td class="td-cell text-sm text-slate-600">{{ trx.tanggal }}</td>
                                            <td class="td-cell font-medium text-slate-800 max-w-xs truncate"
                                                :title="trx.deskripsi">{{ trx.deskripsi }}</td>
                                            <td class="td-cell text-sm text-slate-600">{{ trx.kategori }}</td>
                                            <td class="td-cell text-center">
                                                <span class="status-pill text-xs"
                                                    :class="trx.tipe === 'Pemasukan' ? 'text-green-800 bg-green-100' : 'text-red-800 bg-red-100'">{{
                                                        trx.tipe }}</span>
                                            </td>
                                            <td class="td-cell text-right font-semibold"
                                                :class="trx.tipe === 'Pemasukan' ? 'text-green-600' : 'text-red-600'">{{
                                                    formatCurrency(trx.jumlah) }}</td>
                                            <td class="td-cell text-center">
                                                <span class="status-pill text-xs"
                                                    :class="{ 'text-green-800 bg-green-100': trx.status === 'Lunas', 'text-yellow-800 bg-yellow-100': trx.status === 'Belum Lunas' }">{{
                                                        trx.status }}</span>
                                            </td>
                                        </tr>
                                        <tr v-if="filteredTransactions.length === 0">
                                            <td colspan="7" class="text-center py-10 text-slate-500">Data tidak
                                                ditemukan.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div v-if="totalPages > 1"
                                class="px-6 py-4 border-t border-slate-200 flex justify-between items-center">
                                <span class="text-sm text-slate-600">Menampilkan {{ paginatedTransactions.length }} dari
                                    {{
                                        filteredTransactions.length }} hasil</span>
                                <div class="flex items-center space-x-1">
                                    <button @click="goToPage(currentPage - 1)" :disabled="currentPage === 1"
                                        class="pagination-btn"><i class="fas fa-chevron-left"></i></button>
                                    <button v-for="page in totalPages" :key="page" @click="goToPage(page)"
                                        class="pagination-btn" :class="{ 'pagination-active': page === currentPage }">{{
                                            page
                                        }}</button>
                                    <button @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages"
                                        class="pagination-btn"><i class="fas fa-chevron-right"></i></button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="activeTab === 'reports'" class="space-y-6">
                        <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 class="text-lg font-bold text-slate-800 mb-4">Buat Laporan Keuangan</h3>
                            <div class="flex items-end gap-4">
                                <div>
                                    <label class="form-label">Tanggal Mulai</label>
                                    <input v-model="reportFilters.startDate" type="date" class="input-control">
                                </div>
                                <div>
                                    <label class="form-label">Tanggal Akhir</label>
                                    <input v-model="reportFilters.endDate" type="date" class="input-control">
                                </div>
                                <div>
                                    <label class="form-label">Jenis Laporan</label>
                                    <select v-model="reportFilters.type" class="input-control">
                                        <option value="summary">Ringkasan</option>
                                        <option value="detailed">Detail</option>
                                        <option value="category">Per Kategori</option>
                                    </select>
                                </div>
                                <button @click="generateReport" class="btn btn-primary h-fit">Buat Laporan</button>
                            </div>
                        </div>

                        <!-- Area Laporan -->
                        <div v-if="!reportGenerated"
                            class="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center py-20">
                            <i class="fas fa-file-alt text-slate-300 text-7xl mb-4"></i>
                            <h3 class="text-xl font-semibold text-slate-700">Area Laporan</h3>
                            <p class="text-slate-500 mt-2">Pilih rentang tanggal dan buat laporan untuk melihat
                                ringkasan di sini.</p>
                        </div>

                        <!-- Hasil Laporan -->
                        <div v-if="reportGenerated" class="space-y-6">
                            <!-- Header Laporan -->
                            <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                <div class="flex justify-between items-center mb-6">
                                    <div>
                                        <h3 class="text-2xl font-bold text-slate-800">Laporan Keuangan</h3>
                                        <p class="text-slate-500">Periode: {{ formatDate(reportFilters.startDate) }} -
                                            {{ formatDate(reportFilters.endDate) }}</p>
                                    </div>
                                    <div class="flex space-x-2">
                                        <button @click="resetReport" class="btn btn-secondary">
                                            <i class="fas fa-undo mr-2"></i> Reset
                                        </button>
                                        <button @click="exportPDF" class="btn btn-secondary">
                                            <i class="fas fa-file-pdf mr-2"></i> Export PDF
                                        </button>
                                        <button @click="exportExcel" class="btn btn-secondary">
                                            <i class="fas fa-file-excel mr-2"></i> Export Excel
                                        </button>
                                    </div>
                                </div>

                                <!-- Ringkasan Laporan -->
                                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <div class="report-card bg-green-50 border-green-200">
                                        <div class="flex items-center justify-between">
                                            <div>
                                                <p class="text-sm text-green-600 font-medium">Total Pemasukan</p>
                                                <p class="text-2xl font-bold text-green-700">{{
                                                    formatCurrency(reportData.totalIncome) }}</p>
                                            </div>
                                            <i class="fas fa-arrow-up text-green-500 text-2xl"></i>
                                        </div>
                                    </div>
                                    <div class="report-card bg-red-50 border-red-200">
                                        <div class="flex items-center justify-between">
                                            <div>
                                                <p class="text-sm text-red-600 font-medium">Total Pengeluaran</p>
                                                <p class="text-2xl font-bold text-red-700">{{
                                                    formatCurrency(reportData.totalExpense) }}</p>
                                            </div>
                                            <i class="fas fa-arrow-down text-red-500 text-2xl"></i>
                                        </div>
                                    </div>
                                    <div class="report-card bg-blue-50 border-blue-200">
                                        <div class="flex items-center justify-between">
                                            <div>
                                                <p class="text-sm text-blue-600 font-medium">Laba/Rugi</p>
                                                <p class="text-2xl font-bold"
                                                    :class="reportData.netProfit >= 0 ? 'text-blue-700' : 'text-red-700'">
                                                    {{ formatCurrency(reportData.netProfit) }}
                                                </p>
                                            </div>
                                            <i :class="reportData.netProfit >= 0 ? 'fas fa-chart-line text-blue-500' : 'fas fa-chart-line-down text-red-500'"
                                                class="text-2xl"></i>
                                        </div>
                                    </div>
                                    <div class="report-card bg-yellow-50 border-yellow-200">
                                        <div class="flex items-center justify-between">
                                            <div>
                                                <p class="text-sm text-yellow-600 font-medium">Total Transaksi</p>
                                                <p class="text-2xl font-bold text-yellow-700">{{
                                                    reportData.totalTransactions }}</p>
                                            </div>
                                            <i class="fas fa-receipt text-yellow-500 text-2xl"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Chart Laporan -->
                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                    <h4 class="text-lg font-semibold text-slate-800 mb-4">Tren Keuangan</h4>
                                    <div class="h-80">
                                        <Bar :data="reportChartData" :options="chartOptions" />
                                    </div>
                                </div>
                                <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                    <h4 class="text-lg font-semibold text-slate-800 mb-4">Distribusi Pengeluaran</h4>
                                    <div class="h-80">
                                        <Doughnut :data="expenseDistributionChart" :options="chartOptions" />
                                    </div>
                                </div>
                            </div>

                            <!-- Tabel Detail Transaksi -->
                            <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                <div class="p-6 border-b border-slate-200">
                                    <h4 class="text-lg font-semibold text-slate-800">Detail Transaksi</h4>
                                </div>
                                <div class="overflow-x-auto">
                                    <table class="min-w-full">
                                        <thead class="bg-slate-50">
                                            <tr>
                                                <th class="th-cell">Tanggal</th>
                                                <th class="th-cell">Deskripsi</th>
                                                <th class="th-cell">Kategori</th>
                                                <th class="th-cell text-center">Tipe</th>
                                                <th class="th-cell text-right">Jumlah</th>
                                                <th class="th-cell text-center">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody class="divide-y divide-slate-200">
                                            <tr v-for="trx in reportTransactions" :key="trx.id"
                                                class="hover:bg-slate-50">
                                                <td class="td-cell text-sm text-slate-600">{{ trx.tanggal }}</td>
                                                <td class="td-cell font-medium text-slate-800">{{ trx.deskripsi }}</td>
                                                <td class="td-cell text-sm text-slate-600">{{ trx.kategori }}</td>
                                                <td class="td-cell text-center">
                                                    <span class="status-pill text-xs"
                                                        :class="trx.tipe === 'Pemasukan' ? 'text-green-800 bg-green-100' : 'text-red-800 bg-red-100'">
                                                        {{ trx.tipe }}
                                                    </span>
                                                </td>
                                                <td class="td-cell text-right font-semibold"
                                                    :class="trx.tipe === 'Pemasukan' ? 'text-green-600' : 'text-red-600'">
                                                    {{ formatCurrency(trx.jumlah) }}
                                                </td>
                                                <td class="td-cell text-center">
                                                    <span class="status-pill text-xs"
                                                        :class="{ 'text-green-800 bg-green-100': trx.status === 'Lunas', 'text-yellow-800 bg-yellow-100': trx.status === 'Belum Lunas' }">
                                                        {{ trx.status }}
                                                    </span>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <!-- Summary Per Kategori -->
                            <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                <h4 class="text-lg font-semibold text-slate-800 mb-4">Ringkasan Per Kategori</h4>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h5 class="font-medium text-slate-700 mb-3">Pemasukan</h5>
                                        <div class="space-y-2">
                                            <div v-for="cat in reportData.incomeByCategory" :key="cat.category"
                                                class="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                                                <span class="text-sm text-slate-700">{{ cat.category }}</span>
                                                <span class="font-semibold text-green-600">{{ formatCurrency(cat.amount)
                                                    }}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h5 class="font-medium text-slate-700 mb-3">Pengeluaran</h5>
                                        <div class="space-y-2">
                                            <div v-for="cat in reportData.expenseByCategory" :key="cat.category"
                                                class="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                                                <span class="text-sm text-slate-700">{{ cat.category }}</span>
                                                <span class="font-semibold text-red-600">{{ formatCurrency(cat.amount)
                                                    }}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import { Bar, Doughnut } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement } from 'chart.js';
import sidebarAdmin from '@/components/sidebarAdmin.vue';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement);

// --- STATE MANAGEMENT ---
const activeTab = ref('summary'); // 'summary', 'transactions', 'reports'

// Data KPI
const kpiData = ref({
    pendapatanBulanIni: 15750000,
    pengeluaranBulanIni: 4800000,
    labaBersih: 10950000,
    tagihanBelumLunas: 3200000,
});

// Transaksi
const allTransactions = ref([
    { id: 'TRX001', tanggal: '2025-08-10', deskripsi: 'Pembayaran Paket Standar - Citra Lestari', kategori: 'Pendapatan Layanan', tipe: 'Pemasukan', jumlah: 450000, metode: 'Transfer Bank', status: 'Lunas' },
    { id: 'TRX002', tanggal: '2025-08-10', deskripsi: 'Pembelian Alat Terapi (Tensi Digital)', kategori: 'Pembelian Aset', tipe: 'Pengeluaran', jumlah: 650000, metode: 'QRIS', status: 'Lunas' },
    { id: 'TRX003', tanggal: '2025-08-09', deskripsi: 'Pembayaran Paket Premium - Agus Wijaya', kategori: 'Pendapatan Layanan', tipe: 'Pemasukan', jumlah: 900000, metode: 'Tunai', status: 'Lunas' },
    { id: 'TRX004', tanggal: '2025-08-08', deskripsi: 'Gaji Staf - Agustus 2025', kategori: 'Gaji', tipe: 'Pengeluaran', jumlah: 3500000, metode: 'Transfer Bank', status: 'Lunas' },
    { id: 'TRX005', tanggal: '2025-08-07', deskripsi: 'Tagihan Paket Dasar - Budi Santoso', kategori: 'Pendapatan Layanan', tipe: 'Pemasukan', jumlah: 150000, metode: 'Transfer Bank', status: 'Belum Lunas' },
    { id: 'TRX006', tanggal: '2025-08-05', deskripsi: 'Sewa Tempat - Agustus 2025', kategori: 'Operasional', tipe: 'Pengeluaran', jumlah: 1200000, metode: 'Transfer Bank', status: 'Lunas' },
    { id: 'TRX007', tanggal: '2025-08-04', deskripsi: 'Pembayaran Konsultasi - Eko Prasetyo', kategori: 'Pendapatan Layanan', tipe: 'Pemasukan', jumlah: 250000, metode: 'Tunai', status: 'Lunas' },
]);

// --- NAVIGATION HANDLER ---
const handleNavigation = (route) => {
    // Handle navigation events from sidebar
    console.log('Navigation to:', route);
    // Implementasi navigasi sesuai kebutuhan aplikasi Anda
};

// --- REPORT SECTION ---
const reportGenerated = ref(false);
const reportFilters = reactive({
    startDate: '2025-07-01',
    endDate: '2025-08-31',
    type: 'summary'
});

const reportData = reactive({
    totalIncome: 0,
    totalExpense: 0,
    netProfit: 0,
    totalTransactions: 0,
    incomeByCategory: [],
    expenseByCategory: []
});

const reportTransactions = ref([]);
const reportChartData = reactive({ labels: [], datasets: [] });
const expenseDistributionChart = reactive({ labels: [], datasets: [] });

const generateReport = () => {
    console.log('Generating report...'); // Debug log

    // Simulasi data laporan (data palsu)
    const mockReportData = {
        totalIncome: 8750000,
        totalExpense: 3200000,
        netProfit: 5550000,
        totalTransactions: 15,
        incomeByCategory: [
            { category: 'Pendapatan Layanan', amount: 7500000 },
            { category: 'Konsultasi', amount: 1250000 }
        ],
        expenseByCategory: [
            { category: 'Gaji', amount: 1500000 },
            { category: 'Operasional', amount: 800000 },
            { category: 'Pembelian Aset', amount: 600000 },
            { category: 'Maintenance', amount: 300000 }
        ]
    };

    const mockTransactions = [
        { id: 'RPT001', tanggal: '2025-08-01', deskripsi: 'Pembayaran Paket Premium - Ahmad', kategori: 'Pendapatan Layanan', tipe: 'Pemasukan', jumlah: 900000, status: 'Lunas' },
        { id: 'RPT002', tanggal: '2025-08-02', deskripsi: 'Gaji Staf Medis', kategori: 'Gaji', tipe: 'Pengeluaran', jumlah: 1500000, status: 'Lunas' },
        { id: 'RPT003', tanggal: '2025-08-03', deskripsi: 'Pembayaran Konsultasi - Maria', kategori: 'Konsultasi', tipe: 'Pemasukan', jumlah: 300000, status: 'Lunas' },
        { id: 'RPT004', tanggal: '2025-08-04', deskripsi: 'Sewa Tempat', kategori: 'Operasional', tipe: 'Pengeluaran', jumlah: 800000, status: 'Lunas' },
        { id: 'RPT005', tanggal: '2025-08-05', deskripsi: 'Paket Standar - Budi', kategori: 'Pendapatan Layanan', tipe: 'Pemasukan', jumlah: 450000, status: 'Lunas' },
        { id: 'RPT006', tanggal: '2025-08-06', deskripsi: 'Pembelian Alat Medis', kategori: 'Pembelian Aset', tipe: 'Pengeluaran', jumlah: 600000, status: 'Lunas' },
        { id: 'RPT007', tanggal: '2025-08-07', deskripsi: 'Konsultasi Online - Sari', kategori: 'Konsultasi', tipe: 'Pemasukan', jumlah: 200000, status: 'Lunas' },
        { id: 'RPT008', tanggal: '2025-08-08', deskripsi: 'Maintenance AC', kategori: 'Maintenance', tipe: 'Pengeluaran', jumlah: 300000, status: 'Lunas' }
    ];

    // Set data laporan dengan Object.assign untuk mempertahankan reaktivitas
    Object.assign(reportData, mockReportData);
    reportTransactions.value = mockTransactions;

    // Generate chart data
    Object.assign(reportChartData, {
        labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'],
        datasets: [
            {
                label: 'Pemasukan',
                backgroundColor: '#10b981',
                data: [2100000, 2300000, 2150000, 2200000]
            },
            {
                label: 'Pengeluaran',
                backgroundColor: '#ef4444',
                data: [800000, 900000, 750000, 750000]
            }
        ]
    });

    Object.assign(expenseDistributionChart, {
        labels: mockReportData.expenseByCategory.map(cat => cat.category),
        datasets: [{
            backgroundColor: ['#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'],
            data: mockReportData.expenseByCategory.map(cat => cat.amount)
        }]
    });

    reportGenerated.value = true;
    console.log('Report generated successfully!', reportData); // Debug log
};

const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

const exportPDF = () => {
    alert('Fitur export PDF akan segera tersedia!');
};

const exportExcel = () => {
    alert('Fitur export Excel akan segera tersedia!');
};

const resetReport = () => {
    reportGenerated.value = false;
    Object.assign(reportData, {
        totalIncome: 0,
        totalExpense: 0,
        netProfit: 0,
        totalTransactions: 0,
        incomeByCategory: [],
        expenseByCategory: []
    });
    reportTransactions.value = [];
    Object.assign(reportChartData, { labels: [], datasets: [] });
    Object.assign(expenseDistributionChart, { labels: [], datasets: [] });
};

// --- MODAL TAMBAH DATA ---
const showModal = ref(false);
const modalType = ref('');
const formData = ref({
    tanggal: '',
    deskripsi: '',
    kategori: '',
    jumlah: '',
    metode: 'Tunai',
    status: 'Lunas'
});

const openModal = (type) => {
    modalType.value = type;
    formData.value = {
        tanggal: '',
        deskripsi: '',
        kategori: '',
        jumlah: '',
        metode: 'Tunai',
        status: 'Lunas'
    };
    showModal.value = true;
};

const closeModal = () => {
    showModal.value = false;
};

const submitForm = () => {
    const newId = 'TRX' + String(allTransactions.value.length + 1).padStart(3, '0');
    allTransactions.value.unshift({
        id: newId,
        tanggal: formData.value.tanggal,
        deskripsi: formData.value.deskripsi,
        kategori: formData.value.kategori,
        tipe: modalType.value === 'pengeluaran' ? 'Pengeluaran' : 'Pemasukan',
        jumlah: parseInt(formData.value.jumlah),
        metode: formData.value.metode,
        status: formData.value.status
    });
    closeModal();
};

// --- FILTER & PAGING ---
const filters = reactive({
    searchQuery: '',
    type: 'Semua',
    category: 'Semua',
});
const currentPage = ref(1);
const itemsPerPage = ref(5);

const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
};

const uniqueCategories = computed(() => [...new Set(allTransactions.value.map(t => t.kategori))]);
const filteredTransactions = computed(() => {
    return allTransactions.value.filter(t => {
        const searchMatch = t.deskripsi.toLowerCase().includes(filters.searchQuery.toLowerCase());
        const typeMatch = filters.type === 'Semua' || t.tipe === filters.type;
        const categoryMatch = filters.category === 'Semua' || t.kategori === filters.category;
        return searchMatch && typeMatch && categoryMatch;
    });
});
const totalPages = computed(() => Math.ceil(filteredTransactions.value.length / itemsPerPage.value));
const paginatedTransactions = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value;
    return filteredTransactions.value.slice(start, start + itemsPerPage.value);
});
const goToPage = (page) => {
    if (page >= 1 && page <= totalPages.value) currentPage.value = page;
};

// --- CHART ---
const chartDataPendapatan = ref({ labels: [], datasets: [] });
const chartDataKategori = ref({ labels: [], datasets: [] });
const chartOptions = ref({
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } },
});

onMounted(() => {
    chartDataPendapatan.value = {
        labels: ['Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus'],
        datasets: [
            { label: 'Pemasukan', backgroundColor: '#38bdf8', data: [12, 19, 15, 17, 21, 15.75].map(v => v * 1000000) },
            { label: 'Pengeluaran', backgroundColor: '#f43f5e', data: [5, 6, 5.5, 6.2, 5.8, 4.8].map(v => v * 1000000) },
        ],
    };
    chartDataKategori.value = {
        labels: ['Paket Standar', 'Paket Premium', 'Konsultasi', 'Paket Dasar'],
        datasets: [
            { backgroundColor: ['#38bdf8', '#6366f1', '#10b981', '#f97316'], data: [45, 30, 15, 10] }
        ],
    };
});
</script>

<style scoped>
/* Styling umum (diambil dari komponen sebelumnya) */
.btn {
    @apply px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50;
}

.btn-primary {
    @apply bg-sky-600 text-white hover:bg-sky-700;
}

.btn-secondary {
    @apply bg-slate-200 text-slate-800 hover:bg-slate-300;
}

.input-control {
    @apply w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm transition-colors duration-200 focus:ring-2 focus:ring-sky-300 focus:border-sky-500 outline-none;
}

.th-cell {
    @apply px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider;
}

.td-cell {
    @apply px-6 py-4 whitespace-nowrap text-sm;
}

.status-pill {
    @apply px-3 py-1 rounded-full font-semibold leading-tight;
}

.pagination-btn {
    @apply h-8 w-8 rounded-md flex items-center justify-center text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed;
}

.pagination-active {
    @apply bg-sky-600 text-white hover:bg-sky-700;
}

.form-label {
    @apply block text-sm font-medium text-slate-700 mb-1;
}

/* Styling khusus halaman ini */
.tab-btn {
    @apply flex items-center px-1 py-4 border-b-2 border-transparent text-sm font-medium text-slate-500 hover:text-slate-700 hover:border-slate-300;
}

.tab-btn-active {
    @apply border-sky-500 text-sky-600;
}

.kpi-card {
    @apply bg-white p-5 rounded-xl shadow-sm border border-slate-200;
}

.kpi-icon {
    @apply text-xl p-3 rounded-full float-right;
}

.kpi-title {
    @apply text-sm font-medium text-slate-500;
}

.kpi-value {
    @apply text-2xl font-bold text-slate-900 mt-1;
}

.chart-container {
    @apply bg-white p-6 rounded-xl shadow-sm border border-slate-200;
}

.chart-title {
    @apply text-lg font-bold text-slate-800 mb-4;
}

.report-card {
    @apply p-4 rounded-lg border;
}

/* Responsive untuk mobile */
@media (max-width: 768px) {
    .flex-1 {
        margin-left: 0;
    }
}
</style>