import styled from 'styled-components'

export const HomeBgContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const HomeContainer = styled.div`
  display: flex;
  background-color: ${({isDarkTheme}) => (isDarkTheme ? '#181818' : '#ebebeb')};
`

export const PageContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 16%;
  width: 84%;
  padding-right: 20px;
  margin-top: 60px;
  background-color: ${({isDarkTheme}) => (isDarkTheme ? '#181818' : '#ebebeb')};
`

export const PremiumAdContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  height: 240px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

export const PremiumContainerHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const WebsiteLogoPremium = styled.img`
  width: 110px;
`

export const GetItNowButton = styled.button`
  color: #1e293b;
  border: 2px solid #1e293b;
  border-radius: 4px;
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  background-color: transparent;
  height: 30px;
  width: 120px;
  cursor: pointer;

  &:hover {
    background-color: #1e293b;
    color: #ffffff;
  }
`

export const AdTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

export const SearchBarAndVideosContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  background-color: ${({isDarkTheme}) => (isDarkTheme ? '#181818' : '#ebebeb')};
`

export const SearchBarIconContainer = styled.div`
  border: 1px solid #000000;
  border-radius: 6px;
  display: flex;
  width: 40%;
  justify-content: space-between;
  align-items: center;
  padding: 5px;
  background-color: ${({isDarkTheme}) => (isDarkTheme ? '#333' : '#ffffff')};
`

export const SearchInput = styled.input`
  color: black;
  padding: 8px;
  outline: none;
  flex-grow: 1;
  border: none;

  &::placeholder {
    color: #757575;
  }
`

export const SearchIconButton = styled.button`
  background-color: #cccccc;
  border: none;
  padding: 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const VideosUnorderedList = styled.ul`
  padding: 0px;
  display: flex;
  flex-wrap: wrap;
  list-style-type: none;
  gap: 15px;
  margin-top: 20px;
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

export const NoResults = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  align-items: center;
  color: ${({isDarkTheme}) => (isDarkTheme ? 'white' : 'black')};
  justify-content: center;

  p {
    font-size: 16px;
    color: #475569;
    font-weight: 500;
  }

  h1 {
    font-size: 22px;
  }

  img {
    width: 25%;
    max-width: 280px;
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

/*

import styled from 'styled-components'

export const HomeBgContainer = styled.div`
 display: flex;
 flex-direction: column;
`
export const HomeContainer = styled.div`
  display: flex;
  background-color: ${({theme}) => (theme.isDark ? '#0f0f0f' : '#ffffff')};
`

export const PageContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 16%;
  width: 84%;
  padding-right: 20px;
  margin-top: 60px;
  background-color: ${({theme}) => (theme.isDark ? '#0f0f0f' : '#ffffff')};
`

export const PremiumAdContainer = styled.div`
  background-image: url("https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png");
  background-size: cover;
  height: 240px;
  padding: 10px;
`

export const PremiumContainerHeader = styled.div`
  display: flex;
  justify-content: space-between;
`

export const WebsiteLogoPremium = styled.img`
  width: 110px;
`
export const GetItNowButton = styled.button`
  color: #1e293b;
  border: 2px solid #1e293b;
  border-radius: 4px;
  font-family: 'Roboto';
  font-weight: 700;
  background-color: transparent;
  height: 26px;
  width: 100px;
`

export const AdTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`

export const SearchBarAndVideosContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  background-color: #ebebeb;
  background-color: ${({theme}) => (theme.isDark ? '#0f0f0f' : '#ffffff')};
`

export const SearchBarIconContainer = styled.div`
  border: 1px solid black;
  border-radius: 6px;
  display: flex;
  width: 40%;
  justify-content: space-between;
`

export const SearchInput = styled.input`
  border: none;
  padding: 6px;
  padding-left: 10px;
  width:100%;
`
export const SearchIconButton = styled.button`
  background-color: #cccccc;
  border: none;
`
export const VideosUnorderedList = styled.ul`
  padding: 0px;
  display: flex;
  flex-wrap: wrap;
  list-style-type: none;
  gap: 10px;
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
`


*/
