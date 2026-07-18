import { useState } from 'react'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { Container, Header, Form, Button, Image } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import ResponsiveFormField from '../../components/shared/ResponsiveFormField'
import { FormattedMessage, useIntl } from 'react-intl'
import { updateProfile } from '../../store/actions/user'
import User from '../../models/User'

function Profile() {
  const intl = useIntl()
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => state.user.user)

  const [name, setName] = useState(user?.name || '')
  const [gender, setGender] = useState(user?.gender || '')
  const [address, setAddress] = useState(user?.address || '')
  const [website, setWebsite] = useState(user?.website || '')

  const handleUpdateProfile = () => {
    if (user) {
      const updatedUser: User = {
        ...user,
        name,
        gender,
        address,
        website,
      }
      dispatch(updateProfile(updatedUser))
    }
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.profile.title" />
      </Header>
      {user && (
        <div>
          <Image src={user.avatarUrl} size="medium" circular />
          <Form>
            <ResponsiveFormField>
              <label>
                <FormattedMessage id="user.name" />
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </ResponsiveFormField>
            <ResponsiveFormField>
              <label>
                <FormattedMessage id="user.email" />
              </label>
              <input value={user.email} disabled />
            </ResponsiveFormField>
            <ResponsiveFormField>
              <label>
                <FormattedMessage id="user.gender" />
              </label>
              <select value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="male">
                  {intl.formatMessage({ id: 'user.gender.male' })}
                </option>
                <option value="female">
                  {intl.formatMessage({ id: 'user.gender.female' })}
                </option>
              </select>
            </ResponsiveFormField>
            <ResponsiveFormField>
              <label>
                <FormattedMessage id="user.address" />
              </label>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </ResponsiveFormField>
            <ResponsiveFormField>
              <label>
                <FormattedMessage id="user.website" />
              </label>
              <input
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </ResponsiveFormField>
            <Button primary onClick={handleUpdateProfile}>
              <FormattedMessage id="component.button.save" />
            </Button>
          </Form>
        </div>
      )}
    </Container>
  )
}

export default Profile