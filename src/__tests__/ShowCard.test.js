/**
 * Unit Tests — ShowCard Component
 *
 * Verifies that the card renders poster, title, rating badge,
 * and links to the correct detail page.
 */
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import ShowCard from '../components/ShowCard.vue'

/**
 * Creates a minimal router instance so <router-link> resolves properly.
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
 * Sample show data used across tests.
 */
const mockShow = {
    id: 42,
    name: 'Breaking Bad',
    genres: ['Drama', 'Crime'],
    rating: { average: 9.5 },
    image: { medium: 'https://example.com/poster.jpg' },
}

describe('ShowCard', () => {
    it('renders the show title', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(ShowCard, {
            props: { show: mockShow },
            global: { plugins: [router] },
        })

        expect(wrapper.find('.card-title').text()).toBe('Breaking Bad')
    })

    it('renders the poster image with correct src and alt', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(ShowCard, {
            props: { show: mockShow },
            global: { plugins: [router] },
        })

        const img = wrapper.find('.card-image')
        expect(img.attributes('src')).toBe('https://example.com/poster.jpg')
        expect(img.attributes('alt')).toBe('Breaking Bad')
    })

    it('displays the rating badge when a rating exists', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(ShowCard, {
            props: { show: mockShow },
            global: { plugins: [router] },
        })

        expect(wrapper.find('.rating-badge').text()).toContain('9.5')
    })

    it('does not display a rating badge when rating is null', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const showNoRating = { ...mockShow, rating: { average: null } }
        const wrapper = mount(ShowCard, {
            props: { show: showNoRating },
            global: { plugins: [router] },
        })

        expect(wrapper.find('.rating-badge').exists()).toBe(false)
    })

    it('renders genres as comma-separated text', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(ShowCard, {
            props: { show: mockShow },
            global: { plugins: [router] },
        })

        expect(wrapper.find('.card-genres').text()).toBe('Drama, Crime')
    })

    it('links to the correct show detail page', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(ShowCard, {
            props: { show: mockShow },
            global: { plugins: [router] },
        })

        const link = wrapper.find('a')
        expect(link.attributes('href')).toBe('/show/42')
    })

    it('shows a placeholder when no image is available', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const showNoImage = { ...mockShow, image: null }
        const wrapper = mount(ShowCard, {
            props: { show: showNoImage },
            global: { plugins: [router] },
        })

        expect(wrapper.find('.card-image-placeholder').exists()).toBe(true)
    })
})
