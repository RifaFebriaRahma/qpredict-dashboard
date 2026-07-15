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
      class="w-72 bg-[#1bb193] text-white flex flex-col p-6 shadow-xl h-screen sticky top-0 overflow-x-hidden overflow-y-hidden"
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
          <h1
            class="text-xl font-bold tracking-widest leading-tight whitespace-nowrap"
          >
            Menu Pelayanan
          </h1>
          <p
            class="text-xs text-emerald-100 mt-1 italic opacity-90 truncate max-w-full"
          >
            Login sebagai: {{ loggedInNamaPetugas }}
          </p>
        </div>

        <nav class="space-y-2 flex-grow overflow-y-auto overflow-x-hidden pr-1">
          <button
            @click="$router.push('/dashboard')"
            class="w-full flex items-center justify-between p-3 hover:bg-white/10 rounded-xl transition text-left"
          >
            <div class="flex items-center gap-3 min-w-0">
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
            <span>❯</span>
          </button>

          <button
            class="w-full flex items-center justify-between p-3 bg-white/20 rounded-xl font-semibold text-left"
          >
            <div class="flex items-center gap-3 min-w-0">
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
              <span class="truncate">Menu Pelayanan</span>
            </div>
            <span>❯</span>
          </button>
        </nav>
      </div>

      <div class="pt-4 mt-auto border-t border-white/10 flex-shrink-0">
        <button
          @click="handleLogout"
          class="w-full flex items-center justify-between p-3 hover:bg-red-600 rounded-xl transition text-left"
        >
          <div class="flex items-center gap-3 min-w-0">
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
            <span class="truncate">Logout</span>
          </div>
          <span>❯</span>
        </button>
      </div>
    </aside>

    <main class="flex-1 p-8 overflow-y-auto">
      <header class="mb-10">
        <h2 class="text-2xl font-bold text-gray-800">Menu Pelayanan Petugas</h2>
        <p class="text-sm text-gray-500">
          Proses pemanggilan dan manajemen transaksi antrean loket secara
          real-time
        </p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div
          class="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 flex flex-col items-center justify-center text-center h-64"
        >
          <h3 class="text-2xl font-bold text-gray-700 mb-2">
            {{ statusDisplay.judul }}
          </h3>
          <p class="text-6xl font-black text-[#1bb193] mb-4">
            {{ statusDisplay.nomor }}
          </p>
          <p class="text-xl font-semibold text-gray-500">
            {{ statusDisplay.layanan }}
          </p>
        </div>

        <div
          class="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 flex flex-col items-center justify-center h-64"
        >
          <h3 class="text-2xl font-bold text-gray-700 mb-4">Timer Pelayanan</h3>
          <div class="text-5xl font-mono font-bold text-[#ff6b6b]">
            {{ displayTimer }}
          </div>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row gap-4 max-w-5xl mx-auto mb-10">
        <button
          @click="panggilAntrianBerikutnya"
          :disabled="currentQueue.id !== null"
          class="flex-1 bg-orange-400 hover:bg-orange-500 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold text-lg py-4 px-6 rounded-2xl shadow-md transition transform active:scale-95 flex items-center justify-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 000 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.5c-.88 0-1.6-.72-1.6-1.6V9.85c0-.88.72-1.6 1.6-1.6h2.25z"
            />
          </svg>

          <span>Panggil Next</span>
        </button>

        <button
          @click="eksekusiSelesai"
          :disabled="currentQueue.id === null"
          class="flex-1 bg-[#1bb193] hover:bg-[#169d82] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold text-lg py-4 px-6 rounded-2xl shadow-md transition transform active:scale-95 flex items-center justify-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Selesai</span>
        </button>

        <button
          @click="updateStatusPelayanan('Batal')"
          :disabled="currentQueue.id === null"
          class="flex-1 bg-[#ff6b6b] hover:bg-[#e05353] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold text-lg py-4 px-6 rounded-2xl shadow-md transition transform active:scale-95 flex items-center justify-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Batal</span>
        </button>
      </div>

      <div class="max-w-5xl mx-auto">
        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <div class="flex justify-between items-center mb-4">
            <div>
              <h3 class="text-lg font-bold text-gray-800">
                Daftar Antrean Menunggu Hari Ini
              </h3>
              <p class="text-xs text-gray-400">
                List antrean maba/mahasiswa yang berada dalam urutan tunggu
              </p>
            </div>
            <span
              class="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full"
            >
              {{ waitingList.length }} Antrean Lagi
            </span>
          </div>

          <div class="overflow-x-auto rounded-xl border border-gray-100">
            <table
              class="min-w-full divide-y divide-gray-200 text-sm text-left"
            >
              <thead
                class="bg-gray-50 text-gray-600 font-semibold uppercase text-xs tracking-wider"
              >
                <tr>
                  <th class="px-6 py-3">No. Antrean</th>
                  <th class="px-6 py-3">Nama Pengguna</th>
                  <th class="px-6 py-3">Layanan</th>
                  <th class="px-6 py-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100 text-gray-700">
                <tr
                  v-for="item in waitingList"
                  :key="item.id"
                  class="hover:bg-gray-50/70 transition"
                >
                  <td class="px-6 py-4 font-bold text-[#1bb193]">
                    {{ item.nomor_antrean || item.no_antrian }}
                  </td>
                  <td class="px-6 py-4 font-medium">
                    {{ item.nama_pengguna || "Tanpa Nama" }}
                  </td>
                  <td class="px-6 py-4 text-gray-500">{{ item.layanan }}</td>
                  <td class="px-6 py-4 text-center">
                    <span
                      class="px-2.5 py-1 text-xs font-bold rounded-md bg-amber-500 text-white uppercase tracking-wider"
                    >
                      {{ item.status }}
                    </span>
                  </td>
                </tr>
                <tr v-if="waitingList.length === 0">
                  <td
                    colspan="4"
                    class="px-6 py-8 text-center text-gray-400 italic"
                  >
                    Belum ada antrean yang menunggu saat ini. Loket sedang
                    kosong.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";

