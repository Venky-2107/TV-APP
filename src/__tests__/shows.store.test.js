/**
 * Unit Tests — Shows Store
 *
 * Tests the reactive store's genre grouping, rating sorting,
 * search functionality, and error handling.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'

// We need to mock the API module before importing the store
vi.mock('../services/api.js', () => ({
    fetchShows: vi.fn(),
    searchShows: vi.fn(),
}))

// Import after mock setup so the store receives mocked functions
import { state, genreMap, sortedGenres, loadShows, search, clearSearch } from '../store/shows.js'
import { fetchShows, searchShows } from '../services/api.js'

/**
 * Resets the reactive state before each test to ensure isolation.
 */
beforeEach(() => {
    state.shows = []
    state.loading = false
    state.error = null
    state.searchResults = []
    state.searchLoading = false
    state.searchError = null
    vi.clearAllMocks()
})

describe('genreMap', () => {
    it('groups shows by genre', () => {
        state.shows = [
            { id: 1, name: 'Show A', genres: ['Drama', 'Comedy'], rating: { average: 8.0 } },
            { id: 2, name: 'Show B', genres: ['Drama'], rating: { average: 9.0 } },
            { id: 3, name: 'Show C', genres: ['Comedy'], rating: { average: 7.0 } },
        ]

        const map = genreMap.value

        expect(map.Drama).toHaveLength(2)
        expect(map.Comedy).toHaveLength(2)
    })

    it('sorts shows within each genre by rating (descending)', () => {
        state.shows = [
            { id: 1, name: 'Low', genres: ['Drama'], rating: { average: 5.0 } },
            { id: 2, name: 'High', genres: ['Drama'], rating: { average: 9.5 } },
            { id: 3, name: 'Mid', genres: ['Drama'], rating: { average: 7.0 } },
        ]

        const dramaShows = genreMap.value.Drama

        expect(dramaShows[0].name).toBe('High')
        expect(dramaShows[1].name).toBe('Mid')
        expect(dramaShows[2].name).toBe('Low')
    })

    it('handles shows with null rating gracefully', () => {
        state.shows = [
            { id: 1, name: 'Rated', genres: ['Action'], rating: { average: 8.0 } },
            { id: 2, name: 'Unrated', genres: ['Action'], rating: { average: null } },
        ]

        const actionShows = genreMap.value.Action

        expect(actionShows[0].name).toBe('Rated')
        expect(actionShows[1].name).toBe('Unrated')
    })

    it('skips shows with no genres', () => {
        state.shows = [
            { id: 1, name: 'No Genre', genres: [], rating: { average: 8.0 } },
        ]

        expect(Object.keys(genreMap.value)).toHaveLength(0)
    })
})

describe('sortedGenres', () => {
    it('returns genre names in alphabetical order', () => {
        state.shows = [
            { id: 1, genres: ['Thriller'], rating: { average: 5 } },
            { id: 2, genres: ['Action'], rating: { average: 5 } },
            { id: 3, genres: ['Comedy'], rating: { average: 5 } },
        ]

        expect(sortedGenres.value).toEqual(['Action', 'Comedy', 'Thriller'])
    })
})

describe('loadShows', () => {
    it('fetches shows and populates state', async () => {
        fetchShows.mockResolvedValue([
            { id: 1, name: 'Show A', genres: ['Drama'], rating: { average: 8.0 } },
        ])

        await loadShows()

        expect(state.shows).toHaveLength(1)
        expect(state.loading).toBe(false)
        expect(state.error).toBeNull()
    })

    it('sets error state on failure', async () => {
        fetchShows.mockRejectedValue(new Error('Network error'))

        await loadShows()

        expect(state.error).toBe('Network error')
        expect(state.loading).toBe(false)
    })
})

describe('search', () => {
    it('populates searchResults with show objects', async () => {
        searchShows.mockResolvedValue([
            { score: 1, show: { id: 1, name: 'Girls' } },
        ])

        await search('girls')

        expect(state.searchResults).toHaveLength(1)
        expect(state.searchResults[0].name).toBe('Girls')
        expect(state.searchLoading).toBe(false)
    })

    it('sets searchError on failure', async () => {
        searchShows.mockRejectedValue(new Error('Search failed'))

        await search('bad query')

        expect(state.searchError).toBe('Search failed')
        expect(state.searchResults).toEqual([])
    })
})

describe('clearSearch', () => {
    it('resets search results and error', () => {
        state.searchResults = [{ id: 1 }]
        state.searchError = 'Some error'

        clearSearch()

        expect(state.searchResults).toEqual([])
        expect(state.searchError).toBeNull()
    })
})
