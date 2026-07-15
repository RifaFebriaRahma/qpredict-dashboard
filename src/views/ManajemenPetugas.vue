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
            Manajemen Petugas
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
            class="w-full flex items-center justify-between p-3 bg-white/20 rounded-xl font-semibold text-left"
            @click="$router.push('/manajemen-petugas')"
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
      <header class="mb-10">
        <h2 class="text-2xl font-bold text-gray-800">Manajemen Petugas</h2>
        <p class="text-sm text-gray-500 mt-1">
          Kelola hak akses, penempatan loket, dan akun petugas DTI Universitas
          Andalas
        </p>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl">
        <div
          class="bg-white rounded-3xl shadow-sm border border-gray-200 p-6 h-fit"
        >
          <h3
            class="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"
          >
            <span class="p-2 bg-blue-50 text-blue-600 rounded-xl text-sm"
              >👤</span
            >
            Tambah Petugas Baru
          </h3>

          <form @submit.prevent="handleTambahPetugas" class="space-y-4">
            <div>
              <label
                class="block text-xs font-bold text-gray-500 uppercase mb-1"
                >Nama Lengkap (nama)</label
              >
              <input
                v-model="formPetugas.nama"
                type="text"
                required
                placeholder="Contoh: Febryska Sudirman"
                readonly
                onfocus="this.removeAttribute('readonly')"
                class="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1bb193] transition"
              />
            </div>

            <div>
              <label
                class="block text-xs font-bold text-gray-500 uppercase mb-1"
                >Email Institusi</label
              >
              <input
                v-model="formPetugas.email"
                type="email"
                required
                placeholder="petugas@unand.ac.id"
                class="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1bb193] transition"
              />
            </div>

            <div>
              <label
                class="block text-xs font-bold text-gray-500 uppercase mb-1"
                >Password Akun</label
              >
              <input
                v-model="formPetugas.password"
                type="password"
                required
                placeholder="******"
                class="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1bb193] transition"
              />
            </div>

            <div>
              <label
                class="block text-xs font-bold text-gray-500 uppercase mb-1"
                >Penempatan Loket</label
              >
              <select
                v-model.number="formPetugas.layanan_id"
                required
                class="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1bb193] transition appearance-none"
              >
                <option value="" disabled selected>Pilih Layanan</option>
                <option value="1">Manajemen Akun & SSO</option>
                <option value="2">Update & Verifikasi Data</option>
                <option value="3">Website & Domain</option>
                <option value="4">Server & Hosting</option>
              </select>
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full mt-2 bg-[#1bb193] hover:bg-[#16967c] disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-xl shadow-md transition duration-200 transform active:scale-95 text-sm"
            >
              {{ isSubmitting ? "Menyimpan..." : "Daftarkan Petugas" }}
            </button>
          </form>
        </div>

        <div
          class="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden"
        >
          <div
            class="p-5 bg-gray-50 border-b border-gray-200 flex justify-between items-center"
          >
            <h3 class="font-bold text-gray-700 flex items-center gap-2">
              📋 Daftar Petugas Aktif DTI
            </h3>
            <span
              class="px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-xs font-bold"
            >
              {{ listPetugas.length }} Staf
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr
                  class="bg-gray-100 border-b border-gray-200 text-xs text-gray-500 font-bold uppercase"
                >
                  <th class="p-4 pl-6">Nama Petugas</th>
                  <th class="p-4">Email</th>
                  <th class="p-4">Loket Tugas</th>
                  <th class="p-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody class="text-gray-600 font-medium text-sm">
                <tr
                  v-for="petugas in listPetugas"
                  :key="petugas.id"
                  class="border-b border-gray-100 hover:bg-gray-50/70 transition"
                >
                  <td class="p-4 pl-6">
                    <input
                      v-if="editingPetugasId === petugas.id"
                      v-model="formEdit.nama"
                      class="w-full px-2 py-1 border rounded text-sm"
                    />
                    <span v-else class="font-bold text-gray-800">{{
                      petugas.nama
                    }}</span>
                  </td>

                  <td class="p-4">
                    <input
                      v-if="editingPetugasId === petugas.id"
                      v-model="formEdit.email"
                      class="w-full px-2 py-1 border rounded text-sm"
                    />
                    <span v-else class="text-gray-500 text-xs">{{
                      petugas.email
                    }}</span>
                  </td>

                  <td class="p-4">
                    <select
                      v-if="editingPetugasId === petugas.id"
                      v-model="formEdit.layanan_id"
                      class="w-full px-2 py-1 border rounded text-sm"
                    >
                      <option value="1">Manajemen Akun & SSO</option>
                      <option value="2">Update & Verifikasi Data</option>
                      <option value="3">Website & Domain</option>
                      <option value="4">Server & Hosting</option>
                    </select>
                    <span
                      v-else
                      class="px-3 py-1.5 rounded-lg text-xs font-bold border block w-fit"
                      :class="getLayananInfo(petugas.layanan_id).class"
                    >
                      {{ getLayananInfo(petugas.layanan_id).label }}
                    </span>
                  </td>

                  <td class="p-4 text-center">
                    <div
                      v-if="editingPetugasId === petugas.id"
                      class="flex gap-2 justify-center"
                    >
                      <button
                        @click="handleUpdatePetugas(petugas.id)"
                        class="text-xs bg-green-500 text-white px-3 py-1.5 rounded-lg font-bold"
                      >
                        Simpan
                      </button>
                      <button
                        @click="batalEdit"
                        class="text-xs bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg font-bold"
                      >
                        Batal
                      </button>
                    </div>
                    <div v-else class="flex gap-2 justify-center">
                      <button
                        @click="mulaiEdit(petugas)"
                        class="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg border font-bold"
                      >
                        Edit
                      </button>
                      <button
                        @click="handleHapusPetugas(petugas.id, petugas.nama)"
                        class="text-xs bg-red-50 text-red-600 px-3 py-1.5 rounded-lg border font-bold"
                      >
                        Hapus
                      </button>
                    </div>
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
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";

const router = useRouter();

// State Form & UI
const isSubmitting = ref(false);
const showToast = ref(false);
const toastMessage = ref("");
const listPetugas = ref([]);
const formPetugas = ref({
  nama: "",
  email: "",
  password: "",
  layanan_id: "",
});

// State Baru untuk inline editing
const editingPetugasId = ref(null);

// URL BACKEND FASTAPI
const API_URL = "http://127.0.0.1:8000";

const getLayananInfo = (layananId) => {
  // Pastikan ID dikonversi ke Number agar perbandingan akurat
  const id = Number(layananId);

  const mapping = {
    1: {
      label: "Manajemen Akun & SSO",
      class: "bg-blue-100 text-blue-700 border-blue-300",
    },
    2: {
      label: "Update & Verifikasi Data",
      class: "bg-blue-100 text-blue-700 border-blue-300",
    },
    3: {
      label: "Website & Domain",
      class: "bg-green-100 text-green-700 border-green-300",
    },
    4: {
      label: "Server & Hosting",
      class: "bg-green-100 text-green-700 border-green-300",
    },
  };

  // Cek apakah ID ada di mapping
  if (mapping[id]) {
    return mapping[id];
  } else {
    // Jika masih null/undefined, kembalikan label default
    return {
      label: "Belum Ditetapkan",
      class: "bg-red-100 text-red-700 border-red-300",
    };
  }
};

// Tambahkan di bawah state lain
const formEdit = ref({
  nama: "",
  email: "",
  layanan_id: "",
});

// Update fungsi mulaiEdit
const mulaiEdit = (petugas) => {
  editingPetugasId.value = petugas.id;
  // Copy data ke formEdit
  formEdit.value = {
    nama: petugas.nama,
    email: petugas.email,
    layanan_id: petugas.layanan_id,
  };
};

const batalEdit = () => {
  // Reset state agar v-if="editingPetugasId !== petugas.id" bernilai benar lagi
  editingPetugasId.value = null;

  // Kosongkan form sementara
  formEdit.value = {
    nama: "",
    email: "",
    layanan_id: "",
  };
};

// Update fungsi handleUpdate
const handleUpdatePetugas = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const payload = {
      nama: formEdit.value.nama,
      email: formEdit.value.email,
      layanan_id: Number(formEdit.value.layanan_id),
    };

    // Pastikan URL di sini sama persis dengan @app.patch di main.py
    await axios.patch(`${API_URL}/api/admin/user/${id}`, payload, {
      headers: { Authorization: `Bearer ${token}` },
    });

    toastMessage.value = "Data petugas berhasil diperbarui!";
    showToast.value = true;

    setTimeout(() => {
      showToast.value = false;
    }, 2000);
    batalEdit();
    await fetchDaftarPetugas();
  } catch (error) {
    console.error(error);
    alert(
      "Gagal memperbarui data: " +
        (error.response?.data?.detail || "Terjadi kesalahan"),
    );
  }
};

