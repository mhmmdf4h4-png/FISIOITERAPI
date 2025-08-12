<template>
    <div class="bg-slate-100 font-sans min-h-screen flex">
        <!-- Sidebar -->
        <sidebarAdmin @navigate="handleNavigation" />

        <!-- Konten utama -->
        <div class="flex-1 overflow-y-auto">
            <div class="max-w-5xl mx-auto px-6 py-10">
                <!-- Header -->
                <header class="text-center mb-12">
                    <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-gray-800">
                        Data Kunjungan
                    </h1>
                    <p class="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
                        Kelola paket fisioterapi dengan antarmuka yang bersih, profesional, dan intuitif.
                    </p>
                </header>

                <!-- Form -->
                <form @submit.prevent="handleSubmit" class="space-y-8">
                    <!-- 1. Informasi Pribadi -->
                    <div class="form-section">
                        <h3 class="form-section-title">1. Informasi Pribadi</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <label class="form-label-group">
                                <span>Nama Lengkap</span>
                                <input type="text" v-model="formData.nama" class="form-input" required />
                            </label>
                            <label class="form-label-group">
                                <span>Email</span>
                                <input type="email" v-model="formData.email" class="form-input" required />
                            </label>
                            <label class="form-label-group">
                                <span>Nomor Telepon</span>
                                <input type="tel" v-model="formData.telepon" class="form-input" required />
                            </label>
                            <label class="form-label-group">
                                <span>Tanggal Lahir</span>
                                <input type="date" v-model="formData.tanggalLahir" class="form-input" required />
                            </label>
                            <div class="form-label-group md:col-span-2">
                                <span>Jenis Kelamin</span>
                                <select v-model="formData.jenisKelamin" class="form-input" required>
                                    <option disabled value="">Pilih Jenis Kelamin</option>
                                    <option>Pria</option>
                                    <option>Wanita</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- 2. Detail Keluhan -->
                    <div class="form-section">
                        <h3 class="form-section-title">2. Detail Keluhan & Riwayat Medis</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <label class="form-label-group md:col-span-2">
                                <span>Apa keluhan utama Anda?</span>
                                <textarea v-model="formData.keluhanUtama" rows="3" class="form-input"
                                    required></textarea>
                            </label>
                            <label class="form-label-group">
                                <span>Sejak kapan keluhan dirasakan?</span>
                                <input type="text" v-model="formData.durasiKeluhan" class="form-input"
                                    placeholder="Contoh: 2 minggu lalu" required />
                            </label>
                            <label class="form-label-group">
                                <span>Apa kemungkinan penyebabnya? (jika tahu)</span>
                                <input type="text" v-model="formData.penyebabCedera" class="form-input"
                                    placeholder="Contoh: Jatuh, salah posisi tidur" />
                            </label>
                            <label class="form-label-group md:col-span-2">
                                <span>Riwayat penyakit terdahulu/alergi</span>
                                <textarea v-model="formData.riwayatPenyakit" rows="2" class="form-input"
                                    placeholder="Contoh: Diabetes, hipertensi, alergi obat..."></textarea>
                            </label>
                        </div>
                    </div>

                    <!-- 3. Lokasi & Tingkat Nyeri -->
                    <div class="form-section">
                        <h3 class="form-section-title">3. Lokasi & Tingkat Nyeri</h3>
                        <div class="mb-6">
                            <label class="form-label mb-2 block">Pilih titik nyeri pada diagram di bawah:</label>
                            <div class="grid grid-cols-2 gap-4 p-4 border rounded-lg bg-slate-50">
                                <!-- SVG depan -->
                                <div class="text-center">
                                    <h4 class="font-semibold mb-2 text-slate-700">Tampak Depan</h4>
                                    <svg viewBox="0 0 150 300" class="w-40 mx-auto cursor-pointer">
                                        <g id="body-front" fill="#ccc" stroke="#666" stroke-width="0.5">
                                            <path
                                                d="M75,25.9c-8.8,0-15.9,7.1-15.9,15.9s7.1,15.9,15.9,15.9s15.9-7.1,15.9-15.9S83.8,25.9,75,25.9z M75,68.9 c-1.1,0-2,0.9-2,2v17.4c0,1.1,0.9,2,2,2h0c1.1,0,2-0.9,2-2V70.9C77,69.8,76.1,68.9,75,68.9z M60,88.9h30v40H60V88.9z M55,133.9 l-10,60h10l5-30l5-30H55z M95,133.9l10,60H95l-5-30l-5,30H95z M50,198.9l-10,80h15l5-40l5-40H50z M100,198.9l10,80h-15 l-5-40l-5,40H100z" />
                                        </g>
                                        <g class="body-zones">
                                            <circle @click="toggleBodyPart('Kepala (Depan)')"
                                                :class="{ 'selected': selectedBodyParts.has('Kepala (Depan)') }" cx="75"
                                                cy="42" r="20" />
                                            <circle @click="toggleBodyPart('Bahu Kiri')"
                                                :class="{ 'selected': selectedBodyParts.has('Bahu Kiri') }" cx="58"
                                                cy="95" r="15" />
                                            <circle @click="toggleBodyPart('Bahu Kanan')"
                                                :class="{ 'selected': selectedBodyParts.has('Bahu Kanan') }" cx="92"
                                                cy="95" r="15" />
                                            <circle @click="toggleBodyPart('Dada')"
                                                :class="{ 'selected': selectedBodyParts.has('Dada') }" cx="75" cy="115"
                                                r="22" />
                                            <circle @click="toggleBodyPart('Perut')"
                                                :class="{ 'selected': selectedBodyParts.has('Perut') }" cx="75" cy="150"
                                                r="18" />
                                            <circle @click="toggleBodyPart('Lutut Kiri')"
                                                :class="{ 'selected': selectedBodyParts.has('Lutut Kiri') }" cx="60"
                                                cy="245" r="15" />
                                            <circle @click="toggleBodyPart('Lutut Kanan')"
                                                :class="{ 'selected': selectedBodyParts.has('Lutut Kanan') }" cx="90"
                                                cy="245" r="15" />
                                            <circle @click="toggleBodyPart('Pergelangan Kaki Kiri')"
                                                :class="{ 'selected': selectedBodyParts.has('Pergelangan Kaki Kiri') }"
                                                cx="58" cy="285" r="10" />
                                            <circle @click="toggleBodyPart('Pergelangan Kaki Kanan')"
                                                :class="{ 'selected': selectedBodyParts.has('Pergelangan Kaki Kanan') }"
                                                cx="92" cy="285" r="10" />
                                        </g>
                                    </svg>
                                </div>

                                <!-- SVG belakang -->
                                <div class="text-center">
                                    <h4 class="font-semibold mb-2 text-slate-700">Tampak Belakang</h4>
                                    <svg viewBox="0 0 150 300" class="w-40 mx-auto cursor-pointer">
                                        <g id="body-back" fill="#ccc" stroke="#666" stroke-width="0.5">
                                            <path
                                                d="M75,25.9c-8.8,0-15.9,7.1-15.9,15.9s7.1,15.9,15.9,15.9s15.9-7.1,15.9-15.9S83.8,25.9,75,25.9z M75,68.9 c-1.1,0-2,0.9-2,2v17.4c0,1.1,0.9,2,2,2h0c1.1,0,2-0.9,2-2V70.9C77,69.8,76.1,68.9,75,68.9z M60,88.9h30v40H60V88.9z M55,133.9 l-10,60h10l5-30l5-30H55z M95,133.9l10,60H95l-5-30l-5,30H95z M50,198.9l-10,80h15l5-40l5-40H50z M100,198.9l10,80h-15 l-5-40l-5,40H100z" />
                                        </g>
                                        <g class="body-zones">
                                            <circle @click="toggleBodyPart('Leher Belakang')"
                                                :class="{ 'selected': selectedBodyParts.has('Leher Belakang') }" cx="75"
                                                cy="80" r="12" />
                                            <circle @click="toggleBodyPart('Punggung Atas')"
                                                :class="{ 'selected': selectedBodyParts.has('Punggung Atas') }" cx="75"
                                                cy="115" r="28" />
                                            <circle @click="toggleBodyPart('Pinggang')"
                                                :class="{ 'selected': selectedBodyParts.has('Pinggang') }" cx="75"
                                                cy="155" r="22" />
                                            <circle @click="toggleBodyPart('Betis Kiri')"
                                                :class="{ 'selected': selectedBodyParts.has('Betis Kiri') }" cx="62"
                                                cy="250" r="15" />
                                            <circle @click="toggleBodyPart('Betis Kanan')"
                                                :class="{ 'selected': selectedBodyParts.has('Betis Kanan') }" cx="88"
                                                cy="250" r="15" />
                                        </g>
                                    </svg>
                                </div>
                            </div>

                            <p v-if="selectedBodyParts.size > 0"
                                class="text-sm text-slate-600 mt-2 p-3 bg-sky-50 border border-sky-200 rounded-md">
                                <span class="font-semibold text-slate-800">Area terpilih:</span>
                                {{ Array.from(selectedBodyParts).join(', ') }}
                            </p>
                        </div>

                        <div class="form-label-group">
                            <span>Tingkat Nyeri (0: Tidak Nyeri, 10: Sangat Menyakitkan)</span>
                            <div class="flex items-center gap-4 mt-2">
                                <input type="range" min="0" max="10" v-model.number="formData.tingkatNyeri"
                                    class="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
                                <span class="font-bold text-sky-600 text-lg w-12 text-center">{{ formData.tingkatNyeri
                                    }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- 4. Jadwal Asesmen -->
                    <div class="form-section">
                        <h3 class="form-section-title">4. Jadwal Asesmen</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <label class="form-label-group">
                                <span>Tanggal Asesmen</span>
                                <input type="date" v-model="formData.tanggal" class="form-input" required />
                            </label>
                            <label class="form-label-group">
                                <span>Waktu Asesmen</span>
                                <input type="time" v-model="formData.waktu" class="form-input" required />
                            </label>
                        </div>
                    </div>

                    <!-- Persetujuan -->
                    <div>
                        <div class="flex items-start">
                            <input type="checkbox" id="setuju" v-model="formData.setuju"
                                class="h-4 w-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500" />
                            <label for="setuju" class="ml-3 text-sm text-slate-600">
                                Saya menyatakan bahwa informasi yang saya berikan adalah benar dan setuju dengan
                                <a href="#" class="font-medium text-sky-600 hover:underline">syarat & ketentuan</a>.
                            </label>
                        </div>
                        <div class="mt-8">
                            <button type="submit" :disabled="!formData.setuju" class="btn-primary">Kirim Form
                                Asesmen</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import sidebarAdmin from '@/components/sidebarAdmin.vue';

const formData = reactive({
    nama: '',
    email: '',
    telepon: '',
    tanggalLahir: '',
    jenisKelamin: '',
    keluhanUtama: '',
    durasiKeluhan: '',
    penyebabCedera: '',
    riwayatPenyakit: '',
    tingkatNyeri: 5,
    tanggal: new Date().toISOString().slice(0, 10),
    waktu: '',
    setuju: false,
});

const selectedBodyParts = ref(new Set());

const toggleBodyPart = (partName) => {
    if (selectedBodyParts.value.has(partName)) {
        selectedBodyParts.value.delete(partName);
    } else {
        selectedBodyParts.value.add(partName);
    }
};

const resetForm = () => {
    Object.assign(formData, {
        nama: '',
        email: '',
        telepon: '',
        tanggalLahir: '',
        jenisKelamin: '',
        keluhanUtama: '',
        durasiKeluhan: '',
        penyebabCedera: '',
        riwayatPenyakit: '',
        tingkatNyeri: 5,
        tanggal: new Date().toISOString().slice(0, 10),
        waktu: '',
        setuju: false,
    });
    selectedBodyParts.value.clear();
};

const handleSubmit = () => {
    if (!formData.setuju) {
        alert('Anda harus menyetujui syarat dan ketentuan untuk melanjutkan.');
        return;
    }
    const finalSubmission = {
        ...formData,
        lokasiNyeri: Array.from(selectedBodyParts.value),
    };
    console.log('DATA FORM ASESMEN YANG DIKIRIM:', JSON.stringify(finalSubmission, null, 2));
    alert(`Terima kasih, ${formData.nama}. Form asesmen Anda telah berhasil dikirim.`);
    resetForm();
};
</script>

<style scoped>
.form-section {
    @apply bg-white p-6 rounded-xl shadow-sm border border-slate-200;
}

.form-section-title {
    @apply text-lg font-bold text-slate-800 mb-6 pb-4 border-b border-slate-200;
}

.form-label-group>span {
    @apply block text-sm font-medium text-slate-700 mb-1.5;
}

.form-input {
    @apply block w-full border-slate-300 rounded-lg shadow-sm focus:ring-sky-500 focus:border-sky-500 sm:text-sm;
}

.btn-primary {
    @apply w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:bg-slate-400 disabled:cursor-not-allowed;
}

.body-zones circle {
    fill: rgba(0, 123, 255, 0.2);
    stroke: rgb(0, 123, 255);
    stroke-width: 1px;
    transition: all 0.2s ease-in-out;
}

.body-zones circle:hover {
    fill: rgba(0, 123, 255, 0.4);
}

.body-zones circle.selected {
    fill: rgba(239, 68, 68, 0.7);
    stroke: rgb(185, 28, 28);
    stroke-width: 1.5px;
}
</style>