<template>
  <!--
    HomeView — the main genre dashboard.
    Loads shows on mount, displays a GenreRow per genre.
  -->
  <div class="home-view">
    <LoadingSpinner v-if="state.loading" message="Loading shows..." />

    <div v-else-if="state.error" class="error-box">
      <p>⚠️ {{ state.error }}</p>
      <button class="retry-btn" @click="retry">Retry</button>
    </div>

    <template v-else>
      <!-- Hero banner -->
      <section class="hero">
        <h1 class="hero-title">Discover TV Shows</h1>
        <p class="hero-subtitle">Browse hundreds of shows sorted by genre and rating</p>
      </section>

      <!-- Genre rows -->
      <GenreRow
        v-for="genre in sortedGenres"
        :key="genre"
        :genre="genre"
        :shows="genreMap[genre]"
      />
    </template>
  </div>
</template>

<script setup>
/**
 * HomeView
 *
 * Entry-point view that loads the show index on mount and renders
 * one GenreRow per genre. Shows are pre-sorted by rating within each genre.
 */
import { onMounted } from 'vue'
import { state, genreMap, sortedGenres, loadShows } from '../store/shows.js'
import GenreRow from '../components/GenreRow.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'

/**
 * Triggers initial data load when the component mounts.
 * loadShows() is idempotent — it won't refetch if data already exists.
 */
onMounted(() => {
  loadShows()
})

/**
 * Retries loading shows after a failure.
 * Resets the error state before re-attempting the fetch.
 */
function retry() {
  state.error = null
  state.shows = []
  loadShows()
}
</script>

<style scoped>
.home-view {
  padding: 1rem 0;
}

.hero {
  text-align: center;
  padding: 2.5rem 1rem 2rem;
}

.hero-title {
  font-size: 2.2rem;
  font-weight: 800;
  background: linear-gradient(135deg, var(--color-accent), #a78bfa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 0.5rem;
}

.hero-subtitle {
  color: var(--color-text-muted);
  font-size: 1.05rem;
  margin: 0;
}

.error-box {
  text-align: center;
  padding: 3rem 1rem;
  color: #f87171;
}

.retry-btn {
  margin-top: 1rem;
  padding: 0.55rem 1.5rem;
  background: var(--color-accent);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.2s ease;
}

.retry-btn:hover {
  background: var(--color-accent-hover);
}

@media (max-width: 600px) {
  .hero-title {
    font-size: 1.6rem;
  }

  .hero-subtitle {
    font-size: 0.9rem;
  }
}
</style>
