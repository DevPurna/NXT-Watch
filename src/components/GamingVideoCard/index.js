import {
  VideoListItem,
  ThumbNailImage,
  ListItemText,
  ListItemTextDate,
  LinkContainer,
} from './styledComponents'

import ThemeContext from '../../context/ThemeContext'

const VideoCard = props => {
  const {videoData} = props
  const {title, thumbnailUrl, viewCount, id} = videoData
  return (
    <ThemeContext.Consumer>
      {({isDarkTheme}) => (
        <VideoListItem>
          <LinkContainer to={`/videos/${id}`}>
            <ThumbNailImage src={thumbnailUrl} alt="video thumbnail" />
            <ListItemText isDarkTheme={isDarkTheme}>{title}</ListItemText>
            <ListItemTextDate>{viewCount} Watching Worldwide</ListItemTextDate>
          </LinkContainer>
        </VideoListItem>
      )}
    </ThemeContext.Consumer>
  )
}
export default VideoCard
