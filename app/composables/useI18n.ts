import type { Locale } from '~/types/teralink'
import { landingContent } from '~/data/content'
import { messages } from '~/data/i18n'

export const useI18n = () => {
  const locale = useState<Locale>('locale', () => 'en')

  const setLocale = (next: Locale) => {
    locale.value = next
  }

  const t = (path: string): string => {
    const segments = path.split('.')
    let value: any = messages[locale.value]

    for (const segment of segments) {
      value = value?.[segment]
      if (value === undefined) {
        return path
      }
    }

    return typeof value === 'string' ? value : path
  }

  const landing = computed(() => landingContent[locale.value])

  return { locale, setLocale, t, landing }
}
