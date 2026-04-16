<template>
  <!--
    App — root component.
    Contains the navigation bar (logo + search) and the router view.
  -->
  <div id="app-shell">
    <nav class="navbar">
      <div class="nav-inner">
        <router-link to="/" class="nav-logo">
          📺 <span class="logo-text">TV<span class="logo-accent">Dashboard</span></span>
        </router-link>
        <SearchBar />
      </div>
    </nav>

    <main class="main-content">
      <router-view />
    </main>

    <footer class="app-footer">
      <p>Powered by <a href="https://www.tvmaze.com/api" target="_blank" rel="noopener">TVMaze API</a></p>
    </footer>
  </div>
</template>

<script setup>
/**
 * App Component
 *
 * Root shell providing the persistent navigation bar, search functionality,
 * and footer. The <router-view> renders the active route's component.
 */
import SearchBar from './components/SearchBar.vue'
</script>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(15, 15, 25, 0.85);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.nav-inner {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 1.5rem;
}

.nav-logo {
  text-decoration: none;
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-text);
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.logo-accent {
  color: var(--color-accent);
}

.main-content {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1.5rem;
  min-height: calc(100vh - 120px);
}

.app-footer {
  text-align: center;
  padding: 2rem 1rem;
  color: var(--color-text-muted);
  font-size: 0.8rem;
}

.app-footer a {
  color: var(--color-accent);
  text-decoration: none;
}

@media (max-width: 600px) {
  .nav-inner {
    padding: 0.5rem 1rem;
  }

  .nav-logo {
    font-size: 1.1rem;
  }

  .main-content {
    padding: 0 0.75rem;
  }
}
</style>
