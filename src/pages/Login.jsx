import { useState } from 'react'
import '../styles/Login.css'

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [starHandle, setStarHandle] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    onLogin({ email, password, starHandle })
  }

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="stars"></div>
      </div>
      
      <div className="login-content">
        <h1 className="welcome-title">
          <span>WELCOME TO</span>
          <br />
          <span className="main-title">FOREVER FAMOUS</span>
        </h1>
        <p className="tagline">Your Fame Starts Tonight ✨</p>

        <div className="login-box">
          {!isSignUp ? (
            <>
              <div className="button-group">
                <button className="btn-toggle active">SIGN IN</button>
                <button className="btn-toggle" onClick={() => setIsSignUp(true)}>CREATE ACCOUNT</button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>STAR HANDLE</label>
                  <input
                    type="text"
                    placeholder="@destinee"
                    value={starHandle}
                    onChange={(e) => setStarHandle(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>EMAIL</label>
                  <input
                    type="email"
                    placeholder="you@hollywood.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>PASSWORD</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn-submit">START MY STORY ✨</button>
              </form>
            </>
          ) : (
            <>
              <div className="button-group">
                <button className="btn-toggle" onClick={() => setIsSignUp(false)}>SIGN IN</button>
                <button className="btn-toggle active">CREATE ACCOUNT</button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>STAR HANDLE</label>
                  <input
                    type="text"
                    placeholder="@yourname"
                    value={starHandle}
                    onChange={(e) => setStarHandle(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>EMAIL</label>
                  <input
                    type="email"
                    placeholder="you@hollywood.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>PASSWORD</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn-submit">CREATE MY ACCOUNT ✨</button>
              </form>
            </>
          )}

          <p className="info-text">Local play — your star is saved in this browser only.</p>
        </div>
      </div>
    </div>
  )
}

export default Login
