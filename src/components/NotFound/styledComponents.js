import styled from 'styled-components'

export const NotFoundContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px;
  text-align: center;
`

export const NotFoundImage = styled.img`
  width: 300px;
  margin-bottom: 20px;
`

export const NotFoundHeading = styled.h1`
  font-size: 28px;
  margin-bottom: 10px;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
`

export const NotFoundDescription = styled.p`
  font-size: 16px;
  color: ${props => (props.isDarkTheme ? '#d7dfe9' : '#475569')};
`
