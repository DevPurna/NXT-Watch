import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const PageOptionsContainer = styled.div`c
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 96vh;
  width: 16%;
  position: fixed;
  margin-top: 40px;
  background-color: ${({isDarkTheme}) => (isDarkTheme ? '#0f0f0f' : '#ffffff')};
  color: ${({isDarkTheme}) => (isDarkTheme ? 'white' : 'black')};
`

export const SidebarUnorderedList = styled.ul`
  display: flex;
  flex-direction: column;
  padding: 20px;
  padding-top: 0px;
`

export const SidebarList = styled.li`
  font-size: 16px;
  text-decoration: none;
  list-style-type: none;
  padding: 6px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s ease-in-out;

  &:hover {
    background: #7e858e;
  }
`
export const LinkContainer = styled(Link)`
  text-decoration: none;
  display: flex;
  align-items: center;
  color: ${({isDarkTheme}) => (isDarkTheme ? 'white' : 'black')};
  font-size: 16px;
  gap: 10px;
`

export const ContactUsContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  padding-bottom: 0px;
`

export const ContactUsImagesContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
`
export const SocialImage = styled.img`
  width: 25px;
  height: 25px;
  cursor: pointer;
`
export const Text = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
`
export const TextPara = styled.p`
  font-size: 12px;
  font-family: 'Roboto';
`
