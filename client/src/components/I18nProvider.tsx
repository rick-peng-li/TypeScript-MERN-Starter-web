import { ReactNode } from 'react'
import { IntlProvider } from 'react-intl'
import { useAppSelector } from '../store/hooks'
import enMessages from '../locales/en-US.json'
import zhMessages from '../locales/zh-CN.json'

const messages: { [locale: string]: { [id: string]: string } } = {
  'en-US': enMessages,
  'en': enMessages,
  'zh-CN': zhMessages,
  'zh': zhMessages,
}

const STORAGE_KEY = 'app_locale'

export function getStoredLocale(): string {
  return localStorage.getItem(STORAGE_KEY) || navigator.language || 'en-US'
}

export function setStoredLocale(locale: string): void {
  localStorage.setItem(STORAGE_KEY, locale)
}

export function getSupportedLocales(): { value: string; label: string }[] {
  return [
    { value: 'en-US', label: 'English' },
    { value: 'zh-CN', label: '中文' },
  ]
}

function I18nProvider({ children }: { children: ReactNode }) {
  const locale = useAppSelector((state) => state.translations.locale) || getStoredLocale()
  const currentMessages = messages[locale] || enMessages

  return (
    <IntlProvider locale={locale} messages={currentMessages}>
      {children}
    </IntlProvider>
  )
}

export default I18nProvider
