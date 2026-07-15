<template>
  <NavBar />
  <router-view />
</template>

<script setup>
import NavBar from './components/NavBar.vue'
// NavBar endi bitta joyda saqlanadi va barcha sahifalarda avtomatik ko'rinadi,
// shuning uchun har bir view faylida uni qayta yozish shart emas.
</script>
