/**
 * TVMaze API Service
 *
 * Centralised module for all TVMaze API interactions.
 * Base URL: https://api.tvmaze.com
 */

const BASE_URL = 'https://api.tvmaze.com'

/**
 * Fetches a single page of shows from the TVMaze show-index endpoint.
 * Each page returns up to 250 shows ordered by their internal ID.
 *
 * @param {number} page - Zero-based page number to fetch
 * @returns {Promise<Array>} Array of show objects
 */
export async function fetchShowsByPage(page = 0) {
    const response = await fetch(`${BASE_URL}/shows?page=${page}`)

    if (!response.ok) {
        throw new Error(`Failed to fetch shows (page ${page}): ${response.status}`)
    }

    return response.json()
}

/**
 * Fetches multiple pages of shows concurrently and merges them into
 * a single flat array. Used on initial load to populate the genre dashboard.
 *
 * @param {number} totalPages - Number of pages to fetch (starting from 0)
 * @returns {Promise<Array>} Merged array of show objects from all pages
 */
export async function fetchShows(totalPages = 3) {
    const pages = Array.from({ length: totalPages }, (_, i) => i)
    const results = await Promise.all(pages.map((p) => fetchShowsByPage(p)))
    return results.flat()
}

/**
 * Searches shows by name using TVMaze's fuzzy-search endpoint.
 * Results are ordered by relevancy (best match first).
 *
 * @param {string} query - Search term (show name)
 * @returns {Promise<Array>} Array of { score, show } objects
 */
export async function searchShows(query) {
    if (!query || !query.trim()) return []

    const response = await fetch(
        `${BASE_URL}/search/shows?q=${encodeURIComponent(query.trim())}`
    )

    if (!response.ok) {
        throw new Error(`Search failed: ${response.status}`)
    }

    return response.json()
}

/**
 * Fetches detailed information for a single show by its ID,
 * including the embedded cast list.
 *
 * @param {number|string} id - TVMaze show ID
 * @returns {Promise<Object>} Show object with _embedded.cast
 */
export async function fetchShowDetail(id) {
    const response = await fetch(`${BASE_URL}/shows/${id}?embed=cast`)

    if (!response.ok) {
        throw new Error(`Failed to fetch show ${id}: ${response.status}`)
    }

    return response.json()
}
