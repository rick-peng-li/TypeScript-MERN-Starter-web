import { useState } from 'react'
import { Container, Header, Form, Button } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import ResponsiveFormField from '../../components/shared/ResponsiveFormField'
import { FormattedMessage, useIntl } from 'react-intl'
import { post } from '../../utils/fetch'
import { UPDATE_PASSWORD_PATH } from '../../models/HostUrl'

function Security() {
  const intl = useIntl()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleUpdatePassword = async () => {
    if (newPassword !== confirmPassword) {
      console.error('Passwords do not match')
      return
    }
    try {
      await post(UPDATE_PASSWORD_PATH, { currentPassword, newPassword })
    } catch (error) {
      console.error('Update password failed:', error)
    }
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.security.title" />
      </Header>
      <Form>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="user.current_password" />
          </label>
          <input
            type="password"
            placeholder={intl.formatMessage({ id: 'user.current_password' })}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </ResponsiveFormField>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="user.new_password" />
          </label>
          <input
            type="password"
            placeholder={intl.formatMessage({ id: 'user.new_password' })}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </ResponsiveFormField>
        <ResponsiveFormField>
          <label>
            <FormattedMessage id="user.confirm_password" />
          </label>
          <input
            type="password"
            placeholder={intl.formatMessage({ id: 'user.confirm_password' })}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </ResponsiveFormField>
        <Button primary onClick={handleUpdatePassword}>
          <FormattedMessage id="component.button.update_password" />
        </Button>
      </Form>
    </Container>
  )
}

export default Security