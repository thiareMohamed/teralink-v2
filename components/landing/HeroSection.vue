<script setup lang="ts">
import { ArrowRight, CalendarDays, ShieldCheck, Sparkles } from "lucide-vue-next";

const { t } = useI18n();
const localePath = useAppLocalePath();
const { stats } = useTeralinkData();
</script>

<template>
  <section class="app-shell relative overflow-hidden py-10 sm:py-16 lg:py-20">
    <div class="absolute inset-x-0 top-10 -z-10 mx-auto h-72 max-w-5xl rounded-full bg-primary-500/10 blur-3xl dark:bg-primary-500/20" />
    <div class="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <span class="section-label">
          <Sparkles class="h-3.5 w-3.5" />
          {{ t("hero.eyebrow") }}
        </span>
        <h1 class="headline mt-6 max-w-3xl">{{ t("hero.title") }}</h1>
        <p class="subheadline mt-6 max-w-2xl">{{ t("hero.subtitle") }}</p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <BaseButton :to="localePath('/dashboard')" size="lg">
            {{ t("hero.primaryCta") }}
            <ArrowRight class="h-4 w-4" />
          </BaseButton>
          <BaseButton :to="localePath('/services')" variant="secondary" size="lg">
            {{ t("hero.secondaryCta") }}
          </BaseButton>
        </div>

        <div class="mt-10 grid gap-4 sm:grid-cols-3">
          <BaseCard v-for="item in stats" :key="item.labelKey" :hoverable="true">
            <p class="text-2xl font-semibold tracking-tight">{{ item.value }}</p>
            <p class="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-300">{{ t(item.labelKey) }}</p>
          </BaseCard>
        </div>
      </div>

      <div class="relative">
        <div class="absolute -left-8 top-10 hidden h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl lg:block" />
        <div class="relative overflow-hidden rounded-[36px] border border-white/60 bg-dark-hero p-4 shadow-soft dark:border-white/10">
          <div class="grid-overlay absolute inset-0 opacity-40" />
          <div class="relative space-y-4 rounded-[28px] border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
            <div class="flex items-center justify-between rounded-[24px] border border-white/10 bg-white/10 p-4 text-white">
              <div>
                <p class="text-sm text-white/70">{{ t("hero.pulseLabel") }}</p>
                <p class="mt-1 text-2xl font-semibold tracking-tight">{{ t("hero.pulseValue") }}</p>
              </div>
              <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <CalendarDays class="h-6 w-6" />
              </div>
            </div>
            <div class="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
              <div class="rounded-[28px] border border-white/10 bg-white/10 p-5 text-white">
                <div class="mb-4 flex items-center gap-2 text-sm text-white/70">
                  <ShieldCheck class="h-4 w-4" />
                  {{ t("hero.trusted") }}
                </div>
                <img
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
                  :alt="t('hero.previewAlt')"
                  class="h-72 w-full rounded-[24px] object-cover"
                />
              </div>
              <div class="space-y-4">
                <div class="animate-float rounded-[28px] border border-white/10 bg-white/10 p-5 text-white">
                  <p class="text-sm text-white/70">{{ t("hero.occupancyLabel") }}</p>
                  <p class="mt-2 text-3xl font-semibold">+18%</p>
                  <p class="mt-3 text-sm leading-6 text-white/70">{{ t("hero.occupancyCopy") }}</p>
                </div>
                <div class="rounded-[28px] border border-white/10 bg-white/10 p-5 text-white">
                  <p class="text-sm text-white/70">{{ t("hero.automationLabel") }}</p>
                  <div class="mt-3 space-y-3">
                    <div class="h-3 rounded-full bg-white/15">
                      <div class="h-3 w-4/5 rounded-full bg-gradient-to-r from-cyan-400 to-primary-400" />
                    </div>
                    <div class="h-3 rounded-full bg-white/15">
                      <div class="h-3 w-3/5 rounded-full bg-gradient-to-r from-primary-400 to-purple-400" />
                    </div>
                    <div class="h-3 rounded-full bg-white/15">
                      <div class="h-3 w-2/3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
