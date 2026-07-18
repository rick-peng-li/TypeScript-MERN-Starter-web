import { Action, UnknownAction } from 'redux'
import User from '../../models/User'
import Notification from '../../models/Notification'
import { AUTHENTICATE_SUCCESS, LOGIN_SUCCESS, LOGOUT, UPDATE_PROFILE_SUCCESS, UPDATE_PREFERENCES_SUCCESS, UPLOAD_AVATAR_SUCCESS, RESET_UPLOADED_AVATAR } from '../actions/constants'

interface AuthenticateSuccessAction extends Action {
  type: typeof AUTHENTICATE_SUCCESS
  user: User
  notifications: Notification[]
  others: User[]
  [key: string]: unknown
}

interface UpdateProfileSuccessAction extends Action {
  type: typeof UPDATE_PROFILE_SUCCESS
  user: User
  [key: string]: unknown
}

interface UpdatePreferencesSuccessAction extends Action {
  type: typeof UPDATE_PREFERENCES_SUCCESS
  preferences: User['preferences']
  [key: string]: unknown
}

interface UploadAvatarSuccessAction extends Action {
  type: typeof UPLOAD_AVATAR_SUCCESS
  url: string
  [key: string]: unknown
}

interface UserState {
  user: User | null
  notifications: Notification[]
  others: User[]
  uploadedAvatarUrl: string | null
}

const initialState: UserState = {
  user: null,
  notifications: [],
  others: [],
  uploadedAvatarUrl: null,
}

export default function user(state: UserState = initialState, action: UnknownAction): UserState {
  switch (action.type) {
    case AUTHENTICATE_SUCCESS:
    case LOGIN_SUCCESS: {
      const typedAction = action as AuthenticateSuccessAction
      return {
        ...state,
        user: typedAction.user,
        notifications: typedAction.notifications,
        others: typedAction.others,
      }
    }
    case LOGOUT:
      return {
        ...state,
        user: null,
        notifications: [],
        others: [],
      }
    case UPDATE_PROFILE_SUCCESS:
      return {
        ...state,
        user: (action as UpdateProfileSuccessAction).user,
      }
    case UPDATE_PREFERENCES_SUCCESS:
      return {
        ...state,
        user: state.user ? { ...state.user, preferences: (action as UpdatePreferencesSuccessAction).preferences } : null,
      }
    case UPLOAD_AVATAR_SUCCESS:
      return {
        ...state,
        uploadedAvatarUrl: (action as UploadAvatarSuccessAction).url,
      }
    case RESET_UPLOADED_AVATAR:
      return {
        ...state,
        uploadedAvatarUrl: null,
      }
    default:
      return state
  }
}