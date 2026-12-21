import { createWebHashHistory, createRouter } from 'vue-router'

import Layout from '@/layouts/default.vue'
import DocPage from '@/components/doc-page.vue'
import NotFoundView from '@/views/404.vue'
import { pages, pathOf, routeNameOf } from '@/pages'

const docRoutes = Object.keys(pages).map((page) => ({
  path: pathOf(page),
  component: Layout,
  children: [
    {
      name: routeNameOf(page),
      path: '',
      component: DocPage,
      props: { page }
    }
  ]
}))

const routes = [
  {
    name: 'home',
    path: '/',
    redirect: '/getting-started'
  },
  ...docRoutes,
  {
    path: '/404',
    component: Layout,
    children: [
      {
        name: '404',
        path: '',
        component: NotFoundView
      }
    ]
  },
  {
    path: '/:catchAll(.*)',
    redirect: '/404'
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach(() => {
  const scrollbar = document.querySelector('.container>.container-wrap>.z-scrollbar__wrap')
  if (scrollbar) {
    scrollbar.scrollTop = 0
    scrollbar.scrollLeft = 0
  }
})

export default router
