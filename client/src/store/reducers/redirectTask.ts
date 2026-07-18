import { Action, UnknownAction } from 'redux'
import RedirectTask from '../../models/client/RedirectTask'

export const SET_REDIRECT_TASK = 'SET_REDIRECT_TASK'
export const CLEAR_REDIRECT_TASK = 'CLEAR_REDIRECT_TASK'

interface SetRedirectTaskAction extends Action {
  type: typeof SET_REDIRECT_TASK
  redirectTask: RedirectTask
  [key: string]: unknown
}

interface ClearRedirectTaskAction extends Action {
  type: typeof CLEAR_REDIRECT_TASK
  [key: string]: unknown
}

const initialState: RedirectTask = {
  redirected: false,
  to: '',
}

export default function redirectTask(
  state: RedirectTask = initialState,
  action: UnknownAction
): RedirectTask {
  switch (action.type) {
    case SET_REDIRECT_TASK:
      return (action as SetRedirectTaskAction).redirectTask
    case CLEAR_REDIRECT_TASK:
      return { redirected: false, to: '' }
    default:
      return state
  }
}

export function setRedirectTask(redirectTask: RedirectTask): SetRedirectTaskAction {
  return {
    type: SET_REDIRECT_TASK,
    redirectTask,
  }
}

export function clearRedirectTask(): ClearRedirectTaskAction {
  return {
    type: CLEAR_REDIRECT_TASK,
  }
}