import { Dispatch } from 'redux'
import { GET_COMMENTS_SUCCESS, ADD_COMMENT_SUCCESS, RATE_COMMENT_SUCCESS, REMOVE_COMMENT_SUCCESS } from './constants'
import { get, post } from '../../utils/fetch'
import { COMMENT_PATH } from '../../models/HostUrl'

export function getComments(articleId: string) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await get(`${COMMENT_PATH}?articleId=${articleId}`)
      if (response) {
        dispatch({
          type: GET_COMMENTS_SUCCESS,
          comments: response.comments,
          authors: response.authors,
        })
      }
    } catch (error) {
      console.error('Get comments failed:', error)
    }
  }
}

export function addComment(articleId: string, content: string) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await post(`${COMMENT_PATH}/add`, { articleId, content })
      if (response) {
        dispatch({
          type: ADD_COMMENT_SUCCESS,
          comment: response.comment,
        })
      }
    } catch (error) {
      console.error('Add comment failed:', error)
    }
  }
}

export function rateComment(commentId: string, rating: number) {
  return async (dispatch: Dispatch, getState: any) => {
    try {
      const response = await get(`${COMMENT_PATH}/rate?id=${commentId}&rating=${rating}`)
      if (response) {
        const state = getState()
        dispatch({
          type: RATE_COMMENT_SUCCESS,
          comment: commentId,
          rating,
          user: state.user.user._id,
        })
      }
    } catch (error) {
      console.error('Rate comment failed:', error)
    }
  }
}

export function removeComment(id: string) {
  return async (dispatch: Dispatch) => {
    try {
      await get(`${COMMENT_PATH}/remove/${id}`)
      dispatch({
        type: REMOVE_COMMENT_SUCCESS,
        comment: id,
      })
    } catch (error) {
      console.error('Remove comment failed:', error)
    }
  }
}