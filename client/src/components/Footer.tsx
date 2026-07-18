import { Container, Segment } from 'semantic-ui-react'
import { FormattedMessage } from 'react-intl'

function Footer() {
  return (
    <Segment inverted vertical style={{ margin: '5em 0em 0em', padding: '5em 0em' }}>
      <Container textAlign="center">
        <FormattedMessage id="app.copyright" />
      </Container>
    </Segment>
  )
}

export default Footer