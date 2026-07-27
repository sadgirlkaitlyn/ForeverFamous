import { useState } from 'react'
import '../styles/CharacterCreator.css'

const HAIR_STYLES = [
  { id: 1, name: 'Long Straight Blonde', color: '#FFD700' },
  { id: 2, name: 'Curly Black', color: '#000000' },
  { id: 3, name: 'Wavy Brown', color: '#8B4513' },
  { id: 4, name: 'Short Platinum', color: '#E8E8FF' },
  { id: 5, name: 'Long Red', color: '#DC143C' },
  { id: 6, name: 'Bald', color: 'none' }
]

const SKIN_TONES = [
  { id: 1, name: 'Fair', color: '#FDBCB4' },
  { id: 2, name: 'Light', color: '#F8B88B' },
  { id: 3, name: 'Medium', color: '#D19B6F' },
  { id: 4, name: 'Olive', color: '#C8A882' },
  { id: 5, name: 'Deep', color: '#8D5524' }
]

const EYE_COLORS = [
  { id: 1, name: 'Blue', color: '#4DA6FF' },
  { id: 2, name: 'Green', color: '#66BB6A' },
  { id: 3, name: 'Brown', color: '#8D6E63' },
  { id: 4, name: 'Hazel', color: '#CD7F32' },
  { id: 5, name: 'Black', color: '#1A1A1A' }
]

const BODY_TYPES = [
  { id: 1, name: 'Athletic', emoji: '💪' },
  { id: 2, name: 'Curvy', emoji: '🔄' },
  { id: 3, name: 'Slim', emoji: '✨' },
  { id: 4, name: 'Fit', emoji: '🏃' }
]

function CharacterCreator({ onCharacterCreated }) {
  const [character, setCharacter] = useState({
    name: '',
    hairStyle: 1,
    skinTone: 2,
    eyeColor: 1,
    bodyType: 1
  })

  const [step, setStep] = useState(1)

  const handleInputChange = (e) => {
    setCharacter({ ...character, name: e.target.value })
  }

  const handleSelection = (field, value) => {
    setCharacter({ ...character, [field]: value })
  }

  const handleCreate = () => {
    if (character.name.trim()) {
      onCharacterCreated(character)
    }
  }

  const hairStyle = HAIR_STYLES.find(h => h.id === character.hairStyle)
  const skinTone = SKIN_TONES.find(s => s.id === character.skinTone)
  const eyeColor = EYE_COLORS.find(e => e.id === character.eyeColor)
  const bodyType = BODY_TYPES.find(b => b.id === character.bodyType)

  return (
    <div className="character-creator-container">
      <div className="creator-content">
        <h1 className="creator-title">CREATE YOUR STAR</h1>

        <div className="creator-main">
          <div className="preview-section">
            <div className="avatar-preview">
              <div 
                className="avatar-body"
                style={{
                  backgroundColor: skinTone?.color,
                  borderColor: eyeColor?.color
                }}
              >
                <div 
                  className="avatar-hair"
                  style={{
                    backgroundColor: hairStyle?.color,
                    display: hairStyle?.id === 6 ? 'none' : 'block'
                  }}
                />
                <div className="avatar-eyes">
                  <div className="eye" style={{ backgroundColor: eyeColor?.color }}></div>
                  <div className="eye" style={{ backgroundColor: eyeColor?.color }}></div>
                </div>
              </div>
            </div>
            <div className="preview-info">
              <p className="preview-name">{character.name || 'Your Star'}</p>
              <p className="preview-stats">{bodyType?.name}</p>
            </div>
          </div>

          <div className="customization-section">
            {step === 1 && (
              <div className="step-content">
                <h2>What's Your Star Name?</h2>
                <input
                  type="text"
                  placeholder="Enter your stage name"
                  value={character.name}
                  onChange={handleInputChange}
                  className="name-input"
                  maxLength={20}
                />
                <p className="step-description">
                  This is what your fans will know you by! Make it memorable.
                </p>
              </div>
            )}

            {step === 2 && (
              <div className="step-content">
                <h2>Choose Your Hair</h2>
                <div className="options-grid">
                  {HAIR_STYLES.map(hair => (
                    <button
                      key={hair.id}
                      className={`option-btn ${character.hairStyle === hair.id ? 'active' : ''}`}
                      onClick={() => handleSelection('hairStyle', hair.id)}
                    >
                      <div 
                        className="color-preview"
                        style={{ backgroundColor: hair.color || '#ccc' }}
                      />
                      {hair.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="step-content">
                <h2>Choose Your Skin Tone</h2>
                <div className="options-grid">
                  {SKIN_TONES.map(tone => (
                    <button
                      key={tone.id}
                      className={`option-btn ${character.skinTone === tone.id ? 'active' : ''}`}
                      onClick={() => handleSelection('skinTone', tone.id)}
                    >
                      <div 
                        className="color-preview"
                        style={{ backgroundColor: tone.color }}
                      />
                      {tone.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="step-content">
                <h2>Choose Your Eye Color</h2>
                <div className="options-grid">
                  {EYE_COLORS.map(eye => (
                    <button
                      key={eye.id}
                      className={`option-btn ${character.eyeColor === eye.id ? 'active' : ''}`}
                      onClick={() => handleSelection('eyeColor', eye.id)}
                    >
                      <div 
                        className="color-preview"
                        style={{ backgroundColor: eye.color }}
                      />
                      {eye.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="step-content">
                <h2>Choose Your Body Type</h2>
                <div className="options-grid">
                  {BODY_TYPES.map(body => (
                    <button
                      key={body.id}
                      className={`option-btn ${character.bodyType === body.id ? 'active' : ''}`}
                      onClick={() => handleSelection('bodyType', body.id)}
                    >
                      <div className="emoji">{body.emoji}</div>
                      {body.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="step-controls">
              <button 
                className="btn-prev"
                onClick={() => setStep(Math.max(1, step - 1))}
                disabled={step === 1}
              >
                ← BACK
              </button>
              
              <div className="step-indicator">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div 
                    key={i + 1}
                    className={`dot ${step === i + 1 ? 'active' : ''}`}
                  />
                ))}
              </div>
              
              {step === 5 ? (
                <button 
                  className="btn-next btn-create"
                  onClick={handleCreate}
                  disabled={!character.name.trim()}
                >
                  CREATE ✨
                </button>
              ) : (
                <button 
                  className="btn-next"
                  onClick={() => setStep(Math.min(5, step + 1))}
                >
                  NEXT →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CharacterCreator
