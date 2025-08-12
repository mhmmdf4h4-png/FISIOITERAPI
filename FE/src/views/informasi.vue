<template>
    <navbar />
    <div class="bg-gray-50 font-sans antialiased mt-20">
        <div class="container mx-auto px-4 py-16 sm:py-24 lg:px-8">
            <div class="text-center mb-16 transition-all duration-700 ease-out"
                :class="isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'">
                <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Hubungi Kami</h1>
                <p class="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                    Kami siap membantu. Hubungi kami melalui detail di bawah atau kunjungi lokasi kami.
                </p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                <div class="bg-white rounded-2xl shadow-lg p-8 sm:p-10 transition-all duration-500 ease-out hover:shadow-2xl hover:-translate-y-1"
                    :class="isMounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'"
                    style="transition-delay: 200ms;">
                    <h2 class="text-3xl font-bold text-gray-900 mb-8">Informasi Kontak</h2>
                    <div class="space-y-8">

                        <div class="flex items-start space-x-5 group">
                            <div
                                class="flex-shrink-0 w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24"
                                    fill="currentColor">
                                    <path fill-rule="evenodd"
                                        d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.298-.101.434a7.5 7.5 0 005.14 5.14c.136.062.333.033.434-.101l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 7.75V4.5z"
                                        clip-rule="evenodd" />
                                </svg>
                            </div>
                            <div>
                                <h3 class="text-lg font-semibold text-gray-800">Telepon</h3>
                                <a href="tel:+6281234567890"
                                    class="text-gray-600 hover:text-blue-600 transition-colors">+62
                                    812-3456-7890</a><br>
                                <a href="tel:+6282198765432"
                                    class="text-gray-600 hover:text-blue-600 transition-colors">+62 821-9876-5432</a>
                            </div>
                        </div>

                        <div class="flex items-start space-x-5 group">
                            <div
                                class="flex-shrink-0 w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24"
                                    fill="currentColor">
                                    <path
                                        d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                                    <path
                                        d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                                </svg>
                            </div>
                            <div>
                                <h3 class="text-lg font-semibold text-gray-800">Email</h3>
                                <a href="mailto:info@qmas.com"
                                    class="text-gray-600 hover:text-green-600 transition-colors">info@qmas.com</a><br>
                                <a href="mailto:order@qmas.com"
                                    class="text-gray-600 hover:text-green-600 transition-colors">order@qmas.com</a>
                            </div>
                        </div>

                        <div class="flex items-start space-x-5 group">
                            <div
                                class="flex-shrink-0 w-14 h-14 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24"
                                    fill="currentColor">
                                    <path fill-rule="evenodd"
                                        d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 005.16-4.242 16.975 16.975 0 00-5.16-22.184l-.007-.006-.007-.007a.75.75 0 00-1.052 0l-.007.006-.007.007a16.975 16.975 0 00-5.16 22.184 16.975 16.975 0 005.16 4.242zM12 10.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
                                        clip-rule="evenodd" />
                                </svg>
                            </div>
                            <div>
                                <h3 class="text-lg font-semibold text-gray-800">Alamat</h3>
                                <p class="text-gray-600">
                                    Panti Asuhan KH Mas Mansyur<br>
                                    Jl. Raya Malang No. 123<br>
                                    Malang, Jawa Timur 65141
                                </p>
                            </div>
                        </div>

                        <div class="flex items-start space-x-5 group">
                            <div
                                class="flex-shrink-0 w-14 h-14 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24"
                                    fill="currentColor">
                                    <path fill-rule="evenodd"
                                        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z"
                                        clip-rule="evenodd" />
                                </svg>
                            </div>
                            <div>
                                <h3 class="text-lg font-semibold text-gray-800">Jam Operasional</h3>
                                <p class="text-gray-600">Senin - Jumat: 08:00 - 17:00</p>
                                <p class="text-gray-600">Sabtu: 08:00 - 15:00</p>
                                <p class="text-gray-500">Minggu: Tutup</p>
                            </div>
                        </div>

                    </div>
                </div>

                <div class="bg-white rounded-2xl shadow-lg p-8 sm:p-10 transition-all duration-500 ease-out hover:shadow-2xl hover:-translate-y-1 h-full flex flex-col"
                    :class="isMounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'"
                    style="transition-delay: 400ms;">
                    <h2 class="text-3xl font-bold text-gray-900 mb-8">Lokasi Kami</h2>
                    <div class="flex-grow rounded-lg overflow-hidden -m-2 sm:-m-4 mt-0">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15804.814343168246!2d112.61796239121132!3d-7.979723223011487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd6282206111397%3A0x629280a5656111d6!2sMalang%2C%20Kota%20Malang%2C%20Jawa%20Timur!5e0!3m2!1sid!2sid!4v1723280036128!5m2!1sid!2sid"
                            width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"
                            referrerpolicy="no-referrer-when-downgrade" class="min-h-[400px] sm:min-h-[500px]"></iframe>
                    </div>
                </div>

            </div>
        </div>
    </div>
    <Footer />
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Navbar from '@/components/navbar.vue';
import Footer from '@/components/footer.vue';

const isMounted = ref(false);

onMounted(() => {
    // Memberi sedikit jeda sebelum memulai animasi agar lebih mulus
    setTimeout(() => {
        isMounted.value = true;
    }, 100);
});
</script>