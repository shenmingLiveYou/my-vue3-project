import {
  createMemoryHistory,
  createWebHashHistory,
  createWebHistory,
  createRouter,
} from "vue-router";

import IndexView from "@/views/index.vue";
import HomeView from "@/views/home.vue";
import AboutView from "@/views/about.vue";
import TestView from "@/views/test/index.vue";
import DetailView from "@/views/detail/index.vue";

const routes = [
  { path: "/", component: IndexView },
  { path: "/home", component: HomeView },
  { path: "/about", component: AboutView },
  { path: "/test", component: TestView },
  { path: "/detail", component: DetailView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  //滚动行为
  scrollBehavior() {
    return {
      left: 0,
      top: 0,
    };
  },
});

export default router;
