/**
 * Shows Store
 *
 * Lightweight reactive store using Vue's reactivity API.
 * Manages show data, genre grouping, and search state.
 */

import { reactive, computed } from 'vue'
import { fetchShows, searchShows } from '../services/api.js'

/**
 * Reactive state — single source of truth for the app's show data.
 */
export const state = reactive({
    shows: [],
    loading: false,
    error: null,
    searchResults: [],
    searchLoading: false,
    searchError: null,
})

/**
 * Groups shows by genre and sorts each group by rating (descending).
 * A show can appear in multiple genre groups.
 *
 * @returns {ComputedRef<Object>} Object keyed by genre name, values are sorted show arrays
 */
export const genreMap = computed(() => {
    const map = {}

    state.shows.forEach((show) => {
        if (!show.genres || show.genres.length === 0) return

        show.genres.forEach((genre) => {
            if (!map[genre]) {
                map[genre] = []
            }
            map[genre].push(show)
        })
    })

    // Sort each genre's shows by rating (highest first); shows without a rating go last
    Object.keys(map).forEach((genre) => {
        map[genre].sort((a, b) => {
            const ratingA = a.rating?.average ?? 0
            const ratingB = b.rating?.average ?? 0
            return ratingB - ratingA
        })
    })

    return map
})

/**
 * Returns a sorted list of genre names for consistent display order.
 *
 * @returns {ComputedRef<string[]>} Alphabetically sorted genre names
 */
export const sortedGenres = computed(() => {
    return Object.keys(genreMap.value).sort()
})

/**
 * Loads shows from the TVMaze API (pages 0–2, ~750 shows).
 * Populates state.shows and triggers genre grouping via the computed genreMap.
 */
export async function loadShows() {
    if (state.shows.length > 0) return // already loaded

    state.loading = true
    state.error = null

    try {
        const shows = await fetchShows(3)
        state.shows = shows
    } catch (err) {
        state.error = err.message
    } finally {
        state.loading = false
    }
}

/**
 * Performs a show search and stores the results in state.
 *
 * @param {string} query - User's search query
 */
export async function search(query) {
    state.searchLoading = true
    state.searchError = null

    try {
        const results = await searchShows(query)
        // Unwrap { score, show } into just show objects
        state.searchResults = results.map((r) => r.show)
    } catch (err) {
        state.searchError = err.message
        state.searchResults = []
    } finally {
        state.searchLoading = false
    }
}

/**
 * Clears the current search results from state.
 */
export function clearSearch() {
    state.searchResults = []
    state.searchError = null
}