const router = useRouter();
const userRole = ref("");
const loggedInNamaPetugas = ref("");
const loggedInSeksiId = ref(null);
const loggedInPetugasId = ref(null);
const showToast = ref(false);
const toastMessage = ref("");

const currentQueue = ref({
  id: null,
  no_antrian: "-",
  nama_pengguna: "Tidak Ada Antrean",
  layanan: "Silakan pilih antrean berikutnya",
  waktu_panggil: null,
});

const statusDisplay = computed(() => {
  if (currentQueue.value.id) {
    return {
      judul: currentQueue.value.nama_pengguna,
      nomor: currentQueue.value.no_antrian,
      layanan: currentQueue.value.layanan,
    };
  }
  return {
    judul: "Loket Kosong",
    nomor: "---",
    layanan: "Silakan tekan 'Panggil Next'",
  };
});

const waitingList = ref([]);
const displayTimer = ref("00:00:00");
let intervalId = null;
let pollingId = null;

const API_URL = "http://localhost:8000";

const startTimerLogika = (waktuPanggilStr) => {
  if (intervalId) clearInterval(intervalId);
  if (!waktuPanggilStr) {
    displayTimer.value = "00:00:00";
    return;
  }

  let waktuMulai = new Date(waktuPanggilStr);
  if (isNaN(waktuMulai.getTime())) {
    waktuMulai = new Date();
  }

  const hitungDurasi = () => {
    const sekarang = new Date();
    let selisihMilidetik = sekarang - waktuMulai;

    if (selisihMilidetik < 0) selisihMilidetik = 0;

    const totalDetik = Math.floor(selisihMilidetik / 1000);
    const jam = Math.floor(totalDetik / 3600);
    const menit = Math.floor((totalDetik % 3600) / 60);
    const detik = totalDetik % 60;

    displayTimer.value = [
      jam.toString().padStart(2, "0"),
      menit.toString().padStart(2, "0"),
      detik.toString().padStart(2, "0"),
    ].join(":");
  };

  hitungDurasi();
  intervalId = setInterval(hitungDurasi, 1000);
};

const resetPollingInterval = () => {
  if (pollingId) {
    clearInterval(pollingId);
    pollingId = setInterval(() => {
      fetchCurrentQueue();
    }, 3000);
  }
};

const resetDashboard = () => {
  if (intervalId) clearInterval(intervalId);
  displayTimer.value = "00:00:00";
  currentQueue.value = {
    id: null,
    no_antrian: "-",
    nama_pengguna: "Tidak Ada Antrean",
    layanan: "Silakan pilih antrean berikutnya",
    waktu_panggil: null,
  };
};

const panggilAntrianBerikutnya = async () => {
  resetPollingInterval();
  try {
    toastMessage.value = "Memanggil antrean berikutnya...";
    showToast.value = true;
    const token = localStorage.getItem("token");

    const res = await axios.post(
      `${API_URL}/api/petugas/antrean/panggil-next`,
      { petugas_nama: loggedInNamaPetugas.value },
      { headers: { Authorization: `Bearer ${token}` } },
    );

    if (res.data.status === "empty" || (!res.data.id && !res.data.antrean_id)) {
      toastMessage.value = res.data.message || "Antrean kosong";
      setTimeout(() => (showToast.value = false), 2500);
      return;
    }

    const dataAntrean = res.data;
    const nomorTerpanggil =
      dataAntrean.nomor_antrean || dataAntrean.no_antrian || "-";
    const waktuSekarangIso =
      dataAntrean.waktu_panggil || new Date().toISOString();

    currentQueue.value = {
      id: dataAntrean.id || dataAntrean.antrean_id,
      no_antrian: nomorTerpanggil,
      nama_pengguna: dataAntrean.nama_pengguna || "User",
      layanan: dataAntrean.layanan || "Layanan",
      waktu_panggil: waktuSekarangIso,
    };

    startTimerLogika(waktuSekarangIso);
    toastMessage.value = `Memanggil nomor ${nomorTerpanggil}`;

    setTimeout(async () => {
      showToast.value = false;
      await fetchCurrentQueue();
    }, 1500);
  } catch (error) {
    console.error(error);
    toastMessage.value =
      error.response?.data?.detail || "Gagal memanggil antrean.";
    setTimeout(() => (showToast.value = false), 2500);
  }
};

