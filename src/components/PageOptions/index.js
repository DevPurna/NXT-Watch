import {useContext} from 'react'
import {MdVideoLibrary, MdHome} from 'react-icons/md'
import {SiFireship} from 'react-icons/si'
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

const PageOptions = () => {
  const {isDarkTheme} = useContext(ThemeContext)

  return (
    <PageOptionsContainer isDarkTheme={isDarkTheme}>
      <SidebarUnorderedList>
        <SidebarList>
          <LinkContainer to="/" isDarkTheme={isDarkTheme}>
            <MdHome /> Home
          </LinkContainer>
        </SidebarList>
        <SidebarList>
          <LinkContainer to="/trending" isDarkTheme={isDarkTheme}>
            <SiFireship /> Trending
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
            alt="Facebook"
          />
          <SocialImage
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
            alt="Twitter"
          />
          <SocialImage
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
            alt="LinkedIn"
          />
        </ContactUsImagesContainer>
        <TextPara>Enjoy! Now see your channels and recommendations!</TextPara>
      </ContactUsContainer>
    </PageOptionsContainer>
  )
}

export default PageOptions
