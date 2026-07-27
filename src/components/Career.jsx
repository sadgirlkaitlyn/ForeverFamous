import { useState } from 'react'
import '../styles/Career.css'

const CAREERS = [
  { id: 1, name: 'Model', baseSalary: 500, energyCost: 30, fame: 50 },
  { id: 2, name: 'Influencer', baseSalary: 800, energyCost: 20, fame: 75 },
  { id: 3, name: 'Actor', baseSalary: 1000, energyCost: 40, fame: 100 },
  { id: 4, name: 'Singer', baseSalary: 1500, energyCost: 50, fame: 150 },
  { id: 5, name: 'Entrepreneur', baseSalary: 2000, energyCost: 35, fame: 120 }
]

function Career({ playerData, onUpdatePlayer }) {
  const [message, setMessage] = useState('')

  const startJob = (career) => {
    if (playerData.energy < career.energyCost) {
      setMessage('Not enough energy!')
      setTimeout(() => setMessage(''), 3000)
      return
    }

    const newMoney = playerData.money + career.baseSalary
    const newEnergy = playerData.energy - career.energyCost
    const newFame = playerData.fame + career.fame

    onUpdatePlayer({
      money: newMoney,
      energy: newEnergy,
      fame: newFame,
      career: {
        current: career.name,
        level: playerData.career?.level || 0,
        experience: (playerData.career?.experience || 0) + 10
      }
    })

    setMessage(`✨ Completed ${career.name} job! Earned $${career.baseSalary}`)
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className="career-container">
      <h2>Career Opportunities</h2>
      
      {message && <div className="message">{message}</div>}
      
      <div className="careers-grid">
        {CAREERS.map(career => (
          <div key={career.id} className="career-card">
            <h3>{career.name}</h3>
            <div className="career-info">
              <p><strong>Salary:</strong> ${career.baseSalary}</p>
              <p><strong>Energy Cost:</strong> {career.energyCost}</p>
              <p><strong>Fame Gain:</strong> {career.fame} ⭐</p>
            </div>
            <button 
              className="btn-job"
              onClick={() => startJob(career)}
              disabled={playerData.energy < career.energyCost}
            >
              Start Job
            </button>
          </div>
        ))}
      </div>
      
      <div className="current-career">
        <h3>Current Role</h3>
        <p>{playerData.career?.current === 'none' ? 'No active career' : `${playerData.career?.current} (Level ${playerData.career?.level})`}</p>
      </div>
    </div>
  )
}

export default Career
