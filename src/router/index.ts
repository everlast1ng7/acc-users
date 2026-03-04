import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import MainView from '@/views/mainView/MainView.vue';
import { Paths } from './routes';

const routes: RouteRecordRaw[] = [
    {
        path: Paths.root,
        component: MainView,
        name: 'MainView'
    }
];

const router = createRouter({
    routes,
    history: createWebHistory(import.meta.env.VITE_BASE_URL),
    scrollBehavior() {
        return { top: 0 };
    }
});

export default router;
