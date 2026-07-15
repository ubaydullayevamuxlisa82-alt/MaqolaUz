<template>
  <div class="container py-5" style="background:#FFF8E7; min-height:100vh;">
    <div v-if="article" class="article-box mx-auto p-4 rounded-4 shadow" style="background:#F5E6C8; max-width:700px;">
      <h2 class="fw-bold mb-3" style="color:#5D3A00; font-family:'Georgia', serif;">
        {{ article.title }}
      </h2>

      <img
        :src="article.img || fallbackImg"
        @error="onImgError"
        alt="Article image"
        class="img-fluid rounded my-3"
      />

      <p style="color:#3E2F1C;">{{ article.desc }}</p>

      <div class="d-flex gap-2 mt-4">
        <router-link :to="'/edit/' + article.id" class="btn btn-warning">Edit</router-link>
        <button @click="remove" class="btn btn-danger">Delete</button>
        <router-link to="/home" class="btn btn-secondary">Orqaga</router-link>
      </div>
    </div>

    <div v-else class="text-center py-5">
      <p class="fs-5" style="color:#5D3A00;">Maqola topilmadi.</p>
      <router-link to="/home" class="btn btn-secondary mt-2">Bosh sahifaga qaytish</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { findArticle, deleteArticleById } from "../store/articles.js";

const route = useRoute();
const router = useRouter();

const fallbackImg = "https://picsum.photos/600/400?random=1";
function onImgError(e) {
  e.target.src = fallbackImg;
}

const article = ref(findArticle(route.params.id));

// Bir Article sahifasidan boshqasiga link orqali o'tilganda
// (masalan /article/2 dan /article/5 ga), Vue komponentni qayta
// yaratmaydi — shuning uchun route o'zgarishini kuzatib maqolani
// qayta topish shart, aks holda eski maqola ko'rsatilaveradi.
watch(
  () => route.params.id,
  (newId) => {
    article.value = findArticle(newId);
  }
);

function remove() {
  if (!article.value) return;
  if (!confirm("Haqiqatan ham o'chirmoqchimisiz?")) return;

  const ok = deleteArticleById(article.value.id);
  if (ok) {
    router.push("/home");
  } else {
    alert("Maqola topilmadi.");
  }
}
</script>

<style scoped>
.article-box img {
  max-height: 350px;
  object-fit: cover;
  width: 100%;
}
</style>
