import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/home.vue'

const routes = [
  {
    path: '/',
    component: Home,
    meta: {},
  },
 
  // catch everything else
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return {
      top: 0,
    }
  },
})

router.beforeEach((to, _from, next) => {
  // @ts-ignore
  document.title = to.meta?.title || 'Home Menu'
  next()
})

export default router
