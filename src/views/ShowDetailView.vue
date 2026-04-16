<template>
  <!--
    ShowDetailView — full detail page for a single TV show.
    Fetches show data (with cast) by route param and renders everything.
  -->
  <div class="detail-view">
    <LoadingSpinner v-if="loading" message="Loading show details..." />

    <div v-else-if="error" class="error-box">
      <p>⚠️ {{ error }}</p>
      <router-link to="/" class="back-link">← Back to dashboard</router-link>
    </div>

    <template v-else-if="show">
      <!-- Back button -->
      <router-link to="/" class="back-link">← Back to dashboard</router-link>

      <div class="detail-grid">
        <!-- Poster column -->
        <div class="detail-poster">
          <img
            v-if="show.image"
            :src="show.image.original || show.image.medium"
            :alt="show.name"
            class="poster-img"
          />
          <div v-else class="poster-placeholder">📺</div>
        </div>

        <!-- Info column -->
        <div class="detail-info">
          <h1 class="show-title">{{ show.name }}</h1>

          <!-- Meta pills -->
          <div class="meta-pills">
            <span v-if="show.rating?.average" class="pill pill-rating">
              ⭐ {{ show.rating.average }}
            </span>
            <span v-if="show.language" class="pill">{{ show.language }}</span>
            <span v-if="show.status" class="pill">{{ show.status }}</span>
            <span v-if="show.premiered" class="pill">{{ show.premiered }}</span>
            <span v-if="show.runtime" class="pill">{{ show.runtime }} min</span>
          </div>

          <!-- Genres -->
          <div v-if="show.genres?.length" class="genres">
            <span v-for="genre in show.genres" :key="genre" class="genre-tag">
              {{ genre }}
            </span>
          </div>

          <!-- Summary (contains HTML from TVMaze) -->
          <div v-if="show.summary" class="summary" v-html="show.summary"></div>

          <!-- Network / Streaming -->
          <div class="detail-section" v-if="show.network || show.webChannel">
            <h3 class="section-heading">Network</h3>
            <p>
              {{ show.network?.name || show.webChannel?.name }}
              <span v-if="show.network?.country">
                ({{ show.network.country.name }})
              </span>
            </p>
          </div>

          <!-- Schedule -->
          <div class="detail-section" v-if="show.schedule">
            <h3 class="section-heading">Schedule</h3>
            <p>
              {{ show.schedule.days?.join(', ') || 'N/A' }}
              <span v-if="show.schedule.time"> at {{ show.schedule.time }}</span>
            </p>
          </div>

          <!-- Official site -->
          <a
            v-if="show.officialSite"
            :href="show.officialSite"
            target="_blank"
            rel="noopener"
            class="official-link"
          >
            Visit Official Site →
          </a>
        </div>
      </div>

      <!-- Cast section -->
      <section v-if="cast.length" class="cast-section">
        <h2 class="cast-heading">Cast</h2>
        <div class="cast-grid">
          <div v-for="member in cast" :key="member.person.id" class="cast-card">
            <img
              v-if="member.person.image"
              :src="member.person.image.medium"
              :alt="member.person.name"
              class="cast-img"
              loading="lazy"
            />
            <div v-else class="cast-img-placeholder">👤</div>
            <div class="cast-info">
              <p class="cast-name">{{ member.person.name }}</p>
              <p class="cast-character">{{ member.character?.name || '' }}</p>
            </div>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
/**
 * ShowDetailView
 *
 * Fetches and displays full details for a single show (identified by route
 * param `id`), including poster, metadata, summary, network, schedule, and cast.
 */
import { ref, onMounted, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { fetchShowDetail } from '../services/api.js'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const route = useRoute()

/** Full show object returned by the API */
const show = ref(null)
const loading = ref(true)
const error = ref(null)

/**
 * Extracts the cast array from the embedded data,
 * limiting to 20 members to keep the UI manageable.
 */
const cast = computed(() => {
  return show.value?._embedded?.cast?.slice(0, 20) || []
})

/**
 * Loads show data from the API using the route's `id` parameter.
 */
async function loadShow() {
  loading.value = true
  error.value = null
  show.value = null

  try {
    show.value = await fetchShowDetail(route.params.id)
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

/** Load on initial mount */
onMounted(loadShow)

/** Re-load when the route param changes (e.g., navigating between shows) */
watch(() => route.params.id, loadShow)
</script>

<style scoped>
.detail-view {
  padding: 1.5rem 0;
  max-width: 1100px;
  margin: 0 auto;
}

.back-link {
  display: inline-block;
  color: var(--color-accent);
  text-decoration: none;
  font-weight: 600;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
  transition: opacity 0.2s;
}

.back-link:hover {
  opacity: 0.8;
}

.detail-grid {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2.5rem;
  align-items: start;
}

.poster-img {
  width: 100%;
  border-radius: 14px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

.poster-placeholder {
  width: 100%;
  aspect-ratio: 2 / 3;
  background: var(--color-surface);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
}

.show-title {
  font-size: 2rem;
  font-weight: 800;
  margin: 0 0 0.75rem;
}

.meta-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.pill {
  background: var(--color-surface);
  padding: 0.3rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.pill-rating {
  background: rgba(250, 204, 21, 0.15);
  color: #fbbf24;
  font-weight: 700;
}

.genres {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.genre-tag {
  background: var(--color-accent);
  color: #fff;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
}

.summary {
  line-height: 1.7;
  color: var(--color-text-muted);
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
}

.summary :deep(p) {
  margin: 0 0 0.75rem;
}

.detail-section {
  margin-bottom: 1rem;
}

.section-heading {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
  margin: 0 0 0.35rem;
}

.official-link {
  display: inline-block;
  color: var(--color-accent);
  text-decoration: none;
  font-weight: 600;
  margin-top: 0.5rem;
  transition: opacity 0.2s;
}

.official-link:hover {
  opacity: 0.8;
}

/* Cast */
.cast-section {
  margin-top: 3rem;
}

.cast-heading {
  font-size: 1.35rem;
  font-weight: 700;
  margin: 0 0 1.25rem;
  border-left: 4px solid var(--color-accent);
  padding-left: 0.75rem;
}

.cast-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1.25rem;
}

.cast-card {
  text-align: center;
}

.cast-img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 0.5rem;
  border: 3px solid var(--color-surface);
}

.cast-img-placeholder {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: var(--color-surface);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin: 0 auto 0.5rem;
}

.cast-name {
  font-size: 0.82rem;
  font-weight: 600;
  margin: 0;
}

.cast-character {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin: 0.15rem 0 0;
}

.error-box {
  text-align: center;
  padding: 3rem 1rem;
  color: #f87171;
}

@media (max-width: 768px) {
  .detail-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .poster-img {
    max-width: 260px;
    margin: 0 auto;
    display: block;
  }

  .show-title {
    font-size: 1.5rem;
  }

  .cast-grid {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  }
}
</style>
