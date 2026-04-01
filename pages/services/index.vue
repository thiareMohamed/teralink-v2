<script setup lang="ts">
import { MapPin, Search } from "lucide-vue-next";

const { t } = useI18n();
const { services, serviceFilters } = useTeralinkData();
const serviceType = ref(serviceFilters[0]?.value ?? "");
const location = ref("");
const loading = ref(false);
let loadingTimer: ReturnType<typeof setTimeout> | undefined;

const filterOptions = computed(() =>
  serviceFilters.map((filter) => ({ value: filter.value, label: t(filter.labelKey) }))
);

const filteredServices = computed(() =>
  services.filter((service) => {
    const matchesType = serviceType.value ? service.category === serviceType.value : true;
    const matchesLocation = location.value
      ? service.location.toLowerCase().includes(location.value.toLowerCase())
      : true;
    return matchesType && matchesLocation;
  })
);

watch([serviceType, location], () => {
  loading.value = true;
  if (loadingTimer) {
    clearTimeout(loadingTimer);
  }
  loadingTimer = setTimeout(() => {
    loading.value = false;
  }, 250);
});

onBeforeUnmount(() => {
  if (loadingTimer) {
    clearTimeout(loadingTimer);
  }
});
</script>

<template>
  <div class="app-shell py-10 sm:py-14">
    <section class="relative overflow-hidden rounded-[36px] border border-border/60 bg-hero-gradient p-6 shadow-soft dark:bg-dark-hero sm:p-8 lg:p-10">
      <div class="max-w-3xl">
        <span class="section-label">{{ t("searchPage.label") }}</span>
        <h1 class="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">{{ t("searchPage.title") }}</h1>
        <p class="subheadline mt-4">{{ t("searchPage.copy") }}</p>
      </div>

      <div class="mt-8 grid gap-4 rounded-[30px] border border-white/50 bg-white/70 p-4 shadow-panel backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/30 lg:grid-cols-[1.2fr_0.9fr_0.9fr_auto] lg:items-center">
        <div class="relative">
          <Search class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <BaseInput v-model="location" :placeholder="t('searchPage.location')" class="pl-10" />
        </div>
        <BaseDropdown v-model="serviceType" :options="filterOptions" />
        <div class="rounded-2xl border border-border/60 bg-surface px-4 py-3 text-sm text-slate-500 dark:text-slate-300">
          {{ t("searchPage.showing") }}: {{ filteredServices.length }}
        </div>
        <BaseButton>
          <MapPin class="h-4 w-4" />
          {{ t("common.search") }}
        </BaseButton>
      </div>
    </section>

    <section class="mt-10">
      <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
        <BaseTabs
          :model-value="serviceType"
          :items="filterOptions"
          @update:model-value="serviceType = $event"
        />
      </div>

      <div v-if="loading" class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <LoadingSkeleton v-for="index in 3" :key="index" />
      </div>
      <div v-else class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <ServiceCard v-for="service in filteredServices" :key="service.id" :service="service" />
      </div>
    </section>
  </div>
</template>
