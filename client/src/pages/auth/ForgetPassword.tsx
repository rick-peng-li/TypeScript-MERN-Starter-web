import { useState } from 'react'
import { Container, Header, Button, Form } from 'semantic-ui-react'
import { CONTAINER_STYLE } from '../../utils/styles'
import ResponsiveFormField from '../../components/shared/ResponsiveFormField'
import { FormattedMessage, useIntl } from 'react-intl'
import { post } from '../../utils/fetch'
import { SEND_OTP_PATH, VERIFY_OTP_PATH, RESET_PASSWORD_PATH } from '../../models/HostUrl'

function ForgetPassword() {
  const intl = useIntl()
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [step, setStep] = useState(1)

  const handleSendOtp = async () => {
    try {
      await post(SEND_OTP_PATH, { email })
      setStep(2)
    } catch (error) {
      console.error('Send OTP failed:', error)
    }
  }

  const handleVerifyOtp = async () => {
    try {
      await post(VERIFY_OTP_PATH, { email, otp })
      setStep(3)
    } catch (error) {
      console.error('Verify OTP failed:', error)
    }
  }

  const handleResetPassword = async () => {
    try {
      await post(RESET_PASSWORD_PATH, { email, otp, newPassword })
      setStep(4)
    } catch (error) {
      console.error('Reset password failed:', error)
    }
  }

  return (
    <Container text style={CONTAINER_STYLE}>
      <Header size="medium">
        <FormattedMessage id="page.me.forget_password" />
      </Header>
      {step === 1 && (
        <Form>
          <ResponsiveFormField>
            <label>
              <FormattedMessage id="user.email" />
            </label>
            <input
              placeholder={intl.formatMessage({ id: 'user.email' })}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </ResponsiveFormField>
          <Button primary onClick={handleSendOtp}>
            <FormattedMessage id="component.button.send_otp" />
          </Button>
        </Form>
      )}
      {step === 2 && (
        <Form>
          <ResponsiveFormField>
            <label>
              <FormattedMessage id="user.otp" />
            </label>
            <input
              placeholder={intl.formatMessage({ id: 'user.otp' })}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
          </ResponsiveFormField>
          <Button primary onClick={handleVerifyOtp}>
            <FormattedMessage id="component.button.verify" />
          </Button>
        </Form>
      )}
      {step === 3 && (
        <Form>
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
          <Button primary onClick={handleResetPassword}>
            <FormattedMessage id="component.button.reset_password" />
          </Button>
        </Form>
      )}
      {step === 4 && (
        <FormattedMessage id="page.me.password_reset_success" />
      )}
    </Container>
  )
}

export default ForgetPassword