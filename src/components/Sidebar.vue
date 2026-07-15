<template>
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
        {{ role === "admin" ? "Dashboard Admin" : "Dashboard Petugas" }}
      </h1>
      <p class="text-[10px] opacity-70 mt-1 uppercase">
        DTI Universitas Andalas
      </p>
    </div>

    <nav class="space-y-2 flex-grow overflow-y-auto pr-1">
      <button
        @click="$router.push('/dashboard')"
        :class="[
          $route.path === '/dashboard'
            ? 'bg-white/20 font-semibold'
            : 'hover:bg-white/10',
        ]"
        class="w-full flex items-center justify-between p-3 rounded-xl transition text-left"
      >
        <div class="flex items-center gap-3"><span>📊</span> Dashboard</div>
        <span>❯</span>
      </button>

      <template v-if="userRole === 'admin'">
        <button
          @click="$router.push('/manajemen-antrian')"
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
            <span class="whitespace-nowrap">Manajemen Antrian</span>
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
              xmlns="http://www.w3.org/2000/xl"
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
            <span class="truncate">Data Riwayat</span>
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

      <script setup>
        import { computed } from "vue";
        import { useRouter, useRoute } from "vue-router";

        const router = useRouter();
        const route = useRoute();

        // Mengambil role secara reaktif
        const role = computed(() => {
          return (localStorage.getItem("user_role") || "").toLowerCase().trim();
        });

        const handleLogout = () => {
          if (confirm("Keluar dari sistem QPredict?")) {
            localStorage.clear();
            router.push("/");
          }
        };
      </script>
    </nav>
  </aside>
</template>
