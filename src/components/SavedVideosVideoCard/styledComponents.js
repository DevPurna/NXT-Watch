import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const VideoListItem = styled.li`
  list-style-type: none;
  width: 340px;
  margin-bottom: 10px;
  margin-right: 10px;
  width: 90%;
`
export const LinkContainer = styled(Link)`
  text-decoration: none;
  display: flex;
  gap: 10px;
`
export const ThumbNailImage = styled.img`
  width: 340px;
  height: 180px;
  margin-bottom: 6px;
`

export const ImageTextContainerListItem = styled.div`
  display: flex;
  gap: 8px;
`
export const ProfileImage = styled.img`
  width: 35px;
  height: 35px;
`
export const TextContainerListItem = styled.div`
  display: flex;
  flex-direction: column;
  color: ${({isDarkTheme}) => (isDarkTheme ? '#f9f9f9' : '#181818')};
`
export const ViewCountPublishedAtCont = styled.div`
  display: flex;
  color: #7e858e;
  gap: 10px;
`
export const ListItemText = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  margin: 0px;
  margin-bottom: 8px;
`
export const ListItemTextDate = styled.p`
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 500;
  margin: 0px;
  margin-bottom: 6px;
`
