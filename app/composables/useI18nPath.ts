export function useI18nPath(path: string): string {
  const localePath = useLocalePath()
  return localePath(path)
}
