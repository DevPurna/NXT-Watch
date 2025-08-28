import {Component} from 'react'
import ThemeContext from './ThemeContext'

class ThemeProvider extends Component {
  state = {
    isDarkTheme: false,
    savedVideos: [],
  }

  toggleTheme = () => {
    this.setState(prevState => ({isDarkTheme: !prevState.isDarkTheme}))
  }

  updateSavedVideos = video => {
    this.setState(prevState => {
      const isAlreadySaved = prevState.savedVideos.some(v => v.id === video.id)

      if (isAlreadySaved) {
        return {
          savedVideos: prevState.savedVideos.filter(v => v.id !== video.id), // Remove if already saved
        }
      }

      return {
        savedVideos: [...prevState.savedVideos, video], // Add if not saved
      }
    })
  }

  render() {
    const {isDarkTheme, savedVideos} = this.state
    const {children} = this.props // ✅ Get values from state first

    return (
      <ThemeContext.Provider
        value={{
          isDarkTheme,
          toggleTheme: this.toggleTheme,
          savedVideos,
          updateSavedVideos: this.updateSavedVideos,
        }}
      >
        {children}
      </ThemeContext.Provider>
    )
  }
}

export default ThemeProvider
