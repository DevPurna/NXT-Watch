import styled from 'styled-components'

export const VideoDetailsBgContainer = styled.div`
  background-color: none;
`
export const VideoDetailsCont = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 50px;
  padding: 20px;
  color: ${({isDarkTheme}) => (isDarkTheme ? 'white' : 'black')};

  img {
    width: 40px;
    height: 40px;
    border-radius: 50px;
  }
`
export const TitleText = styled.p`
  font-family: 'Roboto';
  font-weight: 500;
`

export const HeadingContainer = styled.div`
  display: flex;
  align-items: center;
  margin-top: 50px;
  gap: 10px;
  font-family: 'Roboto';
  padding: 10px;
  padding-left: 30px;
  padding-bottom: 0px;
  background-color: ${({isDarkTheme}) => (isDarkTheme ? '#231f20' : '#f9f9f9')};
  color: ${({isDarkTheme}) => (isDarkTheme ? '#f9f9f9' : '#181818')};
`
export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
`

export const FailureViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  text-align: center;
  color: ${({isDarkTheme}) => (isDarkTheme ? 'white' : 'black')};
  background-color: ${({isDarkTheme}) => (isDarkTheme ? '#181818' : '#ebebeb')};

  img {
    width: 50%;
    margin-right: 70px;
    max-width: 300px;
  }

  p {
    font-size: 16px;
    color: #475569;
    font-weight: 500;
    width: 35%;
  }

  button {
    margin-top: 10px;
    padding: 10px 20px;
    border: none;
    background-color: #4f46e5;
    cursor: pointer;
    color: white;
    border-radius: 5px;
    font-size: 16px;
  }
`
export const PageOptionsAndVideosContainer = styled.div`
  background-color: none;
`

export const HeadingAndVideosContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 16%;
  background-color: ${({isDarkTheme}) => (isDarkTheme ? '#181818' : '#f9f9f9')};
`

export const ViewsAndLikeButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;

  p {
    color: #616e7c;
    font-size: 14px;
  }
`

export const ButtonContainer = styled.div`
  display: flex;
  gap: 8px;
`
export const HorizontalLine = styled.hr`
  color: ${({isDarkTheme}) => (isDarkTheme ? 'white' : 'black')};
  width: 100%;
`

export const ImageTextContainerListItem = styled.div`
  display: flex;
  gap: 10px;

  img {
    width: 35px;
    height: 35px;
    margin-top: 15px;
  }
`

export const TextContainer = styled.div`
  p {
    font-family: 'Roboto';
  }
`
export const LikeButtonContainer = styled.div`
  display: flex;
  align-items: center;
`
export const ButtonListItem = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 500;
  background-color: transparent;
  border: none;
  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};

  &:hover {
    color: #4f46e5;
    cursor: pointer;
  }
`
