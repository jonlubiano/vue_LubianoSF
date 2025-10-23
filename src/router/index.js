import { createRouter, createWebHistory } from 'vue-router'
import TasksPage from '../pages/TasksPage.vue'
import AboutPage from '../pages/AboutPage.vue'

const routes = [
  { path: '/', name: 'Tasks', component: TasksPage },
  { path: '/about', name: 'About', component: AboutPage }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
