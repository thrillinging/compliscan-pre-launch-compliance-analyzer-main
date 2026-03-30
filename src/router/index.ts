import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '@/pages/HomePage.vue';
import ReportPage from '@/pages/ReportPage.vue';
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/report/:id',
      name: 'report',
      component: ReportPage,
    },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});
export default router;