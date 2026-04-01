<template>
  <div class="select-none">
    <!-- Month Navigator -->
    <div class="flex items-center justify-between mb-5">
      <button class="btn-ghost btn-sm rounded-lg" @click="prevMonth">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <h3 class="font-semibold text-surface-900 dark:text-white text-sm">
        {{ monthName }} {{ year }}
      </h3>
      <button class="btn-ghost btn-sm rounded-lg" @click="nextMonth">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>

    <!-- Day Labels -->
    <div class="grid grid-cols-7 mb-2">
      <div v-for="day in dayLabels" :key="day" class="text-center text-xs font-medium text-surface-400 py-1">
        {{ day }}
      </div>
    </div>

    <!-- Days Grid -->
    <div class="grid grid-cols-7 gap-1">
      <!-- Empty cells for offset -->
      <div v-for="n in startOffset" :key="`e-${n}`" />

      <button
        v-for="day in daysInMonth"
        :key="day"
        :disabled="isPast(day) || !isAvailable(day)"
        :class="[
          'relative h-9 w-full rounded-xl text-sm font-medium transition-all duration-150',
          isSelected(day)
            ? 'bg-primary-500 text-white shadow-glow'
            : isToday(day)
              ? 'bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 font-bold'
              : isPast(day) || !isAvailable(day)
                ? 'text-surface-300 dark:text-surface-600 cursor-not-allowed'
                : 'text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-700 hover:text-primary-600 dark:hover:text-primary-400',
        ]"
        @click="selectDay(day)"
      >
        {{ day }}
        <span v-if="isAvailable(day) && !isPast(day) && !isSelected(day)"
          class="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-green-400" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue?: string
  unavailableDays?: number[]
}

const props = withDefaults(defineProps<Props>(), {
  unavailableDays: () => [6, 13, 20, 27],
})

const emit = defineEmits(['update:modelValue'])

const today = new Date()
const viewDate = ref(new Date(today.getFullYear(), today.getMonth(), 1))

const year = computed(() => viewDate.value.getFullYear())
const month = computed(() => viewDate.value.getMonth())

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December']
const monthName = computed(() => monthNames[month.value])
const dayLabels = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const daysInMonth = computed(() => new Date(year.value, month.value + 1, 0).getDate())
const startOffset = computed(() => new Date(year.value, month.value, 1).getDay())

function prevMonth() {
  viewDate.value = new Date(year.value, month.value - 1, 1)
}

function nextMonth() {
  viewDate.value = new Date(year.value, month.value + 1, 1)
}

function isPast(day: number) {
  const d = new Date(year.value, month.value, day)
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  return d < t
}

function isAvailable(day: number) {
  return !props.unavailableDays.includes(day)
}

function isToday(day: number) {
  return year.value === today.getFullYear() && month.value === today.getMonth() && day === today.getDate()
}

function isSelected(day: number) {
  if (!props.modelValue) return false
  const [sy, sm, sd] = props.modelValue.split('-').map(Number)
  return sy === year.value && sm - 1 === month.value && sd === day
}

function selectDay(day: number) {
  if (isPast(day) || !isAvailable(day)) return
  const pad = (n: number) => String(n).padStart(2, '0')
  emit('update:modelValue', `${year.value}-${pad(month.value + 1)}-${pad(day)}`)
}
</script>
