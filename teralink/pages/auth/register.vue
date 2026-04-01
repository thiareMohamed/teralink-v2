<template>
  <div class="min-h-screen flex bg-surface-50 dark:bg-surface-900">
    <!-- Left: Illustration -->
    <div class="hidden lg:flex flex-1 bg-gradient-hero items-center justify-center relative overflow-hidden">
      <div class="absolute inset-0 bg-dots opacity-20" />
      <div class="absolute bottom-1/4 right-1/4 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl animate-pulse-slow" />
      <div class="relative z-10 text-center px-12">
        <p class="text-7xl mb-6 animate-float">🚀</p>
        <h2 class="text-3xl font-bold text-white mb-4">Start for Free</h2>
        <p class="text-surface-300 max-w-xs mx-auto mb-8">Join 10,000+ businesses using Teralink to manage reservations effortlessly.</p>
        <div class="space-y-2">
          <div v-for="benefit in benefits" :key="benefit" class="flex items-center gap-2 text-surface-300 text-sm">
            <svg class="w-4 h-4 text-green-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            {{ benefit }}
          </div>
        </div>
      </div>
    </div>

    <!-- Right: Form -->
    <div class="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div class="w-full max-w-sm">
        <NuxtLink to="/" class="flex items-center gap-2.5 mb-10">
          <div class="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-soft">
            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span class="font-bold text-xl tracking-tight text-surface-900 dark:text-white">
            Tera<span class="gradient-text">link</span>
          </span>
        </NuxtLink>

        <div class="mb-8">
          <h1 class="text-3xl font-bold text-surface-900 dark:text-white mb-2">Create account</h1>
          <p class="text-surface-500 dark:text-surface-400">Get started with Teralink for free</p>
        </div>

        <form class="space-y-4" @submit.prevent="handleRegister">
          <div class="grid grid-cols-2 gap-3">
            <UiInput label="First Name" placeholder="John" size="md" />
            <UiInput label="Last Name" placeholder="Doe" size="md" />
          </div>
          <UiInput label="Email" type="email" placeholder="you@example.com" size="lg" />
          <UiInput label="Password" type="password" placeholder="At least 8 characters" size="lg" />

          <div class="flex items-start gap-2">
            <input type="checkbox" class="rounded border-surface-300 text-primary-600 focus:ring-primary-500 mt-0.5" />
            <span class="text-xs text-surface-500 dark:text-surface-400">
              I agree to the
              <a href="#" class="text-primary-600 dark:text-primary-400 hover:underline">Terms of Service</a>
              and
              <a href="#" class="text-primary-600 dark:text-primary-400 hover:underline">Privacy Policy</a>
            </span>
          </div>

          <UiButton variant="primary" size="lg" type="submit" full class="mt-2">
            {{ t('nav.signup') }} — It's Free
          </UiButton>
        </form>

        <div class="mt-6 text-center">
          <p class="text-sm text-surface-500 dark:text-surface-400">
            Already have an account?
            <NuxtLink to="/auth/login" class="font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700">
              {{ t('nav.login') }}
            </NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const { t } = useI18n()

function handleRegister() {
  navigateTo('/dashboard')
}

const benefits = [
  'No credit card required',
  'Up to 50 bookings/month free',
  'Setup in under 5 minutes',
  'Cancel anytime',
]
</script>
