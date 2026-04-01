<template>
  <div class="min-h-screen flex bg-surface-50 dark:bg-surface-900">
    <!-- Left: Form -->
    <div class="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div class="w-full max-w-sm">
        <!-- Logo -->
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
          <h1 class="text-3xl font-bold text-surface-900 dark:text-white mb-2">{{ t('nav.login') }}</h1>
          <p class="text-surface-500 dark:text-surface-400">Welcome back to Teralink</p>
        </div>

        <!-- Form -->
        <form class="space-y-4" @submit.prevent="handleLogin">
          <UiInput
            v-model="form.email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            size="lg"
          />
          <UiInput
            v-model="form.password"
            label="Password"
            type="password"
            placeholder="••••••••"
            size="lg"
          />

          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" class="rounded border-surface-300 text-primary-600 focus:ring-primary-500" />
              <span class="text-sm text-surface-600 dark:text-surface-400">Remember me</span>
            </label>
            <a href="#" class="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium">Forgot password?</a>
          </div>

          <UiButton variant="primary" size="lg" type="submit" full class="mt-2">
            {{ t('nav.login') }}
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </UiButton>
        </form>

        <div class="mt-6 text-center">
          <p class="text-sm text-surface-500 dark:text-surface-400">
            Don't have an account?
            <NuxtLink to="/auth/register" class="font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700">
              {{ t('nav.signup') }}
            </NuxtLink>
          </p>
        </div>

        <!-- Divider -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-surface-200 dark:border-surface-700" />
          </div>
          <div class="relative flex justify-center">
            <span class="bg-surface-50 dark:bg-surface-900 px-3 text-xs text-surface-400">{{ t('common.or') }}</span>
          </div>
        </div>

        <!-- Demo Login -->
        <UiButton variant="secondary" size="md" full to="/dashboard">
          Continue as Demo User →
        </UiButton>
      </div>
    </div>

    <!-- Right: Illustration -->
    <div class="hidden lg:flex flex-1 bg-gradient-hero items-center justify-center relative overflow-hidden">
      <div class="absolute inset-0 bg-dots opacity-20" />
      <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow" />
      <div class="relative z-10 text-center px-12">
        <p class="text-6xl mb-6">🔒</p>
        <h2 class="text-3xl font-bold text-white mb-4">Secure & Trusted</h2>
        <p class="text-surface-300 max-w-xs mx-auto">Your data is protected with enterprise-grade security. Book with confidence.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const { t } = useI18n()

const form = reactive({ email: '', password: '' })

function handleLogin() {
  navigateTo('/dashboard')
}
</script>
