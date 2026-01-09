/*
 * @Author: 温石林
 * @Description:
 * @FilePath: \src\router\index.js
 */
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/count',
      name: 'count',
      component: () => import('../views/Count.vue'),
    },
    {
      path: '/toDoList',
      name: 'toDoList',
      component: () => import('../views/ToDoList.vue'),
    },
    {
      path: '/weatherApp',
      name: 'weatherApp',
      component: () => import('../views/WeatherApp.vue'),
      meta: {
        title: '天气查询'
      }
    },
    {
      path: '/box',
      name: 'box',
      component: () => import('../views/Box/BoxPage.vue'),
    },
  ],
})

export default router
