<template>
    <div class="bg-slate-100 font-sans">
        <div class="flex h-screen">
            <sidebarAdmin @navigate="handleNavigation" />


            <div class="flex-1 flex flex-col overflow-hidden">
                <main class="flex-1 overflow-y-auto p-6 md:p-8">

                    <div v-if="currentView === 'schedule'" class="p-6 flex-grow">
                        <header class="mb-12 text-center">
                            <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-gray-800">
                                Manajemen Jadwal Mingguan
                            </h1>
                            <p class="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
                                Kelola jadwal kerja harian Anda dengan mudah. Klik pada sel untuk mengedit.
                            </p>
                        </header>

                        <div class="mb-10 flex justify-end">
                            <button @click="openAddActivityModal" type="button"
                                class="flex items-center gap-2 px-5 py-3 rounded-lg shadow-sm text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-300 transition-all duration-300 transform hover:scale-105">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20"
                                    fill="currentColor">
                                    <path
                                        d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
                                </svg>
                                <span>Tambah Aktivitas</span>
                            </button>
                        </div>

                        <div class="max-w-full mx-auto bg-white rounded-2xl shadow-xl p-6 overflow-x-auto">
                            <table class="w-full text-left table-fixed">
                                <thead>
                                    <tr class="border-b-4 border-teal-500 bg-gray-50">
                                        <th class="p-4 text-xl font-bold text-gray-800 w-40">Waktu</th>
                                        <th v-for="(day, index) in schedule" :key="index"
                                            :class="['p-4 text-xl font-bold text-gray-800', day.isToday ? 'text-teal-600' : '', 'w-48']">
                                            <div class="flex flex-col items-center">
                                                <span>{{ day.day }}</span>
                                                <span v-if="day.isToday"
                                                    class="mt-1 text-xs bg-teal-600 text-white px-2 py-1 rounded-full font-bold shadow-md animate-bounce-slow">
                                                    Hari Ini
                                                </span>
                                            </div>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(timeSlot, timeIndex) in timeSlots" :key="timeIndex"
                                        class="border-b border-gray-200 transition-colors duration-300 hover:bg-gray-100">
                                        <td class="p-4 text-gray-700 font-bold bg-gray-50">
                                            {{ timeSlot }}
                                        </td>
                                        <td v-for="(day, dayIndex) in schedule" :key="dayIndex"
                                            class="p-2 align-top text-gray-700 text-sm">
                                            <div v-if="day.activities[timeSlot]" class="space-y-2">
                                                <div v-for="(activity, actIndex) in day.activities[timeSlot]"
                                                    :key="actIndex"
                                                    class="bg-white border border-gray-200 rounded-lg p-2 shadow-sm relative">
                                                    <div class="flex items-center justify-between">
                                                        <div class="font-medium text-teal-600">
                                                            {{ activity.name }}
                                                        </div>
                                                        <button
                                                            @click="openEditActivityModal(day.day, timeSlot, activity, actIndex)"
                                                            class="text-gray-400 hover:text-teal-600 transition-colors mt-5 ">
                                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5"
                                                                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                                    stroke-width="2"
                                                                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                    <p class="text-xs italic text-gray-500 mt-1">
                                                        {{ activity.notes }}
                                                    </p>
                                                    <button @click="deleteActivity(day.day, timeSlot, actIndex)"
                                                        class="absolute top-1 right-1 text-red-400 hover:text-red-600 transition-colors">
                                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5"
                                                            fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                                stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                            <div v-else class="text-center text-gray-400 italic text-sm p-4">
                                                -
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div v-else class="p-6 flex-grow">
                        <header class="mb-12 text-center">
                            <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-gray-800">
                                Manajemen Paket Layanan
                            </h1>
                            <p class="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
                                Halaman ini dinonaktifkan untuk fokus pada manajemen jadwal.
                            </p>
                        </header>
                    </div>

                </main>
            </div>
        </div>

        <div v-if="isScheduleModalOpen"
            class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div class="bg-white rounded-lg p-8 shadow-xl max-w-md w-full animate-fade-in-up">
                <h3 class="text-2xl font-bold mb-6 text-gray-800">
                    {{ isEditingActivity ? 'Edit Aktivitas' : 'Tambah Aktivitas' }}
                </h3>
                <form @submit.prevent="saveActivity">
                    <div class="space-y-4 text-gray-700">
                        <div>
                            <label class="block text-sm font-semibold mb-2" for="scheduleDay">Hari</label>
                            <select id="scheduleDay" v-model="currentActivity.day"
                                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                :disabled="isEditingActivity" required>
                                <option v-for="(day, key) in schedule" :key="key" :value="key">
                                    {{ day.day }}
                                </option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-semibold mb-2" for="scheduleTime">Waktu</label>
                            <select id="scheduleTime" v-model="currentActivity.timeSlot"
                                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                :disabled="isEditingActivity" required>
                                <option v-for="slot in timeSlots" :key="slot" :value="slot">
                                    {{ slot }}
                                </option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-semibold mb-2" for="scheduleName">Nama Kegiatan</label>
                            <input type="text" id="scheduleName" v-model="currentActivity.name" required
                                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500" />
                        </div>
                        <div>
                            <label class="block text-sm font-semibold mb-2" for="scheduleNotes">Keterangan</label>
                            <textarea id="scheduleNotes" v-model="currentActivity.notes"
                                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                rows="2"></textarea>
                        </div>
                        <div class="flex items-center">
                            <input type="checkbox" id="scheduleIsDone" v-model="currentActivity.isDone"
                                class="h-5 w-5 text-teal-600 border-gray-300 rounded focus:ring-teal-500" />
                            <label class="ml-2 text-sm text-gray-700" for="scheduleIsDone">Selesai</label>
                        </div>
                    </div>
                    <div class="mt-8 flex justify-end gap-3">
                        <button type="button" @click="closeScheduleModal"
                            class="px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors">
                            Batal
                        </button>
                        <button type="submit"
                            class="px-5 py-2 rounded-lg text-white bg-teal-600 hover:bg-teal-700 transition-colors">
                            Simpan
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import sidebarAdmin from '@/components/sidebarAdmin.vue';

