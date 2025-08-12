<template>
    <navbar />

    <div class="bg-gray-50 font-sans antialiased mt-20">
        <div class="container mx-auto px-4 py-16 sm:py-24 lg:px-8">

            <div class="text-center mb-16 transition-all duration-700 ease-out"
                :class="isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'">
                <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Layanan & Paket Kami</h1>
                <p class="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
                    Pilih paket yang paling sesuai dengan kebutuhan Anda. Kami menawarkan fleksibilitas dan hasil yang
                    berkualitas.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-24">
                <div class="card-pricing transition-all duration-500 ease-out"
                    :class="isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
                    style="transition-delay: 200ms;">
                    <h3 class="text-2xl font-bold text-gray-800">Paket Mingguan</h3>
                    <p class="mt-2 text-gray-500">Ideal untuk uji coba atau kebutuhan jangka pendek.</p>
                    <div class="my-8"><span class="text-5xl font-extrabold text-gray-900">Rp 250rb</span><span
                            class="text-lg font-medium text-gray-500">/minggu</span></div>
                    <ul class="space-y-4 text-left">
                        <li class="flex items-center"><svg class="w-5 h-5 text-blue-500 mr-3" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M5 13l4 4L19 7"></path>
                            </svg> 2 Sesi Terpandu</li>
                        <li class="flex items-center"><svg class="w-5 h-5 text-blue-500 mr-3" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M5 13l4 4L19 7"></path>
                            </svg> Laporan Progres Mingguan</li>
                    </ul>
                    <button class="btn-secondary mt-10">Pilih Paket</button>
                </div>
                <div class="card-pricing popular-card ring-2 ring-blue-600 relative transition-all duration-500 ease-out"
                    :class="isMounted ? 'opacity-100 scale-100' : 'opacity-0 scale-90'"
                    style="transition-delay: 400ms;">
                    <div
                        class="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Paling Populer</div>
                    <h3 class="text-2xl font-bold text-gray-800">Paket Bulanan</h3>
                    <p class="mt-2 text-gray-500">Pilihan terbaik untuk hasil yang signifikan.</p>
                    <div class="my-8"><span class="text-5xl font-extrabold text-gray-900">Rp 850rb</span><span
                            class="text-lg font-medium text-gray-500">/bulan</span></div>
                    <ul class="space-y-4 text-left">
                        <li class="flex items-center"><svg class="w-5 h-5 text-blue-500 mr-3" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M5 13l4 4L19 7"></path>
                            </svg> 10 Sesi Terpandu</li>
                        <li class="flex items-center"><svg class="w-5 h-5 text-blue-500 mr-3" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M5 13l4 4L19 7"></path>
                            </svg> Laporan Progres Detail</li>
                        <li class="flex items-center"><svg class="w-5 h-5 text-blue-500 mr-3" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M5 13l4 4L19 7"></path>
                            </svg> Konsultasi Personal</li>
                    </ul>
                    <button class="btn-primary mt-10">Pilih Paket</button>
                </div>
                <div class="card-pricing transition-all duration-500 ease-out"
                    :class="isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
                    style="transition-delay: 600ms;">
                    <h3 class="text-2xl font-bold text-gray-800">Paket Tahunan</h3>
                    <p class="mt-2 text-gray-500">Komitmen penuh untuk transformasi total.</p>
                    <div class="my-8"><span class="text-5xl font-extrabold text-gray-900">Rp 9jt</span><span
                            class="text-lg font-medium text-gray-500">/tahun</span></div>
                    <ul class="space-y-4 text-left">
                        <li class="flex items-center"><svg class="w-5 h-5 text-blue-500 mr-3" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M5 13l4 4L19 7"></path>
                            </svg> Sesi Tak Terbatas</li>
                        <li class="flex items-center"><svg class="w-5 h-5 text-blue-500 mr-3" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M5 13l4 4L19 7"></path>
                            </svg> Analisis Tahunan</li>
                    </ul>
                    <button class="btn-secondary mt-10">Pilih Paket</button>
                </div>
            </div>

            <div class="max-w-4xl mx-auto">
                <div class="bg-white rounded-2xl shadow-xl p-8 sm:p-10 transition-all duration-700 ease-out"
                    :class="isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
                    style="transition-delay: 800ms;">
                    <h2 class="text-3xl font-bold text-gray-900 mb-2">Jadwalkan Asesmen Gratis</h2>
                    <p class="text-gray-600 mb-8">Formulir ini membantu kami memahami kondisi Anda sebelum sesi dimulai.
                    </p>

                    <form @submit.prevent="handleSubmit" class="space-y-8">
                        <div class="form-section">
                            <h3 class="form-section-title">1. Informasi Pribadi</h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <label class="form-label-group"><span>Nama Lengkap</span><input type="text"
                                        v-model="formData.nama" class="form-input" required></label>
                                <label class="form-label-group"><span>Email</span><input type="email"
                                        v-model="formData.email" class="form-input" required></label>
                                <label class="form-label-group"><span>Nomor Telepon</span><input type="tel"
                                        v-model="formData.telepon" class="form-input" required></label>
                                <label class="form-label-group"><span>Tanggal Lahir</span><input type="date"
                                        v-model="formData.tanggalLahir" class="form-input" required></label>
                                <label class="form-label-group md:col-span-2"><span>Jenis Kelamin</span>
                                    <select v-model="formData.jenisKelamin" class="form-input" required>
                                        <option disabled value="">Pilih Jenis Kelamin</option>
                                        <option>Pria</option>
                                        <option>Wanita</option>
                                    </select>
                                </label>
                            </div>
                        </div>

                        <div class="form-section">
                            <h3 class="form-section-title">2. Detail Keluhan & Riwayat Medis</h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <label class="form-label-group md:col-span-2"><span>Apa keluhan utama
                                        Anda?</span><textarea v-model="formData.keluhanUtama" rows="3"
                                        class="form-input" required></textarea></label>
                                <label class="form-label-group"><span>Sejak kapan keluhan dirasakan?</span><input
                                        type="text" v-model="formData.durasiKeluhan" class="form-input"
                                        placeholder="Contoh: 2 minggu lalu, sejak 3 bulan" required></label>
                                <label class="form-label-group"><span>Apa kemungkinan penyebabnya? (jika
                                        tahu)</span><input type="text" v-model="formData.penyebabCedera"
                                        class="form-input" placeholder="Contoh: Jatuh, salah posisi tidur"></label>
                                <label class="form-label-group md:col-span-2"><span>Riwayat penyakit
                                        terdahulu/alergi</span><textarea v-model="formData.riwayatPenyakit" rows="2"
                                        class="form-input"
                                        placeholder="Contoh: Diabetes, hipertensi, alergi obat..."></textarea></label>
                            </div>
                        </div>

                        <div class="form-section">
                            <h3 class="form-section-title">3. Lokasi & Tingkat Nyeri</h3>
                            <div class="mb-6">
                                <label class="form-label mb-2">Pilih titik nyeri pada diagram di bawah:</label>
                                <div class="grid grid-cols-2 gap-4 p-4 border rounded-lg bg-gray-50/50">
                                    <div class="text-center">
                                        <h4 class="font-semibold mb-2">Tampak Depan</h4>
                                        <svg viewBox="0 0 150 300" class="w-40 mx-auto">
                                            <g id="body-front" fill="#ccc" stroke="#666" stroke-width="1">
                                                <path d="M75 30 A 20 20 0 1 0 75 70 A 20 20 0 1 0 75 30 Z" />
                                                <path d="M60 70 L 90 70 L 85 110 L 65 110 Z" />
                                                <path d="M65 110 L 50 180 L 60 180 L 70 115 Z" />
                                                <path d="M85 110 L 100 180 L 90 180 L 80 115 Z" />
                                                <path d="M60 180 L 70 290 L 55 290 L 45 180 Z" />
                                                <path d="M90 180 L 80 290 L 95 290 L 105 180 Z" />
                                            </g>
                                            <g class="body-zones">
                                                <circle @click="toggleBodyPart('Kepala')"
                                                    :class="{ 'selected': selectedBodyParts.has('Kepala') }" cx="75"
                                                    cy="50" r="22" />
                                                <circle @click="toggleBodyPart('Bahu Kiri')"
                                                    :class="{ 'selected': selectedBodyParts.has('Bahu Kiri') }" cx="58"
                                                    cy="85" r="15" />
                                                <circle @click="toggleBodyPart('Bahu Kanan')"
                                                    :class="{ 'selected': selectedBodyParts.has('Bahu Kanan') }" cx="92"
                                                    cy="85" r="15" />
                                                <circle @click="toggleBodyPart('Dada')"
                                                    :class="{ 'selected': selectedBodyParts.has('Dada') }" cx="75"
                                                    cy="100" r="20" />
                                                <circle @click="toggleBodyPart('Lutut Kiri')"
                                                    :class="{ 'selected': selectedBodyParts.has('Lutut Kiri') }" cx="62"
                                                    cy="235" r="15" />
                                                <circle @click="toggleBodyPart('Lutut Kanan')"
                                                    :class="{ 'selected': selectedBodyParts.has('Lutut Kanan') }"
                                                    cx="88" cy="235" r="15" />
                                            </g>
                                        </svg>
                                    </div>
                                    <div class="text-center">
                                        <h4 class="font-semibold mb-2">Tampak Belakang</h4>
                                        <svg viewBox="0 0 150 300" class="w-40 mx-auto">
                                            <g id="body-back" fill="#ccc" stroke="#666" stroke-width="1">
                                                <path d="M75 30 A 20 20 0 1 0 75 70 A 20 20 0 1 0 75 30 Z" />
                                                <path d="M60 70 L 90 70 L 85 110 L 65 110 Z" />
                                                <path d="M65 110 L 50 180 L 60 180 L 70 115 Z" />
                                                <path d="M85 110 L 100 180 L 90 180 L 80 115 Z" />
                                                <path d="M60 180 L 70 290 L 55 290 L 45 180 Z" />
                                                <path d="M90 180 L 80 290 L 95 290 L 105 180 Z" />
                                            </g>
                                            <g class="body-zones">
                                                <circle @click="toggleBodyPart('Leher Belakang')"
                                                    :class="{ 'selected': selectedBodyParts.has('Leher Belakang') }"
                                                    cx="75" cy="75" r="12" />
                                                <circle @click="toggleBodyPart('Punggung Atas')"
                                                    :class="{ 'selected': selectedBodyParts.has('Punggung Atas') }"
                                                    cx="75" cy="105" r="25" />
                                                <circle @click="toggleBodyPart('Pinggang')"
                                                    :class="{ 'selected': selectedBodyParts.has('Pinggang') }" cx="75"
                                                    cy="140" r="20" />
                                                <circle @click="toggleBodyPart('Betis Kiri')"
                                                    :class="{ 'selected': selectedBodyParts.has('Betis Kiri') }" cx="65"
                                                    cy="240" r="15" />
                                                <circle @click="toggleBodyPart('Betis Kanan')"
                                                    :class="{ 'selected': selectedBodyParts.has('Betis Kanan') }"
                                                    cx="85" cy="240" r="15" />
                                            </g>
                                        </svg>
                                    </div>
                                </div>
                                <p v-if="selectedBodyParts.size > 0" class="text-sm text-gray-600 mt-2">Area terpilih:
                                    <span class="font-semibold">{{ Array.from(selectedBodyParts).join(', ') }}</span>
                                </p>
                            </div>
                            <label class="form-label-group">
                                <span>Tingkat Nyeri (0: Tidak Nyeri, 10: Sangat Menyakitkan)</span>
                                <div class="flex items-center gap-4 mt-2">
                                    <input type="range" min="0" max="10" v-model="formData.tingkatNyeri"
                                        class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer">
                                    <span class="font-bold text-blue-600 text-lg w-12 text-center">{{
                                        formData.tingkatNyeri }}</span>
                                </div>
                            </label>
                        </div>

                        <div class="form-section">
                            <h3 class="form-section-title">4. Jadwal Asesmen</h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <label class="form-label-group"><span>Tanggal Asesmen</span><input type="date"
                                        v-model="formData.tanggal" class="form-input" required></label>
                                <label class="form-label-group"><span>Waktu Asesmen</span><input type="time"
                                        v-model="formData.waktu" class="form-input" required></label>
                            </div>
                        </div>

                        <div>
                            <div class="mt-6 flex items-start">
                                <div class="flex-shrink-0"><input type="checkbox" id="setuju" v-model="formData.setuju"
                                        class="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"></div>
                                <div class="ml-3 text-sm"><label for="setuju" class="text-gray-600">Saya menyatakan
                                        bahwa informasi yang saya berikan adalah benar dan setuju dengan <a href="#"
                                            class="font-medium text-blue-600 hover:underline">syarat &
                                            ketentuan</a>.</label></div>
                            </div>
                            <div class="mt-8"><button type="submit" class="btn-primary w-full">Kirim Form
                                    Asesmen</button></div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
    <Footer />
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import Navbar from '@/components/navbar.vue';
import Footer from '@/components/footer.vue';

