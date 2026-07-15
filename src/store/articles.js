import { ref } from 'vue'

// Yagona ma'lumot manbai (single source of truth).
// Home.vue, Article.vue va Edit.vue barchasi shu ro'yxatdan foydalanadi,
// shuning uchun bir joyda qilingan o'zgarish hamma joyda ko'rinadi.
export const allArticlesData = ref([
  { id: 1, title: "France", img: "/Fransiya.jpg", desc: "Dasturchi bo'lish yo'li" },
  { id: 2, title: "Study", img: "/study.jpg", desc: "Vue.js asoslariga kirish" },
  { id: 3, title: "BAA", img: "/BAA.jpg", desc: "JS asoslarini o'rgan" },
  { id: 4, title: "German", img: "/German.jpg", desc: "Server tomonni tushunish" },
  { id: 5, title: "Japan", img: "/Japan.jpg", desc: "Node.js o'rganamiz" },
  { id: 6, title: "AI", img: "/ai.jpg", desc: "REST API haqida" },
  { id: 7, title: "Korea", img: "/Korea.jpg", desc: "Dizayn siri" },
  { id: 8, title: "Los-Angeles", img: "/LA.jpg", desc: "Mobilga moslash" },
  { id: 9, title: "Las-Vegas", img: "/LV.jpg", desc: "Single Page App tushunchasi" },
  { id: 10, title: "Python", img: "/py.jpg", desc: "Ma'lumotlar bazasi kirish" },
  { id: 11, title: "Git & GitHub", img: "/git.jpg", desc: "Kod boshqaruv" },
  { id: 12, title: "Uzbekistan", img: "/uz.jpg", desc: "Eng ko'p uchraydigan xatolar" },
])

// ID bo'yicha bitta maqolani topish
export function findArticle(id) {
  return allArticlesData.value.find((a) => a.id === Number(id)) || null
}

// Yangi maqola qo'shish. Math.max ishlatilgani uchun
// oxirgi maqola o'chirilgan bo'lsa ham ID takrorlanmaydi.
export function addArticle({ title, desc, img }) {
  const newId = allArticlesData.value.length
    ? Math.max(...allArticlesData.value.map((a) => a.id)) + 1
    : 1
  allArticlesData.value.push({ id: newId, title, desc, img })
  return newId
}

// Mavjud maqolani yangilash
export function updateArticle(id, { title, desc, img }) {
  const article = findArticle(id)
  if (!article) return false
  article.title = title
  article.desc = desc
  article.img = img
  return true
}

// Maqolani o'chirish
export function deleteArticleById(id) {
  const index = allArticlesData.value.findIndex((a) => a.id === Number(id))
  if (index === -1) return false
  allArticlesData.value.splice(index, 1)
  return true
}
