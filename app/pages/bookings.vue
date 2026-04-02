<script setup lang="ts">
import { ref } from 'vue'
import BaseCard from '~/components/base/BaseCard.vue'
import BaseButton from '~/components/base/BaseButton.vue'
import BaseTabs from '~/components/base/BaseTabs.vue'
import BookingPanel from '~/components/booking/BookingPanel.vue'
import { services } from '~/data/mock'

const { t } = useI18n()
useHead({ title: t('nav.bookings') })

const activeTab = ref('calendar')

const slots = [
  '09:00',
  '10:30',
  '12:00',
  '14:00',
  '16:30',
  '18:00',
  '19:30'
]

const selected = ref<string | null>(null)

const tabs = [
  { id: 'calendar', label: t('detailsPage.availability') },
  { id: 'summary', label: t('detailsPage.bookingPanel') }
]

const featuredService = services[0]
</script>

<template>
  <section class="container-shell py-10">
    <div class="mb-6">
      <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">{{ t('nav.bookings') }}</h1>
      <p class="subtle-text mt-2">{{ t('detailsPage.availability') }}</p>
    </div>

    <div class="grid gap-6 lg:grid-cols-[1fr_360px]">
      <BaseCard class="space-y-6 p-6 sm:p-8">
        <BaseTabs v-model="activeTab" :items="tabs" />

        <div v-if="activeTab === 'calendar'" class="space-y-6">
          <div class="grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase text-slate-500">
            <div v-for="day in ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']" :key="day" class="py-2">
              {{ day }}
            </div>
          </div>
          <div class="grid grid-cols-7 gap-2">
            <button
              v-for="date in 30"
              :key="date"
              class="rounded-2xl border border-slate-200/70 py-3 text-sm transition hover:border-brand-300 hover:bg-brand-50 dark:border-slate-800 dark:hover:border-brand-500/60 dark:hover:bg-brand-500/10"
            >
              {{ date }}
            </button>
          </div>

          <div class="space-y-3">
            <p class="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {{ t('detailsPage.selectTime') }}
            </p>
            <div class="grid gap-2 sm:grid-cols-3">
              <button
                v-for="slot in slots"
                :key="slot"
                class="rounded-2xl border px-4 py-3 text-sm font-medium transition"
                :class="
                  selected === slot
                    ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                    : 'border-slate-200/70 hover:border-brand-300 hover:bg-brand-50 dark:border-slate-800 dark:hover:border-brand-500/60 dark:hover:bg-brand-500/10'
                "
                @click="selected = slot"
              >
                {{ slot }}
              </button>
            </div>
          </div>
        </div>

        <div v-else class="rounded-3xl border border-dashed border-slate-300/80 p-8 text-center dark:border-slate-700">
          <p class="subtle-text">
            {{ selected ? `${t('detailsPage.selectTime')}: ${selected}` : t('detailsPage.selectTime') }}
          </p>
          <BaseButton class="mt-4">{{ t('common.reserveNow') }}</BaseButton>
        </div>
      </BaseCard>

      <BookingPanel
        :service-name="featuredService.name"
        :service-price="featuredService.price"
        :location="featuredService.location"
      />
    </div>
  </section>
</template>
