import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Article from '../views/Article.vue'
import Edit from '../views/Edit.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/home', name: 'home', component: Home },
  { path: '/login', name: 'login', component: Login },
  { path: '/register', name: 'register', component: Register },
  { path: '/article/:id', name: 'article', component: Article },
  { path: '/edit/:id', name: 'edit', component: Edit },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
