import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { Container, Header, Form, Button } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import ResponsiveFormField from '../../components/shared/ResponsiveFormField'
import { FormattedMessage, useIntl } from 'react-intl'
import { editArticle } from '../../store/actions/article'
import ArticleEditor from '../../components/article/ArticleEditor'

function EditArticle() {
  const intl = useIntl()
  const { id } = useParams<{ id: string }>()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const articles = useAppSelector((state) => state.article.articles)
  const article = articles.find((a) => a._id === id)

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    if (article) {
      setTitle(article.title)
      setContent(article.content)
    }
  }, [article])

  const handleSubmit = () => {
    if (id) {
      dispatch(editArticle(id, { title, content }))
      navigate('/article')
    }
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.article.edit" />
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
          <FormattedMessage id="component.button.save" />
        </Button>
      </Form>
    </Container>
  )
}

export default EditArticle