<script setup lang="ts">
import { serviceItems } from '~/data/content'
import type { ServiceItem } from '~/types/teralink'

const route = useRoute()
const { t } = useI18n()

const service = computed(() => serviceItems.find((item) => item.id === route.params.id))
const currentService = computed<ServiceItem>(() => {
  if (!service.value) {
    throw createError({ statusCode: 404, statusMessage: 'Service not found' })
  }
  return service.value
})

const selectedDate = ref('2026-04-04')
const selectedTime = ref('18:00')
const selectedGuests = ref('2')

const galleryIndex = ref(0)
const showGalleryModal = ref(false)
const galleryImage = computed(
  () => currentService.value.gallery[galleryIndex.value] || currentService.value.image
)

const openGallery = (index: number) => {
  galleryIndex.value = index
  showGalleryModal.value = true
}
</script>

<template>
  <div class="space-y-10">
    <section class="relative overflow-hidden rounded-3xl border border-slate-200/70 dark:border-slate-800">
      <img :src="currentService.cover" :alt="currentService.name" class="h-80 w-full object-cover lg:h-[28rem]" />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
      <div class="absolute bottom-0 left-0 right-0 p-8 text-white">
        <p class="mb-3 inline-flex items-center rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
          {{ currentService.type }}
        </p>
        <h1 class="max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">{{ currentService.name }}</h1>
        <p class="mt-3 text-sm text-slate-100 sm:text-base">{{ currentService.location }}</p>
      </div>
    </section>

    <div class="grid gap-8 lg:grid-cols-[minmax(0,2fr)_22rem]">
      <div class="space-y-8">
        <TlCard>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white">{{ t('service.about') }}</h2>
          <p class="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {{ currentService.description }}
          </p>
        </TlCard>

        <TlCard>
          <div class="mb-4 flex items-center justify-between">
            <h2 class="text-xl font-bold text-slate-900 dark:text-white">{{ t('service.gallery') }}</h2>
            <span class="text-xs text-slate-500 dark:text-slate-400">HD</span>
          </div>
          <div class="grid gap-3 sm:grid-cols-3">
            <button
              v-for="(image, index) in currentService.gallery"
              :key="image"
              class="group overflow-hidden rounded-2xl"
              @click="openGallery(index)"
            >
              <img
                :src="image"
                :alt="`${currentService.name} gallery`"
                class="h-32 w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </button>
          </div>
        </TlCard>

        <TlCard>
          <h2 class="text-xl font-bold text-slate-900 dark:text-white">{{ t('service.calendar') }}</h2>
          <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">{{ t('service.selectDate') }}</p>

          <div class="mt-4 grid gap-3 sm:grid-cols-2">
            <TlInput v-model="selectedDate" type="date" :label="t('service.selectDate')" />
            <TlDropdown
              v-model="selectedTime"
              :label="t('service.selectTime')"
              :options="[
                { label: '09:00', value: '09:00' },
                { label: '11:00', value: '11:00' },
                { label: '14:00', value: '14:00' },
                { label: '16:00', value: '16:00' },
                { label: '18:00', value: '18:00' },
                { label: '20:00', value: '20:00' }
              ]"
            />
          </div>

          <p class="mt-4 text-sm text-slate-500 dark:text-slate-400">{{ t('service.selectTime') }}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <button
              v-for="slot in ['09:00', '11:00', '14:00', '16:00', '18:00', '20:00']"
              :key="slot"
              class="rounded-xl border px-3 py-2 text-sm transition"
              :class="
                selectedTime === slot
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-indigo-200'
                  : 'border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-300'
              "
              @click="selectedTime = slot"
            >
              {{ slot }}
            </button>
          </div>
        </TlCard>
      </div>

      <div>
        <TlBookingPanel
          :service-name="currentService.name"
          :price="currentService.price"
          :selected-date="selectedDate"
          :selected-time="selectedTime"
          :selected-guests="selectedGuests"
          @update:selected-guests="selectedGuests = $event"
          @reserve="showGalleryModal = true"
        />
      </div>
    </div>

    <TlModal :open="showGalleryModal" title="Gallery" @close="showGalleryModal = false">
      <div class="space-y-4">
        <img :src="galleryImage" :alt="currentService.name" class="h-80 w-full rounded-2xl object-cover sm:h-[28rem]" />
        <div class="flex justify-end gap-3">
          <TlButton
            variant="ghost"
            @click="galleryIndex = Math.max(galleryIndex - 1, 0)"
          >
            Prev
          </TlButton>
          <TlButton
            variant="secondary"
            @click="galleryIndex = Math.min(galleryIndex + 1, currentService.gallery.length - 1)"
          >
            Next
          </TlButton>
        </div>
      </div>
    </TlModal>
  </div>
</template>
