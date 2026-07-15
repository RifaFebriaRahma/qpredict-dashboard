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
      <div class="flex flex-col flex-grow overflow-hidden">
        <div class="flex flex-col items-center mb-10 text-center flex-shrink-0">
          <div class="bg-white p-2 rounded-full mb-3 shadow-md">
            <img
              src="/logo_unand.png"
              alt="Logo"
              class="w-12 h-11 object-contain"
            />
          </div>
          <h1 class="text-xl font-bold tracking-widest leading-tight">
            Riwayat Antrean
          </h1>
        </div>

        <nav class="space-y-2 flex-grow overflow-y-auto pr-1">
          <button
            @click="$router.push('/dashboard')"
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
              <span class="truncate">Manajemen Petugas</span>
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
            class="w-full flex items-center justify-between p-3 bg-white/20 rounded-xl font-semibold text-left"
            @click="$router.push('/data-riwayat')"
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
              xmlns="http://www.w3.org/2000/xl"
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
        </nav>
      </div>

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
            <span>Logout</span>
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
        <h2 class="text-2xl font-bold text-gray-800">Riwayat Antrean</h2>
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

      <div class="flex items-center gap-6 mb-8">
        <div
          class="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex items-center justify-between gap-12 w-80"
        >
          <div
            class="bg-[#1bb193] text-white p-4 rounded-full flex items-center justify-center w-16 h-16 flex-shrink-0"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              class="w-8 h-8"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
          </div>
          <div class="text-right flex-grow">
            <p class="text-base text-gray-800 font-bold">Total Data Antrean</p>
            <p class="text-4xl font-black text-gray-900 my-1">
              {{ filteredRiwayat.length }}
            </p>
          </div>
        </div>

        <div
          @click="generatePDF"
          class="flex flex-col items-center gap-1 cursor-pointer group"
        >
          <button
            class="bg-[#ff6b6b] hover:bg-[#fa5252] text-white p-4 rounded-full flex items-center justify-center w-14 h-14 shadow-md transition duration-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </button>
          <span class="text-xs font-bold text-gray-700">Download PDF</span>
        </div>
      </div>

      <div
        class="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-gray-50 border-b border-gray-200 text-sm">
              <th
                class="p-4 font-bold text-gray-700 border-r border-gray-200 text-center w-28"
              >
                Waktu Ambil
              </th>
              <th
                class="p-4 font-bold text-gray-700 border-r border-gray-200 text-center w-24"
              >
                No. Antrean
              </th>
              <th
                class="p-4 font-bold text-gray-700 border-r border-gray-200 text-center"
              >
                Nomor Induk
              </th>
              <th class="p-4 font-bold text-gray-700 border-r border-gray-200">
                Nama Pengguna
              </th>
              <th class="p-4 font-bold text-gray-700 border-r border-gray-200">
                Layanan
              </th>
              <th
                class="p-4 font-bold text-gray-700 border-r border-gray-200 text-center"
              >
                Nama Petugas
              </th>
              <th
                class="p-4 font-bold text-gray-700 border-r border-gray-200 text-center w-36"
              >
                Durasi Pelayanan
              </th>
              <th class="p-4 font-bold text-gray-700 text-center w-32">
                Status
              </th>
            </tr>
          </thead>
          <tbody class="text-gray-600 text-sm">
            <tr v-if="filteredRiwayat.length === 0">
              <td colspan="8" class="p-8 text-center text-gray-400 font-medium">
                Tidak ada data riwayat antrean ditemukan.
              </td>
            </tr>
            <tr
              v-for="item in filteredRiwayat"
              :key="item.id"
              class="border-b border-gray-100 hover:bg-gray-50"
            >
              <td class="p-4 border-r border-gray-200 text-center font-medium">
                <div class="text-xs text-gray-400">{{ item.tanggal }}</div>
                <div class="text-gray-700 font-bold">
                  {{ item.waktu_ambil }}
                </div>
              </td>
              <td
                class="p-4 border-r border-gray-200 text-center font-bold text-gray-800"
              >
                {{ item.no_antrian }}
              </td>
              <td
                class="p-4 border-r border-gray-200 text-center text-gray-600"
              >
                {{ item.nomor_induk }}
              </td>
              <td
                class="p-4 border-r border-gray-200 font-semibold text-gray-700"
              >
                {{ item.nama_pengguna }}
              </td>
              <td class="p-4 border-r border-gray-200">
                <div class="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                  {{ item.layanan }}
                </div>
              </td>
              <td
                class="p-4 border-r border-gray-200 text-center font-medium text-gray-700"
              >
                {{ item.nama_petugas }}
              </td>
              <td
                class="p-4 border-r border-gray-200 text-center font-medium text-xs text-gray-500"
              >
                <div
                  v-if="
                    item.waktu_panggil !== '-' && item.waktu_selesai !== '-'
                  "
                >
                  <div>
                    Panggil:
                    <span class="text-gray-700 font-bold">{{
                      item.waktu_panggil
                    }}</span>
                  </div>
                  <div>
                    Selesai:
                    <span class="text-gray-700 font-bold">{{
                      item.waktu_selesai
                    }}</span>
                  </div>
                </div>
                <div v-else class="text-gray-400">-</div>
              </td>
              <td class="p-4 text-center">
                <span
                  :class="{
                    'bg-[#1bb193] text-white': item.status === 'Selesai',
                    'bg-amber-500 text-white': [
                      'Sedang Di Proses',
                      'Diproses',
                      'Sedang Diproses',
                    ].includes(item.status),
                    'bg-red-400 text-white': [
                      'Lewat',
                      'Batal',
                      'Dilewati',
                    ].includes(item.status),
                  }"
                  class="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap block text-center"
                >
                  {{ item.status }}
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
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const router = useRouter();
const userRole = ref("");
const showToast = ref(false);
const toastMessage = ref("");
const searchQuery = ref("");
const listRiwayat = ref([]);

