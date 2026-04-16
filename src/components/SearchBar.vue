<template>
  <!--
    SearchBar — debounced search input that navigates to /search?q=...
    Includes a clear button and keyboard submit handling.
  -->
  <form class="search-bar" @submit.prevent="submitSearch" role="search">
    <div class="search-input-wrapper">
      <span class="search-icon">🔍</span>
      <input
        type="text"
        v-model="query"
        placeholder="Search TV shows..."
        class="search-input"
        @input="onInput"
        aria-label="Search TV shows"
      />
      <button
        v-if="query"
        type="button"
        class="clear-btn"
        @click="clearQuery"
        aria-label="Clear search"
      >
        ✕
      </button>
    </div>
  </form>
</template>

<script setup>
/**
 * SearchBar Component
 *
 * A debounced search input. On submit (Enter key), navigates the
 * user to the search results page with the query as a URL parameter.
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

/** Current value of the search input */
const query = ref('')

/** ID returned by setTimeout, used to cancel pending debounces */
let debounceTimer = null

/**
 * Handles every keystroke. Debounces the input so the actual
 * navigation only fires after the user stops typing for 400 ms.
 */
function onInput() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    if (query.value.trim()) {
      navigateToSearch()
    }
  }, 400)
}

/**
 * Handles explicit form submission (Enter key).
 * Cancels any pending debounce and navigates immediately.
 */
function submitSearch() {
  clearTimeout(debounceTimer)
  if (query.value.trim()) {
    navigateToSearch()
  }
}

/**
 * Navigates to the search results page with the current query.
 */
function navigateToSearch() {
  router.push({ name: 'Search', query: { q: query.value.trim() } })
}

/**
 * Clears the search input and navigates back to the home page.
 */
function clearQuery() {
  query.value = ''
  clearTimeout(debounceTimer)
  router.push({ name: 'Home' })
}
</script>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  background: var(--color-surface);
  border-radius: 12px;
  padding: 0 0.75rem;
  transition: box-shadow 0.2s ease;
}

.search-input-wrapper:focus-within {
  box-shadow: 0 0 0 2px var(--color-accent);
}

.search-icon {
  font-size: 0.9rem;
  margin-right: 0.5rem;
  opacity: 0.6;
}

.search-input {
  background: none;
  border: none;
  outline: none;
  color: var(--color-text);
  font-size: 0.9rem;
  padding: 0.55rem 0;
  width: 220px;
  font-family: inherit;
}

.search-input::placeholder {
  color: var(--color-text-muted);
}

.clear-btn {
  background: none;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: 0.85rem;
  padding: 0 0.25rem;
}

.clear-btn:hover {
  color: var(--color-text);
}

@media (max-width: 600px) {
  .search-input {
    width: 140px;
  }
}
</style>
