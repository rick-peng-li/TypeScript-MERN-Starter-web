import { useAppSelector } from '../store/hooks'
import { Container, Header, List, Label } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../utils/styles'
import { FormattedMessage } from 'react-intl'
import { formatRelativeTime } from '../utils/date'

function Notifications() {
  const notifications = useAppSelector((state) => state.user.notifications)

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.notifications.title" />
      </Header>
      {notifications.length === 0 ? (
        <FormattedMessage id="page.notifications.empty" />
      ) : (
        <List>
          {notifications.map((notification) => (
            <List.Item key={notification._id}>
              <Label>{formatRelativeTime(notification.createdAt)}</Label>
              <p>{notification.content}</p>
            </List.Item>
          ))}
        </List>
      )}
    </Container>
  )
}

export default Notifications