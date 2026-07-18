import { Action, UnknownAction } from 'redux'
import Article from '../../models/Article'
import User from '../../models/User'
import { GET_ARTICLE_SUCCESS, GET_MORE_ARTICLE_SUCCESS, SAVE_ARTICLE_SUCCESS, RATE_ARTICLE_SUCCESS, REMOVE_ARTICLE_SUCCESS, SET_EDIT_ARTICLE_CACHE, REMOVE_EDIT_ARTICLE_CACHE } from '../actions/constants'
import ArticleCache from '../../models/client/ArticleCache'

interface GetArticleSuccessAction extends Action {
  type: typeof GET_ARTICLE_SUCCESS
  articles: Article[]
  authors: { [id: string]: User }
  hasMore: boolean
  [key: string]: unknown
}

interface GetMoreArticleSuccessAction extends Action {
  type: typeof GET_MORE_ARTICLE_SUCCESS
  articles: Article[]
  authors: { [id: string]: User }
  hasMore: boolean
  [key: string]: unknown
}

interface SaveArticleSuccessAction extends Action {
  type: typeof SAVE_ARTICLE_SUCCESS
  article: Article
  [key: string]: unknown
}

interface RateArticleSuccessAction extends Action {
  type: typeof RATE_ARTICLE_SUCCESS
  article: string
  rating: number
  user: string
  [key: string]: unknown
}

interface SetEditArticleCacheAction extends Action {
  type: typeof SET_EDIT_ARTICLE_CACHE
  id: string
  cache: ArticleCache
  [key: string]: unknown
}

interface RemoveEditArticleCacheAction extends Action {
  type: typeof REMOVE_EDIT_ARTICLE_CACHE
  id: string
  [key: string]: unknown
}

interface ArticleState {
  articles: Article[]
  authors: { [id: string]: User }
  hasMore: boolean
  editCache: { [id: string]: ArticleCache }
}

const initialState: ArticleState = {
  articles: [],
  authors: {},
  hasMore: false,
  editCache: {},
}

export default function article(state: ArticleState = initialState, action: UnknownAction): ArticleState {
  switch (action.type) {
    case GET_ARTICLE_SUCCESS:
      return {
        ...state,
        articles: (action as GetArticleSuccessAction).articles,
        authors: (action as GetArticleSuccessAction).authors,
        hasMore: (action as GetArticleSuccessAction).hasMore,
      }
    case GET_MORE_ARTICLE_SUCCESS:
      return {
        ...state,
        articles: [...state.articles, ...(action as GetMoreArticleSuccessAction).articles],
        authors: { ...state.authors, ...(action as GetMoreArticleSuccessAction).authors },
        hasMore: (action as GetMoreArticleSuccessAction).hasMore,
      }
    case SAVE_ARTICLE_SUCCESS:
      return {
        ...state,
        articles: [(action as SaveArticleSuccessAction).article, ...state.articles],
      }
    case RATE_ARTICLE_SUCCESS:
      return {
        ...state,
        articles: state.articles.map((article: Article) => {
          const rateAction = action as RateArticleSuccessAction
          if (article._id === rateAction.article) {
            const likes = rateAction.rating === 1
              ? [...article.likes, rateAction.user]
              : article.likes.filter((like: string) => like !== rateAction.user)
            return { ...article, likes }
          }
          return article
        }),
      }
    case REMOVE_ARTICLE_SUCCESS:
      return state
    case SET_EDIT_ARTICLE_CACHE:
      return {
        ...state,
        editCache: { ...state.editCache, [(action as SetEditArticleCacheAction).id]: (action as SetEditArticleCacheAction).cache },
      }
    case REMOVE_EDIT_ARTICLE_CACHE: {
      const removeAction = action as RemoveEditArticleCacheAction
      const newCache = { ...state.editCache }
      delete newCache[removeAction.id]
      return { ...state, editCache: newCache }
    }
    default:
      return state
  }
}