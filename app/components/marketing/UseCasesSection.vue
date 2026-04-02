<script setup lang="ts">
const { t } = useI18n()

const cases = computed(() => [
  {
    title: t('useCases.football'),
    subtitle: t('useCases.footballSubtitle'),
    image:
      'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: t('useCases.hotel'),
    subtitle: t('useCases.hotelSubtitle'),
    image:
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: t('useCases.salon'),
    subtitle: t('useCases.salonSubtitle'),
    image:
      'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=80'
  }
])
</script>

<template>
  <section id="use-cases" class="container-shell py-20">
    <div class="mb-8">
      <p class="text-sm font-semibold uppercase tracking-[0.22em] text-brand-600">
        {{ t('sections.useCases') }}
      </p>
      <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        {{ t('landing.useCasesTitle') }}
      </h2>
    </div>
    <div class="grid gap-5 md:grid-cols-3">
      <article
        v-for="item in cases"
        :key="item.title"
        class="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/30 shadow-soft"
      >
        <img
          :src="item.image"
          :alt="item.title"
          class="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-slate-950/5" />
        <div class="absolute bottom-0 left-0 p-5 text-white">
          <h3 class="text-xl font-semibold">{{ item.title }}</h3>
          <p class="text-sm text-slate-200">{{ item.subtitle }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
