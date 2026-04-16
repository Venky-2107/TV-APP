/**
 * Unit Tests — GenreRow Component
 *
 * Verifies that the genre heading and correct number of
 * ShowCard children are rendered.
 */
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import GenreRow from '../components/GenreRow.vue'

/**
 * Creates a minimal router so child ShowCard <router-link> resolves.
 */
function createTestRouter() {
    return createRouter({
        history: createMemoryHistory(),
        routes: [
            { path: '/', component: { template: '<div />' } },
            { path: '/show/:id', component: { template: '<div />' } },
        ],
    })
}

/**
 * Sample show list for rendering tests.
 */
const mockShows = [
    { id: 1, name: 'Show A', genres: ['Drama'], rating: { average: 8 }, image: null },
    { id: 2, name: 'Show B', genres: ['Drama'], rating: { average: 7 }, image: null },
    { id: 3, name: 'Show C', genres: ['Drama'], rating: { average: 6 }, image: null },
]

describe('GenreRow', () => {
    it('renders the genre title', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(GenreRow, {
            props: { genre: 'Drama', shows: mockShows },
            global: { plugins: [router] },
        })

        expect(wrapper.find('.genre-title').text()).toBe('Drama')
    })

    it('renders the correct number of ShowCard components', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(GenreRow, {
            props: { genre: 'Drama', shows: mockShows },
            global: { plugins: [router] },
        })

        const cards = wrapper.findAll('.show-card')
        expect(cards).toHaveLength(3)
    })

    it('renders scroll buttons', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(GenreRow, {
            props: { genre: 'Drama', shows: mockShows },
            global: { plugins: [router] },
        })

        expect(wrapper.find('.scroll-left').exists()).toBe(true)
        expect(wrapper.find('.scroll-right').exists()).toBe(true)
    })
})
