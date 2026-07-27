import { useState } from 'react'
import '../styles/GameDashboard.css'
import Career from '../components/Career'
import Dating from '../components/Dating'
import Activities from '../components/Activities'
import Profile from '../components/Profile'

function GameDashboard({ playerData, onUpdatePlayerData, onLogout }) {
  const [currentTab, setCurrentTab] = useState('profile')
  const [showSettings, setShowSettings] = useState(false)

  const handleUpdatePlayer = (updates) => {
    onUpdatePlayerData({ ...playerData, ...updates })
  }

  return (
    <div className="game-dashboard">
      <div className="game-header">
        <div className="header-top">
          <h1 className="game-title">FOREVER FAMOUS</h1>
          <button className="btn-settings" onClick={() => setShowSettings(!showSettings)}>⚙️</button>
        </div>
        
        <div className="stats-bar">
          <div className="stat">
            <span className="stat-label">MONEY</span>
            <span className="stat-value">${playerData.money?.toLocaleString()}</span>
          </div>
          <div className="stat">
            <span className="stat-label">💎 PREMIUM</span>
            <span className="stat-value">{playerData.premiumCurrency}</span>
          </div>
          <div className="stat">
            <span className="stat-label">⭐ FAME</span>
            <span className="stat-value">{playerData.fame}</span>
          </div>
          <div className="stat">
            <span className="stat-label">👥 FOLLOWERS</span>
            <span className="stat-value">{playerData.followers?.toLocaleString()}</span>
          </div>
          <div className="stat">
            <span className="stat-label">⚡ ENERGY</span>
            <span className="stat-value">{playerData.energy}/{playerData.maxEnergy}</span>
          </div>
        </div>
      </div>

      {showSettings && (
        <div className="settings-panel">
          <h3>Settings</h3>
          <button className="btn-logout" onClick={onLogout}>Logout</button>
          <button className="btn-close" onClick={() => setShowSettings(false)}>Close</button>
        </div>
      )}

      <div className="game-content">
        {currentTab === 'profile' && <Profile playerData={playerData} onUpdatePlayer={handleUpdatePlayer} />}
        {currentTab === 'career' && <Career playerData={playerData} onUpdatePlayer={handleUpdatePlayer} />}
        {currentTab === 'dating' && <Dating playerData={playerData} onUpdatePlayer={handleUpdatePlayer} />}
        {currentTab === 'activities' && <Activities playerData={playerData} onUpdatePlayer={handleUpdatePlayer} />}
      </div>

      <div className="navigation-tabs">
        <button 
          className={`tab ${currentTab === 'profile' ? 'active' : ''}`}
          onClick={() => setCurrentTab('profile')}
        >
          👤 PROFILE
        </button>
        <button 
          className={`tab ${currentTab === 'career' ? 'active' : ''}`}
          onClick={() => setCurrentTab('career')}
        >
          💼 CAREER
        </button>
        <button 
          className={`tab ${currentTab === 'dating' ? 'active' : ''}`}
          onClick={() => setCurrentTab('dating')}
        >
          💕 DATING
        </button>
        <button 
          className={`tab ${currentTab === 'activities' ? 'active' : ''}`}
          onClick={() => setCurrentTab('activities')}
        >
          🎮 ACTIVITIES
        </button>
      </div>
    </div>
  )
}

export default GameDashboard
