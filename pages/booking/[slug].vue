<script setup lang="ts">
const route = useRoute()
const localePath = useLocalePath()
const { t } = useI18n()
const { getBySlug } = useListings()

const listing = computed(() => getBySlug(route.params.slug as string))
const date = computed(() => (route.query.date as string) || '')
const time = computed(() => (route.query.time as string) || '')
const guests = ref(2)
const dateField = ref('')
const timeField = ref('')

watchEffect(() => {
  dateField.value = date.value
  timeField.value = time.value
})

useHead({ title: () => t('booking.title') })

const total = computed(() => {
  if (!listing.value) return 0
  const base = listing.value.price
  return base * guests.value
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
    <NuxtLink
      v-if="listing"
      :to="localePath(`/service/${listing.slug}`)"
      class="inline-flex items-center gap-2 text-sm text-indigo-600 dark:text-indigo-400 hover:underline mb-8"
    >
      ← {{ $t('booking.back') }}
    </NuxtLink>

    <div v-if="!listing" class="text-center py-16">
      <p class="text-slate-600 dark:text-slate-400">{{ $t('search.empty') }}</p>
      <UiButton :to="localePath('/search')" class="mt-6">{{ $t('nav.search') }}</UiButton>
    </div>

    <template v-else>
      <h1 class="text-3xl font-bold text-slate-900 dark:text-white">
        {{ $t('booking.title') }}
      </h1>
      <p class="mt-2 text-slate-600 dark:text-slate-400">{{ $t('booking.subtitle') }}</p>

      <div class="mt-10 grid lg:grid-cols-5 gap-8">
        <UiCard :hover="false" class="lg:col-span-3">
          <div class="flex gap-4">
            <div class="w-28 sm:w-36 shrink-0 rounded-2xl overflow-hidden aspect-square">
              <img :src="listing.image" :alt="listing.name" class="w-full h-full object-cover" />
            </div>
            <div>
              <h2 class="text-lg font-semibold text-slate-900 dark:text-white">{{ listing.name }}</h2>
              <p class="text-sm text-slate-500 mt-1">{{ listing.location }}</p>
              <div class="mt-4 flex flex-wrap gap-2">
                <UiBadge v-if="date && time" status="pending" />
                <UiBadge v-else status="cancelled" />
              </div>
            </div>
          </div>
          <div class="mt-8 grid sm:grid-cols-2 gap-4">
            <UiInput id="bk-date" v-model="dateField" :label="$t('service.selectDate')" readonly />
            <UiInput id="bk-time" v-model="timeField" :label="$t('service.selectTime')" readonly />
          </div>
          <div class="mt-4">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{{ $t('booking.guests') }}</label>
            <div class="flex items-center gap-3">
              <button
                type="button"
                class="rounded-xl border border-slate-200 dark:border-slate-700 w-10 h-10 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-ring"
                @click="guests = Math.max(1, guests - 1)"
              >
                −
              </button>
              <span class="text-lg font-semibold tabular-nums w-8 text-center">{{ guests }}</span>
              <button
                type="button"
                class="rounded-xl border border-slate-200 dark:border-slate-700 w-10 h-10 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-ring"
                @click="guests = Math.min(20, guests + 1)"
              >
                +
              </button>
            </div>
          </div>
        </UiCard>

        <UiCard :hover="false" class="lg:col-span-2 h-fit lg:sticky lg:top-28 shadow-soft-lg">
          <h3 class="text-sm font-semibold uppercase tracking-wider text-slate-500">{{ $t('booking.summary') }}</h3>
          <dl class="mt-4 space-y-3 text-sm">
            <div class="flex justify-between">
              <dt class="text-slate-500">{{ listing.name }}</dt>
              <dd class="font-medium">{{ listing.currency }}{{ listing.price }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">{{ $t('booking.guests') }}</dt>
              <dd class="font-medium">× {{ guests }}</dd>
            </div>
          </dl>
          <div class="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <span class="font-semibold text-slate-900 dark:text-white">{{ $t('booking.total') }}</span>
            <span class="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {{ listing.currency }}{{ total }}
            </span>
          </div>
          <UiButton class="mt-6 w-full" :disabled="!date || !time">
            {{ $t('booking.confirm') }}
          </UiButton>
        </UiCard>
      </div>
    </template>
  </div>
</template>
