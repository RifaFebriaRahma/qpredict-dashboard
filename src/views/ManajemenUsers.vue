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
          <h1 class="text-lg font-bold tracking-widest leading-tight">
            Manajemen Pengguna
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
            class="w-full flex items-center justify-between p-3 bg-white/20 rounded-xl font-semibold text-left"
            @click="$router.push('/manajemen-pengguna')"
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
              <span class="truncate whitespace-nowrap text-[15px] font-medium">
                Manajemen Pengguna
              </span>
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
      <header class="mb-8">
        <h2 class="text-2xl font-bold text-gray-800">Manajemen Pengguna</h2>
        <p class="text-sm text-gray-500 mt-1">
          Kelola akun pengguna, validasi data, dan blokir akses untuk menjaga
          integritas dataset riset
        </p>
      </header>

      <div class="flex justify-end w-full mb-6">
        <div class="relative w-64">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari Nama / No Antrean..."
            autocomplete="off"
            class="w-full pl-11 pr-4 py-2.5 bg-white text-gray-700 placeholder-gray-400 font-medium rounded-2xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1bb193] transition duration-200"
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
      </div>

      <div
        class="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <div
          class="bg-gray-50 p-5 border-b border-gray-200 flex items-center justify-between"
        >
          <div>
            <h3 class="font-bold text-gray-700">
              Daftar Pengguna Terdaftar (Mahasiswa/Dosen/Tendik)
            </h3>
            <p class="text-xs text-gray-400 mt-0.5">
              Menampilkan seluruh akun untuk validasi identitas
            </p>
          </div>

          <div class="relative">
            <button
              @click="isDropdownOpen = !isDropdownOpen"
              class="px-4 py-2 bg-white border border-gray-300 rounded-xl font-medium text-gray-600 hover:bg-gray-50 text-sm shadow-sm flex items-center gap-2"
            >
              {{ selectedFilter }}
              <span class="text-xs">▼</span>
            </button>

            <div
              v-if="isDropdownOpen"
              class="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-10"
            >
              <button
                @click="selectFilter('Mahasiswa')"
                class="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Mahasiswa
              </button>
              <button
                @click="selectFilter('Dosen')"
                class="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Dosen
              </button>
              <button
                @click="selectFilter('Tendik')"
                class="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Tendik
              </button>
              <button
                @click="selectFilter('Semua')"
                class="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Semua
              </button>
            </div>
          </div>
        </div>

        <table class="w-full text-center border-collapse">
          <thead>
            <tr
              class="bg-gray-100 border-b border-gray-200 text-xs text-gray-500 font-bold uppercase"
            >
              <th class="p-4 border-r border-gray-200 w-16">No.</th>
              <th class="p-4 border-r border-gray-200">Nama</th>
              <th class="p-4 border-r border-gray-200">Nomor Induk</th>
              <th class="p-4 border-r border-gray-200">Email</th>
              <th class="p-4 border-r border-gray-200">Peran</th>
              <th class="p-4">Aksi</th>
            </tr>
          </thead>
          <tbody class="text-gray-600 font-medium">
            <tr
              v-for="(user, index) in filteredUsers"
              :key="user.id"
              class="border-b border-gray-100 hover:bg-gray-50 text-sm"
            >
              <td class="p-4 border-r border-gray-200">{{ index + 1 }}</td>
              <td class="p-4 border-r border-gray-200 text-left px-6">
                {{ user.nama }}
              </td>
              <td class="p-4 border-r border-gray-200 text-sm text-gray-500">
                {{ user.nomor_induk || "-" }}
              </td>
              <td class="p-4 border-r border-gray-200">{{ user.email }}</td>
              <td class="p-4 border-r border-gray-200">
                <span
                  :class="
                    user.role === 'admin'
                      ? 'bg-red-100 text-red-800'
                      : user.role === 'staf' || user.role === 'petugas'
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-teal-100 text-teal-800'
                  "
                  class="px-3 py-1 rounded-full text-xs font-bold capitalize"
                >
                  {{ user.role }}
                </span>
              </td>

              <td class="p-4 text-center relative">
                <div class="menu-container inline-block">
                  <button
                    :ref="
                      (el) => {
                        if (el) menuButtons[user.id] = el;
                      }
                    "
                    @click.stop="toggleMenu(user.id)"
                    class="p-2 hover:bg-gray-200 rounded-full transition"
                  >
                    <svg
                      class="h-5 w-5 text-gray-500"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"
                      />
                    </svg>
                  </button>

                  <Teleport to="body">
                    <div
                      v-if="activeMenuId === user.id"
                      @click.stop
                      class="fixed bg-white border border-gray-200 rounded-xl shadow-2xl z-[9999] w-40 overflow-hidden"
                      :style="getMenuPosition(user.id)"
                    >
                      <button
                        @click="handleToggleStatus(user)"
                        class="block w-full text-left px-4 py-3 hover:bg-orange-50 text-orange-600 text-sm font-medium"
                      >
                        {{
                          user.is_active === 1
                            ? "Nonaktifkan Akun"
                            : "Aktifkan Akun"
                        }}
                      </button>
                    </div>
                  </Teleport>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive, nextTick } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";

const router = useRouter();
const showToast = ref(false);
const toastMessage = ref("");
const users = ref([]); // Definisi tunggal
const searchQuery = ref("");
const selectedFilter = ref("Semua");
const isDropdownOpen = ref(false); // Pastikan ini ada
const activeMenuId = ref(null);
const menuButtons = reactive({}); // Menyimpan referensi tombol

const toggleMenu = (userId) => {
  // Jika menu yang sama diklik, tutup. Jika beda, buka yang baru.
  activeMenuId.value = activeMenuId.value === userId ? null : userId;
};

