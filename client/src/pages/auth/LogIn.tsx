import { useEffect, useRef } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { Form, Button, Icon, Container, Header } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import ResponsiveFormField from '../../components/shared/ResponsiveFormField'
import { FormattedMessage, useIntl } from 'react-intl'
import { login } from '../../store/actions/user'
import { clearRedirectTask } from '../../store/reducers/redirectTask'

function LogIn() {
  const intl = useIntl()
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => state.user.user)
  const redirectTask = useAppSelector((state) => state.redirectTask)

  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    dispatch(clearRedirectTask())
  }, [dispatch])

  if (redirectTask.redirected && redirectTask.to) {
    return <Navigate to={redirectTask.to} />
  }

  if (user) {
    return <Navigate to="/" />
  }

  const handleLogin = () => {
    const email = emailRef.current?.value
    const password = passwordRef.current?.value
    if (email && password) {
      dispatch(login(email, password))
    }
  }

  const message = intl.formatMessage

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.me.login" />
      </Header>
      <Form>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="user.email" />
          </label>
          <input placeholder={message({ id: 'user.email' })} ref={emailRef} />
        </ResponsiveFormField>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="user.password" />
          </label>
          <input type="password" placeholder={message({ id: 'user.password' })} ref={passwordRef} />
        </ResponsiveFormField>
        <ResponsiveFormField
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <Button primary type="submit" onClick={handleLogin}>
            <Icon name="check circle outline" />
            <FormattedMessage id="component.button.submit" />
          </Button>
          <Link to="/forgetpassword">
            <FormattedMessage id="page.me.forget_password" />
          </Link>
        </ResponsiveFormField>
      </Form>
    </Container>
  )
}

export default LogIn