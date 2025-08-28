import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaMoon, FaSun} from 'react-icons/fa'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import ThemeContext from '../../context/ThemeContext'

import {
  NavHeader,
  WebsiteLogoHeader,
  HeaderButtonsContainer,
  ProfileImg,
  LogoutButton,
  ThemeChangeButton,
  PopupContainer,
  PopupContent,
  ConfirmButton,
  CancelButton,
  PopupButtonContainer,
} from './styledComponents'

class Header extends Component {
  render() {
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
                  data-testid="theme"
                >
                  {isDarkTheme ? (
                    <FaSun style={{color: 'white'}} />
                  ) : (
                    <FaMoon />
                  )}
                </ThemeChangeButton>

                <ProfileImg
                  data-testid="profile"
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />

                {/* Logout Popup */}
                <Popup
                  modal
                  trigger={
                    <LogoutButton
                      data-testid="logoutButton"
                      isDarkTheme={isDarkTheme}
                      type="button"
                    >
                      Logout
                    </LogoutButton>
                  }
                  className="logout-popup"
                >
                  {close => (
                    <PopupContainer>
                      <PopupContent>
                        <p>Are you sure, you want to logout</p>
                        <PopupButtonContainer>
                          <ConfirmButton type="button" onClick={() => close()}>
                            Cancel
                          </ConfirmButton>
                          <CancelButton
                            type="button"
                            onClick={() => {
                              Cookies.remove('jwt_token')
                              const {history} = this.props
                              history.replace('/login')
                              close()
                            }}
                          >
                            Confirm
                          </CancelButton>
                        </PopupButtonContainer>
                      </PopupContent>
                    </PopupContainer>
                  )}
                </Popup>
              </HeaderButtonsContainer>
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
