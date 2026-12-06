import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (_to, _from, savedPosition) => savedPosition || { top: 0 },
  routes: [
    {
      path: '/',
      name: 'home',
      meta: { title: 'FightCore — Gestión de combates', step: 0 },
      component: HomeView,
    },
    {
      path: '/registro',
      name: 'registro',
      meta: { title: 'Registro de peleadores — FightCore', step: 1 },
      component: () => import('../views/RegistroView.vue'),
    },
    {
      path: '/emparejamiento',
      name: 'emparejamiento',
      meta: { title: 'Emparejamientos — FightCore', step: 2 },
      component: () => import('../views/EmparejamientoView.vue'),
    },
  ],
})

router.beforeEach((to, from) => {
  to.meta.transition = !from.matched.length
    ? 'page-reveal'
    : Number(to.meta.step) < Number(from.meta.step)
      ? 'page-backward'
      : 'page-forward'
})

router.afterEach((to) => {
  document.title = String(to.meta.title || 'FightCore')
})

export default router
