import { RouterProvider } from 'react-router-dom'
import router from './routes'
import I18nProvider from './components/I18nProvider'

function App() {
  return (
    <I18nProvider>
      <RouterProvider router={router} future={{ v7_startTransition: true }} />
    </I18nProvider>
  )
}

export default App
