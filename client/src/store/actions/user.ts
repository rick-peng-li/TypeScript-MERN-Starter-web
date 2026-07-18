import { Dispatch } from 'redux'
import { AUTHENTICATE_SUCCESS, LOGIN_SUCCESS, LOGOUT, UPDATE_PROFILE_SUCCESS, UPDATE_PREFERENCES_SUCCESS, UPLOAD_AVATAR_SUCCESS, RESET_UPLOADED_AVATAR } from './constants'
import User from '../../models/User'
import { post } from '../../utils/fetch'
import { AUTHENTICATION_PATH, LOGIN_PATH, UPDATE_PROFILE_PATH, UPDATE_PREFERENCES_PATH, LOGOUT_PATH } from '../../models/HostUrl'
import { setToast } from '../../utils/toast'

export function authenticate() {
  return async (dispatch: Dispatch) => {
    try {
      const response = await post(AUTHENTICATION_PATH, {})
      if (response) {
        dispatch({
          type: AUTHENTICATE_SUCCESS,
          user: response.user,
          notifications: response.notifications,
          others: response.others,
        })
      }
    } catch (error) {
      console.error('Authentication failed:', error)
    }
  }
}

export function login(email: string, password: string) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await post(LOGIN_PATH, { email, password })
      if (response) {
        dispatch({
          type: LOGIN_SUCCESS,
          user: response.user,
          notifications: response.notifications,
          others: response.others,
        })
      }
    } catch (error: any) {
      setToast(error.message || 'Login failed')
    }
  }
}

export function logout() {
  return async (dispatch: Dispatch) => {
    try {
      await post(LOGOUT_PATH, {})
      dispatch({ type: LOGOUT })
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }
}

export function updateProfile(user: User) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await post(UPDATE_PROFILE_PATH, user)
      if (response) {
        dispatch({
          type: UPDATE_PROFILE_SUCCESS,
          user: response.user,
        })
      }
    } catch (error) {
      console.error('Update profile failed:', error)
    }
  }
}

export function updatePreferences(preferences: User['preferences']) {
  return async (dispatch: Dispatch) => {
    try {
      await post(UPDATE_PREFERENCES_PATH, { preferences })
      dispatch({
        type: UPDATE_PREFERENCES_SUCCESS,
        preferences,
      })
    } catch (error) {
      console.error('Update preferences failed:', error)
    }
  }
}

export function uploadAvatar(url: string) {
  return {
    type: UPLOAD_AVATAR_SUCCESS,
    url,
  }
}

export function resetUploadedAvatar() {
  return {
    type: RESET_UPLOADED_AVATAR,
  }
}