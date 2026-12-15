import { createRouter, createWebHistory } from 'vue-router'
import CartaView from '../views/CartaView.vue'

const routes = [
  {
  path: '/',
  redirect: '/carta'
},
  {
    path: '/carta',
    name: 'Carta',
    component: CartaView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router