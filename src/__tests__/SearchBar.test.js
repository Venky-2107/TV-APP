/**
 * Unit Tests — SearchBar Component
 *
 * Tests input rendering, clear button visibility,
 * and form submission behaviour.
 */
import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import SearchBar from '../components/SearchBar.vue'

/**
 * Creates a router instance with a search route for navigation tests.
 */
function createTestRouter() {
    return createRouter({
        history: createMemoryHistory(),
        routes: [
            { path: '/', name: 'Home', component: { template: '<div />' } },
            { path: '/search', name: 'Search', component: { template: '<div />' } },
        ],
    })
}

describe('SearchBar', () => {
    it('renders a search input', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(SearchBar, {
            global: { plugins: [router] },
        })

        const input = wrapper.find('.search-input')
        expect(input.exists()).toBe(true)
        expect(input.attributes('placeholder')).toBe('Search TV shows...')
    })

    it('does not show the clear button when input is empty', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(SearchBar, {
            global: { plugins: [router] },
        })

        expect(wrapper.find('.clear-btn').exists()).toBe(false)
    })

    it('shows the clear button when input has text', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(SearchBar, {
            global: { plugins: [router] },
        })

        await wrapper.find('.search-input').setValue('breaking bad')

        expect(wrapper.find('.clear-btn').exists()).toBe(true)
    })

    it('navigates to search page on form submit', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(SearchBar, {
            global: { plugins: [router] },
        })

        await wrapper.find('.search-input').setValue('girls')
        await wrapper.find('form').trigger('submit')

        // Wait for router navigation to complete
        await router.isReady()

        expect(router.currentRoute.value.name).toBe('Search')
        expect(router.currentRoute.value.query.q).toBe('girls')
    })

    it('clears input and navigates home when clear button is clicked', async () => {
        const router = createTestRouter()
        await router.push('/')
        await router.isReady()

        const wrapper = mount(SearchBar, {
            global: { plugins: [router] },
        })

        await wrapper.find('.search-input').setValue('test')
        await wrapper.find('.clear-btn').trigger('click')

        // Wait for router navigation
        await router.isReady()

        expect(wrapper.find('.search-input').element.value).toBe('')
        expect(router.currentRoute.value.name).toBe('Home')
    })
})
