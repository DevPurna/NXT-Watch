import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const VideoListItem = styled.li`
  list-style-type: none;
  margin-bottom: 10px;
  margin-right: 10px;
`
export const LinkContainer = styled(Link)`
  text-decoration: none;
  display: flex;
  flex-direction: column;
`
export const ThumbNailImage = styled.img`
  width: 220px;
  height: 260px;
  margin-bottom: 6px;
`
export const ListItemText = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  margin: 0px;
  margin-bottom: 8px;
  color: ${({isDarkTheme}) => (isDarkTheme ? '#f9f9f9' : '#181818')};
`
export const ListItemTextDate = styled.p`
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 500;
  margin: 0px;
  margin-bottom: 6px;
  color: #7e858e;
`