const eksekusiSelesai = async () => {
  if (!currentQueue.value.id) return;
  resetPollingInterval();

  const konfirmasi = confirm(
    `Selesaikan pelayanan untuk nomor ${currentQueue.value.no_antrian}?`,
  );
  if (!konfirmasi) return;

  try {
    toastMessage.value = `Merekam waktu selesai pelayanan...`;
    showToast.value = true;
    const token = localStorage.getItem("token");

    await axios.put(
      `${API_URL}/api/petugas/antrean/${currentQueue.value.id}/selesai`,
      {},
      { headers: { Authorization: `Bearer ${token}` } },
    );

    if (intervalId) clearInterval(intervalId);
    intervalId = null;
    displayTimer.value = "00:00:00";

    currentQueue.value = {
      id: null,
      no_antrian: "-",
      nama_pengguna: "Tidak Ada Antrean",
      layanan: "Silakan pilih antrean berikutnya",
      waktu_panggil: null,
    };

    toastMessage.value = "Pelayanan Sukses Diarsip!";
    setTimeout(async () => {
      showToast.value = false;
      await fetchCurrentQueue();
    }, 1500);
  } catch (error) {
    console.error(error);
    toastMessage.value = "Gagal memproses status selesai.";
    setTimeout(() => (showToast.value = false), 2000);
  }
};

const updateStatusPelayanan = async (statusBaru) => {
  if (!currentQueue.value.id) return;
  resetPollingInterval();

  const konfirmasi = confirm(
    `Apakah Anda yakin [${statusBaru.toUpperCase()}] pada nomor ${
      currentQueue.value.no_antrian
    }?`,
  );
  if (!konfirmasi) return;

  try {
    toastMessage.value = "Sedang membatalkan antrean...";
    showToast.value = true;
    const token = localStorage.getItem("token");

    // Endpoint kini hanya untuk batal
    const endpointPath = "batal-petugas";

    await axios.put(
      `${API_URL}/api/petugas/antrean/${currentQueue.value.id}/${endpointPath}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } },
    );

    if (intervalId) clearInterval(intervalId);
    intervalId = null;
    displayTimer.value = "00:00:00";

    currentQueue.value = {
      id: null,
      no_antrian: "-",
      nama_pengguna: "Tidak Ada Antrean",
      layanan: "Silakan pilih antrean berikutnya",
      waktu_panggil: null,
    };

    toastMessage.value = `Berhasil di-${statusBaru}!`;
    setTimeout(async () => {
      showToast.value = false;
      await fetchCurrentQueue();
    }, 1500);
  } catch (error) {
    console.error(error);
    toastMessage.value = "Gagal memperbarui status.";
    setTimeout(() => (showToast.value = false), 2500);
  }
};

// Ganti bagian script setup:
onMounted(() => {
  const role = localStorage.getItem("user_role")?.toLowerCase().trim();
  const namaPetugas = localStorage.getItem("nama_petugas");
  const seksiNama = localStorage.getItem("seksi");

  if (!role || role !== "petugas") {
    router.push("/");
    return;
  }

  loggedInNamaPetugas.value = namaPetugas || "Petugas";

  fetchCurrentQueue();
  pollingId = setInterval(fetchCurrentQueue, 3000);
});

const fetchCurrentQueue = async () => {
  try {
    const token = localStorage.getItem("token");
    const mySeksi = localStorage.getItem("seksi"); // Ambil string seksi

    const res = await axios.get(`${API_URL}/api/dashboard/antrian-hari-ini`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // 1. Update list menunggu
    waitingList.value = res.data.filter((item) => {
      // Pastikan item.seksi ada di respon API Anda
      return (
        (item.status || "").trim() === "Menunggu" &&
        String(item.seksi) === String(mySeksi)
      );
    });

    // 2. Cari antrean aktif
    const activeData = res.data.find((item) => {
      return (
        String(item.seksi) === String(mySeksi) &&
        ["Diproses", "Dipanggil"].includes(item.status)
      );
    });

    if (activeData) {
      currentQueue.value = {
        id: activeData.id,
        no_antrian: activeData.nomor_antrean || activeData.no_antrian,
        nama_pengguna: activeData.nama_pengguna || "User",
        layanan: activeData.layanan,
        waktu_panggil: activeData.waktu_panggil,
      };
      startTimerLogika(activeData.waktu_panggil);
    } else {
      resetDashboard();
    }
  } catch (error) {
    console.error("Gagal sinkronisasi:", error);
  }
};

onBeforeUnmount(() => {
  if (intervalId) clearInterval(intervalId);
  if (pollingId) clearInterval(pollingId);
});

const handleLogout = () => {
  if (confirm("Apakah Anda yakin ingin keluar dari sistem QPredict?")) {
    localStorage.clear();
    router.push("/");
  }
};
</script>
