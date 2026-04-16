<template>
  <!--
    ShowCard — displays a single TV show as a clickable poster card.
    Shows the poster image, title, and rating badge.
    Navigates to the show detail page on click.
  -->
  <router-link :to="`/show/${show.id}`" class="show-card">
    <div class="card-image-wrapper">
      <img
        v-if="show.image"
        :src="show.image.medium"
        :alt="show.name"
        class="card-image"
        loading="lazy"
      />
      <div v-else class="card-image-placeholder">
        <span>📺</span>
      </div>
      <!-- Rating badge in top-right corner -->
      <span v-if="show.rating?.average" class="rating-badge">
        ⭐ {{ show.rating.average }}
      </span>
    </div>
    <div class="card-info">
      <h3 class="card-title">{{ show.name }}</h3>
      <p class="card-genres">{{ genreLabel }}</p>
    </div>
  </router-link>
</template>

<script setup>
/**
 * ShowCard Component
 *
 * Reusable card that renders a TV show's poster, name, rating, and genres.
 * Wraps the entire card in a <router-link> for SPA navigation.
 */
import { computed } from 'vue'

const props = defineProps({
  /** Full show object from TVMaze API */
  show: {
    type: Object,
    required: true,
  },
})

/**
 * Joins the show's genre array into a comma-separated string,
 * or returns a fallback when no genres are provided.
 */
const genreLabel = computed(() => {
  return props.show.genres?.join(', ') || 'N/A'
})
</script>

<style scoped>
.show-card {
  flex: 0 0 180px;
  text-decoration: none;
  color: var(--color-text);
  border-radius: 12px;
  overflow: hidden;
  background: var(--color-card);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  cursor: pointer;
}

.show-card:hover {
  transform: translateY(-6px) scale(1.03);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
}

.card-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 3;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface);
  font-size: 2.5rem;
}

.rating-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(6px);
  color: #ffd700;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 8px;
}

.card-info {
  padding: 0.65rem 0.75rem;
}

.card-title {
  font-size: 0.85rem;
  font-weight: 600;
  margin: 0 0 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-genres {
  font-size: 0.72rem;
  color: var(--color-text-muted);
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 600px) {
  .show-card {
    flex: 0 0 140px;
  }
}
</style>
