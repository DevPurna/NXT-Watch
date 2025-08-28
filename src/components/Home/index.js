import {Component} from 'react'
import {IoIosSearch} from 'react-icons/io'
import {MdCancel} from 'react-icons/md'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import ThemeContext from '../../context/ThemeContext' // Import ThemeContext
import Header from '../Header'
import HomeVideoCard from '../HomeVideoCard'
import PageOptions from '../PageOptions'

import {
  HomeBgContainer,
  HomeContainer,
  PremiumAdContainer,
  PremiumContainerHeader,
  WebsiteLogoPremium,
  PageContentContainer,
  GetItNowButton,
  AdTextContainer,
  SearchBarAndVideosContainer,
  SearchBarIconContainer,
  SearchInput,
  SearchIconButton,
  VideosUnorderedList,
  LoaderContainer,
  FailureViewContainer,
  NoResults,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    videosList: [],
    searchInput: '',
    showPremiumAd: true,
  }

  componentDidMount() {
    this.getVideosData()
  }

  getVideosData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.videos.map(eachItem => ({
        title: eachItem.title,
        id: eachItem.id,
        thumbnailUrl: eachItem.thumbnail_url,
        viewCount: eachItem.view_count,
        publishedAt: eachItem.published_at,
        channel: {
          name: eachItem.channel.name,
          profileImageUrl: eachItem.channel.profile_image_url,
        },
      }))
      this.setState({
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  hidePremiumAd = () => {
    this.setState({showPremiumAd: false})
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onSearch = () => {
    this.getVideosData()
  }

  renderPremiumAdContainer = () => {
    const {showPremiumAd} = this.state
    if (!showPremiumAd) return null

    return (
      <PremiumAdContainer data-testid="banner">
        <PremiumContainerHeader>
          <WebsiteLogoPremium
            alt="nxt watch logo"
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          />
          <button
            type="button"
            data-testid="close"
            onClick={this.hidePremiumAd}
          >
            <MdCancel style={{cursor: 'pointer'}} />
          </button>
        </PremiumContainerHeader>
        <AdTextContainer>
          <p>Buy Nxt Watch Premium prepaid plans with UPI</p>
          <GetItNowButton>GET IT NOW</GetItNowButton>
        </AdTextContainer>
      </PremiumAdContainer>
    )
  }

  renderSearchBarAndVideos = () => {
    const {videosList, searchInput} = this.state

    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <SearchBarAndVideosContainer isDarkTheme={isDarkTheme}>
            <SearchBarIconContainer>
              <SearchInput
                type="search"
                placeholder="Search"
                value={searchInput}
                onChange={this.onChangeSearchInput}
                isDarkTheme={isDarkTheme}
              />
              <SearchIconButton
                data-testid="searchButton"
                onClick={this.onSearch}
                type="button"
              >
                <IoIosSearch />
              </SearchIconButton>
            </SearchBarIconContainer>

            {videosList.length === 0 ? (
              <NoResults isDarkTheme={isDarkTheme}>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                  alt="no videos"
                />
                <h1>No Search results found</h1>
                <p>Try Different key words or remove search filters.</p>
                <button type="button" onClick={this.getVideosData}>
                  Retry
                </button>
              </NoResults>
            ) : (
              <VideosUnorderedList>
                {videosList.map(video => (
                  <HomeVideoCard videoData={video} key={video.id} />
                ))}
              </VideosUnorderedList>
            )}
          </SearchBarAndVideosContainer>
        )}
      </ThemeContext.Consumer>
    )
  }

  renderVideosFailureView = () => (
    <ThemeContext.Consumer>
      {({isDarkTheme}) => (
        <FailureViewContainer isDarkTheme={isDarkTheme}>
          <img
            src={
              isDarkTheme
                ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
            }
            alt="failure view"
          />
          <h1>Oops! Something Went Wrong</h1>
          <p>
            We are having some trouble completing your request. Please try
            again.
          </p>
          <button type="button" onClick={this.getVideosData}>
            Retry
          </button>
        </FailureViewContainer>
      )}
    </ThemeContext.Consumer>
  )

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </LoaderContainer>
  )

  renderPageContent = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSearchBarAndVideos()
      case apiStatusConstants.failure:
        return this.renderVideosFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <HomeBgContainer>
            <Header />
            <HomeContainer data-testid="home" isDarkTheme={isDarkTheme}>
              <PageOptions />
              <PageContentContainer>
                {this.renderPremiumAdContainer()}
                {this.renderPageContent()}
              </PageContentContainer>
            </HomeContainer>
          </HomeBgContainer>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Home