// 1. Ambil Daftar Petugas
const fetchDaftarPetugas = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${API_URL}/api/admin/daftar-petugas`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    listPetugas.value = response.data;
  } catch (error) {
    console.error("Gagal memuat staf petugas:", error);
    if (error.response && error.response.status === 401) {
      localStorage.clear();
      router.push("/");
    }
  }
};

// 2. Aksi Kirim Form Pendaftaran (Buat Baru)
const handleTambahPetugas = async () => {
  isSubmitting.value = true;
  try {
    const token = localStorage.getItem("token");

    const response = await axios.post(
      `${API_URL}/admin/register-petugas`,
      formPetugas.value,
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );

    toastMessage.value = `Sukses! ${response.data.message || "Petugas berhasil didaftarkan"}`;
    showToast.value = true;
    setTimeout(() => (showToast.value = false), 2500);

    formPetugas.value = {
      nama: "",
      email: "",
      password: "",
      layanan_id: "",
    };
    await fetchDaftarPetugas();
  } catch (error) {
    console.error(error);
    const pesanError =
      error.response?.data?.detail || "Gagal mendaftarkan petugas baru.";
    alert(`Error: ${pesanError}`);
  } finally {
    isSubmitting.value = false;
  }
};

// 4. Aksi Hapus Petugas
const handleHapusPetugas = async (id, nama) => {
  const konfirmasi = confirm(
    `Apakah Anda yakin ingin menghapus akun petugas bernama "${nama}"?`,
  );
  if (!konfirmasi) return;

  try {
    const token = localStorage.getItem("token");
    await axios.delete(`${API_URL}/api/admin/user/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    toastMessage.value = `Akun petugas ${nama} berhasil dihapus.`;
    showToast.value = true;
    setTimeout(() => (showToast.value = false), 2500);

    await fetchDaftarPetugas();
  } catch (error) {
    console.error(error);
    alert("Gagal menghapus akun petugas.");
  }
};

// 5. Aksi Log out
const handleLogout = () => {
  if (confirm("Apakah Anda yakin ingin keluar dari sistem QPredict?")) {
    localStorage.clear();
    router.push("/");
  }
};

onMounted(() => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("user_role")?.toLowerCase().trim();

  if (!token || role !== "admin") {
    console.warn("Akses ditolak! Halaman ini khusus Super Admin.");
    router.push("/");
  } else {
    fetchDaftarPetugas();
  }
});
</script>
