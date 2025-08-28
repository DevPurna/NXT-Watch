import {formatDistanceToNowStrict} from 'date-fns'
import {
  VideoListItem,
  ThumbNailImage,
  ImageTextContainerListItem,
  ProfileImage,
  TextContainerListItem,
  ViewCountPublishedAtCont,
  ListItemText,
  ListItemTextDate,
  LinkContainer,
} from './styledComponents'
import ThemeContext from '../../context/ThemeContext'

const VideoCard = props => {
  const {videoData} = props
  const {title, thumbnailUrl, viewCount, publishedAt, channel, id} = videoData

  const formattedDate = `${formatDistanceToNowStrict(
    new Date(publishedAt),
  )} ago`

  return (
    <ThemeContext.Consumer>
      {({isDarkTheme}) => (
        <VideoListItem>
          <LinkContainer to={`/videos/${id}`}>
            <ThumbNailImage src={thumbnailUrl} alt="video thumbnail" />
            <ImageTextContainerListItem>
              <ProfileImage src={channel.profileImageUrl} alt="channel logo" />
              <TextContainerListItem isDarkTheme={isDarkTheme}>
                <ListItemText>{title}</ListItemText>
                <ListItemText>{channel.name}</ListItemText>
                <ViewCountPublishedAtCont>
                  <ListItemTextDate>
                    {viewCount} views • {formattedDate}
                  </ListItemTextDate>
                </ViewCountPublishedAtCont>
              </TextContainerListItem>
            </ImageTextContainerListItem>
          </LinkContainer>
        </VideoListItem>
      )}
    </ThemeContext.Consumer>
  )
}
export default VideoCard
