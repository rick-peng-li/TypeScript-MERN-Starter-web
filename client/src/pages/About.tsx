import { Container, Header, Segment } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../utils/styles'
import { FormattedMessage } from 'react-intl'

function About() {
  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.about.title" />
      </Header>
      <Segment>
        <FormattedMessage id="page.about.description" />
      </Segment>
    </Container>
  )
}

export default About