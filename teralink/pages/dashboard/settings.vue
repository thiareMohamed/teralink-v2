<template>
  <div class="animate-fade-in max-w-3xl">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-surface-900 dark:text-white">{{ t('nav.settings') }}</h1>
      <p class="text-sm text-surface-500 dark:text-surface-400 mt-0.5">Manage your account and preferences</p>
    </div>

    <UiTabs :tabs="settingsTabs" variant="pills">
      <template #default="{ active }">
        <!-- Profile Tab -->
        <div v-if="active === 'profile'" class="space-y-6 animate-fade-in">
          <div class="card p-6">
            <h3 class="font-semibold text-surface-900 dark:text-white mb-5">Profile Information</h3>
            <div class="flex items-center gap-4 mb-6">
              <UiAvatar name="Demo User" size="xl" />
              <div>
                <UiButton variant="secondary" size="sm">Change Avatar</UiButton>
                <p class="text-xs text-surface-400 mt-1">JPG, PNG up to 2MB</p>
              </div>
            </div>
            <div class="grid sm:grid-cols-2 gap-4">
              <UiInput label="First Name" placeholder="John" model-value="Demo" />
              <UiInput label="Last Name" placeholder="Doe" model-value="User" />
              <UiInput label="Email" type="email" placeholder="john@example.com" model-value="demo@teralink.io" />
              <UiInput label="Phone" placeholder="+1 234 567 8900" />
            </div>
            <div class="mt-4">
              <UiButton variant="primary" size="md">{{ t('common.save') }} Changes</UiButton>
            </div>
          </div>
        </div>

        <!-- Notifications Tab -->
        <div v-else-if="active === 'notifications'" class="space-y-4 animate-fade-in">
          <div class="card p-6">
            <h3 class="font-semibold text-surface-900 dark:text-white mb-5">Notification Preferences</h3>
            <div class="space-y-4">
              <div v-for="notif in notifications" :key="notif.key" class="flex items-center justify-between py-3 border-b border-surface-100 dark:border-surface-700 last:border-0">
                <div>
                  <p class="text-sm font-medium text-surface-900 dark:text-white">{{ notif.label }}</p>
                  <p class="text-xs text-surface-400 mt-0.5">{{ notif.desc }}</p>
                </div>
                <button
                  :class="['relative w-11 h-6 rounded-full transition-colors duration-200', notif.enabled ? 'bg-primary-500' : 'bg-surface-200 dark:bg-surface-700']"
                  @click="notif.enabled = !notif.enabled"
                >
                  <span :class="['absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-soft transition-transform duration-200', notif.enabled ? 'translate-x-5' : 'translate-x-0']" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Appearance Tab -->
        <div v-else-if="active === 'appearance'" class="space-y-4 animate-fade-in">
          <div class="card p-6">
            <h3 class="font-semibold text-surface-900 dark:text-white mb-5">Appearance</h3>

            <!-- Theme -->
            <div class="mb-6">
              <p class="label">Color Theme</p>
              <div class="grid grid-cols-3 gap-3">
                <button
                  v-for="theme in themes"
                  :key="theme.value"
                  :class="['p-4 rounded-xl border-2 transition-all', colorMode.value === theme.value ? 'border-primary-500' : 'border-surface-200 dark:border-surface-700 hover:border-primary-300 dark:hover:border-primary-700']"
                  @click="colorMode.preference = theme.value"
                >
                  <div :class="['w-full h-8 rounded-lg mb-2', theme.preview]" />
                  <p class="text-xs font-medium text-surface-700 dark:text-surface-300">{{ theme.label }}</p>
                </button>
              </div>
            </div>

            <!-- Language -->
            <div>
              <p class="label">Language</p>
              <div class="flex gap-2">
                <button
                  v-for="lang in locales"
                  :key="lang.code"
                  :class="['px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all', locale === lang.code ? 'border-primary-500 bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400' : 'border-surface-200 dark:border-surface-700 text-surface-700 dark:text-surface-300']"
                  @click="setLocale(lang.code)"
                >
                  {{ lang.name }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </template>
    </UiTabs>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const { t, locale, locales, setLocale } = useI18n()
const colorMode = useColorMode()

const settingsTabs = [
  { label: 'Profile', value: 'profile' },
  { label: 'Notifications', value: 'notifications' },
  { label: 'Appearance', value: 'appearance' },
]

const notifications = reactive([
  { key: 'email_booking', label: 'Booking Confirmation', desc: 'Receive an email when a booking is confirmed', enabled: true },
  { key: 'email_reminder', label: 'Booking Reminders', desc: 'Get reminded 24 hours before each booking', enabled: true },
  { key: 'sms_reminder', label: 'SMS Reminders', desc: 'Receive SMS reminders for upcoming bookings', enabled: false },
  { key: 'marketing', label: 'Marketing Emails', desc: 'Product updates, tips and new features', enabled: false },
])

const themes = [
  { label: 'Light', value: 'light', preview: 'bg-white border border-surface-200' },
  { label: 'Dark', value: 'dark', preview: 'bg-surface-900' },
  { label: 'System', value: 'system', preview: 'bg-gradient-to-r from-white to-surface-900' },
]
</script>
