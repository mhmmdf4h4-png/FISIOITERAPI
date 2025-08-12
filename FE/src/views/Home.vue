<template>
    <div class="antialiased bg-white text-gray-900">
        <navbar />

        <section class="relative min-h-screen flex items-center justify-center overflow-hidden ">

            <div class="absolute inset-0 w-full h-full ">
                <img src="/src/assets/home0.png" alt="" class="w-full h-full object-cover">
                <!-- Overlay -->
                <div class="absolute inset-0 bg-black/40"></div>
            </div>
            <div class="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
                <div class="animate-fade-in-up">
                    <h1 class="text-5xl sm:text-7xl font-bold leading-tight mb-6 tracking-tight">
                        <span class="block">Gerak Bebas,</span>
                        <span id="typing"
                            class="block bg-gradient-to-r from-cyan-600 to-blue-300 bg-clip-text text-transparent">

                        </span>
                    </h1>
                    <p class="text-xl sm:text-2xl font-light mb-12 opacity-90 max-w-2xl mx-auto leading-relaxed">
                        Pulih dari cedera dengan metode terapi modern dan pendekatan personal yang terpercaya
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4 justify-center">
                        <router-link to="/contact"
                            class="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-700 font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 hover:bg-gray-50">
                            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Buat Janji Sekarang
                        </router-link>
                        <button
                            class="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-700 transition-all duration-300">
                            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Pelajari Lebih Lanjut
                        </button>
                    </div>
                </div>
            </div>


            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>


        <section class="py-24 px-6 bg-gray-50">
            <div class="max-w-7xl mx-auto">
                <div class="text-center mb-16">
                    <h2 class="text-4xl font-bold mb-4">Layanan Unggulan Kami</h2>
                    <p class="text-xl text-gray-600 max-w-2xl mx-auto">
                        Solusi komprehensif untuk setiap kebutuhan rehabilitasi dan pemulihan Anda
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

                    <div
                        class="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                        <div
                            class="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold mb-4 group-hover:text-blue-600 transition-colors">
                            Rehabilitasi Cedera Olahraga
                        </h3>
                        <p class="text-gray-600 leading-relaxed">
                            Program pemulihan khusus untuk atlet dengan teknologi terkini dan metode evidence-based.
                        </p>
                        <div class="mt-6 flex items-center text-blue-600 group-hover:text-blue-700 font-medium">
                            <span class="mr-2">Pelajari lebih lanjut</span>
                            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>


                    <div
                        class="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                        <div
                            class="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold mb-4 group-hover:text-emerald-600 transition-colors">
                            Terapi Nyeri Punggung & Leher
                        </h3>
                        <p class="text-gray-600 leading-relaxed">
                            Solusi holistik untuk nyeri kronis dengan kombinasi terapi manual dan exercise therapy.
                        </p>
                        <div class="mt-6 flex items-center text-emerald-600 group-hover:text-emerald-700 font-medium">
                            <span class="mr-2">Pelajari lebih lanjut</span>
                            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>


                    <div
                        class="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                        <div
                            class="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold mb-4 group-hover:text-purple-600 transition-colors">
                            Rehabilitasi Pasca-Operasi
                        </h3>
                        <p class="text-gray-600 leading-relaxed">
                            Pendampingan komprehensif untuk mempercepat pemulihan dan kembali ke aktivitas optimal.
                        </p>
                        <div class="mt-6 flex items-center text-purple-600 group-hover:text-purple-700 font-medium">
                            <span class="mr-2">Pelajari lebih lanjut</span>
                            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>


        <section class="py-24 px-6 bg-white">
            <div class="max-w-7xl mx-auto">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div class="order-2 lg:order-1">
                        <div class="relative">
                            <div class="absolute -inset-4 bg-gray-900 blur opacity-25">
                            </div>
                            <img src="../assets/gambar2.jpeg" alt="Fisioterapis profesional sedang melakukan terapi"
                                class="relative rounded-2xl shadow-2xl w-full h-auto object-cover" />
                        </div>
                    </div>
                    <div class="order-1 lg:order-2">
                        <h2 class="text-4xl font-bold mb-6">
                            Komitmen Terhadap
                            <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Kesembuhan Anda
                            </span>
                        </h2>
                        <p class="text-xl text-gray-600 mb-8 leading-relaxed">
                            Kami menghadirkan standar pelayanan fisioterapi terdepan dengan pendekatan yang berpusat
                            pada pasien.
                            Setiap rencana terapi dirancang khusus untuk kebutuhan unik Anda.
                        </p>

                        <div class="space-y-4 mb-8">
                            <div class="flex items-center">
                                <div class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-4">
                                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                            d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span class="text-gray-700 font-medium">Tim fisioterapis berlisensi dan
                                    berpengalaman</span>
                            </div>
                            <div class="flex items-center">
                                <div class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-4">
                                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                            d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span class="text-gray-700 font-medium">Peralatan modern dan fasilitas terlengkap</span>
                            </div>
                            <div class="flex items-center">
                                <div class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-4">
                                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                            d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span class="text-gray-700 font-medium">Program rehabilitasi yang
                                    terpersonalisasi</span>
                            </div>
                        </div>

                        <router-link to="/about"
                            class="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300">
                            Tentang Kami
                            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 5l7 7-7 7" />
                            </svg>
                        </router-link>
                    </div>
                </div>
            </div>
        </section>
        <section class="py-24 px-6 bg-gray-50">
            <div class="max-w-7xl mx-auto">
                <div class="text-center mb-16">
                    <h2 class="text-4xl font-bold mb-4">Testimoni Pasien</h2>
                    <p class="text-xl text-gray-600">Kepercayaan dan kepuasan pasien adalah prioritas utama kami</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div class="flex items-center mb-4">
                            <div class="flex text-yellow-400">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" v-for="i in 5" :key="i">
                                    <path
                                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            </div>
                        </div>
                        <p class="text-lg text-gray-700 mb-6 leading-relaxed italic">
                            "Nyeri punggung kronis yang sudah 3 tahun mengganggu aktivitas saya berangsur membaik.
                            Pendekatan terapi yang komprehensif dan tim yang sangat supportive."
                        </p>
                        <div class="flex items-center">
                            <div class="relative">
                                <img src="https://images.unsplash.com/photo-1544723795-3fb6469e3796?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&q=80"
                                    alt="Siti Aisyah" class="w-12 h-12 rounded-full object-cover" />
                                <div
                                    class="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white">
                                </div>
                            </div>
                            <div class="ml-4">
                                <p class="font-bold text-gray-900">Siti Aisyah</p>
                                <p class="text-sm text-gray-500">Konsultan IT</p>
                            </div>
                        </div>
                    </div>
                </div>


                <div class="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div class="text-center">
                        <div class="text-3xl font-bold text-blue-600 mb-2">500+</div>
                        <div class="text-gray-600">Pasien Sembuh</div>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl font-bold text-emerald-600 mb-2">95%</div>
                        <div class="text-gray-600">Tingkat Kepuasan</div>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl font-bold text-purple-600 mb-2">5+</div>
                        <div class="text-gray-600">Tahun Pengalaman</div>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl font-bold text-orange-600 mb-2">24/7</div>
                        <div class="text-gray-600">Support</div>
                    </div>
                </div>
            </div>
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white cursor-pointer z-10"
                @click="scrollToNext">
                <svg class="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    </div>
    <Footer />
</template>

<script>
import navbar from "../components/navbar.vue";
import Footer from "../components/footer.vue";

function type(element, text, i) {
    if (i < text.length) {
        element.innerHTML += text.charAt(i);
        setTimeout(() => type(element, text, i + 1), 100);
    }
}

export default {
    components: {
        navbar,
        Footer
    },
    methods: {
        tulisanberjalan() {
            const text = "Hidup Tanpa Batas";
            const element = document.getElementById("typing");
            if (element) {
                type(element, text, 0);
            }
        },
        scrollToNext() {
            const nextSection = document.querySelector('#next-section');
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    },
    mounted() {
        this.tulisanberjalan();
    }
}
</script>


<style>
@keyframes fade-in-up {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in-up {
    animation: fade-in-up 1s ease-out;
}

/* Smooth scrolling */
html {
    scroll-behavior: smooth;
}

/* Custom gradient text */
.bg-clip-text {
    -webkit-background-clip: text;
    background-clip: text;
}
</style>