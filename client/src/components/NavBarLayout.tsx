import { Link } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { Menu, Button, Icon, Dropdown } from 'semantic-ui-react'
import { FormattedMessage } from 'react-intl'
import { logout } from '../store/actions/user'

interface NavBarLayoutProps {
  children: React.ReactNode
  containerRef?: React.RefObject<HTMLDivElement>
}

function NavBarLayout({ children }: NavBarLayoutProps) {
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => state.user.user)

  const handleLogout = () => {
    dispatch(logout())
  }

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