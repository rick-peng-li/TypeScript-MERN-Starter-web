import { Action, UnknownAction } from 'redux'
import { SET_TRANSLATIONS } from '../actions/common'

interface SetTranslationsAction extends Action {
  type: typeof SET_TRANSLATIONS
  translations: { [id: string]: string }
  [key: string]: unknown
}

interface TranslationState {
  locale: string
  translations: { [id: string]: string }
}

const STORAGE_KEY = 'app_locale'

function getInitialLocale(): string {
  if (typeof window !== 'undefined' && window.localStorage) {
    return localStorage.getItem(STORAGE_KEY) || navigator.language || 'en-US'
  }
  return 'en-US'
}

const initialState: TranslationState = {
  locale: getInitialLocale(),
  translations: {},
}

export function setLocale(locale: string): UnknownAction {
  return { type: 'SET_LOCALE', locale }
}

export default function translations(state: TranslationState = initialState, action: UnknownAction): TranslationState {
  switch (action.type) {
    case 'SET_LOCALE':
      return { ...state, locale: (action as any).locale }
    case SET_TRANSLATIONS:
      return { ...state, translations: (action as SetTranslationsAction).translations }
    default:
      return state
  }
}
