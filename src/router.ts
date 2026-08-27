import { createRouter, createWebHistory } from 'vue-router'
import LoginView from './views/LoginView.vue'
import AboutView from './views/AboutView.vue'
import SourceView from './views/SourceView.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/source', name: 'source', component: SourceView },
    { path: '/:pathMatch(.*)*', redirect: '/login' },
  ],
})

router.afterEach((to) => {
  const titleMap: Record<string, string> = {
    login: '登录',
    about: '关于我们',
    source: '数据来源',
  }
  const pageTitle = titleMap[String(to.name)] || '登录'
  document.title = `${pageTitle} | GBA-CIC`
})

export default router
