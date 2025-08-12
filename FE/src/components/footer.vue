<template>
    <footer class="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div class="flex flex-col items-start">
                    <div class="flex items-center mb-4">
                        <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center mr-3">
                            <img src="../assets/logo1.png" alt="">
                        </div>
                        <div>
                            <h1 class="text-2xl font-bold text-white">PhysioHeal</h1>
                            <p class="text-xs text-gray-400">Klinik Fisioterapi</p>
                        </div>
                    </div>
                    <p class="text-sm text-gray-400">
                        Fisioterapi profesional untuk pemulihan optimal dan kualitas hidup yang lebih baik.
                    </p>
                </div>

                <div>
                    <h3 class="text-lg font-semibold text-white mb-4">Tautan Cepat</h3>
                    <ul class="space-y-3">
                        <li>
                            <a href="#home" class="text-sm hover:text-white transition-colors duration-200">Beranda</a>
                        </li>
                        <li>
                            <a href="#services"
                                class="text-sm hover:text-white transition-colors duration-200">Layanan</a>
                        </li>
                        <li>
                            <a href="#about" class="text-sm hover:text-white transition-colors duration-200">Tentang
                                Kami</a>
                        </li>
                        <li>
                            <a href="#team" class="text-sm hover:text-white transition-colors duration-200">Tim
                                Dokter</a>
                        </li>
                        <li>
                            <a href="#contact"
                                class="text-sm hover:text-white transition-colors duration-200">Kontak</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 class="text-lg font-semibold text-white mb-4">Layanan Populer</h3>
                    <ul class="space-y-3">
                        <li>
                            <a href="#" class="text-sm hover:text-white transition-colors duration-200">Rehabilitasi
                                Cedera</a>
                        </li>
                        <li>
                            <a href="#" class="text-sm hover:text-white transition-colors duration-200">Terapi Nyeri
                                Punggung</a>
                        </li>
                        <li>
                            <a href="#" class="text-sm hover:text-white transition-colors duration-200">Fisioterapi
                                Geriatri</a>
                        </li>
                        <li>
                            <a href="#"
                                class="text-sm hover:text-white transition-colors duration-200">Pasca-operasi</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 class="text-lg font-semibold text-white mb-4">Kontak Kami</h3>
                    <div class="space-y-4">
                        <div class="flex items-start">
                            <svg class="w-5 h-5 flex-shrink-0 text-blue-400 mr-3 mt-1" fill="currentColor"
                                viewBox="0 0 20 20">
                                <path fill-rule="evenodd"
                                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                    clip-rule="evenodd" />
                            </svg>
                            <address class="not-italic text-sm text-gray-400">
                                Jl. Kesehatan No. 123, Jakarta Pusat, DKI Jakarta
                            </address>
                        </div>
                        <div class="flex items-center">
                            <svg class="w-5 h-5 flex-shrink-0 text-blue-400 mr-3" fill="currentColor"
                                viewBox="0 0 20 20">
                                <path
                                    d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l1.317 4.912a3.997 3.997 0 01-.617 1.488L9.5 13.5a11.05 11.05 0 004.242 4.242l-.578.578a3.997 3.997 0 01-1.488.617l-4.912-1.317A1 1 0 013 14.847V17a1 1 0 001 1h16a1 1 0 001-1v-2.153a1 1 0 00-.836-.986l-4.912-1.317a3.997 3.997 0 00-1.488.617L10.5 10.5a11.05 11.05 0 00-4.242-4.242l.578-.578a3.997 3.997 0 00.617-1.488l1.317-4.912A1 1 0 005.153 2H3a1 1 0 00-1 1zM20 2a1 1 0 011 1v2.153a1 1 0 01-.986.836l-1.317 4.912a3.997 3.997 0 01-.617 1.488L15.5 16.5a11.05 11.05 0 00-4.242-4.242l-.578-.578a3.997 3.997 0 00-.617-1.488l-1.317-4.912A1 1 0 008.847 2H20z" />
                            </svg>
                            <a href="tel:+62123456789"
                                class="text-sm hover:text-white transition-colors duration-200">+62 123 4567 89</a>
                        </div>
                        <div class="flex items-center">
                            <svg class="w-5 h-5 flex-shrink-0 text-blue-400 mr-3" fill="currentColor"
                                viewBox="0 0 20 20">
                                <path
                                    d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884zM18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                            </svg>
                            <a href="mailto:info@physioheal.com"
                                class="text-sm hover:text-white transition-colors duration-200">info@physioheal.com</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="mt-12 border-t border-gray-700 pt-8">
            <div
                class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                <p class="text-sm text-gray-500">
                    &copy; {{ new Date().getFullYear() }} PhysioHeal. Hak Cipta Dilindungi.
                </p>
                <div class="flex space-x-4">
                    <a href="#" class="text-gray-400 hover:text-white transition-colors duration-200">
                        <span class="sr-only">Facebook</span>
                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path fill-rule="evenodd"
                                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.987C18.343 21.128 22 16.991 22 12z"
                                clip-rule="evenodd" />
                        </svg>
                    </a>
                    <a href="#" class="text-gray-400 hover:text-white transition-colors duration-200">
                        <span class="sr-only">Instagram</span>
                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path fill-rule="evenodd"
                                d="M12.275 3c-.93 0-1.258.004-4.225.016-2.964.013-3.67.143-4.577.5-1.042.41-1.875 1.244-2.285 2.286-.35 1.041-.22 1.747-.208 4.577.012 2.967-.02 3.295-.02 4.225 0 .93.004 1.258.016 4.225.013 2.964.143 3.67.5 4.577.41 1.042 1.244 1.875 2.286 2.285 1.041.35 1.747.22 4.577.208 2.967-.012 3.295.02 4.225.02.93 0 1.258-.004 4.225-.016 2.964-.013 3.67-.143 4.577-.5 1.042-.41 1.875-1.244 2.285-2.286.35-1.041.22-1.747.208-4.577-.012-2.967.02-3.295.02-4.225 0-.93-.004-1.258-.016-4.225-.013-2.964-.143-3.67-.5-4.577-.41-1.042-1.244-1.875-2.286-2.285-1.041-.35-1.747-.22-4.577-.208-2.967.012-3.295-.02-4.225-.02zM12 21c-2.88 0-3.243-.012-4.225-.025-2.964-.014-3.578-.15-4.048-.332-.47-.184-.813-.41-1.12-.717-.308-.308-.533-.65-.717-1.12-.182-.47-.318-1.084-.332-4.048-.013-.982-.025-1.345-.025-4.225s.012-3.243.025-4.225c.014-2.964.15-3.578.332-4.048.184-.47.41-.813.717-1.12.308-.308.65-.533 1.12-.717.47-.182 1.084-.318 4.048-.332.982-.013 1.345-.025 4.225-.025s3.243.012 4.225.025c2.964.014 3.578.15 4.048.332.47.184.813.41 1.12.717.308.308.65.533 1.12.717.47.182 1.084.318 4.048.332-.982.013-1.345.025-4.225.025zM12 16.5c-2.485 0-4.5-2.015-4.5-4.5S9.515 7.5 12 7.5s4.5 2.015 4.5 4.5-2.015 4.5-4.5 4.5zM12 9c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zM18.5 7.75a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5z"
                                clip-rule="evenodd" />
                        </svg>
                    </a>
                    <a href="#" class="text-gray-400 hover:text-white transition-colors duration-200">
                        <span class="sr-only">Twitter</span>
                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path
                                d="M23.953 4.57a10 10 0 01-2.825.775 4.918 4.918 0 002.163-2.723c-.951.564-2.005.974-3.127 1.195a4.918 4.918 0 00-8.384 4.482c-4.09 0-7.718-2.16-10.155-5.124a4.918 4.918 0 00-.66 2.448c0 1.709.869 3.21 2.188 4.085a4.887 4.887 0 01-2.228-.616v.06a4.918 4.918 0 003.947 4.825 4.918 4.918 0 01-2.215.084 4.918 4.918 0 004.572 3.424c-3.422 2.684-7.755 4.517-12.41 4.517-.809 0-1.608-.06-2.396-.14a13.882 13.882 0 007.55 2.21A13.918 13.918 0 0022 12.292c0-.184 0-.36-.01-.541a9.97 9.97 0 002.585-2.673z" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </footer>
</template>

<script>
export default {
    name: 'Footer',
    // Tidak ada data atau metode yang diperlukan karena semua bersifat statis
}
</script>

<style>
/* Anda dapat menghapus style di bawah jika sudah diatur secara global */
* {
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
</style>