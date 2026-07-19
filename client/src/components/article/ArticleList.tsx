import { Card, Image, Label, Icon } from 'semantic-ui-react'
import { Link } from 'react-router-dom'
import Article from '../../models/Article'
import User from '../../models/User'
import { formatRelativeTime } from '../../utils/date'

interface ArticleListProps {
  articles: Article[]
  authors: { [id: string]: User }
}

function ArticleList({ articles, authors }: ArticleListProps) {
  if (!articles || articles.length === 0) {
    return null
  }
  return (
    <Card.Group>
      {articles.map((article) => {
        const author = authors[article.author]
        return (
          <Card key={article._id} as={Link} to={`/article/${article._id}`}>
            <Card.Content>
              <Image
                floated="right"
                size="mini"
                src={author?.avatarUrl}
                circular
              />
              <Card.Header>{article.title}</Card.Header>
              <Card.Meta>
                {author?.name} · {formatRelativeTime(article.createdAt)}
              </Card.Meta>
              <Card.Description>{article.summary}</Card.Description>
            </Card.Content>
            <Card.Content extra>
              <Icon name="thumbs up" />
              <Label>{article.likes?.length || 0}</Label>
              <Icon name="comment" />
              <Label>{article.commentsCount || 0}</Label>
            </Card.Content>
          </Card>
        )
      })}
    </Card.Group>
  )
}

export default ArticleList