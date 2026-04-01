<template>
  <div class="w-full">
    <label v-if="label" :for="id" class="label">{{ label }}</label>
    <div class="relative">
      <div v-if="$slots.prefix || prefix" class="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none">
        <slot name="prefix">{{ prefix }}</slot>
      </div>
      <input
        :id="id"
        v-bind="$attrs"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="[
          size === 'sm' ? 'input-sm' : size === 'lg' ? 'input-lg' : 'input',
          ($slots.prefix || prefix) ? 'pl-10' : '',
          ($slots.suffix || suffix) ? 'pr-10' : '',
          error ? 'border-red-400 focus:ring-red-400' : '',
        ]"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @blur="$emit('blur', $event)"
        @focus="$emit('focus', $event)"
      />
      <div v-if="$slots.suffix || suffix" class="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400">
        <slot name="suffix">{{ suffix }}</slot>
      </div>
    </div>
    <p v-if="error" class="mt-1.5 text-xs text-red-500">{{ error }}</p>
    <p v-else-if="hint" class="mt-1.5 text-xs text-surface-500">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue?: string | number
  label?: string
  placeholder?: string
  type?: string
  id?: string
  disabled?: boolean
  error?: string
  hint?: string
  prefix?: string
  suffix?: string
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  size: 'md',
})

defineEmits(['update:modelValue', 'blur', 'focus'])
</script>
