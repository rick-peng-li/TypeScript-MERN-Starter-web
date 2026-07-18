import { useState } from 'react'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { Container, Header, Form, Button, Checkbox } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import { FormattedMessage } from 'react-intl'
import { updatePreferences } from '../../store/actions/user'

function Preferences() {
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => state.user.user)

  const [preferences, setPreferences] = useState<Record<string, string>>({
    language: user?.preferences?.get('language') || 'en-US',
    theme: user?.preferences?.get('theme') || 'light',
  })

  const handleUpdatePreferences = () => {
    const preferencesMap = new Map(Object.entries(preferences))
    dispatch(updatePreferences(preferencesMap))
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.preferences.title" />
      </Header>
      <Form>
        <Form.Field>
          <label>
            <FormattedMessage id="preferences.language" />
          </label>
          <select
            value={preferences.language}
            onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
          >
            <option value="en-US">English</option>
            <option value="zh-CN">中文</option>
          </select>
        </Form.Field>
        <Form.Field>
          <label>
            <FormattedMessage id="preferences.theme" />
          </label>
          <select
            value={preferences.theme}
            onChange={(e) => setPreferences({ ...preferences, theme: e.target.value })}
          >
            <option value="light">
              <FormattedMessage id="preferences.theme.light" />
            </option>
            <option value="dark">
              <FormattedMessage id="preferences.theme.dark" />
            </option>
          </select>
        </Form.Field>
        <Form.Field>
          <Checkbox
            label={<FormattedMessage id="preferences.notifications" />}
            checked={preferences.notifications === 'true'}
            onChange={(_, { checked }) =>
              setPreferences({ ...preferences, notifications: String(checked) })
            }
          />
        </Form.Field>
        <Button primary onClick={handleUpdatePreferences}>
          <FormattedMessage id="component.button.save" />
        </Button>
      </Form>
    </Container>
  )
}

export default Preferences