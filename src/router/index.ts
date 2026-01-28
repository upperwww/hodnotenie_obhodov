import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Stores from '../views/Stores.vue'
import StoreDetail from '../views/StoreDetail.vue'
import About from '../views/About.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/stores', component: Stores },
    { path: '/stores/:id', component: StoreDetail, props: true },
    { path: '/about', component: About }
  ]
})
