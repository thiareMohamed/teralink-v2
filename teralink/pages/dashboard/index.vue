<template>
  <div class="animate-fade-in">
    <!-- Page Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-surface-900 dark:text-white">{{ t('dashboard.overview') }}</h1>
        <p class="text-sm text-surface-500 dark:text-surface-400 mt-0.5">Welcome back, Demo User 👋</p>
      </div>
      <div class="flex items-center gap-2">
        <UiButton variant="secondary" size="sm">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          {{ t('dashboard.export') }}
        </UiButton>
        <UiButton variant="primary" size="sm" to="/dashboard/services">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          {{ t('dashboard.add_service') }}
        </UiButton>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div v-for="stat in statsCards" :key="stat.label" class="card p-5 hover:shadow-card-hover transition-all duration-300">
        <div class="flex items-start justify-between mb-3">
          <div :class="['w-10 h-10 rounded-xl flex items-center justify-center', stat.iconBg]">
            <span v-html="stat.icon" :class="['w-5 h-5', stat.iconColor]" />
          </div>
          <span :class="['text-xs font-medium px-2 py-0.5 rounded-full', stat.change > 0 ? 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-950' : 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-950']">
            {{ stat.change > 0 ? '+' : '' }}{{ stat.change }}%
          </span>
        </div>
        <p class="text-2xl font-bold text-surface-900 dark:text-white">{{ stat.value }}</p>
        <p class="text-xs text-surface-500 dark:text-surface-400 mt-0.5">{{ stat.label }}</p>
        <p class="text-xs text-surface-400 mt-1">{{ t('dashboard.this_month') }}</p>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Revenue Chart -->
      <div class="lg:col-span-2 card p-6">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h3 class="font-semibold text-surface-900 dark:text-white">Revenue Overview</h3>
            <p class="text-xs text-surface-400 mt-0.5">Last 7 months</p>
          </div>
          <div class="flex gap-1 bg-surface-100 dark:bg-surface-700 rounded-lg p-1">
            <button
              v-for="period in ['Weekly', 'Monthly', 'Yearly']"
              :key="period"
              :class="['px-3 py-1.5 text-xs font-medium rounded-md transition-all', activePeriod === period ? 'bg-white dark:bg-surface-600 text-surface-900 dark:text-white shadow-soft' : 'text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200']"
              @click="activePeriod = period"
            >
              {{ period }}
            </button>
          </div>
        </div>

        <!-- Simple Bar Chart -->
        <div class="flex items-end gap-3 h-40">
          <div v-for="(bar, i) in chartData" :key="i" class="flex-1 flex flex-col items-center gap-1.5">
            <div
              :class="['w-full rounded-t-lg transition-all duration-500', i === chartData.length - 1 ? 'bg-gradient-primary' : 'bg-primary-100 dark:bg-primary-900/50']"
              :style="`height: ${(bar.value / maxChartValue) * 100}%`"
            />
            <span class="text-xs text-surface-400">{{ bar.month }}</span>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="card p-6">
        <h3 class="font-semibold text-surface-900 dark:text-white mb-4">{{ t('dashboard.quick_actions') }}</h3>
        <div class="space-y-2">
          <button
            v-for="action in quickActions"
            :key="action.label"
            class="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-700 transition-colors group text-left"
          >
            <div :class="['w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110', action.iconBg]">
              <span v-html="action.icon" :class="['w-4 h-4', action.iconColor]" />
            </div>
            <div>
              <p class="text-sm font-medium text-surface-700 dark:text-surface-300">{{ action.label }}</p>
              <p class="text-xs text-surface-400">{{ action.desc }}</p>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Recent Bookings -->
    <div class="card mt-6 overflow-hidden">
      <div class="p-6 flex items-center justify-between border-b border-surface-100 dark:border-surface-700">
        <h3 class="font-semibold text-surface-900 dark:text-white">{{ t('dashboard.recent_bookings') }}</h3>
        <NuxtLink to="/dashboard/reservations" class="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium">
          View all →
        </NuxtLink>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-surface-100 dark:border-surface-700">
              <th v-for="col in tableColumns" :key="col" class="text-left text-xs font-semibold text-surface-500 dark:text-surface-400 px-6 py-3 uppercase tracking-wider">
                {{ col }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-50 dark:divide-surface-800">
            <tr
              v-for="booking in recentBookings"
              :key="booking.id"
              class="hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors"
            >
              <td class="px-6 py-4">
                <span class="font-mono text-xs text-surface-500 dark:text-surface-400">{{ booking.id }}</span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-lg bg-surface-100 dark:bg-surface-700 flex items-center justify-center text-sm">
                    {{ serviceEmoji(booking.serviceType) }}
                  </div>
                  <span class="text-sm font-medium text-surface-900 dark:text-white truncate max-w-[160px]">{{ booking.serviceName }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-surface-600 dark:text-surface-400">{{ booking.customerName }}</td>
              <td class="px-6 py-4 text-sm text-surface-600 dark:text-surface-400">{{ booking.date }}</td>
              <td class="px-6 py-4">
                <UiBadge :status="booking.status" :dot="true">
                  {{ booking.status }}
                </UiBadge>
              </td>
              <td class="px-6 py-4 text-sm font-semibold text-surface-900 dark:text-white">${{ booking.price }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const { t } = useI18n()
const { bookings } = useBookings()

const activePeriod = ref('Monthly')

const statsCards = computed(() => [
  {
    label: t('dashboard.total_bookings'),
    value: '2,841',
    change: 12,
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>',
    iconBg: 'bg-primary-100 dark:bg-primary-900/50',
    iconColor: 'text-primary-600 dark:text-primary-400',
  },
  {
    label: t('dashboard.revenue'),
    value: '$18,240',
    change: 8,
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>',
    iconBg: 'bg-green-100 dark:bg-green-900/50',
    iconColor: 'text-green-600 dark:text-green-400',
  },
  {
    label: t('dashboard.active_services'),
    value: '6',
    change: 2,
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>',
    iconBg: 'bg-violet-100 dark:bg-violet-900/50',
    iconColor: 'text-violet-600 dark:text-violet-400',
  },
  {
    label: t('dashboard.rating'),
    value: '4.9',
    change: 3,
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>',
    iconBg: 'bg-amber-100 dark:bg-amber-900/50',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
])

const chartData = [
  { month: 'Oct', value: 8200 },
  { month: 'Nov', value: 11000 },
  { month: 'Dec', value: 9800 },
  { month: 'Jan', value: 13500 },
  { month: 'Feb', value: 12800 },
  { month: 'Mar', value: 15600 },
  { month: 'Apr', value: 18240 },
]

const maxChartValue = computed(() => Math.max(...chartData.map(d => d.value)))

const quickActions = [
  {
    label: t('dashboard.add_service'),
    desc: 'List a new service',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>',
    iconBg: 'bg-primary-100 dark:bg-primary-900/50',
    iconColor: 'text-primary-600 dark:text-primary-400',
  },
  {
    label: t('dashboard.view_calendar'),
    desc: 'Check your schedule',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>',
    iconBg: 'bg-violet-100 dark:bg-violet-900/50',
    iconColor: 'text-violet-600 dark:text-violet-400',
  },
  {
    label: t('dashboard.export'),
    desc: 'Download reports',
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>',
    iconBg: 'bg-green-100 dark:bg-green-900/50',
    iconColor: 'text-green-600 dark:text-green-400',
  },
]

const tableColumns = ['ID', 'Service', 'Customer', 'Date', 'Status', 'Amount']
const recentBookings = computed(() => bookings.value.slice(0, 5))

function serviceEmoji(type: string) {
  const map: Record<string, string> = { football: '⚽', hotel: '🏨', salon: '💇‍♂️' }
  return map[type] ?? '📌'
}
</script>
