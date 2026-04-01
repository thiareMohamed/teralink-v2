<template>
  <div>
    <HeroSection />
    <FeaturesSection />
    <HowItWorksSection />
    <UseCasesSection />
    <PricingSection />
    <TestimonialsSection />

    <!-- CTA Section -->
    <section class="py-24 bg-gradient-hero relative overflow-hidden">
      <div class="absolute inset-0 bg-dots opacity-30" />
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
      <div class="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to transform your
          <span class="bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent"> reservations?</span>
        </h2>
        <p class="text-lg text-surface-300 mb-10">Join thousands of businesses already using Teralink to grow.</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <UiButton variant="primary" size="xl" to="/auth/register" class="!rounded-2xl !shadow-glow">
            Get Started Free
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </UiButton>
          <UiButton variant="outline" size="xl" to="/explore" class="!rounded-2xl !border-white/30 !text-white">
            Explore Services
          </UiButton>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })
</script>
