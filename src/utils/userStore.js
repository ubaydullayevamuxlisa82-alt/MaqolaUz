import { ref } from 'vue'

const STORAGE_KEY = 'maqolauz_users'

function loadUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
}

const users = ref(loadUsers())
const currentUser = ref(null)

export const userStore = {
  users,
  currentUser,

  // Yangi foydalanuvchi ro'yxatdan o'tkazish
  register({ name, email, password }) {
    const exists = users.value.some((u) => u.email === email)
    if (exists) {
      throw new Error("Bu email allaqachon ro'yxatdan o'tgan")
    }
    const newUser = { name, email, password }
    users.value.push(newUser)
    saveUsers(users.value)
    currentUser.value = newUser
    return newUser
  },

  // Mavjud foydalanuvchi bilan kirish
  login({ email, password }) {
    const found = users.value.find(
      (u) => u.email === email && u.password === password
    )
    if (!found) {
      throw new Error("Email yoki parol noto'g'ri")
    }
    currentUser.value = found
    return found
  },

  logout() {
    currentUser.value = null
    sessionStorage.removeItem('loggedIn')
  },

  isLoggedIn() {
    return currentUser.value !== null
  },
}
