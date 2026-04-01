<script setup lang="ts">
import { CalendarRange, ChartColumnBig, LayoutDashboard, Settings2 } from "lucide-vue-next";

const { t } = useI18n();
const items = computed(() => [
  { icon: LayoutDashboard, label: t("dashboard.overview") },
  { icon: ChartColumnBig, label: t("dashboard.reservations") },
  { icon: Settings2, label: t("dashboard.services") },
  { icon: CalendarRange, label: t("dashboard.calendar") }
]);
</script>

<template>
  <aside class="glass-panel h-full rounded-[32px] p-4 lg:p-5">
    <div class="mb-6 flex items-center gap-3 rounded-[24px] bg-surface-strong/70 p-4">
      <div class="h-11 w-11 rounded-2xl bg-button-gradient" />
      <div>
        <p class="font-semibold tracking-tight">Teralink</p>
        <p class="text-sm text-slate-500 dark:text-slate-300">{{ t("dashboard.opsSuite") }}</p>
      </div>
    </div>
    <div class="space-y-2">
      <button
        v-for="item in items"
        :key="item.label"
        class="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold text-slate-600 transition hover:bg-surface-strong dark:text-slate-300"
        :class="item.label === t('dashboard.overview') ? 'bg-primary-500 text-white hover:bg-primary-500' : ''"
      >
        <component :is="item.icon" class="h-4 w-4" />
        {{ item.label }}
      </button>
    </div>
  </aside>
</template>
