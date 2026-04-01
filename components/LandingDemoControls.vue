<script setup lang="ts">
const showModal = ref(false)
const tab = ref('a')
</script>

<template>
  <UiButton variant="ghost" size="sm" @click="showModal = true">
    {{ $t('landing.previewModal') }}
  </UiButton>
  <UiModal v-model="showModal" :title="$t('landing.modalTitle')">
    <p class="text-sm text-slate-600 dark:text-slate-400">
      {{ $t('hero.subtitle') }}
    </p>
    <template #footer>
      <UiButton variant="secondary" size="sm" @click="showModal = false">
        {{ $t('common.close') }}
      </UiButton>
    </template>
  </UiModal>
  <UiDropdown>
    <template #trigger="{ open }">
      <UiButton variant="secondary" size="sm">
        {{ $t('landing.dropdownTrigger') }}
        <svg
          class="w-4 h-4 transition-transform"
          :class="open && 'rotate-180'"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </UiButton>
    </template>
    <template #default="{ close }">
      <button
        type="button"
        class="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800/80"
        @click="close"
      >
        {{ $t('nav.search') }}
      </button>
      <button
        type="button"
        class="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800/80"
        @click="close"
      >
        {{ $t('nav.dashboard') }}
      </button>
    </template>
  </UiDropdown>
  <UiTabs
    v-model="tab"
    class="w-full max-w-md"
    :tabs="[
      { id: 'a', label: $t('landing.tabFlow') },
      { id: 'b', label: $t('landing.tabBilling') },
    ]"
  >
    <template #default="{ active }">
      <p v-if="active === 'a'" class="text-sm text-slate-600 dark:text-slate-400">
        {{ $t('features.items.realtime.desc') }}
      </p>
      <p v-else class="text-sm text-slate-600 dark:text-slate-400">
        {{ $t('features.items.payments.desc') }}
      </p>
    </template>
  </UiTabs>
</template>
