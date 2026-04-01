<script setup lang="ts">
import { CalendarDays, Clock3, Image as ImageIcon, MapPin, Star } from "lucide-vue-next";

const route = useRoute();
const { t } = useI18n();
const { services } = useTeralinkData();

const service = computed(() => services.find((item) => item.slug === route.params.slug));
const activeTab = ref("overview");
const selectedDate = ref("Apr 08");
const selectedSlot = ref("");
const modalOpen = ref(false);

const tabItems = computed(() => [
  { value: "overview", label: t("details.overview") },
  { value: "gallery", label: t("details.gallery") },
  { value: "availability", label: t("details.availability") }
]);

watch(
  service,
  (value) => {
    if (!value) {
      throw createError({ statusCode: 404, statusMessage: t("details.serviceNotFound") });
    }
  },
  { immediate: true }
);
</script>

<template>
  <div v-if="service" class="pb-16">
    <section class="relative overflow-hidden">
      <img :src="service.cover" :alt="service.name" class="h-[420px] w-full object-cover sm:h-[520px]" />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
      <div class="app-shell absolute inset-x-0 bottom-0 py-10 text-white">
        <BaseBadge tone="neutral">{{ t(`filters.${service.category.toLowerCase()}`) }}</BaseBadge>
        <h1 class="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{{ service.name }}</h1>
        <div class="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/80">
          <span class="inline-flex items-center gap-2"><MapPin class="h-4 w-4" />{{ service.location }}</span>
          <span class="inline-flex items-center gap-2"><Star class="h-4 w-4 fill-current" />{{ service.rating }}</span>
          <span>{{ service.price }}</span>
        </div>
      </div>
    </section>

    <section class="app-shell -mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div class="space-y-6">
        <BaseCard>
          <BaseTabs v-model="activeTab" :items="tabItems" />

          <div v-if="activeTab === 'overview'" class="mt-6 space-y-6">
            <div>
              <p class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{{ t("details.about") }}</p>
              <p class="mt-4 text-base leading-8 text-slate-600 dark:text-slate-200">{{ t(service.descriptionKey) }}</p>
            </div>
            <div class="grid gap-4 sm:grid-cols-3">
              <div v-for="feature in service.featureKeys" :key="feature" class="rounded-[24px] bg-surface-strong/70 p-4 text-sm font-medium text-slate-600 dark:text-slate-200">
                {{ t(feature) }}
              </div>
            </div>
          </div>

          <div v-else-if="activeTab === 'gallery'" class="mt-6 grid gap-4 sm:grid-cols-2">
            <div v-for="index in 4" :key="index" class="group overflow-hidden rounded-[28px]">
              <img :src="service.image" :alt="`${service.name} gallery ${index}`" class="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
          </div>

          <div v-else class="mt-6 grid gap-3 sm:grid-cols-5">
            <button
              v-for="slot in service.availability"
              :key="slot"
              class="rounded-[24px] border px-4 py-4 text-left text-sm font-semibold transition"
              :class="selectedSlot === slot ? 'border-primary-500 bg-primary-500 text-white shadow-glow' : 'border-border/60 bg-surface hover:border-primary-400/40'"
              @click="selectedSlot = slot"
            >
              {{ slot.startsWith("common.") ? t(slot) : slot }}
            </button>
          </div>
        </BaseCard>

        <BaseCard>
          <div class="mb-5 flex items-center gap-3">
            <ImageIcon class="h-5 w-5 text-primary-600 dark:text-primary-300" />
            <h2 class="text-xl font-semibold tracking-tight">{{ t("details.gallery") }}</h2>
          </div>
          <div class="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <img :src="service.cover" :alt="service.name" class="h-80 w-full rounded-[28px] object-cover" />
            <div class="grid gap-4">
              <img v-for="index in 2" :key="index" :src="service.image" :alt="service.name" class="h-[152px] w-full rounded-[28px] object-cover" />
            </div>
          </div>
        </BaseCard>
      </div>

      <div>
        <div class="sticky top-28">
          <BaseCard class="space-y-6">
            <div>
              <p class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{{ t("details.bookingPanel") }}</p>
              <p class="mt-2 text-3xl font-semibold tracking-tight">{{ service.price }}</p>
            </div>

            <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div class="rounded-[24px] border border-border/60 bg-surface-strong/60 p-4">
                <div class="flex items-center gap-2 text-sm font-semibold"><CalendarDays class="h-4 w-4 text-primary-600 dark:text-primary-300" />{{ t("details.chooseDate") }}</div>
                <div class="mt-4 grid grid-cols-2 gap-2">
                  <button
                    v-for="date in ['Apr 08', 'Apr 09', 'Apr 10', 'Apr 11']"
                    :key="date"
                    class="rounded-2xl px-3 py-3 text-sm font-semibold transition"
                    :class="selectedDate === date ? 'bg-primary-500 text-white' : 'bg-surface hover:bg-primary-500/10'"
                    @click="selectedDate = date"
                  >
                    {{ date }}
                  </button>
                </div>
              </div>
              <div class="rounded-[24px] border border-border/60 bg-surface-strong/60 p-4">
                <div class="flex items-center gap-2 text-sm font-semibold"><Clock3 class="h-4 w-4 text-primary-600 dark:text-primary-300" />{{ t("details.chooseSlot") }}</div>
                <div class="mt-4 flex flex-wrap gap-2">
                  <button
                    v-for="slot in service.availability"
                    :key="slot"
                    class="rounded-full px-4 py-2 text-sm font-semibold transition"
                    :class="selectedSlot === slot ? 'bg-primary-500 text-white' : 'bg-surface hover:bg-primary-500/10'"
                    @click="selectedSlot = slot"
                  >
                    {{ slot.startsWith("common.") ? t(slot) : slot }}
                  </button>
                </div>
              </div>
            </div>

            <BaseButton block size="lg" @click="modalOpen = true">
              {{ t("common.reserveNow") }}
            </BaseButton>
          </BaseCard>
        </div>
      </div>
    </section>

    <BaseModal :open="modalOpen" :title="t('common.reserveNow')" :close-label="t('common.close')" @close="modalOpen = false">
      <template #description>
        {{ service.name }} · {{ selectedDate }} · {{ (selectedSlot || service.availability[0]).startsWith('common.') ? t(selectedSlot || service.availability[0]) : (selectedSlot || service.availability[0]) }}
      </template>
      <div class="space-y-4">
        <BaseInput :placeholder="t('common.fullName')" />
        <BaseInput :placeholder="t('common.email')" />
        <BaseButton block>
          {{ t("common.reserveNow") }}
        </BaseButton>
      </div>
    </BaseModal>
  </div>
</template>
