import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import App from './App'
import store from './store'
import 'react-toastify/dist/ReactToastify.css'
import 'semantic-ui-css/semantic.min.css'
import { initToast } from './utils/toast'
import { setHostUrl } from './utils/fetch'
import { initStorage } from './utils/storage'
import storageWrapper from './components/storage'
import './css/no-iframe.css'
import moment from 'moment'
import 'moment/locale/zh-cn'
import { get } from './utils/fetch'
import { APP_VERSION } from './utils/constants'
import { HOST_URL_PROD } from './models/HostUrl'
import { getStoredLocale } from './components/I18nProvider'

if (process.env.NODE_ENV === 'production') {
  setHostUrl(HOST_URL_PROD)
}

get('/api/version').then((json: any) => {
  if (json && json.version && json.version !== APP_VERSION) {
    window.location.reload()
  }
})

const locale = getStoredLocale()
moment.locale(locale)

initToast()

initStorage(storageWrapper)

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <App />
  </Provider>,
)
