import { useParams } from 'react-router-dom'
import { useAppSelector } from '../../store/hooks'
import { Container, Header, Image, Label, Icon, Button, Form, TextArea } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import { FormattedMessage } from 'react-intl'
import { formatRelativeTime } from '../../utils/date'

function ThreadDetail() {
  const { id } = useParams<{ id: string }>()
  const threads = useAppSelector((state) => state.thread.threads)
  const authors = useAppSelector((state) => state.thread.authors)

  const thread = threads.find((t) => t._id === id)
  const author = thread ? authors[thread.author] : null

  if (!thread) {
    return (
      <Container text style={CONTAINER_STYLE}>
        <FormattedMessage id="page.thread.not_found" />
      </Container>
    )
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="large">{thread.title}</Header>
      {author && (
        <div>
          <Image src={author.avatarUrl} size="small" circular />
          <span>{author.name}</span>
          <Label>{formatRelativeTime(thread.createdAt)}</Label>
        </div>
      )}
      <p>{thread.content}</p>
      <div>
        <Button icon>
          <Icon name="thumbs up" />
          {thread.likes.length}
        </Button>
        <Button icon>
          <Icon name="comment" />
          {thread.replies.length}
        </Button>
      </div>
      <Form>
        <TextArea placeholder="Reply to this thread..." />
        <Button primary>
          <FormattedMessage id="component.button.reply" />
        </Button>
      </Form>
      {thread.replies.map((reply) => (
        <div key={reply._id}>
          {authors[reply.author] && (
            <Image src={authors[reply.author].avatarUrl} size="small" circular />
          )}
          <p>{reply.content}</p>
        </div>
      ))}
    </Container>
  )
}

export default ThreadDetail