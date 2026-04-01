<template>
  <div class="min-h-screen bg-surface-50 dark:bg-surface-900 flex items-center justify-center px-4">
    <div class="text-center max-w-md">
      <div class="text-8xl font-bold gradient-text mb-4">{{ error?.statusCode ?? 500 }}</div>
      <h1 class="text-2xl font-bold text-surface-900 dark:text-white mb-3">
        {{ error?.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}
      </h1>
      <p class="text-surface-500 dark:text-surface-400 mb-8">
        {{ error?.statusCode === 404
          ? "The page you're looking for doesn't exist or has been moved."
          : "An unexpected error occurred. Please try again." }}
      </p>
      <div class="flex gap-3 justify-center">
        <UiButton variant="primary" @click="handleError">Go Home</UiButton>
        <UiButton variant="secondary" @click="$router.back()">Go Back</UiButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ error: any }>()

function handleError() {
  clearError({ redirect: '/' })
}
</script>
