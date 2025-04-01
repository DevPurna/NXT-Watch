import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import {
  LoginFormContainer,
  FormContainer,
  InputContainer,
  InputLabel,
  WebsiteImage,
  InputField,
  ShowPasswordContainer,
  Checkbox,
  ErrorMessage,
  LoginButton,
} from './styledComponents'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    showSubmitError: false,
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  toggleShowPassword = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  renderPasswordField = () => {
    const {password, showPassword} = this.state
    return (
      <InputContainer>
        <InputLabel htmlFor="password">PASSWORD</InputLabel>
        <InputField
          type={showPassword ? 'text' : 'password'}
          placeholder="Password"
          id="password"
          value={password}
          onChange={this.onChangePassword}
        />
      </InputContainer>
    )
  }

  renderUsernameField = () => {
    const {username} = this.state
    return (
      <InputContainer>
        <InputLabel htmlFor="username">USERNAME</InputLabel>
        <InputField
          type="text"
          id="username"
          placeholder="Username"
          value={username}
          onChange={this.onChangeUsername}
        />
      </InputContainer>
    )
  }

  render() {
    const {showSubmitError, errorMsg, showPassword} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <LoginFormContainer>
        <FormContainer onSubmit={this.submitForm}>
          <WebsiteImage src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png" />
          {this.renderUsernameField()}
          {this.renderPasswordField()}
          <ShowPasswordContainer>
            <Checkbox
              type="checkbox"
              id="showPassword"
              checked={showPassword}
              onChange={this.toggleShowPassword}
            />
            <label htmlFor="showPassword">Show Password</label>
          </ShowPasswordContainer>
          {showSubmitError && <ErrorMessage>*{errorMsg}</ErrorMessage>}
          <LoginButton type="submit">Login</LoginButton>
        </FormContainer>
      </LoginFormContainer>
    )
  }
}

export default LoginForm
