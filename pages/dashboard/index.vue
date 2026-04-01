<script setup lang="ts">
import { Bell, Search } from "lucide-vue-next";

const { t } = useI18n();
const { calendarEvents, dashboardMetrics, reservations, services } = useTeralinkData();
</script>

<template>
  <div class="app-shell py-8 sm:py-10">
    <div class="grid gap-6 lg:grid-cols-[280px_1fr]">
      <SidebarNav />

      <div class="space-y-6">
        <div class="glass-panel rounded-[32px] p-5 sm:p-6">
          <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p class="section-label">{{ t("dashboard.overview") }}</p>
              <h1 class="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{{ t("dashboard.title") }}</h1>
              <p class="mt-3 max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-300">{{ t("dashboard.copy") }}</p>
            </div>
            <div class="flex flex-col gap-3 sm:flex-row">
              <div class="relative min-w-[240px]">
                <Search class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <BaseInput :placeholder="t('dashboard.searchPlaceholder')" class="pl-10" />
              </div>
              <button class="flex h-12 w-12 items-center justify-center rounded-full border border-border/60 bg-surface/80">
                <Bell class="h-4 w-4" />
              </button>
              <div class="flex items-center gap-3 rounded-full border border-border/60 bg-surface/80 px-4 py-2.5 shadow-panel">
                <BaseAvatar src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80" alt="Profile" />
                <div>
                  <p class="text-sm font-semibold">Nadia</p>
                  <p class="text-xs text-slate-500 dark:text-slate-300">{{ t("dashboard.profileRole") }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <BaseCard v-for="metric in dashboardMetrics" :key="metric.labelKey" :hoverable="true">
            <p class="text-sm text-slate-500 dark:text-slate-300">{{ t(metric.labelKey) }}</p>
            <p class="mt-4 text-3xl font-semibold tracking-tight">{{ metric.value }}</p>
            <BaseBadge class="mt-4" :tone="metric.tone === 'warning' ? 'pending' : metric.tone === 'success' ? 'confirmed' : 'neutral'">
              {{ metric.trendKey ? t(metric.trendKey) : metric.trend }}
            </BaseBadge>
          </BaseCard>
        </div>

        <div class="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
          <BaseCard>
            <div class="mb-6 flex items-center justify-between gap-4">
              <h2 class="text-xl font-semibold tracking-tight">{{ t("dashboard.reservations") }}</h2>
              <BaseButton variant="secondary" size="sm">{{ t("common.export") }}</BaseButton>
            </div>
            <div class="overflow-x-auto">
              <table class="min-w-full text-left text-sm">
                <thead class="text-slate-400">
                  <tr>
                    <th class="pb-4 font-medium">{{ t("dashboard.table.id") }}</th>
                    <th class="pb-4 font-medium">{{ t("dashboard.table.guest") }}</th>
                    <th class="pb-4 font-medium">{{ t("dashboard.table.service") }}</th>
                    <th class="pb-4 font-medium">{{ t("dashboard.table.date") }}</th>
                    <th class="pb-4 font-medium">{{ t("dashboard.table.status") }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in reservations" :key="item.id" class="border-t border-border/60">
                    <td class="py-4 font-semibold">{{ item.id }}</td>
                    <td class="py-4 text-slate-600 dark:text-slate-200">{{ item.guest }}</td>
                    <td class="py-4 text-slate-600 dark:text-slate-200">{{ item.service }}</td>
                    <td class="py-4 text-slate-600 dark:text-slate-200">{{ item.date }} · {{ item.time }}</td>
                    <td class="py-4">
                      <BaseBadge :tone="item.status">{{ t(`dashboard.tableStatus.${item.status}`) }}</BaseBadge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </BaseCard>

          <BaseCard>
            <div class="mb-6 flex items-center justify-between gap-4">
              <h2 class="text-xl font-semibold tracking-tight">{{ t("dashboard.calendar") }}</h2>
              <BaseBadge tone="neutral">{{ t("dashboard.thisWeek") }}</BaseBadge>
            </div>
            <div class="space-y-4">
              <div v-for="event in calendarEvents" :key="event.dayKey" class="grid grid-cols-[48px_1fr_48px] items-center gap-4">
                <span class="text-sm font-semibold text-slate-500 dark:text-slate-300">{{ t(event.dayKey) }}</span>
                <div class="h-3 rounded-full bg-surface-strong">
                  <div class="h-3 rounded-full bg-button-gradient" :style="{ width: `${event.count * 4}%` }" />
                </div>
                <span class="text-right text-sm font-semibold">{{ event.count }}</span>
              </div>
            </div>
            <div class="mt-8 rounded-[28px] bg-surface-strong/60 p-5">
              <p class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{{ t("dashboard.services") }}</p>
              <div class="mt-4 space-y-4">
                <div v-for="service in services" :key="service.id" class="flex items-center gap-3 rounded-[22px] bg-surface p-3">
                  <img :src="service.image" :alt="service.name" class="h-14 w-14 rounded-2xl object-cover" />
                  <div class="flex-1">
                    <p class="font-semibold tracking-tight">{{ service.name }}</p>
                    <p class="text-sm text-slate-500 dark:text-slate-300">{{ service.location }}</p>
                  </div>
                  <BaseBadge tone="neutral">{{ t("common.live") }}</BaseBadge>
                </div>
              </div>
            </div>
          </BaseCard>
        </div>
      </div>
    </div>
  </div>
</template>
