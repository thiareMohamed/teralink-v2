<script setup lang="ts">
import type { Locale } from '~/types/teralink'
import { useI18n } from '~/composables/useI18n'

const { locale, setLocale, t } = useI18n()

const options = [
  { label: 'EN', value: 'en' },
  { label: 'FR', value: 'fr' }
]

const model = computed({
  get: () => locale.value,
  set: (value: string) => setLocale(value as Locale)
})
</script>

<template>
  <TlDropdown v-model="model" :options="options" />
</template>
