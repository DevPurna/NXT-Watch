import styled from 'styled-components'

export const NavHeader = styled.nav`
  display: flex;
  justify-content: space-between;
  padding: 20px;
  background-color: ${({isDarkTheme}) => (isDarkTheme ? '#181818' : '#ffffff')};
  height: 50px;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  border-bottom: 1px solid
    ${({isDarkTheme}) => (isDarkTheme ? '#383838' : '#cccccc')};
`

export const WebsiteLogoHeader = styled.img`
  width: 80px;
  cursor: pointer;
`

export const HeaderButtonsContainer = styled.div`
  display: flex;
  align-items: center;
  width: 150px;
  gap: 15px;
`

export const ProfileImg = styled.img`
  width: 24px;
  cursor: pointer;
`

export const LogoutButton = styled.button`
  background-color: transparent;
  color: ${({isDarkTheme}) => (isDarkTheme ? '#ffffff' : '#4f46e5')};
  border: 1px solid ${({isDarkTheme}) => (isDarkTheme ? '#ffffff' : '#4f46e5')};
  border-radius: 2px;
  width: 70px;
  height: 25px;
  cursor: pointer;
  transition: background-color 0.3s ease-in-out, color 0.3s ease-in-out;

  &:hover {
    background-color: ${({isDarkTheme}) =>
      isDarkTheme ? '#ffffff' : '#4f46e5'};
    color: ${({isDarkTheme}) => (isDarkTheme ? '#181818' : '#ffffff')};
  }
`

export const ThemeChangeButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
  color: ${({isDarkTheme}) => (isDarkTheme ? '#ffffff' : '#000')};
  margin-top: 6px;

  &:hover {
    color: ${({isDarkTheme}) => (isDarkTheme ? '#bbbbbb' : '#4f46e5')};
  }
`

export const PopupBackground = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`

export const PopupContainer = styled.div`
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  width: 300px;
  text-align: center;
`

export const PopupContent = styled.div`
  margin-bottom: 20px;
`

export const PopupButtonContainer = styled.div`
  display: flex;
  justify-content: space-evenly;

  button {
    padding: 10px 20px;
    cursor: pointer;
  }

  button:hover {
    background-color: #f0f0f0;
  }
`

export const LogoutPopupOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`

export const LogoutPopupContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#ffffff')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  width: 300px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
`

export const LogoutPopupButtons = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
`

export const CancelButton = styled.button`
  background-color: gray;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
`

export const ConfirmButton = styled.button`
  background-color: red;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
`

/*

import styled from 'styled-components'

export const NavHeader = styled.nav`
  display: flex;
  justify-content: space-between;
  padding: 20px;
  background-color: ${({theme}) => (theme.isDark ? '#0f0f0f' : '#ffffff')};
  height: 50px;
  width: 100%;
  position: fixed;
`

export const WebsiteLogoHeader = styled.img`
  width: 80px;
  cursor: pointer;
`

export const HeaderButtonsContainer = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 200px;
`

export const ThemeChangeButton = styled.button`
  background-color: transparent;
  border: none;
  font-size: 18px;
  margin-top: 8px;
  cursor: pointer;
  color: ${({theme}) => (theme.isDark ? '#ffffff' : '#000000')};
`

export const ProfileImg = styled.img`
  width: 24px;
  cursor: pointer;
`

export const LogoutButton = styled.button`
  background-color: transparent;
  color: #4f46e5;
  border: 1px #4f46e5 solid;
  border-radius: 2px;
  width: 70px;
  height: 25px;
  cursor: pointer;
`


*/
