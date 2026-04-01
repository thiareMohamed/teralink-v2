<script setup lang="ts">
import { Menu, MoonStar, Search, Sparkles, SunMedium } from "lucide-vue-next";

const colorMode = useColorMode();
const { t, locale, locales, setLocale } = useI18n();
const route = useRoute();
const localePath = useAppLocalePath();
const mobileOpen = ref(false);

const navItems = computed(() => [
  { label: t("nav.features"), href: route.path === "/" ? "#features" : localePath("/#features") },
  { label: t("nav.marketplace"), href: localePath("/services") },
  { label: t("nav.dashboard"), href: localePath("/dashboard") },
  { label: t("nav.pricing"), href: route.path === "/" ? "#pricing" : localePath("/#pricing") }
]);

watch(
  () => route.fullPath,
  () => {
    if (typeof route.query.lang === "string" && route.query.lang !== locale.value) {
      setLocale(route.query.lang);
    }
  },
  { immediate: true }
);

const toggleTheme = () => {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
};
</script>

<template>
  <div class="min-h-screen">
    <header class="sticky top-0 z-40 border-b border-transparent bg-[rgb(var(--color-background))]/80 backdrop-blur-xl">
      <div class="app-shell flex items-center justify-between gap-4 py-4">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-3 rounded-full px-2 py-1 transition hover:bg-surface-strong/60">
          <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-button-gradient text-white shadow-glow">
            <Sparkles class="h-5 w-5" />
          </div>
          <div>
            <p class="text-sm font-semibold tracking-[0.22em] text-slate-500 dark:text-slate-400">SAAS RESERVATIONS</p>
            <p class="text-lg font-semibold tracking-tight">Teralink</p>
          </div>
        </NuxtLink>

        <nav class="hidden items-center gap-1 rounded-full border border-border/60 bg-surface/80 p-1 shadow-panel backdrop-blur xl:flex">
          <a
            v-for="item in navItems"
            :key="item.label"
            :href="item.href"
            class="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-surface-strong hover:text-foreground dark:text-slate-300"
          >
            {{ item.label }}
          </a>
        </nav>

        <div class="hidden items-center gap-3 xl:flex">
          <NuxtLink
            :to="localePath('/services')"
            class="flex items-center gap-2 rounded-full border border-border/60 bg-surface/70 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-400/40 hover:text-foreground dark:text-slate-300"
          >
            <Search class="h-4 w-4" />
            {{ t("common.search") }}
          </NuxtLink>

          <div class="flex items-center gap-1 rounded-full border border-border/60 bg-surface/70 p-1 shadow-panel">
            <button
              v-for="item in locales"
              :key="item.code"
              class="rounded-full px-3 py-1.5 text-sm font-semibold transition"
              :class="locale === item.code ? 'bg-primary-500 text-white shadow-soft' : 'text-slate-500 hover:bg-surface-strong dark:text-slate-300'"
              @click="setLocale(item.code)"
            >
              {{ item.code.toUpperCase() }}
            </button>
          </div>

          <button
            class="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-surface/70 text-slate-600 transition hover:border-primary-400/40 hover:text-primary-600 dark:text-slate-300"
            @click="toggleTheme"
          >
            <SunMedium v-if="colorMode.value === 'dark'" class="h-4 w-4" />
            <MoonStar v-else class="h-4 w-4" />
          </button>

          <NuxtLink :to="localePath('/dashboard')" class="rounded-full bg-button-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02]">
            {{ t("common.getStarted") }}
          </NuxtLink>
        </div>

        <button class="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-surface/70 xl:hidden" @click="mobileOpen = !mobileOpen">
          <Menu class="h-5 w-5" />
        </button>
      </div>

      <div v-if="mobileOpen" class="border-t border-border/60 bg-surface/95 xl:hidden">
        <div class="app-shell space-y-4 py-4">
          <a
            v-for="item in navItems"
            :key="item.label"
            :href="item.href"
            class="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-surface-strong dark:text-slate-300"
            @click="mobileOpen = false"
          >
            {{ item.label }}
          </a>
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <button
                v-for="item in locales"
                :key="item.code"
                class="rounded-full px-3 py-2 text-sm font-semibold transition"
                :class="locale === item.code ? 'bg-primary-500 text-white' : 'border border-border/60 text-slate-500 dark:text-slate-300'"
                @click="setLocale(item.code)"
              >
                {{ item.code.toUpperCase() }}
              </button>
            </div>
            <button class="rounded-full border border-border/60 px-4 py-2 text-sm font-semibold" @click="toggleTheme">
              {{ colorMode.value === 'dark' ? t('common.lightMode') : t('common.darkMode') }}
            </button>
          </div>
        </div>
      </div>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>
