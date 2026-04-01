<template>
  <div class="min-h-screen flex bg-surface-50 dark:bg-surface-900">
    <DashboardSidebar :collapsed="sidebarCollapsed" @toggle="sidebarCollapsed = !sidebarCollapsed" />
    <div class="flex-1 flex flex-col min-w-0 transition-all duration-300"
      :class="sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'">
      <DashboardTopbar @toggle-sidebar="sidebarCollapsed = !sidebarCollapsed" />
      <main class="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const sidebarCollapsed = ref(false)

// Collapse sidebar on mobile by default
onMounted(() => {
  if (window.innerWidth < 1024) {
    sidebarCollapsed.value = true
  }
})
</script>
