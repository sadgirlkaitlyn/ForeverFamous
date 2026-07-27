import { useState, useEffect } from 'react'
import Login from './pages/Login'
import CharacterCreator from './pages/CharacterCreator'
import GameDashboard from './pages/GameDashboard'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('login')
  const [playerData, setPlayerData] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Load saved data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('foreverFamousPlayer')
    if (savedData) {
      const data = JSON.parse(savedData)
      setPlayerData(data)
      setIsLoggedIn(true)
      setCurrentPage('game')
    }
  }, [])

  const handleLogin = (credentials) => {
    // Simple login simulation
    console.log('Login:', credentials)
    setIsLoggedIn(true)
    setCurrentPage('character-creator')
  }

  const handleCharacterCreated = (character) => {
    const newPlayerData = {
      character,
      money: 5000,
      premiumCurrency: 100,
      energy: 100,
      maxEnergy: 100,
      fame: 0,
      followers: 1000,
      relationships: {
        romance: [],
        friendships: []
      },
      career: {
        current: 'none',
        level: 0,
        experience: 0
      },
      inventory: [],
      activities: []
    }
    setPlayerData(newPlayerData)
    localStorage.setItem('foreverFamousPlayer', JSON.stringify(newPlayerData))
    setCurrentPage('game')
  }

  const handleUpdatePlayerData = (updatedData) => {
    setPlayerData(updatedData)
    localStorage.setItem('foreverFamousPlayer', JSON.stringify(updatedData))
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setPlayerData(null)
    setCurrentPage('login')
  }

  return (
    <div className="app">
      {currentPage === 'login' && <Login onLogin={handleLogin} />}
      {currentPage === 'character-creator' && <CharacterCreator onCharacterCreated={handleCharacterCreated} />}
      {currentPage === 'game' && playerData && (
        <GameDashboard 
          playerData={playerData} 
          onUpdatePlayerData={handleUpdatePlayerData}
          onLogout={handleLogout}
        />
      )}
    </div>
  )
}

export default App
