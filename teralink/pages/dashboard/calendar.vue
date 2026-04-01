<template>
  <div class="animate-fade-in">
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-surface-900 dark:text-white">{{ t('dashboard.calendar') }}</h1>
        <p class="text-sm text-surface-500 dark:text-surface-400 mt-0.5">Your booking schedule</p>
      </div>
      <div class="flex gap-2">
        <div class="flex bg-surface-100 dark:bg-surface-800 rounded-xl p-1 gap-1">
          <button
            v-for="v in ['Month', 'Week', 'Day']"
            :key="v"
            :class="['px-3 py-1.5 text-xs font-medium rounded-lg transition-all', view === v ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-white shadow-soft' : 'text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200']"
            @click="view = v"
          >
            {{ v }}
          </button>
        </div>
      </div>
    </div>

    <div class="grid lg:grid-cols-4 gap-6">
      <!-- Calendar -->
      <div class="lg:col-span-3 card p-6">
        <!-- Month navigation -->
        <div class="flex items-center justify-between mb-6">
          <button class="btn-ghost btn-sm rounded-xl" @click="prevMonth">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h2 class="text-lg font-semibold text-surface-900 dark:text-white">{{ monthName }} {{ year }}</h2>
          </div>
          <button class="btn-ghost btn-sm rounded-xl" @click="nextMonth">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <!-- Day Headers -->
        <div class="grid grid-cols-7 mb-2">
          <div v-for="day in dayLabels" :key="day" class="text-center text-xs font-semibold text-surface-400 dark:text-surface-500 py-2">
            {{ day }}
          </div>
        </div>

        <!-- Grid -->
        <div class="grid grid-cols-7 gap-1">
          <!-- Offset -->
          <div v-for="n in startOffset" :key="`e-${n}`" class="h-24" />

          <!-- Days -->
          <div
            v-for="day in daysInMonth"
            :key="day"
            :class="[
              'h-24 p-1.5 rounded-xl border transition-all cursor-pointer group',
              isToday(day)
                ? 'border-primary-300 dark:border-primary-700 bg-primary-50 dark:bg-primary-950'
                : 'border-surface-100 dark:border-surface-800 hover:border-primary-200 dark:hover:border-primary-800 hover:bg-surface-50 dark:hover:bg-surface-800',
            ]"
            @click="selectedDay = day"
          >
            <div :class="['text-xs font-medium mb-1 w-6 h-6 rounded-full flex items-center justify-center', isToday(day) ? 'bg-primary-500 text-white' : 'text-surface-700 dark:text-surface-300']">
              {{ day }}
            </div>
            <!-- Events -->
            <div class="space-y-0.5 overflow-hidden">
              <div
                v-for="event in getEventsForDay(day)"
                :key="event.id"
                :class="['text-xs px-1.5 py-0.5 rounded-md truncate', event.color]"
              >
                {{ event.label }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar: Upcoming -->
      <div class="space-y-4">
        <div class="card p-5">
          <h3 class="font-semibold text-surface-900 dark:text-white mb-4 text-sm">Upcoming Today</h3>
          <div class="space-y-3">
            <div v-for="event in todayEvents" :key="event.id" class="flex items-start gap-3">
              <div :class="['w-2 h-2 rounded-full mt-2 shrink-0', event.dot]" />
              <div>
                <p class="text-sm font-medium text-surface-900 dark:text-white">{{ event.label }}</p>
                <p class="text-xs text-surface-400">{{ event.time }}</p>
              </div>
            </div>
            <div v-if="todayEvents.length === 0" class="text-center py-4 text-surface-400 text-xs">
              No events today
            </div>
          </div>
        </div>

        <div class="card p-5">
          <h3 class="font-semibold text-surface-900 dark:text-white mb-4 text-sm">Legend</h3>
          <div class="space-y-2">
            <div v-for="item in legend" :key="item.label" class="flex items-center gap-2">
              <div :class="['w-3 h-3 rounded-sm', item.color]" />
              <span class="text-xs text-surface-600 dark:text-surface-400">{{ item.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const { t } = useI18n()
const view = ref('Month')
const selectedDay = ref<number | null>(null)

const today = new Date()
const viewDate = ref(new Date(today.getFullYear(), today.getMonth(), 1))

const year = computed(() => viewDate.value.getFullYear())
const month = computed(() => viewDate.value.getMonth())

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December']
const monthName = computed(() => monthNames[month.value])
const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const daysInMonth = computed(() => new Date(year.value, month.value + 1, 0).getDate())
const startOffset = computed(() => new Date(year.value, month.value, 1).getDay())

function isToday(day: number) {
  return year.value === today.getFullYear() && month.value === today.getMonth() && day === today.getDate()
}

function prevMonth() {
  viewDate.value = new Date(year.value, month.value - 1, 1)
}

function nextMonth() {
  viewDate.value = new Date(year.value, month.value + 1, 1)
}

const calendarEvents = [
  { id: 1, day: 5, label: 'Pitch A', time: '5:00 PM', color: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400', dot: 'bg-green-500' },
  { id: 2, day: 7, label: 'Salon', time: '11:00 AM', color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-400', dot: 'bg-rose-500' },
  { id: 3, day: 10, label: 'Hotel', time: '3:00 PM', color: 'bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-400', dot: 'bg-primary-500' },
  { id: 4, day: 12, label: 'Spa', time: '2:00 PM', color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-400', dot: 'bg-violet-500' },
  { id: 5, day: today.getDate(), label: 'Pitch B', time: '7:00 PM', color: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400', dot: 'bg-green-500' },
  { id: 6, day: today.getDate(), label: 'Suite 101', time: '9:00 AM', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400', dot: 'bg-amber-500' },
]

function getEventsForDay(day: number) {
  return calendarEvents.filter(e => e.day === day)
}

const todayEvents = computed(() => calendarEvents.filter(e => e.day === today.getDate()))

const legend = [
  { label: 'Football', color: 'bg-green-500' },
  { label: 'Hotel', color: 'bg-primary-500' },
  { label: 'Salon / Spa', color: 'bg-rose-500' },
  { label: 'Other', color: 'bg-amber-500' },
]
</script>
