<template>
  <div class="animate-fade-in">
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-surface-900 dark:text-white">{{ t('dashboard.reservations') }}</h1>
        <p class="text-sm text-surface-500 dark:text-surface-400 mt-0.5">Manage all your bookings</p>
      </div>
      <div class="flex gap-2">
        <UiButton variant="secondary" size="sm">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filter
        </UiButton>
        <UiButton variant="primary" size="sm">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          {{ t('dashboard.export') }}
        </UiButton>
      </div>
    </div>

    <!-- Filters -->
    <div class="card p-4 mb-6 flex flex-wrap items-center gap-3">
      <div class="relative flex-1 min-w-48">
        <div class="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input v-model="searchQuery" type="text" placeholder="Search bookings..." class="input pl-9" />
      </div>

      <select v-model="statusFilter" class="input !w-auto">
        <option value="all">All Status</option>
        <option value="confirmed">Confirmed</option>
        <option value="pending">Pending</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <select v-model="typeFilter" class="input !w-auto">
        <option value="all">All Types</option>
        <option value="football">Football</option>
        <option value="hotel">Hotel</option>
        <option value="salon">Salon</option>
      </select>
    </div>

    <!-- Stats Row -->
    <div class="grid grid-cols-3 sm:grid-cols-4 gap-4 mb-6">
      <div v-for="stat in quickStats" :key="stat.label" class="card p-4 text-center">
        <p :class="['text-2xl font-bold mb-0.5', stat.color]">{{ stat.value }}</p>
        <p class="text-xs text-surface-500 dark:text-surface-400">{{ stat.label }}</p>
      </div>
    </div>

    <!-- Table -->
    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-surface-100 dark:border-surface-700 bg-surface-50 dark:bg-surface-800/50">
              <th class="text-left text-xs font-semibold text-surface-500 dark:text-surface-400 px-6 py-3.5 uppercase tracking-wider">
                <input type="checkbox" class="rounded border-surface-300 text-primary-600 focus:ring-primary-500" />
              </th>
              <th v-for="col in columns" :key="col.key" class="text-left text-xs font-semibold text-surface-500 dark:text-surface-400 px-6 py-3.5 uppercase tracking-wider whitespace-nowrap cursor-pointer hover:text-surface-700 dark:hover:text-surface-300 transition-colors">
                {{ col.label }}
              </th>
              <th class="text-left text-xs font-semibold text-surface-500 dark:text-surface-400 px-6 py-3.5 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-50 dark:divide-surface-800">
            <tr
              v-for="booking in filteredBookings"
              :key="booking.id"
              class="hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors group"
            >
              <td class="px-6 py-4">
                <input type="checkbox" class="rounded border-surface-300 text-primary-600 focus:ring-primary-500" />
              </td>
              <td class="px-6 py-4">
                <span class="font-mono text-xs bg-surface-100 dark:bg-surface-700 px-2 py-1 rounded text-surface-600 dark:text-surface-400">{{ booking.id }}</span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2.5">
                  <div class="w-9 h-9 rounded-xl bg-surface-100 dark:bg-surface-700 flex items-center justify-center text-lg shrink-0">
                    {{ serviceEmoji(booking.serviceType) }}
                  </div>
                  <div>
                    <p class="text-sm font-medium text-surface-900 dark:text-white">{{ booking.serviceName }}</p>
                    <p class="text-xs text-surface-400 capitalize">{{ booking.serviceType }}</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <UiAvatar :name="booking.customerName" size="xs" />
                  <span class="text-sm text-surface-700 dark:text-surface-300">{{ booking.customerName }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-surface-600 dark:text-surface-400 whitespace-nowrap">{{ booking.date }}</td>
              <td class="px-6 py-4 text-sm text-surface-600 dark:text-surface-400 whitespace-nowrap">{{ booking.time }}</td>
              <td class="px-6 py-4">
                <UiBadge :status="booking.status" :dot="true" class="capitalize">{{ booking.status }}</UiBadge>
              </td>
              <td class="px-6 py-4 text-sm font-bold text-surface-900 dark:text-white">${{ booking.price }}</td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button class="btn-ghost btn-sm rounded-lg text-surface-500 hover:text-primary-600 dark:hover:text-primary-400">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button class="btn-ghost btn-sm rounded-lg text-surface-500 hover:text-primary-600 dark:hover:text-primary-400">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="flex items-center justify-between px-6 py-4 border-t border-surface-100 dark:border-surface-700">
        <p class="text-sm text-surface-500 dark:text-surface-400">
          Showing {{ filteredBookings.length }} of {{ bookings.length }} bookings
        </p>
        <div class="flex gap-1">
          <button class="btn-secondary btn-sm rounded-lg">Previous</button>
          <button class="btn-primary btn-sm rounded-lg">1</button>
          <button class="btn-secondary btn-sm rounded-lg">2</button>
          <button class="btn-secondary btn-sm rounded-lg">Next</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const { t } = useI18n()
const { bookings } = useBookings()

const searchQuery = ref('')
const statusFilter = ref('all')
const typeFilter = ref('all')

const filteredBookings = computed(() => {
  return bookings.value.filter(b => {
    if (statusFilter.value !== 'all' && b.status !== statusFilter.value) return false
    if (typeFilter.value !== 'all' && b.serviceType !== typeFilter.value) return false
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      return b.serviceName.toLowerCase().includes(q) || b.customerName.toLowerCase().includes(q) || b.id.toLowerCase().includes(q)
    }
    return true
  })
})

const quickStats = computed(() => [
  { label: 'Total', value: bookings.value.length, color: 'text-surface-900 dark:text-white' },
  { label: 'Confirmed', value: bookings.value.filter(b => b.status === 'confirmed').length, color: 'text-green-600 dark:text-green-400' },
  { label: 'Pending', value: bookings.value.filter(b => b.status === 'pending').length, color: 'text-amber-600 dark:text-amber-400' },
  { label: 'Cancelled', value: bookings.value.filter(b => b.status === 'cancelled').length, color: 'text-red-600 dark:text-red-400' },
])

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'service', label: 'Service' },
  { key: 'customer', label: 'Customer' },
  { key: 'date', label: 'Date' },
  { key: 'time', label: 'Time' },
  { key: 'status', label: 'Status' },
  { key: 'price', label: 'Amount' },
]

function serviceEmoji(type: string) {
  const map: Record<string, string> = { football: '⚽', hotel: '🏨', salon: '💇‍♂️' }
  return map[type] ?? '📌'
}
</script>
