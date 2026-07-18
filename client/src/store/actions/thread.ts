import { Dispatch } from 'redux'
import { GET_THREAD_SUCCESS, GET_MORE_THREAD_SUCCESS, SAVE_THREAD_SUCCESS, RATE_THREAD_SUCCESS, REMOVE_THREAD_SUCCESS } from './constants'
import Thread from '../../models/Thread'
import { get, post } from '../../utils/fetch'
import { THREAD_PATH } from '../../models/HostUrl'

export function getThreads(page: number) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await get(`${THREAD_PATH}?page=${page}`)
      if (response) {
        dispatch({
          type: GET_THREAD_SUCCESS,
          threads: response.threads,
          authors: response.authors,
          hasMore: response.hasMore,
        })
      }
    } catch (error) {
      console.error('Get threads failed:', error)
    }
  }
}

export function getMoreThreads(page: number) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await get(`${THREAD_PATH}?page=${page}`)
      if (response) {
        dispatch({
          type: GET_MORE_THREAD_SUCCESS,
          threads: response.threads,
          authors: response.authors,
          hasMore: response.hasMore,
        })
      }
    } catch (error) {
      console.error('Get more threads failed:', error)
    }
  }
}

export function saveThread(thread: Partial<Thread>) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await post(`${THREAD_PATH}/create`, thread)
      if (response) {
        dispatch({
          type: SAVE_THREAD_SUCCESS,
          thread: response.thread,
        })
      }
    } catch (error) {
      console.error('Save thread failed:', error)
    }
  }
}

export function rateThread(threadId: string, rating: number) {
  return async (dispatch: Dispatch, getState: any) => {
    try {
      const response = await get(`${THREAD_PATH}/rate?id=${threadId}&rating=${rating}`)
      if (response) {
        const state = getState()
        dispatch({
          type: RATE_THREAD_SUCCESS,
          thread: threadId,
          rating,
          user: state.user.user._id,
        })
      }
    } catch (error) {
      console.error('Rate thread failed:', error)
    }
  }
}

export function removeThread(id: string) {
  return async (dispatch: Dispatch) => {
    try {
      await get(`${THREAD_PATH}/remove/${id}`)
      dispatch({ type: REMOVE_THREAD_SUCCESS })
    } catch (error) {
      console.error('Remove thread failed:', error)
    }
  }
}