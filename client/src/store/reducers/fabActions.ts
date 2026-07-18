import { Action, UnknownAction } from 'redux'
import FabAction from '../../models/client/FabAction'

export const ADD_FAB_ACTION = 'ADD_FAB_ACTION'
export const REMOVE_FAB_ACTION = 'REMOVE_FAB_ACTION'

interface AddFabActionAction extends Action {
  type: typeof ADD_FAB_ACTION
  fabAction: FabAction
  [key: string]: unknown
}

interface RemoveFabActionAction extends Action {
  type: typeof REMOVE_FAB_ACTION
  icon: string
  [key: string]: unknown
}

const initialState: FabAction[] = []

export default function fabActions(
  state: FabAction[] = initialState,
  action: UnknownAction
): FabAction[] {
  switch (action.type) {
    case ADD_FAB_ACTION:
      return [...state, (action as AddFabActionAction).fabAction]
    case REMOVE_FAB_ACTION:
      return state.filter((fabAction: FabAction) => fabAction.icon !== (action as RemoveFabActionAction).icon)
    default:
      return state
  }
}

export function addFabAction(fabAction: FabAction): AddFabActionAction {
  return {
    type: ADD_FAB_ACTION,
    fabAction,
  }
}

export function removeFabAction(icon: string): RemoveFabActionAction {
  return {
    type: REMOVE_FAB_ACTION,
    icon,
  }
}