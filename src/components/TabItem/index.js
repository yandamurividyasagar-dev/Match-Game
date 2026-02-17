import './index.css'

const TabItem = props => {
  const {tabDetails, isActive, onChangeTab} = props
  const {tabId, displayText} = tabDetails

  return (
    <li>
      <button
        type="button"
        className={isActive ? 'active-tab' : 'tab-btn'}
        onClick={() => onChangeTab(tabId)}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