/*

import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {IoIosSearch} from 'react-icons/io'
import {RxCross2} from 'react-icons/rx'
import Header from '../Header'
import VideoCard from '../VideoCard'
import PageOptions from '../PageOptions'

import {
  HomeBgContainer,
  HomeContainer,
  PremiumAdContainer,
  PremiumContainerHeader,
  WebsiteLogoPremium,
  PageContentContainer,
  GetItNowButton,
  AdTextContainer,
  SearchBarAndVideosContainer,
  SearchBarIconContainer,
  SearchInput,
  SearchIconButton,
  VideosUnorderedList,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    videosList: [],
    isDarkTheme: false,
    searchInput: '',
    showPremiumAd: true, // State to manage Premium Ad visibility
  }

  componentDidMount() {
    this.getVideosData()
  }

  toggleTheme = () => {
    this.setState(prevState => ({isDarkTheme: !prevState.isDarkTheme}))
  }

  getVideosData = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })
    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.videos.map(eachItem => ({
        title: eachItem.title,
        id: eachItem.id,
        thumbnailUrl: eachItem.thumbnail_url,
        viewCount: eachItem.view_count,
        publishedAt: eachItem.published_at,
        channel: {
          name: eachItem.channel.name,
          profileImageUrl: eachItem.channel.profile_image_url,
        },
      }))
      this.setState({
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  hidePremiumAd = () => {
    this.setState({showPremiumAd: false})
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onSearch = () => {
    this.getVideosData()
  }

  renderPremiumAdContainer = () => {
    const {showPremiumAd} = this.state
    if (!showPremiumAd) return null

    return (
      <PremiumAdContainer>
        <PremiumContainerHeader>
          <WebsiteLogoPremium
            alt="website logo"
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          />
          <RxCross2 onClick={this.hidePremiumAd} style={{cursor: 'pointer'}} />
        </PremiumContainerHeader>
        <AdTextContainer>
          <p>Buy Nxt Watch Premium prepaid plans with UPI</p>
          <GetItNowButton>GET IT NOW</GetItNowButton>
        </AdTextContainer>
      </PremiumAdContainer>
    )
  }

  renderSearchBarAndVideos = () => {
    const {videosList, searchInput} = this.state

    return (
      <SearchBarAndVideosContainer>
        <SearchBarIconContainer>
          <SearchInput
            type="search"
            placeholder="Search"
            value={searchInput}
            onChange={this.onChangeSearchInput}
          />
          <SearchIconButton onClick={this.onSearch}>
            <IoIosSearch />
          </SearchIconButton>
        </SearchBarIconContainer>
        <VideosUnorderedList>
          {videosList.map(video => (
            <VideoCard videoData={video} key={video.id} />
          ))}
        </VideosUnorderedList>
      </SearchBarAndVideosContainer>
    )
  }

  renderVideosFailureView = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure"
      />
      <p>Oops! Something went wrong. Please try again.</p>
      <button type="button" onClick={this.getVideosData}>
        Retry
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div className="products-loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  renderPageContent = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSearchBarAndVideos()
      case apiStatusConstants.failure:
        return this.renderVideosFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    const {isDarkTheme} = this.state
    return (
      <HomeBgContainer>
        <Header isDarkTheme={isDarkTheme} toggleTheme={this.toggleTheme} />
        <HomeContainer isDarkTheme={isDarkTheme}>
          <PageOptions isDarkTheme={isDarkTheme} />
          <PageContentContainer>
            {this.renderPageContent()}
          </PageContentContainer>
        </HomeContainer>
      </HomeBgContainer>
    )
  }
}

export default Home


*/
