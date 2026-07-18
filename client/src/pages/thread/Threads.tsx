import { useEffect, useState } from 'react'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { Container, Header, Button } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import { FormattedMessage } from 'react-intl'
import { getThreads } from '../../store/actions/thread'
import ThreadList from '../../components/thread/ThreadList'

function Threads() {
  const dispatch = useAppDispatch()
  const threads = useAppSelector((state) => state.thread.threads)
  const authors = useAppSelector((state) => state.thread.authors)
  const hasMore = useAppSelector((state) => state.thread.hasMore)
  const [page, setPage] = useState(1)

  useEffect(() => {
    dispatch(getThreads(page))
  }, [dispatch, page])

  const handleLoadMore = () => {
    setPage((prev) => prev + 1)
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.threads.title" />
      </Header>
      <Button
        floated="right"
        positive
        onClick={() => (window.location.href = '/thread/create')}
      >
        <FormattedMessage id="component.button.create_thread" />
      </Button>
      <ThreadList threads={threads} authors={authors} />
      {hasMore && (
        <Button onClick={handleLoadMore}>
          <FormattedMessage id="component.button.load_more" />
        </Button>
      )}
    </Container>
  )
}

export default Threads