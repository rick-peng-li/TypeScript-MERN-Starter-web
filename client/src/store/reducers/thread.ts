import { Action, UnknownAction } from 'redux'
import Thread from '../../models/Thread'
import User from '../../models/User'
import { GET_THREAD_SUCCESS, GET_MORE_THREAD_SUCCESS, SAVE_THREAD_SUCCESS, RATE_THREAD_SUCCESS, REMOVE_THREAD_SUCCESS } from '../actions/constants'

interface GetThreadSuccessAction extends Action {
  type: typeof GET_THREAD_SUCCESS
  threads: Thread[]
  authors: { [id: string]: User }
  hasMore: boolean
  [key: string]: unknown
}

interface GetMoreThreadSuccessAction extends Action {
  type: typeof GET_MORE_THREAD_SUCCESS
  threads: Thread[]
  authors: { [id: string]: User }
  hasMore: boolean
  [key: string]: unknown
}

interface SaveThreadSuccessAction extends Action {
  type: typeof SAVE_THREAD_SUCCESS
  thread: Thread
  [key: string]: unknown
}

interface RateThreadSuccessAction extends Action {
  type: typeof RATE_THREAD_SUCCESS
  thread: string
  rating: number
  user: string
  [key: string]: unknown
}

interface ThreadState {
  threads: Thread[]
  authors: { [id: string]: User }
  hasMore: boolean
}

const initialState: ThreadState = {
  threads: [],
  authors: {},
  hasMore: false,
}

export default function thread(state: ThreadState = initialState, action: UnknownAction): ThreadState {
  switch (action.type) {
    case GET_THREAD_SUCCESS:
      return {
        ...state,
        threads: (action as GetThreadSuccessAction).threads,
        authors: (action as GetThreadSuccessAction).authors,
        hasMore: (action as GetThreadSuccessAction).hasMore,
      }
    case GET_MORE_THREAD_SUCCESS:
      return {
        ...state,
        threads: [...state.threads, ...(action as GetMoreThreadSuccessAction).threads],
        authors: { ...state.authors, ...(action as GetMoreThreadSuccessAction).authors },
        hasMore: (action as GetMoreThreadSuccessAction).hasMore,
      }
    case SAVE_THREAD_SUCCESS:
      return {
        ...state,
        threads: [(action as SaveThreadSuccessAction).thread, ...state.threads],
      }
    case RATE_THREAD_SUCCESS:
      return {
        ...state,
        threads: state.threads.map((thread: Thread) => {
          const rateAction = action as RateThreadSuccessAction
          if (thread._id === rateAction.thread) {
            const likes = rateAction.rating === 1
              ? [...thread.likes, rateAction.user]
              : thread.likes.filter((like: string) => like !== rateAction.user)
            return { ...thread, likes }
          }
          return thread
        }),
      }
    case REMOVE_THREAD_SUCCESS:
      return state
    default:
      return state
  }
}