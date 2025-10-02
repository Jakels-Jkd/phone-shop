import { createRouter, createWebHistory } from 'vue-router'
import Admin from '@/components/Admin.vue'
import Home from '@/components/Home.vue'
import Orders from '@/components/Orders.vue'
import ProductDetails from '@/components/ProductDetails.vue'
import Products from '@/components/Products.vue'
import Profile from '@/components/Profile.vue'
import SignUp from '@/components/SignUp.vue'
import Login from '@/components/Login.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path:'/admin',
      name:'admin',
      component: Admin
    },
    {
      path:'/orders',
      name:'orders',
      component: Orders
    },
    {
      path:'/products',
      name:'products',
      component: Products
    },
    {
      path:'/productdetails',
      name:'productdetails',
      component: ProductDetails
    },
    {
      path:'/profile',
      name:'profile',
      component: Profile
    },
    {
      path:'/signup',
      name:'signup',
      component: SignUp
    },
    {
      path: '/login',
      name: 'login',
      component:Login
    }

  ],
})

export default router
