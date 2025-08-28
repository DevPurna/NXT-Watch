import {Component} from 'react'
import {MdVideoLibrary} from 'react-icons/md'
import ThemeContext from '../../context/ThemeContext'
import PageOptions from '../PageOptions'
import SavedVideosVideoCard from '../SavedVideosVideoCard'
import {
  SavedBgContainer,
  PageOptionsAndVideosContainer,
  HeadingAndVideosContainer,
  HeadingContainer,
  VideosUnorderedList,
  FailureViewContainer,
} from './styledComponents' // Ensure these styles exist

class SavedVideos extends Component {
  renderFailureView = isDarkTheme => (
    <FailureViewContainer isDarkTheme={isDarkTheme}>
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
        alt="no saved videos"
      />
      <h1>No saved videos found</h1>
      <p>You can save your videos while watching them</p>
    </FailureViewContainer>
  )

  renderContentBasedOnStatus = (savedVideos, isDarkTheme) => {
    if (savedVideos.length === 0) {
      return this.renderFailureView(isDarkTheme)
    }

    return (
      <VideosUnorderedList isDarkTheme={isDarkTheme}>
        {savedVideos.map(video => (
          <SavedVideosVideoCard key={video.id} videoData={video} />
        ))}
      </VideosUnorderedList>
    )
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {({savedVideos, isDarkTheme}) => (
          <SavedBgContainer isDarkTheme={isDarkTheme}>
            <PageOptionsAndVideosContainer>
              <PageOptions />
              <HeadingAndVideosContainer isDarkTheme={isDarkTheme}>
                <HeadingContainer isDarkTheme={isDarkTheme}>
                  <MdVideoLibrary
                    style={{
                      color: 'red',
                      backgroundColor: 'black',
                      borderRadius: '50px',
                      padding: '10px',
                      width: '45px',
                      height: '45px',
                    }}
                  />
                  <h1>Saved Videos</h1>
                </HeadingContainer>
                {this.renderContentBasedOnStatus(savedVideos, isDarkTheme)}
              </HeadingAndVideosContainer>
            </PageOptionsAndVideosContainer>
          </SavedBgContainer>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default SavedVideos
