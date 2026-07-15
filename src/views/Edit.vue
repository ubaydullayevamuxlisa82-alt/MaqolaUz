<template>
  <div class="container py-5" style="background:#FFF8E7; min-height:100vh;">
    <div v-if="article" class="mx-auto p-4 rounded-4 shadow" style="background:#F5E6C8; max-width:600px;">
      <h4 class="mb-4" style="color:#5D3A00; font-family:'Georgia', serif;">\u270F\uFE0F Maqolani tahrirlash</h4>

      <div class="mb-3">
        <label class="form-label">Maqola nomi</label>
        <input v-model="form.title" type="text" class="form-control" placeholder="Maqola nomi">
      </div>
      <div class="mb-3">
        <label class="form-label">Maqola tavsifi</label>
        <textarea v-model="form.desc" class="form-control" rows="3" placeholder="Maqola tavsifi"></textarea>
      </div>
      <div class="mb-3">
        <label class="form-label">Rasm URL</label>
        <input v-model="form.img" type="text" class="form-control" placeholder="Rasm URL">
      </div>

      <button @click="save" class="btn btn-success me-2">Saqlash</button>
      <router-link :to="'/article/' + route.params.id" class="btn btn-secondary">Bekor qilish</router-link>

      <p v-if="error" class="text-danger mt-3">{{ error }}</p>
    </div>

    <div v-else class="text-center py-5">
      <p class="fs-5" style="color:#5D3A00;">Maqola topilmadi.</p>
      <router-link to="/home" class="btn btn-secondary mt-2">Bosh sahifaga qaytish</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { findArticle, updateArticle } from "../store/articles.js";

const route = useRoute();
const router = useRouter();

const article = findArticle(route.params.id);
const error = ref("");

const form = ref({
  title: article?.title || "",
  desc: article?.desc || "",
  img: article?.img || "",
});

function save() {
  error.value = "";
  if (!form.value.title || !form.value.desc || !form.value.img) {
    error.value = "Barcha maydonlarni to'ldiring";
    return;
  }
  updateArticle(route.params.id, form.value);
  router.push("/article/" + route.params.id);
}
</script>
