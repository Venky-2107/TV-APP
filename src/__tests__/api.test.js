/**
 * Unit Tests — TVMaze API Service
 *
 * Mocks the global fetch function to verify that each API
 * wrapper calls the correct URL and handles errors properly.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchShowsByPage, fetchShows, searchShows, fetchShowDetail } from '../services/api.js'

/**
 * Helper: creates a mock Response with the given data.
 */
function mockFetchResponse(data, ok = true, status = 200) {
    return vi.fn().mockResolvedValue({
        ok,
        status,
        json: () => Promise.resolve(data),
    })
}

beforeEach(() => {
    vi.restoreAllMocks()
})

describe('fetchShowsByPage', () => {
    it('fetches shows from the correct paginated URL', async () => {
        const mockData = [{ id: 1, name: 'Test Show' }]
        global.fetch = mockFetchResponse(mockData)

        const result = await fetchShowsByPage(2)

        expect(global.fetch).toHaveBeenCalledWith('https://api.tvmaze.com/shows?page=2')
        expect(result).toEqual(mockData)
    })

    it('throws an error when the response is not ok', async () => {
        global.fetch = mockFetchResponse(null, false, 404)

        await expect(fetchShowsByPage(999)).rejects.toThrow('Failed to fetch shows (page 999): 404')
    })
})

describe('fetchShows', () => {
    it('fetches multiple pages and merges results', async () => {
        const page0 = [{ id: 1 }]
        const page1 = [{ id: 2 }]

        global.fetch = vi.fn()
            .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(page0) })
            .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(page1) })

        const result = await fetchShows(2)

        expect(result).toEqual([{ id: 1 }, { id: 2 }])
        expect(global.fetch).toHaveBeenCalledTimes(2)
    })
})

describe('searchShows', () => {
    it('calls the search endpoint with encoded query', async () => {
        const mockResults = [{ score: 1, show: { id: 1, name: 'Girls' } }]
        global.fetch = mockFetchResponse(mockResults)

        const result = await searchShows('girls')

        expect(global.fetch).toHaveBeenCalledWith(
            'https://api.tvmaze.com/search/shows?q=girls'
        )
        expect(result).toEqual(mockResults)
    })

    it('returns an empty array for empty queries', async () => {
        const result = await searchShows('')
        expect(result).toEqual([])
    })

    it('returns an empty array for whitespace-only queries', async () => {
        const result = await searchShows('   ')
        expect(result).toEqual([])
    })
})

describe('fetchShowDetail', () => {
    it('fetches a show by ID with embedded cast', async () => {
        const mockShow = { id: 42, name: 'Breaking Bad' }
        global.fetch = mockFetchResponse(mockShow)

        const result = await fetchShowDetail(42)

        expect(global.fetch).toHaveBeenCalledWith(
            'https://api.tvmaze.com/shows/42?embed=cast'
        )
        expect(result).toEqual(mockShow)
    })

    it('throws an error when the show is not found', async () => {
        global.fetch = mockFetchResponse(null, false, 404)

        await expect(fetchShowDetail(999999)).rejects.toThrow('Failed to fetch show 999999: 404')
    })
})
