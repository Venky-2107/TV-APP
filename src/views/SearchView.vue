<template>
  <!--
    SearchView — displays search results in a responsive grid.
    Reads the query from the URL query string (?q=...).
  -->
  <div class="search-view">
    <h1 class="search-heading" v-if="route.query.q">
      Results for "<span class="query-highlight">{{ route.query.q }}</span>"
    </h1>

    <LoadingSpinner v-if="state.searchLoading" message="Searching..." />

    <div v-else-if="state.searchError" class="error-box">
      <p>⚠️ {{ state.searchError }}</p>
    </div>

    <div v-else-if="state.searchResults.length" class="results-grid">
      <ShowCard
        v-for="show in state.searchResults"
        :key="show.id"
        :show="show"
      />
    </div>

    <div v-else-if="route.query.q" class="empty-state">
      <p>😕 No shows found for "{{ route.query.q }}"</p>
      <router-link to="/" class="back-link">← Back to dashboard</router-link>
    </div>

    <div v-else class="empty-state">
      <p>🔍 Type a show name in the search bar above</p>
    </div>
  </div>
</template>

<script setup>
/**
 * SearchView
 *
 * Watches the `q` query parameter in the URL and triggers a search
 * via the store whenever it changes. Displays results as a ShowCard grid.
 */
import { watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { state, search, clearSearch } from '../store/shows.js'
import ShowCard from '../components/ShowCard.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const route = useRoute()

/**
 * Runs the search when the query param is available on mount.
 */
onMounted(() => {
  if (route.query.q) {
    search(route.query.q)
  }
})

/**
 * Watches for query param changes and triggers a new search,
 * or clears results if the query is removed.
 */
watch(
  () => route.query.q,
  (newQuery) => {
    if (newQuery) {
      search(newQuery)
    } else {
      clearSearch()
    }
  }
)
</script>

<style scoped>
.search-view {
  padding: 1.5rem 0;
}

.search-heading {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 1.5rem;
}

.query-highlight {
  color: var(--color-accent);
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 1.25rem;
}

.results-grid .show-card {
  flex: none;
  width: 100%;
}

.empty-state {
  text-align: center;
  padding: 4rem 1rem;
  color: var(--color-text-muted);
  font-size: 1.1rem;
}

.back-link {
  display: inline-block;
  margin-top: 1rem;
  color: var(--color-accent);
  text-decoration: none;
  font-weight: 600;
}

.error-box {
  text-align: center;
  padding: 3rem 1rem;
  color: #f87171;
}

@media (max-width: 600px) {
  .results-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  }
}
</style>
