<script setup lang="ts">
import { CalendarDays, CheckCircle2, Clock3, ImageIcon, Sparkles, Star } from 'lucide-vue-next'
import { services } from '~/data/mock'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()

const id = computed(() => Number(route.params.id))
const service = computed(() => services.find((item) => item.id === id.value) || services[0])

const activeImage = ref(0)

const tabs = computed(() => [
  { id: 'about', label: t('detailsPage.about') },
  { id: 'availability', label: t('detailsPage.availability') },
  { id: 'gallery', label: t('detailsPage.gallery') }
])
const activeTab = ref('about')

const highlightItems = computed(() => [
  { icon: Sparkles, text: t('detailsPage.highlight1') },
  { icon: CalendarDays, text: t('detailsPage.highlight2') },
  { icon: CheckCircle2, text: t('detailsPage.highlight3') }
])

useHead(() => ({
  title: service.value?.name ?? 'Service'
}))
</script>

<template>
  <div class="container-shell py-8 sm:py-12">
    <div class="mb-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
      <NuxtLink :to="localePath('/search')" class="hover:text-slate-900 dark:hover:text-white">
        {{ t('nav.search') }}
      </NuxtLink>
      <span>/</span>
      <span class="text-slate-900 dark:text-white">{{ service.name }}</span>
    </div>

    <div class="grid gap-8 lg:grid-cols-[1fr_360px]">
      <section class="space-y-6">
        <div class="relative overflow-hidden rounded-3xl">
          <img
            :src="service.gallery[activeImage] || service.cover"
            :alt="service.name"
            class="h-[320px] w-full object-cover sm:h-[420px]"
          >
          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/40 to-transparent" />
        </div>

        <div class="grid grid-cols-3 gap-3">
          <button
            v-for="(img, idx) in service.gallery"
            :key="img"
            class="overflow-hidden rounded-2xl border transition hover:scale-[1.02]"
            :class="
              idx === activeImage
                ? 'border-brand-500 ring-2 ring-brand-400/40'
                : 'border-slate-200 dark:border-slate-800'
            "
            @click="activeImage = idx"
          >
            <img :src="img" :alt="`${service.name}-${idx}`" class="h-24 w-full object-cover">
          </button>
        </div>

        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {{ service.name }}
            </h1>
            <p class="mt-2 text-slate-600 dark:text-slate-300">
              {{ service.location }}
            </p>
          </div>
          <div class="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {{ service.price }}
          </div>
        </div>

        <div class="flex items-center gap-2 text-amber-500">
          <Star :size="18" class="fill-current" />
          <span class="font-semibold text-slate-900 dark:text-slate-100">
            {{ service.rating }}
          </span>
          <span class="text-slate-500 dark:text-slate-400">
            ({{ service.reviews }} {{ t('detailsPage.reviews') }})
          </span>
        </div>

        <BaseTabs v-model="activeTab" :items="tabs" />

        <BaseCard v-if="activeTab === 'about'">
          <h2 class="text-xl font-bold">
            {{ t('detailsPage.description') }}
          </h2>
          <p class="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
            {{ service.description }}
          </p>

          <div class="mt-6 grid gap-3 sm:grid-cols-2">
            <div
              v-for="item in highlightItems"
              :key="item.text"
              class="rounded-2xl border border-slate-200/70 p-3 dark:border-slate-800"
            >
              <div class="flex items-center gap-2">
                <component :is="item.icon" class="text-brand-500" :size="18" />
                <p class="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {{ item.text }}
                </p>
              </div>
            </div>
          </div>
        </BaseCard>

        <BaseCard v-else-if="activeTab === 'availability'">
          <h2 class="text-xl font-bold">
            {{ t('detailsPage.availability') }}
          </h2>
          <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div
              v-for="slot in ['09:00', '11:30', '14:00', '16:30', '18:00', '20:00']"
              :key="slot"
              class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
            >
              {{ slot }}
            </div>
          </div>
        </BaseCard>

        <BaseCard v-else>
          <div class="mb-4 flex items-center gap-2">
            <ImageIcon :size="18" class="text-brand-500" />
            <h2 class="text-xl font-bold">
              {{ t('detailsPage.gallery') }}
            </h2>
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <img
              v-for="img in service.gallery"
              :key="img"
              :src="img"
              :alt="service.name"
              class="h-48 w-full rounded-2xl object-cover"
            >
          </div>
        </BaseCard>
      </section>

      <aside class="lg:sticky lg:top-24 lg:h-fit">
        <BookingPanel
          :service-name="service.name"
          :service-price="service.price"
          :location="service.location"
        />
      </aside>
    </div>

    <div class="mt-12 rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/70">
      <div class="mb-3 flex items-center gap-2">
        <Clock3 :size="18" class="text-brand-500" />
        <h3 class="text-lg font-bold">
          {{ t('detailsPage.availability') }}
        </h3>
      </div>
      <BaseSkeleton class="h-4 w-full max-w-lg" />
      <BaseSkeleton class="mt-3 h-4 w-4/5" />
      <BaseSkeleton class="mt-3 h-4 w-3/5" />
    </div>
  </div>
</template>
