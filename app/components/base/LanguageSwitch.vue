<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()

const options = computed(() =>
  locales.value.map((item) => ({
    label: item.name,
    value: item.code
  }))
)

const model = computed({
  get: () => locale.value,
  set: (value: string) => setLocale(value)
})
</script>

<template>
  <BaseDropdown v-model="model" :options="options" />
</template>
