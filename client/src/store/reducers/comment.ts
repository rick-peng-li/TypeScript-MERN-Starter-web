import { Action, UnknownAction } from 'redux'
import Comment from '../../models/Comment'
import User from '../../models/User'
import { GET_COMMENTS_SUCCESS, ADD_COMMENT_SUCCESS, RATE_COMMENT_SUCCESS, REMOVE_COMMENT_SUCCESS } from '../actions/constants'

interface GetCommentsSuccessAction extends Action {
  type: typeof GET_COMMENTS_SUCCESS
  comments: Comment[]
  authors: { [id: string]: User }
  [key: string]: unknown
}

interface AddCommentSuccessAction extends Action {
  type: typeof ADD_COMMENT_SUCCESS
  comment: Comment
  [key: string]: unknown
}

interface RateCommentSuccessAction extends Action {
  type: typeof RATE_COMMENT_SUCCESS
  comment: string
  rating: number
  user: string
  [key: string]: unknown
}

interface RemoveCommentSuccessAction extends Action {
  type: typeof REMOVE_COMMENT_SUCCESS
  comment: string
  [key: string]: unknown
}

interface CommentState {
  comments: Comment[]
  authors: { [id: string]: User }
}

const initialState: CommentState = {
  comments: [],
  authors: {},
}

export default function comment(state: CommentState = initialState, action: UnknownAction): CommentState {
  switch (action.type) {
    case GET_COMMENTS_SUCCESS:
      return {
        ...state,
        comments: (action as GetCommentsSuccessAction).comments,
        authors: (action as GetCommentsSuccessAction).authors,
      }
    case ADD_COMMENT_SUCCESS:
      return {
        ...state,
        comments: [...state.comments, (action as AddCommentSuccessAction).comment],
      }
    case RATE_COMMENT_SUCCESS:
      return {
        ...state,
        comments: state.comments.map((comment: Comment) => {
          const rateAction = action as RateCommentSuccessAction
          if (comment._id === rateAction.comment) {
            const likes = rateAction.rating === 1
              ? [...comment.likes, rateAction.user]
              : comment.likes.filter((like: string) => like !== rateAction.user)
            return { ...comment, likes }
          }
          return comment
        }),
      }
    case REMOVE_COMMENT_SUCCESS:
      return {
        ...state,
        comments: state.comments.filter((comment: Comment) => comment._id !== (action as RemoveCommentSuccessAction).comment),
      }
    default:
      return state
  }
}