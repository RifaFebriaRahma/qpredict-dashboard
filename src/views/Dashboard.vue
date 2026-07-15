<template>
  <transition
    enter-active-class="transform ease-out duration-300 transition"
    enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
    enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
    leave-active-class="transition ease-in duration-200"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="showToast"
      class="fixed top-5 right-5 z-50 bg-[#1bb193] text-white px-6 py-3 rounded-xl shadow-lg font-semibold flex items-center gap-3 border border-white/20"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="2.5"
        stroke="currentColor"
        class="w-5 h-5"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      {{ toastMessage }}
    </div>
  </transition>

  <div class="flex min-h-screen bg-[#EFFFFB]">
    <aside
      class="w-72 bg-[#1bb193] text-white flex flex-col p-6 shadow-xl h-screen sticky top-0 overflow-hidden"
    >
      <div class="flex flex-col items-center mb-10 text-center flex-shrink-0">
        <div class="bg-white p-2 rounded-full mb-3 shadow-md">
          <img
            src="/logo_unand.png"
            alt="Logo"
            class="w-12 h-11 object-contain"
          />
        </div>
        <h1 class="text-xl font-bold tracking-widest leading-tight">
          {{ userRole === "admin" ? "Dashboard Admin" : "Dashboard Petugas" }}
        </h1>
      </div>

      <nav class="space-y-2 flex-grow overflow-y-auto pr-1">
        <button
          class="w-full flex items-center justify-between p-3 bg-white/20 rounded-xl font-semibold text-left"
        >
          <div class="flex items-center gap-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              class="w-5 h-5 flex-shrink-0"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
              />
            </svg>
            <span class="truncate">Dashboard</span>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            class="w-4 h-4 flex-shrink-0"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>

        <template v-if="userRole === 'admin'">
          <button
            @click="$router.push('/manajemen-users')"
            class="w-full flex items-center justify-between p-3 hover:bg-white/10 rounded-xl transition text-left"
          >
            <div class="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="w-5 h-5 flex-shrink-0"
              >
                <circle cx="9" cy="7" r="4" />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M2 20v-2a4 4 0 014-4h6a4 4 0 014 4v2"
                />
                <circle cx="16.5" cy="7.5" r="3" />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M14 14.5a3.99 3.99 0 014.5-1.5 4 4 0 013.5 4v2H14v-4.5z"
                />
              </svg>
              <span class="truncate whitespace-nowrap text-[15px] font-medium"
                >Manajemen Pengguna</span
              >
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2.5"
              stroke="currentColor"
              class="w-4 h-4 flex-shrink-0"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>

          <button
            @click="$router.push('/manajemen-petugas')"
            class="w-full flex items-center justify-between p-3 hover:bg-white/10 rounded-xl transition text-left"
          >
            <div class="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="w-5 h-5 flex-shrink-0"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                />
              </svg>
              <span class="whitespace-nowrap">Manajemen Petugas</span>
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2.5"
              stroke="currentColor"
              class="w-4 h-4 flex-shrink-0"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>

          <button
            @click="$router.push('/data-riwayat')"
            class="w-full flex items-center justify-between p-3 hover:bg-white/10 rounded-xl transition text-left"
          >
            <div class="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="w-5 h-5 flex-shrink-0"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v5.25c0 .621-.504 1.125-1.125 1.125h-2.25A1.125 1.125 0 013 18.375v-5.25zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125v-9.75zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v14.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                />
              </svg>
              <span class="truncate">Riwayat Antrean</span>
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2.5"
              stroke="currentColor"
              class="w-4 h-4 flex-shrink-0"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </template>

        <template v-if="userRole === 'petugas'">
          <button
            @click="$router.push('/menu-pelayanan')"
            class="w-full flex items-center justify-between p-3 hover:bg-white/10 rounded-xl transition text-left"
          >
            <div class="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="w-5 h-5 flex-shrink-0"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M2.25 13.5h3.86a2.25 2.25 0 012.008 1.24l.885 1.77a2.25 2.25 0 002.007 1.24h1.98a2.25 2.25 0 002.007-1.24l.885-1.77a2.25 2.25 0 012.007-1.24h3.86m-18 0h18M2.25 13.5l1.125-6.75A2.25 2.25 0 015.59 5h12.82a2.25 2.25 0 012.215 1.75L21.75 13.5m-19.5 0v5.25A2.25 2.25 0 004.5 21h15a2.25 2.25 0 002.25-2.25V13.5"
                />
              </svg>
              <span class="whitespace-nowrap">Menu Pelayanan</span>
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2.5"
              stroke="currentColor"
              class="w-4 h-4 flex-shrink-0"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </template>
      </nav>

      <div class="pt-4 mt-auto border-t border-white/10 flex-shrink-0">
        <button
          @click="handleLogout"
          class="w-full flex items-center justify-between p-3 hover:bg-red-600 rounded-xl transition text-left"
        >
          <div class="flex items-center gap-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              class="w-5 h-5 flex-shrink-0"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
              />
            </svg>
            Logout
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            class="w-4 h-4 flex-shrink-0"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>
    </aside>

    <main class="flex-1 p-8 overflow-y-auto">
      <header class="flex justify-between items-center mb-8">
        <h2 class="text-2xl font-bold text-gray-800">
          Hallo {{ userRole === "admin" ? "Admin DTI" : "Petugas DTI" }}
        </h2>

        <div class="relative w-64">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari Nama / No Antrean..."
            class="w-full pl-11 pr-4 py-2.5 bg-white text-gray-700 placeholder-gray-400 font-medium rounded-2xl border-none shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1bb193] transition duration-200"
          />
          <span
            class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              class="w-5 h-5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.603 10.603z"
              />
            </svg>
          </span>
        </div>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div
          class="bg-white p-6 rounded-2xl shadow-md border border-gray-100 text-center"
        >
          <p class="text-base text-gray-800 font-bold">Total Antrean</p>
          <p class="text-4xl font-black text-gray-900 my-1">
            {{ stats.total_antrian }}
          </p>
          <p class="text-xs text-gray-500 font-semibold">Total hari ini</p>
        </div>

        <div
          class="bg-white p-6 rounded-2xl shadow-md border border-gray-100 text-center"
        >
          <p class="text-base text-gray-800 font-bold">Antrean Menunggu</p>
          <p class="text-4xl font-black text-gray-900 my-1">
            {{ stats.antrian_menunggu }}
          </p>
          <p class="text-xs text-gray-500 font-semibold">Belum di Panggil</p>
        </div>

        <div
          class="bg-white p-6 rounded-2xl shadow-md border border-gray-100 text-center"
        >
          <p class="text-base text-gray-800 font-bold">
            Antrean Sedang di Layani
          </p>
          <p class="text-4xl font-black text-gray-900 my-1">
            {{ stats.antrian_dilayani }}
          </p>
          <p class="text-xs text-gray-500 font-semibold">Di meja Pelayanan</p>
        </div>
      </div>

      <div
        class="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-gray-50 border-b border-gray-200">
              <th class="p-4 font-bold text-gray-700 border-r border-gray-200">
                No. Antrean
              </th>
              <th class="p-4 font-bold text-gray-700 border-r border-gray-200">
                Nama Pengguna
              </th>
              <th
                class="p-4 font-bold text-gray-700 border-r border-gray-200 text-center"
              >
                Layanan
              </th>
              <th
                class="p-4 font-bold text-gray-700 border-r border-gray-200 text-center"
              >
                Waktu Ambil
              </th>
              <th class="p-4 font-bold text-gray-700 text-center">Status</th>
            </tr>
          </thead>
          <tbody class="text-gray-600">
            <tr v-if="filteredAntrian.length === 0">
              <td colspan="6" class="p-8 text-center text-gray-400 font-medium">
                Tidak ada data antrean yang cocok dengan pencarian.
              </td>
            </tr>

            <tr
              v-else
              v-for="antrian in filteredAntrian"
              :key="antrian.id"
              class="border-b border-gray-100 hover:bg-gray-50"
            >
              <td
                class="p-4 border-r border-gray-200 font-semibold text-gray-900"
              >
                {{ antrian.nomor_antrean || antrian.no_antrian }}
              </td>
              <td class="p-4 border-r border-gray-200 font-medium">
                {{ antrian.nama_pengguna || antrian.nama || "Umum" }}
              </td>
              <td class="p-4 border-r border-gray-200 text-center">
                {{ antrian.layanan }}
              </td>
              <td class="p-4 border-r border-gray-200 text-center">
                {{ antrian.waktu_ambil || antrian.waktu_pendaftaran || "-" }}
              </td>
              <td class="p-4 text-center">
                <span
                  :class="{
                    'bg-yellow-400 text-black': [
                      'Sedang di Proses',
                      'Dipanggil',
                      'Diproses',
                    ].includes(antrian.status),
                    'bg-gray-200 text-gray-700': antrian.status === 'Menunggu',
                    'bg-emerald-500 text-white': antrian.status === 'Selesai',
                    'bg-red-100 text-red-600 border border-red-200':
                      antrian.status === 'Batal',
                  }"
                  class="px-4 py-1 rounded-full text-xs font-bold uppercase"
                >
                  {{ antrian.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";

const router = useRouter();
const userRole = ref("");
const showToast = ref(false);
const toastMessage = ref("");
const searchQuery = ref("");

const stats = ref({
  total_antrian: 0,
  antrian_menunggu: 0,
  antrian_dilayani: 0,
});
const listAntrian = ref([]);

const API_URL = "http://127.0.0.1:8000";

// Filter Pencarian Real-time
const filteredAntrian = computed(() => {
  if (!searchQuery.value.trim()) {
    return listAntrian.value;
  }
  const query = searchQuery.value.toLowerCase().trim();

  return listAntrian.value.filter((antrian) => {
    const noAntrean = (
      antrian.nomor_antrean ||
      antrian.no_antrian ||
      ""
    ).toLowerCase();
    const namaUser = (
      antrian.nama_pengguna ||
      antrian.nama ||
      "umum"
    ).toLowerCase();
    return noAntrean.includes(query) || namaUser.includes(query);
  });
});

onMounted(async () => {
  let role = localStorage.getItem("user_role");
  console.log("Role yang terbaca di LocalStorage:", role);

  if (!role) {
    console.warn("Role tidak ditemukan, diarahkan ke Login");
    router.push("/");
  } else {
    userRole.value = role.toLowerCase().trim();
    await fetchDashboardData();
  }
});

const fetchDashboardData = async () => {
  try {
    const token = localStorage.getItem("token");
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    const [statsResponse, antrianResponse] = await Promise.all([
      axios.get(`${API_URL}/api/dashboard/stats`, config),
      axios.get(`${API_URL}/api/dashboard/antrian-hari-ini-semua`, config),
    ]);

    stats.value = statsResponse.data;
    listAntrian.value = antrianResponse.data;
  } catch (error) {
    console.error("Gagal mengambil data dari backend PostgreSQL:", error);
    if (error.response && error.response.status === 401) {
      localStorage.clear();
      router.push("/");
    }
  }
};

const handleLogout = () => {
  const yakinKeluar = confirm(
    "Apakah Anda yakin ingin keluar dari sistem QPredict?",
  );
  if (yakinKeluar) {
    localStorage.clear();
    toastMessage.value = "Berhasil Keluar!";
    showToast.value = true;
    setTimeout(() => {
      showToast.value = false;
      router.push("/");
    }, 1500);
  }
};
</script>
