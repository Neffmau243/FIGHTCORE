import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router/index.js'

const app = createApp(App)

const pinia = createPinia()
// Desactivar logs de Pinia en desarrollo
pinia.use(() => {})

app.use(pinia)
app.use(router)

app.mount('#app')
