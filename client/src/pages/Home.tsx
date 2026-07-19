import { useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { Container, Header, Divider, Grid } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../utils/styles'
import { FormattedMessage } from 'react-intl'
import { getArticles } from '../store/actions/article'
import { getThreads } from '../store/actions/thread'
import ArticleList from '../components/article/ArticleList'
import ThreadList from '../components/thread/ThreadList'

function Home() {
  const dispatch = useAppDispatch()
  const articles = useAppSelector((state) => state.article.articles)
  const articleAuthors = useAppSelector((state) => state.article.authors)
  const threads = useAppSelector((state) => state.thread.threads)
  const threadAuthors = useAppSelector((state) => state.thread.authors)

  useEffect(() => {
    dispatch(getArticles(1))
    dispatch(getThreads(1))
  }, [dispatch])

  const recentArticles = articles.slice(0, 3)
  const recentThreads = threads.slice(0, 3)

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header as="h1" size="large" className="header-content">
        <FormattedMessage id="app.name" />
      </Header>
      <p>
        <FormattedMessage id="page.home.description" />
      </p>

      <Divider />

      <Grid>
        <Grid.Row>
          <Grid.Column width={8}>
            <Header size="medium">
              <FormattedMessage id="page.home.recent_articles" />
            </Header>
            {recentArticles.length > 0 ? (
              <ArticleList articles={recentArticles} authors={articleAuthors} />
            ) : (
              <p>
                <FormattedMessage id="page.home.no_articles" />
              </p>
            )}
          </Grid.Column>

          <Grid.Column width={8}>
            <Header size="medium">
              <FormattedMessage id="page.home.recent_threads" />
            </Header>
            {recentThreads.length > 0 ? (
              <ThreadList threads={recentThreads} authors={threadAuthors} />
            ) : (
              <p>
                <FormattedMessage id="page.home.no_threads" />
              </p>
            )}
          </Grid.Column>
        </Grid.Row>
      </Grid>
    </Container>
  )
}

export default Home