import { useState } from 'react'
import '../styles/Dating.css'

const POTENTIAL_PARTNERS = [
  { id: 1, name: 'Alex', description: 'Mysterious and charming', status: 'Not interested' },
  { id: 2, name: 'Jordan', description: 'Athletic and fun-loving', status: 'Not interested' },
  { id: 3, name: 'Taylor', description: 'Artistic and passionate', status: 'Not interested' },
  { id: 4, name: 'Morgan', description: 'Ambitious and driven', status: 'Not interested' }
]

function Dating({ playerData, onUpdatePlayer }) {
  const [interactions, setInteractions] = useState({})
  const [message, setMessage] = useState('')

  const interact = (partner) => {
    const currentLevel = interactions[partner.id] || 0
    const newLevel = Math.min(currentLevel + 1, 5)
    
    setInteractions({
      ...interactions,
      [partner.id]: newLevel
    })

    if (newLevel === 5) {
      setMessage(`💕 ${partner.name} is now your partner!`)
      onUpdatePlayer({
        relationships: {
          romance: [...(playerData.relationships?.romance || []), partner.name],
          friendships: playerData.relationships?.friendships
        }
      })
    } else {
      setMessage(`💕 ${partner.name} is getting closer to you...`)
    }
    
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className="dating-container">
      <h2>Dating & Relationships</h2>
      
      {message && <div className="message">{message}</div>}
      
      <div className="partners-grid">
        {POTENTIAL_PARTNERS.map(partner => (
          <div key={partner.id} className="partner-card">
            <div className="partner-avatar">👤</div>
            <h3>{partner.name}</h3>
            <p className="description">{partner.description}</p>
            
            <div className="relationship-bar">
              <div className="hearts">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={`heart ${i < (interactions[partner.id] || 0) ? 'filled' : ''}`}>💕</span>
                ))}
              </div>
            </div>
            
            <button 
              className="btn-interact"
              onClick={() => interact(partner)}
            >
              Interact
            </button>
          </div>
        ))}
      </div>
      
      <div className="relationships-section">
        <h3>Your Relationships</h3>
        {playerData.relationships?.romance?.length > 0 ? (
          <ul>
            {playerData.relationships.romance.map((name, i) => (
              <li key={i}>💕 {name}</li>
            ))}
          </ul>
        ) : (
          <p>No relationships yet. Start interacting with NPCs!</p>
        )}
      </div>
    </div>
  )
}

export default Dating
