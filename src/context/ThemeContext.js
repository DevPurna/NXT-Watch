import {createContext} from 'react'

const ThemeContext = createContext({
  isDarkTheme: false,
  toggleTheme: () => {},
  savedVideos: [], // Default empty saved videos list
  addToSavedVideos: () => {},
  removeFromSavedVideos: () => {},
})

export default ThemeContext
