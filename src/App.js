import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import Header from './components/Header'
import VideoDetails from './components/VideoDetails'

import ThemeContext from './context/ThemeContext'
import './App.css'

class App extends Component {
  render() {
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <div className={isDarkTheme ? 'dark-theme' : 'light-theme'}>
            <Header />
            <Switch>
              <Route exact path="/login" component={LoginForm} />
              <ProtectedRoute exact path="/" component={Home} />
              <ProtectedRoute exact path="/trending" component={Trending} />
              <ProtectedRoute exact path="/gaming" component={Gaming} />
              <ProtectedRoute
                exact
                path="/saved-videos"
                component={SavedVideos}
              />
              <ProtectedRoute
                exact
                path="/videos/:id"
                component={VideoDetails}
              />
              <Route exact path="/not-found" component={NotFound} />
              <Redirect to="/not-found" />
            </Switch>
          </div>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default App
