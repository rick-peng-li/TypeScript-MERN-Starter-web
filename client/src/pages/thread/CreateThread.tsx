import { useState } from 'react'
import { useAppDispatch } from '../../store/hooks'
import { Container, Header, Form, Button } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import ResponsiveFormField from '../../components/shared/ResponsiveFormField'
import { FormattedMessage, useIntl } from 'react-intl'
import { saveThread } from '../../store/actions/thread'
import { useNavigate } from 'react-router-dom'

function CreateThread() {
  const intl = useIntl()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = () => {
    dispatch(saveThread({ title, content }))
    navigate('/thread')
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.thread.create" />
      </Header>
      <Form>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="thread.title" />
          </label>
          <input
            placeholder={intl.formatMessage({ id: 'thread.title' })}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </ResponsiveFormField>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="thread.content" />
          </label>
          <textarea
            placeholder={intl.formatMessage({ id: 'thread.content' })}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </ResponsiveFormField>
        <Button primary onClick={handleSubmit}>
          <FormattedMessage id="component.button.submit" />
        </Button>
      </Form>
    </Container>
  )
}

export default CreateThread