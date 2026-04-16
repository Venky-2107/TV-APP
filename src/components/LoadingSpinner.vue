<template>
  <!-- LoadingSpinner — a pure CSS animated spinner for loading states -->
  <div class="spinner-container">
    <div class="spinner"></div>
    <p class="spinner-text">{{ message }}</p>
  </div>
</template>

<script setup>
/**
 * LoadingSpinner Component
 *
 * Displays a CSS-animated spinner with an optional text message.
 * Used across views to indicate asynchronous data fetching.
 */

defineProps({
  /** Text shown beneath the spinner */
  message: {
    type: String,
    default: 'Loading...',
  },
})
</script>

<style scoped>
.spinner-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid rgba(255, 255, 255, 0.1);
  border-top-color: var(--color-accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.spinner-text {
  margin-top: 1rem;
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
