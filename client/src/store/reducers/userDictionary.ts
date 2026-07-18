import { Action, UnknownAction } from 'redux'
import User from '../../models/User'

export const ADD_USER_TO_DICTIONARY = 'ADD_USER_TO_DICTIONARY'
export const REMOVE_USER_FROM_DICTIONARY = 'REMOVE_USER_FROM_DICTIONARY'

interface AddUserToDictionaryAction extends Action {
  type: typeof ADD_USER_TO_DICTIONARY
  users: User[]
  [key: string]: unknown
}

interface RemoveUserFromDictionaryAction extends Action {
  type: typeof REMOVE_USER_FROM_DICTIONARY
  userId: string
  [key: string]: unknown
}

interface UserDictionaryState {
  [id: string]: User
}

const initialState: UserDictionaryState = {}

export default function userDictionary(state: UserDictionaryState = initialState, action: UnknownAction): UserDictionaryState {
  switch (action.type) {
    case ADD_USER_TO_DICTIONARY: {
      const typedAction = action as AddUserToDictionaryAction
      const newState = { ...state }
      typedAction.users.forEach((user: User) => {
        newState[user._id] = user
      })
      return newState
    }
    case REMOVE_USER_FROM_DICTIONARY: {
      const typedAction = action as RemoveUserFromDictionaryAction
      const updatedState = { ...state }
      delete updatedState[typedAction.userId]
      return updatedState
    }
    default:
      return state
  }
}

export function addUserToDictionary(users: User[]): AddUserToDictionaryAction {
  return {
    type: ADD_USER_TO_DICTIONARY,
    users,
  }
}

export function removeUserFromDictionary(userId: string): RemoveUserFromDictionaryAction {
  return {
    type: REMOVE_USER_FROM_DICTIONARY,
    userId,
  }
}