<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
      scrolled || !transparent
        ? 'glass border-b border-surface-200/50 dark:border-surface-800/50 shadow-soft'
        : 'bg-transparent',
    ]"
  >
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-18">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2.5 group">
          <div class="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center shadow-soft group-hover:shadow-glow transition-all duration-300">
            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span class="font-bold text-xl tracking-tight text-surface-900 dark:text-white">
            Tera<span class="gradient-text">link</span>
          </span>
        </NuxtLink>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="px-3 py-2 rounded-lg text-sm font-medium text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-50 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all duration-150"
            active-class="text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950"
          >
            {{ item.label }}
          </NuxtLink>
        </div>

        <!-- Right Actions -->
        <div class="flex items-center gap-2">
          <!-- Language Switcher -->
          <UiDropdown align="right">
            <template #trigger="{ open }">
              <button class="btn-ghost btn-sm rounded-lg hidden md:flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span class="text-xs font-medium uppercase">{{ locale }}</span>
                <svg class="w-3 h-3 transition-transform duration-200" :class="open ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </template>
            <template #default="{ close }">
              <button
                v-for="lang in locales"
                :key="lang.code"
                class="flex items-center gap-2 w-full px-4 py-2.5 text-sm hover:bg-surface-50 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300 transition-colors"
                :class="locale === lang.code ? 'font-medium text-primary-600 dark:text-primary-400' : ''"
                @click="() => { setLocale(lang.code); close() }"
              >
                {{ lang.name }}
              </button>
            </template>
          </UiDropdown>

          <!-- Dark Mode Toggle -->
          <button
            class="btn-ghost btn-sm rounded-lg"
            @click="toggleColorMode"
          >
            <svg v-if="colorMode.value === 'dark'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>

          <div class="hidden md:flex items-center gap-2 ml-2">
            <UiButton variant="ghost" size="sm" to="/auth/login">{{ t('nav.login') }}</UiButton>
            <UiButton variant="primary" size="sm" to="/auth/register">{{ t('nav.signup') }}</UiButton>
          </div>

          <!-- Mobile Menu Button -->
          <button
            class="btn-ghost btn-sm rounded-lg md:hidden"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <svg v-if="!mobileMenuOpen" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition name="slide-down">
        <div v-if="mobileMenuOpen" class="md:hidden py-4 border-t border-surface-100 dark:border-surface-800">
          <div class="flex flex-col gap-1">
            <NuxtLink
              v-for="item in navItems"
              :key="item.to"
              :to="item.to"
              class="px-3 py-2.5 rounded-lg text-sm font-medium text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              active-class="text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950"
              @click="mobileMenuOpen = false"
            >
              {{ item.label }}
            </NuxtLink>
            <div class="divider my-2" />
            <UiButton variant="ghost" size="md" to="/auth/login" full @click="mobileMenuOpen = false">{{ t('nav.login') }}</UiButton>
            <UiButton variant="primary" size="md" to="/auth/register" full @click="mobileMenuOpen = false">{{ t('nav.signup') }}</UiButton>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>

<script setup lang="ts">
const { t, locale, locales, setLocale } = useI18n()
const colorMode = useColorMode()
const { y: scrollY } = useWindowScroll()

const scrolled = computed(() => scrollY.value > 20)
const mobileMenuOpen = ref(false)

defineProps<{ transparent?: boolean }>()

const navItems = computed(() => [
  { label: t('nav.home'), to: '/' },
  { label: t('nav.search'), to: '/explore' },
  { label: t('nav.dashboard'), to: '/dashboard' },
])

function toggleColorMode() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.2s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
