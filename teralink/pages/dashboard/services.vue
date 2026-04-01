<template>
  <div class="animate-fade-in">
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-surface-900 dark:text-white">{{ t('dashboard.services') }}</h1>
        <p class="text-sm text-surface-500 dark:text-surface-400 mt-0.5">Manage your service listings</p>
      </div>
      <UiButton variant="primary" size="sm" @click="showAddModal = true">
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        {{ t('dashboard.add_service') }}
      </UiButton>
    </div>

    <!-- Service Grid -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="service in services"
        :key="service.id"
        class="card-hover overflow-hidden group"
      >
        <!-- Image -->
        <div :class="['relative h-40 overflow-hidden', service.bgColor]">
          <div class="absolute inset-0 flex items-center justify-center">
            <span class="text-5xl opacity-80">{{ service.emoji }}</span>
          </div>
          <!-- Actions overlay -->
          <div class="absolute inset-0 bg-surface-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button class="btn-secondary btn-sm rounded-xl" @click="editService(service)">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit
            </button>
            <NuxtLink :to="`/service/${service.id}`" class="btn-primary btn-sm rounded-xl">
              View
            </NuxtLink>
          </div>
          <!-- Status Badge -->
          <div class="absolute top-3 right-3">
            <span :class="['text-xs font-medium px-2.5 py-1 rounded-full', service.status === 'confirmed' ? 'bg-green-500 text-white' : 'bg-amber-500 text-white']">
              {{ service.status === 'confirmed' ? 'Active' : 'Limited' }}
            </span>
          </div>
        </div>

        <!-- Content -->
        <div class="p-5">
          <div class="flex items-start justify-between gap-2 mb-1">
            <h3 class="font-semibold text-surface-900 dark:text-white line-clamp-1">{{ service.name }}</h3>
            <span class="text-sm font-bold text-primary-600 dark:text-primary-400 shrink-0">${{ service.price }}{{ service.priceUnit }}</span>
          </div>
          <div class="flex items-center gap-1.5 text-surface-400 text-xs mb-3">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {{ service.location }}
          </div>
          <div class="flex items-center justify-between">
            <UiRating :value="service.rating" :count="service.reviewCount" :show-value="false" />
            <span class="text-xs text-surface-400 capitalize">{{ service.type }}</span>
          </div>
        </div>
      </div>

      <!-- Add New Card -->
      <button
        class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-2xl h-full min-h-[240px] flex flex-col items-center justify-center gap-3 hover:border-primary-400 dark:hover:border-primary-600 hover:bg-primary-50 dark:hover:bg-primary-950 transition-all duration-200 group"
        @click="showAddModal = true"
      >
        <div class="w-12 h-12 rounded-xl bg-surface-100 dark:bg-surface-800 group-hover:bg-primary-100 dark:group-hover:bg-primary-900 flex items-center justify-center transition-colors">
          <svg class="w-6 h-6 text-surface-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <div class="text-center">
          <p class="font-medium text-surface-600 dark:text-surface-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">Add New Service</p>
          <p class="text-xs text-surface-400 mt-0.5">List your next offering</p>
        </div>
      </button>
    </div>

    <!-- Add/Edit Modal -->
    <UiModal v-model="showAddModal" :title="editingService ? 'Edit Service' : 'Add New Service'" size="lg">
      <form class="space-y-4" @submit.prevent="saveService">
        <div class="grid sm:grid-cols-2 gap-4">
          <UiInput
            v-model="form.name"
            label="Service Name"
            placeholder="e.g., Football Pitch A"
            required
          />
          <div>
            <label class="label">Service Type</label>
            <select v-model="form.type" class="input">
              <option value="football">⚽ Football</option>
              <option value="hotel">🏨 Hotel</option>
              <option value="salon">💇‍♂️ Salon</option>
            </select>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 gap-4">
          <UiInput
            v-model="form.price"
            label="Price"
            type="number"
            placeholder="e.g., 45"
          />
          <div>
            <label class="label">Price Unit</label>
            <select v-model="form.priceUnit" class="input">
              <option value="/hr">/hour</option>
              <option value="/night">/night</option>
              <option value="/session">/session</option>
            </select>
          </div>
        </div>

        <UiInput
          v-model="form.location"
          label="Location"
          placeholder="e.g., Paris, France"
        />

        <div>
          <label class="label">Description</label>
          <textarea v-model="form.description" rows="3" class="input resize-none" placeholder="Describe your service..." />
        </div>
      </form>

      <template #footer>
        <div class="flex gap-3">
          <UiButton variant="secondary" full @click="showAddModal = false">{{ t('common.cancel') }}</UiButton>
          <UiButton variant="primary" full @click="saveService">{{ t('common.save') }}</UiButton>
        </div>
      </template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const { t } = useI18n()
const { services: allServices } = useServices()

const services = ref([...allServices])
const showAddModal = ref(false)
const editingService = ref<any>(null)

const form = reactive({
  name: '',
  type: 'football',
  price: 0,
  priceUnit: '/hr',
  location: '',
  description: '',
})

function editService(service: any) {
  editingService.value = service
  form.name = service.name
  form.type = service.type
  form.price = service.price
  form.priceUnit = service.priceUnit
  form.location = service.location
  form.description = service.description
  showAddModal.value = true
}

function saveService() {
  showAddModal.value = false
  editingService.value = null
  Object.assign(form, { name: '', type: 'football', price: 0, priceUnit: '/hr', location: '', description: '' })
}
</script>
