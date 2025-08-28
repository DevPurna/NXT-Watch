import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {SiFirebase} from 'react-icons/si'
import TrendingVideoCard from '../TrendingVideoCard'
import ThemeContext from '../../context/ThemeContext'
import PageOptions from '../PageOptions'

import {
  TrendingBgContainer,
  HeadingContainer,
  VideosUnorderedList,
  FailureViewContainer,
  LoaderContainer,
  PageOptionsAndVideosContainer,
  HeadingAndVideosContainer,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Trending extends Component {
  state = {
    videosList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getTrendingData()
  }

  getTrendingData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/trending'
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

  renderTrendingVideos = isDarkTheme => {
    const {videosList} = this.state

    return (
      <VideosUnorderedList isDarkTheme={isDarkTheme}>
        {videosList.map(video => (
          <TrendingVideoCard videoData={video} key={video.id} />
        ))}
      </VideosUnorderedList>
    )
  }

  renderFailureView = isDarkTheme => (
    <FailureViewContainer isDarkTheme={isDarkTheme}>
      <img
        src={
          isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        }
        alt="failure"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>
        We are having some trouble completing your request. Please try again.
      </p>
      <button type="button" onClick={this.getTrendingData}>
        Retry
      </button>
    </FailureViewContainer>
  )

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </LoaderContainer>
  )

  renderContentBasedOnStatus = isDarkTheme => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderTrendingVideos(isDarkTheme)
      case apiStatusConstants.failure:
        return this.renderFailureView(isDarkTheme)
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
          <TrendingBgContainer isDarkTheme={isDarkTheme}>
            <PageOptionsAndVideosContainer>
              <PageOptions />
              <HeadingAndVideosContainer isDarkTheme={isDarkTheme}>
                <HeadingContainer isDarkTheme={isDarkTheme}>
                  <SiFirebase
                    style={{
                      color: 'red',
                      backgroundColor: 'black',
                      borderRadius: '50px',
                      padding: '10px',
                      width: '45px',
                      height: '45px',
                    }}
                  />
                  <h1>Trending</h1>
                </HeadingContainer>
                {this.renderContentBasedOnStatus(isDarkTheme)}
              </HeadingAndVideosContainer>
            </PageOptionsAndVideosContainer>
          </TrendingBgContainer>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Trending
