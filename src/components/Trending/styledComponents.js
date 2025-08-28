import styled from 'styled-components'

export const TrendingBgContainer = styled.div`
  background-color: none;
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

export const VideosUnorderedList = styled.ul`
  padding: 0px;
  display: flex;
  flex-wrap: wrap;
  list-style-type: none;
  gap: 15px;
  padding: 40px;
  background-color: ${({isDarkTheme}) => (isDarkTheme ? '#181818' : '#ffffff')};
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
