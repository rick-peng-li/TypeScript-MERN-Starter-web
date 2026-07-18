import { useState } from 'react'
import { useAppDispatch } from '../../store/hooks'
import { Container, Header, Form, Button } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import ResponsiveFormField from '../../components/shared/ResponsiveFormField'
import { FormattedMessage, useIntl } from 'react-intl'
import { saveArticle } from '../../store/actions/article'
import { useNavigate } from 'react-router-dom'
import ArticleEditor from '../../components/article/ArticleEditor'

function CreateArticle() {
  const intl = useIntl()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = () => {
    dispatch(saveArticle({ title, content }))
    navigate('/article')
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.article.create" />
      </Header>
      <Form>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="article.title" />
          </label>
          <input
            placeholder={intl.formatMessage({ id: 'article.title' })}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </ResponsiveFormField>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="article.content" />
          </label>
          <ArticleEditor content={content} onChange={setContent} />
        </ResponsiveFormField>
        <Button primary onClick={handleSubmit}>
          <FormattedMessage id="component.button.submit" />
        </Button>
      </Form>
    </Container>
  )
}

export default CreateArticle