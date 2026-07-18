import { useParams } from 'react-router-dom'
import { useAppSelector } from '../../store/hooks'
import { Container, Header, Image, Label, Icon, Button } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import { FormattedMessage } from 'react-intl'
import { formatRelativeTime } from '../../utils/date'
import CommentSection from '../../components/comment/CommentSection'

function ArticleDetail() {
  const { id } = useParams<{ id: string }>()
  const articles = useAppSelector((state) => state.article.articles)
  const authors = useAppSelector((state) => state.article.authors)

  const article = articles.find((a) => a._id === id)
  const author = article ? authors[article.author] : null

  if (!article) {
    return (
      <Container text style={CONTAINER_STYLE}>
        <FormattedMessage id="page.article.not_found" />
      </Container>
    )
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="large">{article.title}</Header>
      {author && (
        <div>
          <Image src={author.avatarUrl} size="small" circular />
          <span>{author.name}</span>
          <Label>{formatRelativeTime(article.createdAt)}</Label>
        </div>
      )}
      <div dangerouslySetInnerHTML={{ __html: article.content }} />
      <div>
        <Button icon>
          <Icon name="thumbs up" />
          {article.likes.length}
        </Button>
        <Button icon>
          <Icon name="comment" />
        </Button>
      </div>
      <CommentSection articleId={article._id} />
    </Container>
  )
}

export default ArticleDetail