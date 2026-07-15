<script setup>
import { ref } from 'vue'
import {
  allArticlesData,
  addArticle,
  updateArticle,
  deleteArticleById,
} from '../store/articles.js'

// Formani boshqarish
const showForm = ref(false)
const editingArticle = ref(null)
const viewArticle = ref(null)
const formArticle = ref({ title: '', desc: '', img: '' })

// "+ Yangi Maqola" tugmasi bosilganda formani tozalab ochish
function openNewForm() {
  editingArticle.value = null
  formArticle.value = { title: '', desc: '', img: '' }
  showForm.value = true
}

// Yangi maqola yoki editni saqlash
function saveArticle() {
  if (!formArticle.value.title || !formArticle.value.desc || !formArticle.value.img) {
    alert('Iltimos barcha maydonlarni toldiring!')
    return
  }

  if (editingArticle.value) {
    updateArticle(editingArticle.value.id, formArticle.value)
  } else {
    addArticle(formArticle.value)
  }

  formArticle.value = { title: '', desc: '', img: '' }
  editingArticle.value = null
  showForm.value = false
}

// Edit tugmasi bosilganda formani ochish
function editArticle(a) {
  editingArticle.value = a
  formArticle.value = { title: a.title, desc: a.desc, img: a.img }
  showForm.value = true
}

// Delete tugmasi bosilganda maqolani o'chirish
function deleteArticle(a) {
  if (confirm('Haqiqatan ham chirmoqchimisiz?')) {
    deleteArticleById(a.id)
  }
}

// View tugmasi bosilganda tezkor modalda ko'rsatish
function viewArticleFunc(a) {
  viewArticle.value = a
}

function closeView() {
  viewArticle.value = null
}
</script>

<template>
  <!-- Yangi maqola qo'shish tugmasi (Navbar endi App.vue orqali global ko'rsatiladi) -->
  <div class="container d-flex justify-content-end my-3">
    <button @click="openNewForm" class="btn btn-warning fw-semibold" style="background:#FFB800;">
      + Yangi Maqola
    </button>
  </div>

  <!-- Maqola formasi (Yangi yoki Edit) -->
  <div v-if="showForm" class="container my-4 p-4 rounded-4 shadow" style="background:#FFF8E7;">
    <h4 style="color:#5D3A00; font-family:'Georgia', serif;">
      {{ editingArticle ? ' Maqolani tahrirlash' : 'Yangi Maqola Qoshish' }}
    </h4>
    <div class="mb-3">
      <label class="form-label">Maqola nomi</label>
      <input v-model="formArticle.title" type="text" class="form-control" placeholder="Maqola nomi">
    </div>
    <div class="mb-3">
      <label class="form-label">Maqola tavsifi</label>
      <textarea v-model="formArticle.desc" class="form-control" rows="3" placeholder="Maqola tavsifi"></textarea>
    </div>
    <div class="mb-3">
      <label class="form-label">Rasm URL</label>
      <input v-model="formArticle.img" type="text" class="form-control" placeholder="Rasm URL">
    </div>
    <button @click="saveArticle" class="btn btn-success me-2">{{ editingArticle ? 'Saqlash' : 'Qo`shish' }}</button>
    <button @click="showForm = false" class="btn btn-secondary">Bekor qilish</button>
  </div>

  <!-- Maqolalar -->
  <div class="container py-5" style="background:#FFF8E7; min-height:100vh;">
    <h2 class="fw-bold mb-4 text-center" style="color:#5D3A00; font-family:'Georgia', serif;">So'nggi maqolalar</h2>

    <div class="row g-4">
      <div class="col-lg-3 col-md-4 col-sm-6" v-for="a in allArticlesData" :key="a.id">
        <div class="card shadow-sm h-100 border-0 rounded-4" style="background:#F5E6C8; border:1px solid #D2B48C;">
          <img :src="a.img" alt="rasm" class="card-img-top rounded-top-4" />

          <div class="card-body d-flex flex-column justify-content-between">
            <div>
              <h5 class="card-title fw-bold" style="font-family:'Georgia', serif; color:#5D3A00;">{{ a.title }}</h5>
              <p class="card-text small" style="color:#3E2F1C;">{{ a.desc }}</p>
            </div>

            <div class="d-flex flex-wrap gap-2 mt-3">
              <router-link :to="'/article/' + a.id" class="btn btn-outline-dark px-3">Batafsil</router-link>
              <button @click="viewArticleFunc(a)" class="btn text-white fw-semibold px-3" style="background:#5D3A00;">View</button>
              <button @click="editArticle(a)" class="btn btn-primary px-3">Edit</button>
              <button @click="deleteArticle(a)" class="btn btn-danger px-3">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- View Modal -->
  <div v-if="viewArticle" class="modal-backdrop" @click="closeView">
    <div class="modal-content p-4 rounded-4 shadow" @click.stop style="background:#FFF8E7; max-width:500px; margin:100px auto;">
      <h4 style="color:#5D3A00;">{{ viewArticle.title }}</h4>
      <img :src="viewArticle.img" class="img-fluid my-3" />
      <p style="color:#3E2F1C;">{{ viewArticle.desc }}</p>
      <button class="btn btn-secondary" @click="closeView">Yopish</button>
    </div>
  </div>
</template>

<style scoped>
.card-img-top {
  height: 160px;
  object-fit: cover;
  transition: transform 0.3s;
}

.card-img-top:hover {
  transform: scale(1.05);
}

.btn {
  border-radius: 0.5rem;
  transition: 0.3s;
}

.btn:hover {
  opacity: 0.85;
}

.navbar-brand:hover {
  color: #FFD700;
}

/* Modal backdrop */
.modal-backdrop {
  position: fixed;
  top:0; left:0; right:0; bottom:0;
  background: rgba(0,0,0,0.5);
  display:flex;
  justify-content:center;
  align-items:center;
  z-index: 1050;
}

.modal-content img {
  border-radius: 0.5rem;
}
</style>
