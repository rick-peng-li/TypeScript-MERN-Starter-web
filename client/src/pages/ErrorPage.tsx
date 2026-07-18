import { Container, Header, Message } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../utils/styles'
import { FormattedMessage } from 'react-intl'

function ErrorPage() {
  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="large">404</Header>
      <Message error>
        <FormattedMessage id="page.error.not_found" />
      </Message>
    </Container>
  )
}

export default ErrorPage