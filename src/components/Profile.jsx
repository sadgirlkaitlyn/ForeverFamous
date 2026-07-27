import '../styles/Profile.css'

function Profile({ playerData, onUpdatePlayer }) {
  return (
    <div className="profile-container">
      <h2>Your Profile</h2>
      
      <div className="profile-card">
        <div className="profile-avatar">
          <div 
            className="avatar-display"
            style={{
              backgroundColor: '#FDBCB4'
            }}
          >
            <p>Avatar Preview</p>
          </div>
        </div>
        
        <div className="profile-details">
          <div className="detail">
            <label>Name:</label>
            <p>{playerData.character?.name}</p>
          </div>
          
          <div className="detail">
            <label>Current Career:</label>
            <p>{playerData.career?.current === 'none' ? 'Unemployed' : playerData.career?.current}</p>
          </div>
          
          <div className="detail">
            <label>Total Fame:</label>
            <p>{playerData.fame} ⭐</p>
          </div>
          
          <div className="detail">
            <label>Followers:</label>
            <p>{playerData.followers?.toLocaleString()} 👥</p>
          </div>
        </div>
      </div>
      
      <div className="stats-section">
        <h3>Stats</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <h4>Energy</h4>
            <div className="stat-bar">
              <div 
                className="stat-fill"
                style={{ width: `${(playerData.energy / playerData.maxEnergy) * 100}%` }}
              />
            </div>
            <p>{playerData.energy}/{playerData.maxEnergy}</p>
          </div>
          
          <div className="stat-card">
            <h4>Fame Level</h4>
            <div className="stat-bar">
              <div 
                className="stat-fill"
                style={{ width: `${Math.min((playerData.fame / 1000) * 100, 100)}%` }}
              />
            </div>
            <p>{playerData.fame}/1000</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
