import { useState } from 'react'
import '../styles/Activities.css'

const ACTIVITIES = [
  { id: 1, name: 'Party at the Club', energyCost: 20, followers: 200, fun: 'High', duration: '2 hours' },
  { id: 2, name: 'Photoshoot', energyCost: 25, followers: 500, fun: 'Medium', duration: '3 hours' },
  { id: 3, name: 'Networking Event', energyCost: 15, followers: 300, fun: 'Low', duration: '1 hour' },
  { id: 4, name: 'Social Media Content', energyCost: 10, followers: 400, fun: 'Medium', duration: '45 mins' },
  { id: 5, name: 'Red Carpet Event', energyCost: 30, followers: 1000, fun: 'High', duration: '4 hours' },
  { id: 6, name: 'Rest & Recharge', energyCost: -50, followers: 0, fun: 'Relaxing', duration: '8 hours' }
]

function Activities({ playerData, onUpdatePlayer }) {
  const [message, setMessage] = useState('')

  const doActivity = (activity) => {
    const newEnergy = Math.max(0, Math.min(playerData.maxEnergy, playerData.energy + activity.energyCost))
    const newFollowers = playerData.followers + activity.followers

    onUpdatePlayer({
      energy: newEnergy,
      followers: newFollowers
    })

    if (activity.energyCost < 0) {
      setMessage(`😴 You took a break and recharged!`)
    } else {
      setMessage(`✨ Completed ${activity.name}! Gained ${activity.followers} followers!`)
    }
    
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className="activities-container">
      <h2>Activities</h2>
      
      {message && <div className="message">{message}</div>}
      
      <div className="activities-grid">
        {ACTIVITIES.map(activity => (
          <div key={activity.id} className="activity-card">
            <h3>{activity.name}</h3>
            <div className="activity-info">
              <p><strong>Energy:</strong> {activity.energyCost > 0 ? '+' : ''}{activity.energyCost}</p>
              <p><strong>Followers:</strong> +{activity.followers}</p>
              <p><strong>Fun:</strong> {activity.fun}</p>
              <p><strong>Duration:</strong> {activity.duration}</p>
            </div>
            <button 
              className="btn-activity"
              onClick={() => doActivity(activity)}
              disabled={playerData.energy < Math.abs(activity.energyCost)}
            >
              Do Activity
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Activities
