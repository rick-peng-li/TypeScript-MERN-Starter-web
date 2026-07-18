import { useEffect, useState } from 'react'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { Container, Header, Button } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import { FormattedMessage } from 'react-intl'
import { getArticles } from '../../store/actions/article'
import ArticleList from '../../components/article/ArticleList'

function Articles() {
  const dispatch = useAppDispatch()
  const articles = useAppSelector((state) => state.article.articles)
  const authors = useAppSelector((state) => state.article.authors)
  const hasMore = useAppSelector((state) => state.article.hasMore)
  const [page, setPage] = useState(1)

  useEffect(() => {
    dispatch(getArticles(page))
  }, [dispatch, page])

  const handleLoadMore = () => {
    setPage((prev) => prev + 1)
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.articles.title" />
      </Header>
      <Button
        floated="right"
        positive
        onClick={() => (window.location.href = '/article/create')}
      >
        <FormattedMessage id="component.button.create_article" />
      </Button>
      <ArticleList articles={articles} authors={authors} />
      {hasMore && (
        <Button onClick={handleLoadMore}>
          <FormattedMessage id="component.button.load_more" />
        </Button>
      )}
    </Container>
  )
}

export default Articles