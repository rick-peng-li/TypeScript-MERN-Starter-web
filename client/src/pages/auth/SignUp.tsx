import { useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useAppSelector } from '../../store/hooks'
import { Form, Button, Container, Header } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import ResponsiveFormField from '../../components/shared/ResponsiveFormField'
import { FormattedMessage, useIntl } from 'react-intl'
import { post } from '../../utils/fetch'
import { SIGNUP_PATH } from '../../models/HostUrl'

function SignUp() {
  const intl = useIntl()
  const user = useAppSelector((state) => state.user.user)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (user) {
    return <Navigate to="/" />
  }

  const handleSignUp = async () => {
    try {
      await post(SIGNUP_PATH, { name, email, password })
    } catch (error) {
      console.error('Sign up failed:', error)
    }
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.me.signup" />
      </Header>
      <Form>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="user.name" />
          </label>
          <input
            placeholder={intl.formatMessage({ id: 'user.name' })}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </ResponsiveFormField>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="user.email" />
          </label>
          <input
            placeholder={intl.formatMessage({ id: 'user.email' })}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </ResponsiveFormField>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="user.password" />
          </label>
          <input
            type="password"
            placeholder={intl.formatMessage({ id: 'user.password' })}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </ResponsiveFormField>
        <ResponsiveFormField>
          <Button primary type="submit" onClick={handleSignUp}>
            <FormattedMessage id="component.button.submit" />
          </Button>
          <Link to="/login">
            <FormattedMessage id="page.me.login" />
          </Link>
        </ResponsiveFormField>
      </Form>
    </Container>
  )
}

export default SignUp