<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import logoPredict from "../assets/logo.png";

const router = useRouter();
const username = ref("");
const password = ref("");
const showPassword = ref(false);

const toastMessage = ref("");
const showToast = ref(false);
const isToastSuccess = ref(true);

const triggerToast = (message, success = true) => {
  toastMessage.value = message;
  isToastSuccess.value = success;
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 3000);
};

const handleLogin = async () => {
  try {
    const formData = new URLSearchParams();
    formData.append("username", username.value.trim());
    formData.append("password", password.value.trim());

    const response = await fetch("http://localhost:8000/login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    });

    const data = await response.json();

    console.log("ISI DATA DARI API:", data);

    // Di dalam handleLogin, bagian menyimpan localStorage:
    if (response.ok) {
      localStorage.clear();

      localStorage.setItem("token", data.access_token);
      localStorage.setItem(
        "user_role",
        (data.role || "umum").toLowerCase().trim(),
      );
      localStorage.setItem(
        "petugas_id",
        data.id?.toString() || data.user_id?.toString() || "",
      );
      localStorage.setItem(
        "nama_petugas",
        data.nama || data.user?.nama || "Petugas",
      );

      // SIMPAN SEKSI (Gunakan 'seksi' bukan 'seksi_id')
      const seksiNama =
        data.seksi || (data.user ? data.user.seksi : null) || "";
      localStorage.setItem("seksi", seksiNama);

      console.log(
        "Nama Petugas tersimpan:",
        localStorage.getItem("nama_petugas"),
      );
      console.log("Seksi tersimpan:", localStorage.getItem("seksi"));

      window.dispatchEvent(new Event("auth-changed"));
      triggerToast("Login Berhasil!", true);
      setTimeout(() => router.push("/dashboard"), 1000);
    } else {
      triggerToast(data.detail || "Login gagal", false);
    }
  } catch (error) {
    console.error("Login Error:", error);
    triggerToast("Server tidak merespon", false);
  }
};
</script>

<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gray-200 font-sans relative"
  >
    <transition
      enter-active-class="transform ease-out duration-300 transition"
      enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
      enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
      leave-active-class="transition ease-in duration-100"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="showToast"
        class="absolute top-5 right-5 z-50 flex items-center max-w-xs p-4 rounded-xl shadow-md text-white font-medium"
        :class="isToastSuccess ? 'bg-[#1bb193]' : 'bg-red-500'"
      >
        <span class="mr-2">
          <svg
            v-if="isToastSuccess"
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <svg
            v-else
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </span>
        {{ toastMessage }}
      </div>
    </transition>

    <div
      class="flex w-full max-w-4xl h-[500px] bg-white rounded-2xl shadow-2xl overflow-hidden"
    >
      <div
        class="w-1/2 bg-[#1bb193] flex flex-col items-center justify-center text-white p-12 text-center"
      >
        <div
          class="bg-white p-4 rounded-xl mb-6 shadow-lg flex items-center justify-center"
        >
          <img
            src="/logo_unand.png"
            alt="Logo Unand"
            class="w-24 h-24 object-contain"
          />
        </div>
        <h2 class="text-xl font-bold leading-tight uppercase tracking-wider">
          Direktorat<br />Teknologi Informasi<br />Universitas Andalas
        </h2>
      </div>

      <div
        class="w-1/2 bg-white flex flex-col items-center justify-center p-12"
      >
        <div class="mb-6 flex flex-col items-center">
          <div class="flex items-center justify-center mb-2">
            <img
              :src="logoPredict"
              alt="Logo Q Predict"
              class="h-12 w-auto object-contain"
            />
          </div>
          <h1 class="text-2xl font-black text-gray-800">Login</h1>
        </div>

        <form @submit.prevent="handleLogin" class="w-full space-y-4">
          <div>
            <input
              v-model="username"
              type="text"
              placeholder="Email"
              class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#10B981] transition"
            />
          </div>

          <div class="relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Password"
              class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#10B981] transition"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              <svg
                v-if="showPassword"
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
                  d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                />
              </svg>
              <svg
                v-else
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
                  d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
          </div>

          <button
            type="submit"
            class="w-full bg-black text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition duration-300 shadow-md"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<style>
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap");
body {
  margin: 0;
  font-family: "Inter", sans-serif;
}
</style>
