<template>
  <!--
    GenreRow — horizontal scrollable row of ShowCards for a single genre.
    Includes left/right arrow buttons for keyboard/mouse scroll control.
  -->
  <section class="genre-row">
    <h2 class="genre-title">{{ genre }}</h2>
    <div class="row-wrapper">
      <!-- Left scroll arrow -->
      <button class="scroll-btn scroll-left" @click="scrollLeft" aria-label="Scroll left">
        ‹
      </button>

      <div class="row-track" ref="trackRef">
        <ShowCard v-for="show in shows" :key="show.id" :show="show" />
      </div>

      <!-- Right scroll arrow -->
      <button class="scroll-btn scroll-right" @click="scrollRight" aria-label="Scroll right">
        ›
      </button>
    </div>
  </section>
</template>

<script setup>
/**
 * GenreRow Component
 *
 * Renders a genre heading followed by a horizontally scrollable
 * list of ShowCards. Arrow buttons scroll the track by a fixed offset.
 */
import { ref } from 'vue'
import ShowCard from './ShowCard.vue'

defineProps({
  /** Genre name displayed as section heading */
  genre: {
    type: String,
    required: true,
  },
  /** Array of show objects to render as cards */
  shows: {
    type: Array,
    required: true,
  },
})

/** Template ref pointing to the scrollable track element */
const trackRef = ref(null)

/** Scroll amount per arrow click (in pixels) */
const SCROLL_AMOUNT = 600

/**
 * Scrolls the track to the left by SCROLL_AMOUNT pixels with smooth behaviour.
 */
function scrollLeft() {
  trackRef.value?.scrollBy({ left: -SCROLL_AMOUNT, behavior: 'smooth' })
}

/**
 * Scrolls the track to the right by SCROLL_AMOUNT pixels with smooth behaviour.
 */
function scrollRight() {
  trackRef.value?.scrollBy({ left: SCROLL_AMOUNT, behavior: 'smooth' })
}
</script>

<style scoped>
.genre-row {
  margin-bottom: 2.5rem;
}

.genre-title {
  font-size: 1.35rem;
  font-weight: 700;
  margin: 0 0 0.85rem;
  padding-left: 0.5rem;
  color: var(--color-text);
  border-left: 4px solid var(--color-accent);
  padding-left: 0.75rem;
}

.row-wrapper {
  position: relative;
}

.row-track {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 0.5rem 0.25rem 1rem;
  scrollbar-width: none; /* Firefox */
}

.row-track::-webkit-scrollbar {
  display: none; /* Chrome/Safari */
}

.scroll-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: var(--color-accent);
  color: #fff;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.row-wrapper:hover .scroll-btn {
  opacity: 0.85;
}

.scroll-btn:hover {
  opacity: 1 !important;
}

.scroll-left {
  left: 4px;
}

.scroll-right {
  right: 4px;
}

@media (max-width: 600px) {
  .scroll-btn {
    display: none;
  }
}
</style>
