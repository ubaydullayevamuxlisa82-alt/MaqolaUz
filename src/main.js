import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Bootstrap CSS shu yerda ulanadi (npm install bootstrap qilingandan keyin ishlaydi).
// Agar bootstrap paketini o'rnatmoqchi bo'lmasangiz, index.html ichidagi CDN
// <link> qatorini qoldiring va bu qatorni o'chirib tashlang.
import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/main.css'

const app = createApp(App)
app.use(router)
app.mount('#app')
