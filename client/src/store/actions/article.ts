import { Dispatch } from 'redux'
import { GET_ARTICLE_SUCCESS, GET_MORE_ARTICLE_SUCCESS, SAVE_ARTICLE_SUCCESS, RATE_ARTICLE_SUCCESS, REMOVE_ARTICLE_SUCCESS, SET_EDIT_ARTICLE_CACHE, REMOVE_EDIT_ARTICLE_CACHE } from './constants'
import Article from '../../models/Article'
import ArticleCache from '../../models/client/ArticleCache'
import { get, post } from '../../utils/fetch'
import { ARTICLE_PATH } from '../../models/HostUrl'

export function getArticles(page: number) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await get(`${ARTICLE_PATH}?page=${page}`)
      if (response && response.data !== undefined) {
        dispatch({
          type: GET_ARTICLE_SUCCESS,
          articles: response.data,
          authors: response.authors,
          hasMore: response.hasMore,
        })
      }
    } catch (error) {
      console.error('Get articles failed:', error)
    }
  }
}

export function getMoreArticles(page: number) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await get(`${ARTICLE_PATH}?page=${page}`)
      if (response) {
        dispatch({
          type: GET_MORE_ARTICLE_SUCCESS,
          articles: response.data,
          authors: response.authors,
          hasMore: response.hasMore,
        })
      }
    } catch (error) {
      console.error('Get more articles failed:', error)
    }
  }
}

export function saveArticle(article: Partial<Article>) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await post(`${ARTICLE_PATH}/create`, article)
      if (response) {
        dispatch({
          type: SAVE_ARTICLE_SUCCESS,
          article: response.article,
        })
      }
    } catch (error) {
      console.error('Save article failed:', error)
    }
  }
}

export function editArticle(id: string, article: Partial<Article>) {
  return async (dispatch: Dispatch) => {
    try {
      const response = await post(`${ARTICLE_PATH}/edit`, { _id: id, ...article })
      if (response) {
        dispatch({
          type: SAVE_ARTICLE_SUCCESS,
          article: response.article,
        })
      }
    } catch (error) {
      console.error('Edit article failed:', error)
    }
  }
}

export function rateArticle(articleId: string, rating: number) {
  return async (dispatch: Dispatch, getState: any) => {
    try {
      const response = await get(`${ARTICLE_PATH}/rate?id=${articleId}&rating=${rating}`)
      if (response) {
        const state = getState()
        dispatch({
          type: RATE_ARTICLE_SUCCESS,
          article: articleId,
          rating,
          user: state.user.user._id,
        })
      }
    } catch (error) {
      console.error('Rate article failed:', error)
    }
  }
}

export function removeArticle(id: string) {
  return async (dispatch: Dispatch) => {
    try {
      await get(`${ARTICLE_PATH}/remove/${id}`)
      dispatch({ type: REMOVE_ARTICLE_SUCCESS })
    } catch (error) {
      console.error('Remove article failed:', error)
    }
  }
}

export function setEditArticleCache(id: string, cache: ArticleCache) {
  return {
    type: SET_EDIT_ARTICLE_CACHE,
    id,
    cache,
  }
}

export function removeEditArticleCache(id: string) {
  return {
    type: REMOVE_EDIT_ARTICLE_CACHE,
    id,
  }
}