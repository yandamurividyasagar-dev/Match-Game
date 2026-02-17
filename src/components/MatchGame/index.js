import {Component} from 'react'
import TabItem from '../TabItem'
import ThumbnailItem from '../ThumbnailItem'
import './index.css'

class MatchGame extends Component {
  state = {
    score: 0,
    time: 60,
    activeTabId: 'FRUIT',
    matchImageUrl: '',
    isGameOver: false,
  }

  componentDidMount() {
    const {imagesList} = this.props
    this.setState({matchImageUrl: imagesList[0].imageUrl})
    this.timerId = setInterval(this.decrementTime, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  decrementTime = () => {
    this.setState(prevState => {
      if (prevState.time === 1) {
        clearInterval(this.timerId)
        return {time: 0, isGameOver: true}
      }
      return {time: prevState.time - 1}
    })
  }

  changeTab = tabId => {
    this.setState({activeTabId: tabId})
  }

  clickThumbnail = id => {
    const {imagesList} = this.props
    const {matchImageUrl} = this.state

    const clickedImage = imagesList.find(each => each.id === id)

    if (clickedImage.imageUrl === matchImageUrl) {
      const randomImage =
        imagesList[Math.floor(Math.random() * imagesList.length)]

      this.setState(prevState => ({
        score: prevState.score + 1,
        matchImageUrl: randomImage.imageUrl,
      }))
    } else {
      clearInterval(this.timerId)
      this.setState({isGameOver: true})
    }
  }

  playAgain = () => {
    const {imagesList} = this.props
    this.setState(
      {
        score: 0,
        time: 60,
        activeTabId: 'FRUIT',
        matchImageUrl: imagesList[0].imageUrl,
        isGameOver: false,
      },
      () => {
        this.timerId = setInterval(this.decrementTime, 1000)
      },
    )
  }

  renderGameView = () => {
    const {tabsList, imagesList} = this.props
    const {activeTabId, matchImageUrl} = this.state

    const filteredImages = imagesList.filter(
      each => each.category === activeTabId,
    )

    return (
      <>
        <img src={matchImageUrl} alt="match" className="match-image" />

        {/* Tabs List */}
        <ul className="tabs-container">
          {tabsList.map(each => (
            <TabItem
              key={each.tabId}
              tabDetails={each}
              isActive={activeTabId === each.tabId}
              onChangeTab={this.changeTab}
            />
          ))}
        </ul>

        {/* Thumbnails List */}
        <ul className="thumbnails-container">
          {filteredImages.map(each => (
            <ThumbnailItem
              key={each.id}
              imageDetails={each}
              onClickThumbnail={this.clickThumbnail}
            />
          ))}
        </ul>
      </>
    )
  }

  renderScoreCard = () => {
    const {score} = this.state

    return (
      <div className="score-card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
          alt="trophy"
        />
        <p className="Score">Your Score</p>
        <p>{score}</p>
        <button type="button" onClick={this.playAgain}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
            alt="reset"
          />
          Play Again
        </button>
      </div>
    )
  }

  render() {
    const {score, time, isGameOver} = this.state

    return (
      <div className="app-bg">
        <nav className="navbar">
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
            alt="website logo"
            className="logo"
          />

          <ul className="nav-items">
            <li className="score-container">
              <p className="score-label">Score:</p>
              <p className="score-value">{score}</p>
            </li>

            <li className="timer-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
                alt="timer"
                className="timer-icon"
              />
              <p className="timer-text">{time} sec</p>
            </li>
          </ul>
        </nav>

        <div className="game-container">
          {isGameOver ? this.renderScoreCard() : this.renderGameView()}
        </div>
      </div>
    )
  }
}

export default MatchGame
