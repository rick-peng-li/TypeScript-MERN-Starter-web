import { Card, Image, Label, Icon } from 'semantic-ui-react'
import { Link } from 'react-router-dom'
import Thread from '../../models/Thread'
import User from '../../models/User'
import { formatRelativeTime } from '../../utils/date'

interface ThreadListProps {
  threads: Thread[]
  authors: { [id: string]: User }
}

function ThreadList({ threads, authors }: ThreadListProps) {
  return (
    <Card.Group>
      {threads.map((thread) => {
        const author = authors[thread.author]
        return (
          <Card key={thread._id} as={Link} to={`/thread/${thread._id}`}>
            <Card.Content>
              <Image
                floated="right"
                size="mini"
                src={author?.avatarUrl}
                circular
              />
              <Card.Header>{thread.title}</Card.Header>
              <Card.Meta>
                {author?.name} · {formatRelativeTime(thread.createdAt)}
              </Card.Meta>
              <Card.Description>{thread.content}</Card.Description>
            </Card.Content>
            <Card.Content extra>
              <Icon name="thumbs up" />
              <Label>{thread.likes.length}</Label>
              <Icon name="comment" />
              <Label>{thread.commentsCount || 0}</Label>
            </Card.Content>
          </Card>
        )
      })}
    </Card.Group>
  )
}

export default ThreadList