import { Outlet } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import NavBarLayout from '../components/NavBarLayout'
import Footer from '../components/Footer'
import { WRAPPER_VIEW_STYLE } from '../utils/styles'
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { addFabAction, removeFabAction } from '../store/reducers/fabActions'
import FabAction from '../models/client/FabAction'
import { useIntl } from 'react-intl'
import { SHOW_UNDER_SCROLL_HEIGHT } from '../components/constants'

function RootLayout() {
  const intl = useIntl()
  const dispatch = useAppDispatch()
  const fabActions = useAppSelector((state) => state.fabActions)
  const contextRef = useRef<HTMLDivElement>(null)

  const scrollUpAction: FabAction = {
    text: intl.formatMessage({ id: 'component.button.scroll_up' }),
    icon: 'arrow up',
    onClick: () => {
      window.scrollTo({ left: 0, top: 0, behavior: 'smooth' })
    },
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.pageYOffset > SHOW_UNDER_SCROLL_HEIGHT) {
        if (fabActions.findIndex((action: FabAction) => action.icon === 'arrow up') < 0) {
          dispatch(addFabAction(scrollUpAction))
        }
      } else {
        if (fabActions.findIndex((action: FabAction) => action.icon === 'arrow up') >= 0) {
          dispatch(removeFabAction(scrollUpAction.icon))
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [dispatch, fabActions])

  return (
    <div ref={contextRef} style={WRAPPER_VIEW_STYLE}>
      <NavBarLayout containerRef={contextRef}>
        <main style={WRAPPER_VIEW_STYLE}>
          <Outlet />
        </main>
        <Footer />
      </NavBarLayout>
    </div>
  )
}

export default RootLayout