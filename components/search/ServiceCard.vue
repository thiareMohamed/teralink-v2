<script setup lang="ts">
import { MapPin, Star } from "lucide-vue-next";
import type { ServiceItem } from "~/data/teralink";

const props = defineProps<{
  service: ServiceItem;
}>();

const { t } = useI18n();
const localePath = useAppLocalePath();
</script>

<template>
  <BaseCard :padded="false" :hoverable="true" class="group overflow-hidden">
    <div class="relative overflow-hidden rounded-[28px]">
      <img :src="props.service.image" :alt="props.service.name" class="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-slate-950/5 to-transparent" />
      <div class="absolute left-5 top-5">
        <BaseBadge tone="neutral">{{ t(`filters.${props.service.category.toLowerCase()}`) }}</BaseBadge>
      </div>
    </div>
    <div class="p-6">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h3 class="text-xl font-semibold tracking-tight">{{ props.service.name }}</h3>
          <div class="mt-3 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
            <MapPin class="h-4 w-4" />
            {{ props.service.location }}
          </div>
        </div>
        <div class="rounded-2xl bg-amber-500/10 px-3 py-2 text-sm font-semibold text-amber-700 dark:text-amber-300">
          <div class="flex items-center gap-1">
            <Star class="h-4 w-4 fill-current" />
            {{ props.service.rating }}
          </div>
        </div>
      </div>
      <p class="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-300">{{ t(props.service.descriptionKey) }}</p>
      <div class="mt-5 flex items-center justify-between gap-4">
        <div>
          <p class="text-xs uppercase tracking-[0.2em] text-slate-400">{{ t("common.startingFrom") }}</p>
          <p class="mt-1 text-lg font-semibold tracking-tight">{{ props.service.price }}</p>
        </div>
        <BaseButton :to="localePath(`/services/${props.service.slug}`)" variant="secondary">
          {{ t("common.viewDetails") }}
        </BaseButton>
      </div>
    </div>
  </BaseCard>
</template>
