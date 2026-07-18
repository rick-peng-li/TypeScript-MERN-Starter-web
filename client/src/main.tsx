import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { IntlProvider } from 'react-intl'
import App from './App'
import store from './store'
import 'react-toastify/dist/ReactToastify.css'
import { initToast } from './utils/toast'
import { setHostUrl } from './utils/fetch'
import { initStorage } from './utils/storage'
import storageWrapper from './components/storage'
import { SET_LOCALE } from './store/actions/common'
import './css/no-iframe.css'
import moment from 'moment'
import 'moment/locale/zh-cn'
import { get } from './utils/fetch'
import { APP_VERSION } from './utils/constants'
import { HOST_URL_PROD, HOST_URL_DEV } from './models/HostUrl'

if (!process.env.NODE_ENV || process.env.NODE_ENV === 'development') {
  setHostUrl(HOST_URL_DEV)
} else {
  setHostUrl(HOST_URL_PROD)
}

get('/api/version').then((json: any) => {
  if (json && json.version && json.version !== APP_VERSION) {
    window.location.reload()
  }
})

store.dispatch({
  type: SET_LOCALE,
  locale: navigator.language
})

moment.locale(navigator.language)

initToast()

initStorage(storageWrapper)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <IntlProvider locale={navigator.language}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </IntlProvider>
    </Provider>
  </StrictMode>,
)