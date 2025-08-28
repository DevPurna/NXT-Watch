import {Component} from 'react'
import ReactPlayer from 'react-player'
import {withRouter} from 'react-router-dom' // Import withRouter to access URL params
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {formatDistanceToNowStrict} from 'date-fns'
import {BiLike, BiDislike} from 'react-icons/bi'
import {MdPlaylistAdd} from 'react-icons/md'
import ThemeContext from '../../context/ThemeContext'
import PageOptions from '../PageOptions'

import {
  VideoDetailsBgContainer,
  VideoDetailsCont,
  FailureViewContainer,
  LoaderContainer,
  PageOptionsAndVideosContainer,
  HeadingAndVideosContainer,
  ViewsAndLikeButtonContainer,
  ImageTextContainerListItem,
  TextContainer,
  TitleText,
  HorizontalLine,
  LikeButtonContainer,
  ButtonListItem,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoDetails extends Component {
  state = {
    videoData: null, // Single video object
    apiStatus: apiStatusConstants.initial,
    isActiveLike: false,
    isActiveDislike: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const {match} = this.props
    const {id} = match.params // Extract ID from URL

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/${id}` // Use dynamic ID in API URL

    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = {
        id: fetchedData.video_details.id,
        title: fetchedData.video_details.title,
        videoUrl: fetchedData.video_details.video_url,
        thumbnailUrl: fetchedData.video_details.thumbnail_url,
        viewCount: fetchedData.video_details.view_count,
        publishedAt: fetchedData.video_details.published_at,
        description: fetchedData.video_details.description,
        channel: {
          name: fetchedData.video_details.channel.name,
          profileImageUrl: fetchedData.video_details.channel.profile_image_url,
          subscriberCount: fetchedData.video_details.channel.subscriber_count,
        },
      }
      this.setState({
        videoData: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickLike = () => {
    this.setState(prevState => ({
      isActiveLike: !prevState.isActiveLike,
      isActiveDislike: prevState.isActiveLike
        ? prevState.isActiveDislike
        : false,
    }))
  }

  onClickDisLike = () => {
    this.setState(prevState => ({
      isActiveDislike: !prevState.isActiveDislike,
      isActiveLike: prevState.isActiveDislike ? prevState.isActiveLike : false,
    }))
  }

  onClickSave = (videoData, updateSavedVideos) => {
    updateSavedVideos(videoData) // Call updateSavedVideos with videoData
  }

  renderVideoDetails = (isDarkTheme, savedVideos, updateSavedVideos) => {
    const {videoData, isActiveLike, isActiveDislike} = this.state
    if (!videoData) return null

    const isSaved = savedVideos.some(video => video.id === videoData.id)

    return (
      <VideoDetailsCont isDarkTheme={isDarkTheme}>
        <ReactPlayer
          url={videoData.videoUrl}
          controls
          width="100%"
          height="500px"
        />
        <TitleText>{videoData.title}</TitleText>
        <ViewsAndLikeButtonContainer>
          <p>
            {videoData.viewCount} views •
            {`${formatDistanceToNowStrict(
              new Date(videoData.publishedAt),
            )} ago`}
          </p>
          <LikeButtonContainer>
            <ButtonListItem
              type="button"
              isActive={isActiveLike}
              onClick={this.onClickLike}
            >
              <BiLike /> Like
            </ButtonListItem>
            <ButtonListItem
              type="button"
              isActive={isActiveDislike}
              onClick={this.onClickDisLike}
            >
              <BiDislike /> Dislike
            </ButtonListItem>
            <ButtonListItem
              type="button"
              isActive={isSaved}
              onClick={() => this.onClickSave(videoData, updateSavedVideos)}
            >
              <MdPlaylistAdd /> {isSaved ? 'Saved' : 'Save'}
            </ButtonListItem>
          </LikeButtonContainer>
        </ViewsAndLikeButtonContainer>
        <HorizontalLine isDarkTheme={isDarkTheme} />
        <ImageTextContainerListItem>
          <img src={videoData.channel.profileImageUrl} alt="channel logo" />
          <TextContainer>
            <p>{videoData.channel.name}</p>
            <p>{videoData.channel.subscriberCount} subscribers</p>
            <p>{videoData.description}</p>
          </TextContainer>
        </ImageTextContainerListItem>
      </VideoDetailsCont>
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
      <button type="button" onClick={this.getVideoDetails}>
        Retry
      </button>
    </FailureViewContainer>
  )

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </LoaderContainer>
  )

  renderContentBasedOnStatus = (
    isDarkTheme,
    savedVideos,
    updateSavedVideos,
  ) => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVideoDetails(
          isDarkTheme,
          savedVideos,
          updateSavedVideos,
        )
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
        {({isDarkTheme, savedVideos, updateSavedVideos}) => (
          <VideoDetailsBgContainer isDarkTheme={isDarkTheme}>
            <PageOptionsAndVideosContainer>
              <PageOptions />
              <HeadingAndVideosContainer isDarkTheme={isDarkTheme}>
                {this.renderContentBasedOnStatus(
                  isDarkTheme,
                  savedVideos,
                  updateSavedVideos,
                )}
              </HeadingAndVideosContainer>
            </PageOptionsAndVideosContainer>
          </VideoDetailsBgContainer>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default withRouter(VideoDetails) // Use withRouter to get access to URL params
