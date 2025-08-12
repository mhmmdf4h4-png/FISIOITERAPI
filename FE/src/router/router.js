import { createWebHistory, createRouter } from "vue-router";
const HomeView = () => import("@/views/Home.vue");
const Login = () => import("../views/Login.vue");
const tentangkami = () => import("../views/tentangkami.vue");
const informasi = () => import("../views/informasi.vue");
const layanan = () => import("../views/layanan.vue");
const jadwal = () => import("../views/jadwal.vue");

///////halaman admin /////////////

const dashboardAdmin = () => import("../views/admin/dashboardAdmin.vue");
const layananAdmin = () => import("../views/admin/layananAdmin.vue");
const RiwayatPasien = () => import("../views/admin/RiwayatPasien.vue");
const DataKunjungan = () => import("../views/admin/DataKunjungan.vue");
const keuangan = () => import("../views/admin/keuangan.vue");
const JadwalAdmin = () => import("../views/admin/JadwalAdmin.vue");
const Absen = () => import("../views/admin/Absen.vue");
const DataAbsensi = () => import("../views/admin/DataAbsensi.vue");
const routes = [
  { path: "/", component: HomeView, meta: { title: "FSTRP" } },
  { path: "/login", component: Login, meta: { title: "Login" } },
  { path: "/informasi", component: informasi, meta: { title: "FSTRP" } },
  { path: "/layanan", component: layanan, meta: { title: "FSTRP" } },
  { path: "/jadwal", component: jadwal, meta: { title: "FSTRP" } },
  {
    path: "/tentangkami",
    component: tentangkami,
    meta: { title: "tentangkami" },
  },

  //////////////routing admin /////////////

  {
    path: "/admin/dashboard",
    component: dashboardAdmin,
    meta: { title: "FSTRP" },
  },
  {
    path: "/admin/layananAdmin",
    component: layananAdmin,
    meta: { title: "FSTRP" },
  },
  {
    path: "/admin/RiwayatPasien",
    component: RiwayatPasien,
    meta: { title: "FSTRP" },
  },
  {
    path: "/admin/DataKunjungan",
    component: DataKunjungan,
    meta: { title: "FSTRP" },
  },
  {
    path: "/admin/keuangan",
    component: keuangan,
    meta: { title: "FSTRP" },
  },
  {
    path: "/admin/JadwalAdmin",
    component: JadwalAdmin,
    meta: { title: "FSTRP" },
  },
  {
    path: "/admin/Absen",
    component: Absen,
    meta: { title: "FSTRP" },
  },
  {
    path: "/admin/DataAbsensi",
    component: DataAbsensi,
    meta: { title: "FSTRP" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  next();
});

router.afterEach((to) => {
  document.title = to.meta.title || "FSTRP";
});

export default router;
