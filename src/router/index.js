import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

import LoginView            from '../views/LoginView.vue'
import DashboardView        from '../views/DashboardView.vue'
import KonsultasiView       from '../views/KonsultasiView.vue'
import MitraSekolahView     from '../views/MitraSekolahView.vue'
import TambahMitraFiturView from '../views/TambahMitraFiturView.vue'
import InvoisTagihanView    from '../views/InvoisTagihanView.vue'
import KelolaFaqView        from '../views/KelolaFaqView.vue'
import KontenMitraView      from '../views/KontenMitraView.vue'
import KesehatanServerView  from '../views/KesehatanServerView.vue'
import ManajemenAdminView   from '../views/ManajemenAdminView.vue'

const routes = [
  { path: '/',                   redirect: '/login' },
  { path: '/login',              name: 'Login',            component: LoginView },
  { path: '/dashboard',          name: 'Dashboard',        component: DashboardView,        meta: { requiresAuth: true } },
  { path: '/konsultasi',         name: 'Konsultasi',       component: KonsultasiView,       meta: { requiresAuth: true } },
  { path: '/mitra-sekolah',      name: 'MitraSekolah',     component: MitraSekolahView,     meta: { requiresAuth: true } },
  { path: '/tambah-mitra-fitur', name: 'TambahMitraFitur', component: TambahMitraFiturView, meta: { requiresAuth: true } },
  { path: '/invois-tagihan',     name: 'InvoisTagihan',    component: InvoisTagihanView,    meta: { requiresAuth: true } },
  { path: '/kelola-faq',         name: 'KelolaFaq',        component: KelolaFaqView,        meta: { requiresAuth: true } },
  { path: '/konten-mitra',       name: 'KontenMitra',      component: KontenMitraView,      meta: { requiresAuth: true } },
  { path: '/kesehatan-server',   name: 'KesehatanServer',  component: KesehatanServerView,  meta: { requiresAuth: true } },
  {
    path:      '/manajemen-admin',
    name:      'ManajemenAdmin',
    component: ManajemenAdminView,
    meta:      { requiresAuth: true, roles: ['super_admin'] }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) return next('/login')
  if (to.path === '/login' && authStore.isAuthenticated)  return next('/dashboard')
  if (to.meta.roles && !authStore.hasRole(to.meta.roles))  return next('/dashboard')

  return next()
})

export default router