const API_URL = "http://localhost:8000";

const fetchHistoryData = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.get(`${API_URL}/api/admin/semua-riwayat`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.data && Array.isArray(res.data)) {
      // Di dalam fetchHistoryData, ubah mapping-nya menjadi:
      listRiwayat.value = res.data.map((x) => {
        const status = x.status || "Menunggu";

        // Jika status batal, paksa waktu selesai jadi '-'
        const waktuSelesaiRaw =
          status.toLowerCase() === "batal" || x.waktu_selesai === "-"
            ? "-"
            : x.waktu_selesai?.substring(0, 5);

        return {
          id: x.id,
          no_antrian: x.nomor_antrean || "-",
          nomor_induk: x.nomor_induk || "-",
          nama_pengguna: x.nama_pengguna || "Umum",
          layanan: x.layanan || "-",
          nama_petugas: x.nama_petugas || "-",
          tanggal: x.created_at !== "-" ? x.created_at.split(" ")[0] : "-",
          waktu_ambil:
            x.created_at !== "-"
              ? x.created_at.split(" ")[1]?.substring(0, 5)
              : "-",
          waktu_panggil:
            x.waktu_panggil !== "-" ? x.waktu_panggil.substring(0, 5) : "-",
          waktu_selesai: waktuSelesaiRaw, // Sudah dikondisikan
          status: status,
        };
      });
    }
  } catch (error) {
    console.error("Gagal memuat data riwayat:", error);
    toastMessage.value = "Gagal memuat data!";
    showToast.value = true;
  }
};

const filteredRiwayat = computed(() => {
  if (!searchQuery.value) return listRiwayat.value;
  const q = searchQuery.value.toLowerCase();
  return listRiwayat.value.filter(
    (item) =>
      item.nama_pengguna.toLowerCase().includes(q) ||
      item.no_antrian.toLowerCase().includes(q) ||
      item.nomor_induk.toString().toLowerCase().includes(q) ||
      item.layanan.toLowerCase().includes(q) ||
      item.nama_petugas.toLowerCase().includes(q),
  );
});

