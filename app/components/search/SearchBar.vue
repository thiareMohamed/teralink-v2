<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import { serviceTypes as serviceTypeList } from '~/data/mock'

type FilterOption = { value: string; label: string }

const query = defineModel<string>('query', { default: '' })
const selectedType = defineModel<string>('selectedType', { default: 'all' })
const selectedLocation = defineModel<string>('selectedLocation', { default: 'all' })

defineProps<{
  serviceTypes: Array<(typeof serviceTypeList)[number]>
  locations: FilterOption[]
}>()

const emit = defineEmits<{
  (e: 'search'): void
}>()
</script>

<template>
  <div class="glass rounded-3xl border p-4 shadow-soft">
    <div class="grid gap-3 md:grid-cols-[1.3fr_0.9fr_0.9fr_auto]">
      <label class="flex items-center gap-2 rounded-2xl border border-slate-200/70 bg-white/90 px-4 py-3 dark:border-slate-700 dark:bg-slate-900">
        <Search class="h-4 w-4 text-slate-400" />
        <input
          v-model="query"
          type="text"
          class="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-200"
          :placeholder="$t('common.searchPlaceholder')"
        >
      </label>
      <BaseDropdown
        v-model="selectedType"
        :label="$t('searchPage.serviceType')"
        :options="serviceTypes"
      />
      <BaseDropdown
        v-model="selectedLocation"
        :label="$t('searchPage.location')"
        :options="locations"
      />
      <BaseButton class="h-full min-h-[52px] self-end" @click="emit('search')">
        {{ $t('common.search') }}
      </BaseButton>
    </div>
  </div>
</template>
