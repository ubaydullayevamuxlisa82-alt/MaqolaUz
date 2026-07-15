<template>
  <nav class="navbar navbar-expand-lg" style="background:#5D3A00;">
    <div class="container">
      <router-link to="/home" class="navbar-brand text-white fw-bold" style="font-family:'Courier New', Courier, monospace;">        MaqolaUz
      </router-link>

      <div class="d-flex align-items-center">
        <router-link to="/login" class="btn btn-outline-light me-2">Login</router-link>
        <router-link to="/register" class="btn btn-outline-light">Register</router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
// Bu komponent barcha sahifalarda ko'rinadi (App.vue orqali ulangan),
// shuning uchun Login/Register/Article sahifalarida ham yuqorida turadi.
</script>

<style scoped>
.navbar-brand:hover {
  color: #FFD700;
}
</style>
