import { Action, UnknownAction } from 'redux'
import { SET_LOCALE, SET_TRANSLATIONS } from '../actions/common'

interface SetLocaleAction extends Action {
  type: typeof SET_LOCALE
  locale: string
  [key: string]: unknown
}

interface SetTranslationsAction extends Action {
  type: typeof SET_TRANSLATIONS
  translations: { [id: string]: string }
  [key: string]: unknown
}

interface TranslationState {
  locale: string
  translations: { [id: string]: string }
}

const initialState: TranslationState = {
  locale: 'en-US',
  translations: {},
}

export default function translations(state: TranslationState = initialState, action: UnknownAction): TranslationState {
  switch (action.type) {
    case SET_LOCALE:
      return { ...state, locale: (action as SetLocaleAction).locale }
    case SET_TRANSLATIONS:
      return { ...state, translations: (action as SetTranslationsAction).translations }
    default:
      return state
  }
}