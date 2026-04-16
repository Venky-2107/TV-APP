/**
 * Application Entry Point
 *
 * Creates the Vue app instance, registers the router plugin,
 * and mounts the app to the DOM element #app.
 */
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/index.js'

const app = createApp(App)

/** Register Vue Router for client-side navigation */
app.use(router)

/** Mount the application */
app.mount('#app')
