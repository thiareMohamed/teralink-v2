<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src?: string
    alt?: string
    image?: string
    title?: string
    subtitle?: string
    location?: string
    price?: string
    className?: string
  }>(),
  {
    src: '',
    alt: '',
    image: '',
    title: '',
    subtitle: '',
    location: '',
    price: '',
    className: ''
  }
)

const imageSrc = computed(() => props.src || props.image)
const imageAlt = computed(() => props.alt || props.title || 'Teralink image')
</script>

<template>
  <article
    class="group overflow-hidden rounded-3xl border border-white/40 bg-white/80 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-slate-900/70"
    :class="props.className"
  >
    <div v-if="imageSrc" class="relative h-52 overflow-hidden">
      <img
        :src="imageSrc"
        :alt="imageAlt"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        loading="lazy"
      >
      <div
        v-if="subtitle"
        class="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-slate-800 dark:bg-slate-900/80 dark:text-slate-100"
      >
        {{ subtitle }}
      </div>
    </div>
    <div v-if="title || location || price || $slots.default" class="space-y-3 p-5">
      <div v-if="title || location || price" class="flex items-start justify-between gap-4">
        <div>
          <h3 v-if="title" class="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {{ title }}
          </h3>
          <p v-if="location" class="text-sm text-slate-500 dark:text-slate-400">
            {{ location }}
          </p>
        </div>
        <p v-if="price" class="text-sm font-semibold text-indigo-600 dark:text-indigo-300">
          {{ price }}
        </p>
      </div>
      <slot />
    </div>
  </article>
</template>
