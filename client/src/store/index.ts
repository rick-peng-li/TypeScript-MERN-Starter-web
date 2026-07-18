import { configureStore } from '@reduxjs/toolkit'
import article from './reducers/article'
import comment from './reducers/comment'
import thread from './reducers/thread'
import user from './reducers/user'
import translations from './reducers/translations'
import userDictionary from './reducers/userDictionary'
import fabActions from './reducers/fabActions'
import redirectTask from './reducers/redirectTask'

const store = configureStore({
  reducer: {
    article,
    comment,
    thread,
    user,
    translations,
    userDictionary,
    fabActions,
    redirectTask,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store