import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaMoon, FaSun} from 'react-icons/fa'
import ThemeContext from '../../context/ThemeContext'

import {
  NavHeader,
  WebsiteLogoHeader,
  HeaderButtonsContainer,
  ProfileImg,
  LogoutButton,
  ThemeChangeButton,
  PopupContainer,
  PopupBackground,
  PopupContent,
  ConfirmButton,
  CancelButton,
  PopupButtonContainer,
} from './styledComponents'

class Header extends Component {
  state = {
    showLogoutPopup: false, // State to show or hide the logout confirmation popup
  }

  onClickLogout = () => {
    this.setState({showLogoutPopup: true}) // Show the popup when logout is clicked
  }

  onConfirmLogout = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
    this.setState({showLogoutPopup: false}) // Close the popup after confirming logout
  }

  onCancelLogout = () => {
    this.setState({showLogoutPopup: false}) // Close the popup if cancel is clicked
  }

  render() {
    const {showLogoutPopup} = this.state

    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme, toggleTheme} = value

          return (
            <NavHeader isDarkTheme={isDarkTheme}>
              <Link to="/">
                <WebsiteLogoHeader
                  src={
                    isDarkTheme
                      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  }
                  alt="website logo"
                />
              </Link>
              <HeaderButtonsContainer>
                <ThemeChangeButton
                  onClick={toggleTheme}
                  isDarkTheme={isDarkTheme}
                >
                  {isDarkTheme ? (
                    <FaSun style={{color: 'white'}} />
                  ) : (
                    <FaMoon />
                  )}
                </ThemeChangeButton>
                <ProfileImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />
                <LogoutButton
                  onClick={this.onClickLogout}
                  isDarkTheme={isDarkTheme}
                >
                  Logout
                </LogoutButton>
              </HeaderButtonsContainer>

              {/* Popup */}
              {showLogoutPopup && (
                <PopupBackground>
                  <PopupContainer>
                    <PopupContent>
                      <p>Are you sure you want to logout?</p>
                      <PopupButtonContainer>
                        <ConfirmButton onClick={this.onCancelLogout}>
                          Cancel
                        </ConfirmButton>
                        <CancelButton onClick={this.onConfirmLogout}>
                          Confirm
                        </CancelButton>
                      </PopupButtonContainer>
                    </PopupContent>
                  </PopupContainer>
                </PopupBackground>
              )}
            </NavHeader>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default withRouter(Header)

/*


import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaMoon, FaSun} from 'react-icons/fa'
import ThemeContext from '../../context/ThemeContext'

import {
  NavHeader,
  WebsiteLogoHeader,
  HeaderButtonsContainer,
  ThemeChangeButton,
  ProfileImg,
  LogoutButton,
} from './styledComponents'

class Header extends Component {
  onClickLogout = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme, toggleTheme} = value

          return (
            <NavHeader>
              <Link to="/">
                <WebsiteLogoHeader
                  src={
                    isDarkTheme
                      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  }
                  alt="website logo"
                />
              </Link>
              <HeaderButtonsContainer>
                <ThemeChangeButton onClick={toggleTheme}>
                  {isDarkTheme ? (
                    <FaSun style={{color: 'white'}} />
                  ) : (
                    <FaMoon />
                  )}
                </ThemeChangeButton>
                <ProfileImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />
                <LogoutButton onClick={this.onClickLogout}>Logout</LogoutButton>
              </HeaderButtonsContainer>
            </NavHeader>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default withRouter(Header)


*/
