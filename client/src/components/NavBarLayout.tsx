import { Link } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { Menu, Button, Icon, Dropdown } from 'semantic-ui-react'
import { FormattedMessage } from 'react-intl'
import { logout } from '../store/actions/user'
import { setLocale } from '../store/reducers/translations'
import { getSupportedLocales, getStoredLocale, setStoredLocale } from './I18nProvider'

interface NavBarLayoutProps {
  children: React.ReactNode
  containerRef?: React.RefObject<HTMLDivElement>
}

function NavBarLayout({ children }: NavBarLayoutProps) {
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => state.user.user)
  const currentLocale = useAppSelector((state) => state.translations.locale) || getStoredLocale()

  const handleLogout = () => {
    dispatch(logout())
  }

  const handleLocaleChange = (locale: string) => {
    setStoredLocale(locale)
    dispatch(setLocale(locale))
  }

  const supportedLocales = getSupportedLocales()
  const currentLocaleLabel = supportedLocales.find((l) => l.value === currentLocale)?.label || 'English'

  return (
    <div>
      <Menu fixed="top" inverted>
        <Menu.Item header>
          <Link to="/">
            <FormattedMessage id="app.name" />
          </Link>
        </Menu.Item>
        <Menu.Item as={Link} to="/article">
          <FormattedMessage id="page.articles.title" />
        </Menu.Item>
        <Menu.Item as={Link} to="/thread">
          <FormattedMessage id="page.threads.title" />
        </Menu.Item>
        <Menu.Item as={Link} to="/about">
          <FormattedMessage id="page.about.title" />
        </Menu.Item>
        <Menu.Menu position="right">
          <Dropdown item icon="globe" text={currentLocaleLabel}>
            <Dropdown.Menu>
              {supportedLocales.map((locale) => (
                <Dropdown.Item
                  key={locale.value}
                  active={locale.value === currentLocale}
                  onClick={() => handleLocaleChange(locale.value)}
                >
                  {locale.label}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
          {user ? (
            <>
              <Menu.Item as={Link} to="/notifications">
                <Icon name="bell" />
              </Menu.Item>
              <Dropdown item text={user.name}>
                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/profile">
                    <FormattedMessage id="page.profile.title" />
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/preferences">
                    <FormattedMessage id="page.preferences.title" />
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/security">
                    <FormattedMessage id="page.security.title" />
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout}>
                    <FormattedMessage id="component.button.logout" />
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </>
          ) : (
            <>
              <Menu.Item as={Link} to="/login">
                <FormattedMessage id="page.me.login" />
              </Menu.Item>
              <Menu.Item as={Link} to="/signup">
                <Button primary>
                  <FormattedMessage id="page.me.signup" />
                </Button>
              </Menu.Item>
            </>
          )}
        </Menu.Menu>
      </Menu>
      <div style={{ marginTop: '70px' }}>{children}</div>
    </div>
  )
}

export default NavBarLayout