const currentView = ref('schedule');
const isMounted = ref(false);
const today = new Date().toLocaleString("id-ID", { weekday: "long" });

// --- Data & Logika untuk Manajemen Jadwal ---
const schedule = ref({
    Senin: {
        day: "Senin",
        isToday: today === "Senin",
        activities: {
            "08:00 - 11:00": [
                { name: "Sesi Terapi Pasien A", icon: "fa-stethoscope", notes: "Pasca Operasi Lutut", isDone: false },
                { name: "Sesi Terapi Pasien B", icon: "fa-running", notes: "Rehabilitasi Cedera Olahraga", isDone: false },
            ],
            "12:00 - 13:00": [
                { name: "Istirahat", icon: "fa-utensils", notes: "Makan siang", isDone: true },
            ],
            "13:00 - 21:00": [
                { name: "Sesi Terapi Pasien C", icon: "fa-wheelchair", notes: "Terapi Gerak untuk Stroke", isDone: false },
            ],
        },
    },
    Selasa: {
        day: "Selasa",
        isToday: today === "Selasa",
        activities: {
            "09:00 - 12:00": [
                { name: "Sesi Terapi Pasien E", icon: "fa-car", notes: "Home Visit", isDone: false },
            ],
            "12:00 - 13:00": [
                { name: "Istirahat", icon: "fa-coffee", notes: "", isDone: false },
            ],
            "13:00 - 21:00": [
                { name: "Sesi Terapi Pasien F", icon: "fa-handshake", notes: "Konsultasi baru", isDone: false },
            ],
        },
    },
    Rabu: {
        day: "Rabu",
        isToday: today === "Rabu",
        activities: {
            "08:00 - 12:00": [
                { name: "Sesi Terapi Pasien A & B", icon: "fa-hospital-user", notes: "Follow-up", isDone: false },
            ],
            "12:00 - 13:00": [
                { name: "Istirahat", icon: "fa-utensils", notes: "Makan siang", isDone: false },
            ],
            "13:00 - 21:00": [
                { name: "Sesi Terapi Anak H", icon: "fa-child", notes: "Sesi motorik", isDone: false },
            ],
        },
    },
    Kamis: {
        day: "Kamis",
        isToday: today === "Kamis",
        activities: {
            "08:00 - 17:00": [
                { name: "Konsultasi Online", icon: "fa-video", notes: "Melayani pasien jarak jauh", isDone: false },
            ],
            "17:00 - 21:00": [
                { name: "Waktu Keluarga", icon: "fa-heart", notes: "Rekreasi & Kumpul Keluarga", isDone: false },
            ],
        },
    },
    Jumat: {
        day: "Jumat",
        isToday: today === "Jumat",
        activities: {
            "09:00 - 12:00": [
                { name: "Sesi Terapi Pasien C & E", icon: "fa-users", notes: "Evaluasi kemajuan", isDone: false },
            ],
            "12:00 - 13:00": [
                { name: "Istirahat & Salat Jumat", icon: "fa-mosque", notes: "", isDone: false },
            ],
            "13:00 - 21:00": [
                { name: "Sesi Terapi Pasien F", icon: "fa-dumbbell", notes: "Latihan penguatan", isDone: false },
            ],
        },
    },
    Sabtu: {
        day: "Sabtu",
        isToday: today === "Sabtu",
        activities: {
            "09:00 - 13:00": [
                { name: "Sesi Intensif Pasien B", icon: "fa-hospital-user", notes: "Sesi 2 jam, fokus cedera", isDone: false },
            ],
            "13:00 - 21:00": [
                { name: "Sesi Terapi Olahraga", icon: "fa-football-ball", notes: "Fokus pada atlet lokal", isDone: false },
                { name: "Waktu Luang", icon: "fa-grin-beam", notes: "Hobi dan relaksasi", isDone: false },
            ],
        },
    },
    Minggu: {
        day: "Minggu",
        isToday: today === "Minggu",
        activities: {
            "00:00 - 24:00": [
                { name: "Libur", icon: "fa-bed", notes: "Istirahat total", isDone: false },
            ],
        },
    },
});

