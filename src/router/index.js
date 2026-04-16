/**
 * Vue Router Configuration
 *
 * Defines the three main routes of the application:
 * - Home (genre dashboard)
 * - Show detail page
 * - Search results page
 */

import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: () => import('../views/HomeView.vue'),
    },
    {
        path: '/show/:id',
        name: 'ShowDetail',
        component: () => import('../views/ShowDetailView.vue'),
        props: true,
    },
    {
        path: '/search',
        name: 'Search',
        component: () => import('../views/SearchView.vue'),
    },
]

/**
 * Creates and exports the router instance with HTML5 history mode.
 */
const router = createRouter({
    history: createWebHistory(),
    routes,
    /**
     * Scrolls to the top of the page on every navigation.
     */
    scrollBehavior() {
        return { top: 0 }
    },
})

export default router