// --- UBAH BLOK ONMOUNTED DI DATA-RIWAYAT.VUE MENJADI SEPERTI INI ---
onMounted(() => {
  // 1. Sesuaikan key-nya menjadi 'user_role' agar sama dengan router dan dashboard
  const role = localStorage.getItem("user_role")?.toLowerCase().trim();

  if (!role) {
    console.warn("Akses ditolak: user_role tidak ditemukan.");
    router.push("/");
  } else if (role !== "admin") {
    // Pengaman tambahan: Jika bukan admin, tendang ke dashboard, jangan ke login
    console.warn("Akses ditolak: Halaman ini khusus Admin.");
    router.push("/dashboard");
  } else {
    userRole.value = role;
    fetchHistoryData();
  }
});

const generatePDF = () => {
  if (filteredRiwayat.value.length === 0) {
    alert("Tidak ada data untuk diunduh!");
    return;
  }

  try {
    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(14);
    doc.text("UNIVERSITAS ANDALAS", 148, 15, { align: "center" });
    doc.setFontSize(11);
    doc.text("DIREKTORAT TEKNOLOGI INFORMASI (DTI)", 148, 21, {
      align: "center",
    });
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Kampus Unand Limau Manis, Padang, Sumatera Barat", 148, 26, {
      align: "center",
    });

    doc.setLineWidth(0.6);
    doc.line(15, 29, 282, 29);
    doc.setLineWidth(0.2);
    doc.line(15, 30, 282, 30);

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text("LAPORAN DATA RIWAYAT ANTREAN LAYANAN LENGKAP", 15, 40);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Total Records : ${filteredRiwayat.value.length} Antrean`, 15, 46);
    doc.text(
      `Tanggal Cetak : ${new Date().toLocaleDateString("id-ID")}`,
      282,
      46,
      { align: "right" },
    );

    const tableHeaders = [
      [
        "Tanggal",
        "No. Antrean",
        "Nomor Induk",
        "Nama Pengguna",
        "Layanan",
        "Nama Petugas",
        "Waktu Panggil",
        "Waktu Selesai",
        "Status",
      ],
    ];
    const tableRows = filteredRiwayat.value.map((item) => [
      `${item.tanggal}\nJam: ${item.waktu_ambil}`,
      item.no_antrian,
      item.nomor_induk,
      item.nama_pengguna,
      item.layanan,
      item.nama_petugas,
      item.waktu_panggil,
      item.waktu_selesai,
      item.status,
    ]);

    autoTable(doc, {
      startY: 50,
      head: tableHeaders,
      body: tableRows,
      theme: "striped",
      headStyles: {
        fillColor: [27, 177, 147],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        halign: "center",
      },
      columnStyles: {
        0: { halign: "center" },
        1: { halign: "center", fontStyle: "bold" },
        4: { halign: "center" },
        5: { halign: "center" },
        6: { halign: "center" },
        7: { halign: "center" },
        8: { halign: "center" },
      },
      styles: { font: "Helvetica", fontSize: 8.5, cellPadding: 2.5 },
      margin: { left: 15, right: 15 },
    });

    toastMessage.value = "PDF Berhasil Didownload!";
    showToast.value = true;
    setTimeout(() => (showToast.value = false), 2500);

    doc.save(`Laporan_Lengkap_Riwayat_Antrean_DTI_${Date.now()}.pdf`);
  } catch (error) {
    console.error("Gagal membuat PDF:", error);
    alert("Terjadi masalah saat memproses berkas PDF.");
  }
};

const handleLogout = () => {
  const yakinKeluar = confirm(
    "Apakah Anda yakin ingin keluar dari sistem QPredict?",
  );
  if (yakinKeluar) {
    // Hapus semua data token dan role di browser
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
