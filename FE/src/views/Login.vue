<template>
    <div class="flex h-screen font-sans">
        <!-- Kiri -->
        <div
            class="w-1/2 bg-gradient-to-br from-cyan-700 to-white text-white p-12 flex flex-col justify-between relative">
            <!-- Tombol kembali -->
            <button @click="goHome"
                class="absolute top-6 left-6 flex items-center gap-2 text-sm font-medium bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition">
                ← Kembali ke Beranda
            </button>

            <div class="flex flex-col justify-center h-full">
                <!-- Logo atau ikon -->
                <div class="text-6xl mb-6">✱</div>
                <h1 class="text-5xl font-bold">
                    Hello <span class="block">Admin! 👋</span>
                </h1>
                <p class="mt-6 text-lg max-w-md leading-relaxed">
                    Tindakan rehabilitasi untuk memulihkan atau meningkatkan fungsi tubuh yang terganggu akibat cedera,
                    penyakit, atau kondisi medis lainnya.
                </p>
            </div>

            <p class="text-sm text-white/70">&copy; 2022 SaleSkip. All rights reserved.</p>
        </div>

        <!-- Kanan -->
        <div class="w-1/2 flex items-center justify-center bg-white p-12">
            <div class="w-full max-w-sm">
                <h2 class="text-2xl font-bold mb-2">Welcome Back!</h2>
                <p class="text-sm text-gray-600 mb-6">
                    Don't have an account?
                    <a href="#" class="text-blue-600 hover:underline">Create a new account now</a>,
                    it's FREE! Takes less than a minute.
                </p>

                <!-- Form -->
                <form @submit.prevent="login">
                    <div class="mb-4">
                        <input type="email" v-model="email" placeholder="Email"
                            class="w-full border-b border-gray-300 focus:border-black focus:outline-none py-2"
                            required />
                    </div>
                    <div class="mb-6">
                        <input type="password" v-model="password" placeholder="Password"
                            class="w-full border-b border-gray-300 focus:border-black focus:outline-none py-2"
                            required />
                    </div>

                    <button type="submit"
                        class="w-full bg-black text-white py-3 rounded-md font-medium hover:bg-gray-800 transition">
                        Login Now
                    </button>

                    <button type="button"
                        class="w-full mt-3 border border-gray-300 py-3 rounded-md flex items-center justify-center gap-2 hover:bg-gray-50 transition">
                        <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" class="w-5 h-5" />
                        Login with Google
                    </button>
                </form>

                <div class="mt-6 text-sm">
                    Forget password?
                    <a href="#" class="text-blue-600 hover:underline">Click here</a>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')

const login = () => {
    console.log('Email:', email.value, 'Password:', password.value)
    // Tambahkan logic autentikasi di sini
}

const goHome = () => {
    router.push('/')
}
</script>

<style scoped>
/* Agar font terlihat modern */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

:root {
    font-family: 'Inter', sans-serif;
}
</style>