const timeSlots = [
    "08:00 - 11:00",
    "09:00 - 12:00",
    "12:00 - 13:00",
    "13:00 - 21:00",
    "08:00 - 17:00",
    "17:00 - 21:00",
    "09:00 - 13:00",
    "00:00 - 24:00"
];

const isScheduleModalOpen = ref(false);
const isEditingActivity = ref(false);
const currentActivity = ref({});
const originalActivity = ref(null);
const currentDayKey = ref('');
const currentTimeSlotKey = ref('');
const originalActivityIndex = ref(null);

const handleNavigation = (view) => {
    currentView.value = view;
};

const openAddActivityModal = () => {
    isEditingActivity.value = false;
    currentActivity.value = {
        name: '',
        icon: 'fa-user-md', // Default icon
        notes: '',
        isDone: false,
        day: Object.keys(schedule.value)[0], // Default ke hari pertama
        timeSlot: timeSlots[0], // Default ke slot waktu pertama
    };
    isScheduleModalOpen.value = true;
};

const openEditActivityModal = (dayKey, timeSlotKey, activity, index) => {
    isEditingActivity.value = true;
    currentActivity.value = { ...activity, day: dayKey, timeSlot: timeSlotKey };
    originalActivity.value = activity;
    currentDayKey.value = dayKey;
    currentTimeSlotKey.value = timeSlotKey;
    originalActivityIndex.value = index;
    isScheduleModalOpen.value = true;
};

const saveActivity = () => {
    if (isEditingActivity.value) {
        const dayActivities = schedule.value[currentDayKey.value].activities[currentTimeSlotKey.value];
        const index = dayActivities.findIndex(act => act === originalActivity.value);

        if (index !== -1) {
            dayActivities[index] = {
                name: currentActivity.value.name,
                icon: currentActivity.value.icon,
                notes: currentActivity.value.notes,
                isDone: currentActivity.value.isDone
            };
        }
    } else {
        const { day, timeSlot, ...newActivityData } = currentActivity.value;
        if (!schedule.value[day].activities[timeSlot]) {
            schedule.value[day].activities[timeSlot] = [];
        }
        schedule.value[day].activities[timeSlot].push(newActivityData);
    }
    closeScheduleModal();
};

const deleteActivity = (dayKey, timeSlotKey, index) => {
    if (confirm('Apakah Anda yakin ingin menghapus aktivitas ini?')) {
        const dayActivities = schedule.value[dayKey].activities[timeSlotKey];
        dayActivities.splice(index, 1);
    }
};

const closeScheduleModal = () => {
    isScheduleModalOpen.value = false;
    currentActivity.value = {};
};

onMounted(() => {
    setTimeout(() => { isMounted.value = true; }, 100);
});
</script>

<style scoped>
/* Style global untuk transisi */
.list-enter-active,
.list-leave-active {
    transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
    opacity: 0;
    transform: translateY(30px);
}

/* Style khusus */
.table-fixed th,
.table-fixed td {
    width: 250px;
    /* Lebar kolom agar tetap konsisten */
}

.animate-fade-in-up {
    animation: fadeInUp 0.3s ease-out forwards;
}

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

.animate-bounce-slow {
    animation: bounceSlow 3s ease-in-out infinite;
}

@keyframes bounceSlow {

    0%,
    100% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.05);
    }
}
</style>