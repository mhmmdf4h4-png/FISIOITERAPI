<template>
    <div class="antialiased bg-gray-50 text-gray-900">
        <Navbar />

        <section class="py-24 px-6 bg-white overflow-hidden">

            <div class="text-center mt-24">
                <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4">
                    Kami Adalah PhysioHeal
                </h1>
            </div>
            <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-14">
                <div class="order-2 lg:order-1">
                    <h2 class="text-3xl font-bold mb-4 animate-slide-in-left">
                        Cerita di Balik
                        <span class="text-blue-600">PhysioHeal</span>
                    </h2>
                    <p class="text-lg text-gray-600 mb-6 leading-relaxed animate-slide-in-left delay-100">
                        Berawal dari keinginan untuk memberikan solusi nyata bagi mereka yang mengalami keterbatasan
                        gerak akibat cedera, PhysioHeal didirikan pada tahun 2019. Kami percaya bahwa setiap orang
                        berhak untuk bergerak bebas dan menjalani hidup tanpa rasa sakit.
                    </p>
                    <p class="text-lg text-gray-600 leading-relaxed animate-slide-in-left delay-200">
                        Dengan tim yang berdedikasi dan terus mengikuti perkembangan ilmu fisioterapi, kami bertekad
                        menjadi mitra terpercaya Anda dalam setiap langkah pemulihan. Kami tidak hanya mengobati, tapi
                        juga mendidik pasien untuk hidup lebih sehat.
                    </p>
                </div>
                <div class="order-1 lg:order-2">
                    <div class="relative animate-zoom-in">
                        <img src="../assets/tentangkami1.jpg"
                            alt="Pasien sedang melakukan terapi dengan bimbingan terapis"
                            class="rounded-2xl shadow-2xl w-full h-auto object-cover transform transition duration-500 hover:scale-105" />
                    </div>
                </div>
            </div>
        </section>

        <section class="py-24 px-6 bg-gray-100 overflow-hidden">
            <div class="max-w-7xl mx-auto text-center">
                <h2 class="text-3xl font-bold mb-4 animate-fade-in-up">Nilai Kami</h2>
                <p class="text-lg text-gray-600 max-w-2xl mx-auto mb-16 animate-fade-in-up delay-100">
                    Fondasi yang membentuk setiap tindakan dan keputusan kami.
                </p>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div
                        class="bg-white rounded-2xl p-8 shadow-lg transform transition duration-300 hover:shadow-2xl hover:-translate-y-2 animate-fade-in-up delay-200">
                        <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                            <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 class="text-xl font-bold mb-2">Empati</h3>
                        <p class="text-gray-600">Kami mendengarkan dengan hati, memahami kondisi Anda, dan memberikan
                            dukungan penuh.</p>
                    </div>
                    <div
                        class="bg-white rounded-2xl p-8 shadow-lg transform transition duration-300 hover:shadow-2xl hover:-translate-y-2 animate-fade-in-up delay-300">
                        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 class="text-xl font-bold mb-2">Profesionalisme</h3>
                        <p class="text-gray-600">Setiap terapis kami memiliki sertifikasi dan pengalaman untuk
                            memastikan Anda mendapatkan perawatan terbaik.</p>
                    </div>
                    <div
                        class="bg-white rounded-2xl p-8 shadow-lg transform transition duration-300 hover:shadow-2xl hover:-translate-y-2 animate-fade-in-up delay-400">
                        <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                            <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 class="text-xl font-bold mb-2">Inovasi</h3>
                        <p class="text-gray-600">Kami selalu mengikuti perkembangan metode dan teknologi terbaru untuk
                            hasil terapi yang optimal.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-24 px-6 bg-white overflow-hidden">
            <div class="max-w-7xl mx-auto text-center">
                <h2 class="text-3xl font-bold mb-4 animate-fade-in-up">Temui Tim Kami</h2>
                <p class="text-lg text-gray-600 max-w-2xl mx-auto mb-16 animate-fade-in-up delay-100">
                    Para profesional yang siap mendampingi perjalanan pemulihan Anda.
                </p>
                <div class="flex justify-center">
                    <div class="group animate-fade-in-up delay-200">
                        <img src="../assets/tentangkami2.png" alt="Foto Fisioterapis 1"
                            class="rounded-full w-80 h-80 object-cover aspect-square mb-4 shadow-xl transform transition duration-300 group-hover:scale-105 group-hover:shadow-2xl" />
                        <h3 class="text-lg font-bold">Ftr. Muhammad Farhan S.Ft</h3>
                        <p class="text-blue-600 font-medium text-sm">Spesialis Fisioterapi Olahraga</p>
                    </div>
                </div>
            </div>
        </section>

        <Footer />
    </div>
</template>

<script setup>
import Navbar from '@/components/navbar.vue';
import Footer from '@/components/footer.vue';
</script>

<style scoped>
.min-h-screen-1\/2 {
    min-height: 50vh;
}

/* Animasi untuk Hero Section */
.animate-fade-in-up {
    animation: fadeInUp 1s ease-out forwards;
    opacity: 0;
}

.animate-fade-in-up.delay-200 {
    animation-delay: 0.2s;
}

/* Animasi untuk About Section */
.animate-slide-in-left {
    animation: slideInLeft 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    opacity: 0;
}

.animate-slide-in-left.delay-100 {
    animation-delay: 0.1s;
}

.animate-slide-in-left.delay-200 {
    animation-delay: 0.2s;
}

.animate-zoom-in {
    animation: zoomIn 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    opacity: 0;
}

/* Animasi untuk Nilai dan Tim */
.animate-fade-in-up {
    animation: fadeInUp 1s ease-out forwards;
    opacity: 0;
}

.animate-fade-in-up.delay-100 {
    animation-delay: 0.1s;
}

.animate-fade-in-up.delay-200 {
    animation-delay: 0.2s;
}

.animate-fade-in-up.delay-300 {
    animation-delay: 0.3s;
}

.animate-fade-in-up.delay-400 {
    animation-delay: 0.4s;
}

.animate-fade-in-up.delay-500 {
    animation-delay: 0.5s;
}

/* Keyframes */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slideInLeft {
    from {
        opacity: 0;
        transform: translateX(-50px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes zoomIn {
    from {
        opacity: 0;
        transform: scale(0.9);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

/* Pola latar belakang untuk Hero */
.bg-pattern {
    background-image: radial-gradient(#ffffff 1px, transparent 1px), radial-gradient(#ffffff 1px, transparent 1px);
    background-size: 20px 20px;
    background-position: 0 0, 10px 10px;
}
</style>