import type { Ref } from 'vue'

export function useOnClickOutside(
  target: Ref<HTMLElement | null>,
  handler: (e: MouseEvent) => void,
) {
  const listener = (e: MouseEvent) => {
    const el = target.value
    if (!el || el.contains(e.target as Node)) return
    handler(e)
  }

  onMounted(() => {
    document.addEventListener('click', listener, true)
  })
  onUnmounted(() => {
    document.removeEventListener('click', listener, true)
  })
}
