import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Dashboard from "../views/Dashboard.vue";
import MenuPelayanan from "../views/MenuPelayanan.vue";
import DataRiwayat from "../views/DataRiwayat.vue";
import ManajemenPetugas from "../views/ManajemenPetugas.vue";
import ManajemenUsers from "../views/ManajemenUsers.vue";

const routes = [
  {
    path: "/",
    name: "Login",
    component: Login,
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: Dashboard,
    meta: { requiresAuth: true },
  },
  {
    path: "/data-riwayat",
    name: "DataRiwayat",
    component: DataRiwayat,
    meta: { requiresAuth: true, requiresAdmin: true }, // Khusus Admin
  },
  {
    path: "/menu-pelayanan",
    name: "MenuPelayanan",
    component: MenuPelayanan,
    meta: { requiresAuth: true, requiresPetugas: true }, // Khusus Petugas
  },
  {
    path: "/manajemen-petugas",
    name: "ManajemenPetugas",
    component: ManajemenPetugas,
    meta: { requiresAuth: true, requiresAdmin: true },
  },
  {
    path: "/manajemen-users", // Ini URL yang Anda akses
    name: "ManajemenUsers",
    component: ManajemenUsers,
    meta: { requiresAuth: true, requiresAdmin: true }, // Hanya bisa diakses Admin
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 🛠️ NAVIGATION GUARD (SINKRONISASI ROLE & TOKEN)
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  const rawRole = localStorage.getItem("user_role");

  // Ambil role secara aman, bersihkan dari spasi dan jadikan huruf kecil
  const userRole = rawRole ? rawRole.toLowerCase().trim() : "";

  console.log(
    `[QPredict Router] Mau ke: ${to.path} | Role terdeteksi: "${userRole}"`,
  );

  // 1. Jika halaman butuh login tapi token atau role kosong
  if (to.meta.requiresAuth && (!token || !userRole)) {
    console.warn(
      "[Router] Akses ditolak: Token atau Role tidak ada. Bersihkan storage.",
    );
    localStorage.clear();
    return next({ name: "Login" });
  }

  // 2. Jika halaman khusus admin tapi role bukan admin
  if (to.meta.requiresAdmin && userRole !== "admin") {
    console.warn(
      `[Router] Akses diblokir: Halaman ${to.path} khusus Admin. Anda adalah "${userRole}". Dioper ke Dashboard.`,
    );
    return next({ name: "Dashboard" });
  }

  // 3. Jika halaman khusus petugas tapi role bukan petugas
  if (to.meta.requiresPetugas && userRole !== "petugas") {
    console.warn(
      `[Router] Akses diblokir: Halaman ${to.path} khusus Petugas. Anda adalah "${userRole}". Dioper ke Dashboard.`,
    );
    return next({ name: "Dashboard" });
  }

  // Jika lolos semua pengecekan, ijinkan masuk
  next();
});

export default router;
