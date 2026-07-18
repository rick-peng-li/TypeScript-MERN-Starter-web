import { useEffect, useState } from 'react'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { Container, Form, Button, Comment, Icon } from 'semantic-ui-react'
import { FormattedMessage, useIntl } from 'react-intl'
import { getComments, addComment } from '../../store/actions/comment'
import { formatRelativeTime } from '../../utils/date'

interface CommentSectionProps {
  articleId: string
}

function CommentSection({ articleId }: CommentSectionProps) {
  const intl = useIntl()
  const dispatch = useAppDispatch()
  const comments = useAppSelector((state) => state.comment.comments)
  const authors = useAppSelector((state) => state.comment.authors)

  const [content, setContent] = useState('')

  useEffect(() => {
    dispatch(getComments(articleId))
  }, [dispatch, articleId])

  const handleSubmit = () => {
    dispatch(addComment(articleId, content))
    setContent('')
  }

  return (
    <Container>
      <Form reply>
        <Form.TextArea
          placeholder={intl.formatMessage({ id: 'comment.placeholder' })}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <Button primary onClick={handleSubmit}>
          <FormattedMessage id="component.button.submit" />
        </Button>
      </Form>
      <Comment.Group>
        {comments.map((comment) => {
          const author = authors[comment.author]
          return (
            <Comment key={comment._id}>
              <Comment.Avatar as="a" src={author?.avatarUrl} />
              <Comment.Content>
                <Comment.Author as="a">{author?.name}</Comment.Author>
                <Comment.Metadata>
                  <div>{formatRelativeTime(comment.createdAt)}</div>
                </Comment.Metadata>
                <Comment.Text>{comment.content}</Comment.Text>
                <Comment.Actions>
                  <Comment.Action>
                    <Icon name="thumbs up" />
                    {comment.likes.length}
                  </Comment.Action>
                </Comment.Actions>
              </Comment.Content>
            </Comment>
          )
        })}
      </Comment.Group>
    </Container>
  )
}

export default CommentSection