import { useEffect, useState } from 'react'
import { Container, Header, Button, Message } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import { FormattedMessage } from 'react-intl'
import { get, post } from '../../utils/fetch'
import { AUTHENTICATION_PATH } from '../../models/HostUrl'
import { Navigate } from 'react-router-dom'

function Consent() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await post(AUTHENTICATION_PATH, {})
        if (response && response.user) {
          setIsAuthenticated(true)
        }
      } catch (error) {
        console.error('Check auth failed:', error)
      } finally {
        setLoading(false)
      }
    }
    checkAuth()
  }, [])

  if (loading) {
    return null
  }

  if (isAuthenticated) {
    return <Navigate to="/" />
  }

  const handleConsent = async () => {
    try {
      await get('/auth/github')
    } catch (error) {
      console.error('Consent failed:', error)
    }
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.consent.title" />
      </Header>
      <Message info>
        <FormattedMessage id="page.consent.description" />
      </Message>
      <Button primary onClick={handleConsent}>
        <FormattedMessage id="component.button.allow" />
      </Button>
    </Container>
  )
}

export default Consent