const isMounted = ref(false);
const selectedBodyParts = ref(new Set());

const formData = reactive({
    // Info Pribadi
    nama: '',
    email: '',
    telepon: '',
    tanggalLahir: '',
    jenisKelamin: '',
    // Detail Keluhan
    keluhanUtama: '',
    durasiKeluhan: '',
    penyebabCedera: '',
    riwayatPenyakit: '',
    // Lokasi & Tingkat Nyeri
    lokasiNyeri: '',
    tingkatNyeri: 0,
    // Jadwal
    tanggal: '',
    waktu: '',
    setuju: false,
});

function toggleBodyPart(part) {
    if (selectedBodyParts.value.has(part)) {
        selectedBodyParts.value.delete(part);
    } else {
        selectedBodyParts.value.add(part);
    }
}

function handleSubmit() {
    if (!formData.setuju) {
        alert('Anda harus menyetujui syarat dan ketentuan untuk melanjutkan.');
        return;
    }

    // Memasukkan data dari diagram tubuh ke dalam formData sebelum submit
    formData.lokasiNyeri = Array.from(selectedBodyParts.value).join(', ');

    console.log('Data Form Asesmen Lengkap:', JSON.stringify(formData, null, 2));
    alert(`Terima kasih, ${formData.nama}! Form asesmen Anda telah kami terima. Tim kami akan segera menghubungi Anda untuk konfirmasi jadwal.`);

    // Reset form
    // ...
}

onMounted(() => {
    setTimeout(() => { isMounted.value = true; }, 100);
});
</script>

<style scoped>
.card-pricing {
    @apply bg-white rounded-2xl shadow-lg p-8 text-center flex flex-col hover:shadow-2xl hover:-translate-y-2;
}

.popular-card {
    @apply transform scale-100 lg:scale-105;
}

.btn-primary {
    @apply w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transform hover:scale-105;
}

.btn-secondary {
    @apply w-full bg-gray-100 text-blue-600 font-semibold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300;
}

.form-section {
    @apply border-t border-gray-200 pt-6;
}

.form-section-title {
    @apply text-lg font-semibold text-gray-800 mb-4;
}

.form-label-group {
    @apply block;
}

.form-label-group span {
    @apply block text-sm font-medium text-gray-700 mb-1;
}

.form-input {
    @apply block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm;
}

/* Styles for interactive body diagram */
.body-zones circle {
    @apply fill-blue-500 opacity-0 cursor-pointer transition-opacity duration-200;
}

.body-zones circle:hover {
    @apply opacity-30;
}

.body-zones circle.selected {
    @apply opacity-70 fill-red-500;
}
</style>