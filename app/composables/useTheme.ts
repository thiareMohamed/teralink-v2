export const useTheme = () => {
  const isDark = useState<boolean>('isDark', () => false)

  const apply = () => {
    if (process.server) {
      return
    }
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  const toggleTheme = () => {
    isDark.value = !isDark.value
    apply()
  }

  watch(
    isDark,
    () => {
      apply()
    },
    { immediate: true }
  )

  return { isDark, toggleTheme }
}