// Tambahkan di dalam script setup
const viewDetail = (userId) => {
  activeMenuId.value = null; // Tutup menu setelah diklik
  router.push(`/admin/pengguna/${userId}/detail`);
  // Pastikan Anda sudah membuat route path '/admin/pengguna/:id/detail' di router Anda
};

const getMenuPosition = (userId) => {
  const btn = menuButtons[userId];
  if (!btn) return { display: "none" };

  const rect = btn.getBoundingClientRect();
  return {
    top: `${rect.bottom + window.scrollY}px`,
    left: `${rect.left + window.scrollX - 120}px`, // Sesuaikan nilai 120 agar pas
  };
};

// Satu-satunya listener yang dibutuhkan
onMounted(() => {
  document.addEventListener("click", (e) => {
    // Jika klik di luar .menu-container, tutup menu
    if (!e.target.closest(".menu-container")) {
      activeMenuId.value = null;
    }
  });
});

const handleToggleStatus = async (user) => {
  const isCurrentlyActive = user.is_active === 1;
  // Jika saat ini aktif, aksi selanjutnya adalah menonaktifkan
  const actionName = isCurrentlyActive ? "menonaktifkan" : "mengaktifkan";
  const targetStatus = isCurrentlyActive ? 0 : 1;

  if (!confirm(`Apakah Anda yakin ingin ${actionName} akun ${user.nama}?`)) {
    return;
  }

  try {
    await axios.patch(
      `http://127.0.0.1:8000/api/admin/user/status/${user.id}`,
      {
        is_active: targetStatus,
      },
    );

    user.is_active = targetStatus;
    await fetchUsers(); // Pastikan data sinkron
    alert(
      `Akun berhasil ${isCurrentlyActive ? "dinonaktifkan" : "diaktifkan"}!`,
    );
  } catch (error) {
    alert("Gagal mengubah status.");
  }
};

const API_URL = "http://localhost:8000";

// FUNGSI MENGAMBIL DATA Pengguna
const fetchUsers = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.get(`${API_URL}/api/admin/pengguna`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    // Tidak perlu lagi menambah showActions di sini
    users.value = res.data;
  } catch (error) {
    console.error("Gagal memuat data:", error);
  }
};

const toggleStatus = async (user) => {
  try {
    const token = localStorage.getItem("token");
    const newStatus = !user.is_active; // Kebalikan dari status sekarang

    await axios.patch(
      `${API_URL}/api/admin/user/status/${user.id}`,
      { is_active: newStatus },
      { headers: { Authorization: `Bearer ${token}` } },
    );

    alert(`Akun berhasil ${newStatus ? "diaktifkan" : "diblokir"}`);
    fetchUsers(); // Refresh data
  } catch (error) {
    alert("Gagal mengubah status pengguna.");
  }
};

// LOGIKA PENCARIAN & FILTERING (Satu blok utuh)
const filteredUsers = computed(() => {
  let result = users.value;

  // Logika Filter Peran
  if (selectedFilter.value === "Mahasiswa") {
    result = result.filter((u) => u.role === "mahasiswa");
  } else if (selectedFilter.value === "Dosen") {
    result = result.filter((u) => u.role === "dosen");
  } else if (selectedFilter.value === "Tendik") {
    result = result.filter((u) => u.role === "tendik");
  }
  // Jika "Semua", tidak perlu melakukan apa-apa (result tetap semua users)

  // Logika Pencarian
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter((u) => {
      return (
        (u.nama && u.nama.toLowerCase().includes(query)) ||
        (u.email && u.email.toLowerCase().includes(query)) ||
        (u.nomor_induk &&
          u.nomor_induk.toString().toLowerCase().includes(query))
      );
    });
  }

  return result;
});

// Fungsi pembantu untuk filter
const selectFilter = (val) => {
  selectedFilter.value = val;
  isDropdownOpen.value = false;
};

onMounted(() => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("user_role");

  if (!token || role !== "admin") {
    router.push("/");
  } else {
    fetchUsers();
  }

  // Gunakan delegasi event atau stopPropagation agar klik di menu tidak menutupnya sendiri
  document.addEventListener("click", (e) => {
    // Jika target klik BUKAN tombol menu atau bukan di dalam dropdown, tutup
    if (!e.target.closest(".menu-container")) {
      activeMenuId.value = null;
    }
  });
});

const handleLogout = () => {
  if (confirm("Apakah Anda yakin ingin keluar?")) {
    localStorage.clear();
    router.push("/");
  }
};

const isEditModalOpen = ref(false);
const editingUser = ref(null);

const openEditModal = (user) => {
  editingUser.value = { ...user };
  isEditModalOpen.value = true;
};

// Di dalam ManajemenPengguna.vue

const saveUser = async () => {
  try {
    const token = localStorage.getItem("token");

    // BUAT OBJEK DATA YANG SESUAI DENGAN MODEL BACKEND
    const payload = {
      nama: editingUser.value.nama,
      email: editingUser.value.email,
      // Jika Anda ingin mengupdate role atau password, tambahkan di sini
      // role: editingUser.value.role
    };

    await axios.patch(
      `${API_URL}/api/admin/user/${editingUser.value.id}`,
      payload, // Kirim payload yang sudah difilter
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );

    alert("Data berhasil diperbarui!");
    isEditModalOpen.value = false;
    fetchUsers();
  } catch (error) {
    console.error("Gagal update:", error.response?.data || error);

    if (error.response?.status === 422) {
      alert("Format data tidak valid.");
    } else if (error.response?.status === 401) {
      alert("Sesi Anda telah berakhir, silakan login kembali.");
      router.push("/");
    } else {
      alert("Gagal memperbarui data.");
    }
  }
};
</script>
