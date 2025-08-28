import {Component} from 'react'
import {MdVideoLibrary, MdHome} from 'react-icons/md'
import {SiFirebase} from 'react-icons/si'
import {TiHeart} from 'react-icons/ti'
import ThemeContext from '../../context/ThemeContext'

import {
  SidebarUnorderedList,
  PageOptionsContainer,
  LinkContainer,
  SidebarList,
  ContactUsContainer,
  ContactUsImagesContainer,
  SocialImage,
  Text,
  TextPara,
} from './styledComponents'

class PageOptions extends Component {
  render() {
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <PageOptionsContainer isDarkTheme={isDarkTheme}>
            <SidebarUnorderedList>
              <SidebarList>
                <LinkContainer to="/" isDarkTheme={isDarkTheme}>
                  <MdHome /> Home
                </LinkContainer>
              </SidebarList>
              <SidebarList>
                <LinkContainer to="/trending" isDarkTheme={isDarkTheme}>
                  <SiFirebase /> Trending
                </LinkContainer>
              </SidebarList>
              <SidebarList>
                <LinkContainer to="/gaming" isDarkTheme={isDarkTheme}>
                  <TiHeart /> Gaming
                </LinkContainer>
              </SidebarList>
              <SidebarList>
                <LinkContainer to="/saved-videos" isDarkTheme={isDarkTheme}>
                  <MdVideoLibrary /> Saved Videos
                </LinkContainer>
              </SidebarList>
            </SidebarUnorderedList>

            <ContactUsContainer>
              <Text>CONTACT US</Text>
              <ContactUsImagesContainer>
                <SocialImage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                />
                <SocialImage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt="twitter logo"
                />
                <SocialImage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linked in logo"
                />
              </ContactUsImagesContainer>
              <TextPara>
                Enjoy! Now to see your channels and recommendations!
              </TextPara>
            </ContactUsContainer>
          </PageOptionsContainer>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default PageOptions
