import { useState } from 'react'
import { GameValidator, type ValidationResult } from '@/entities/game'

function App() {
  const [moves, setMoves] = useState('1,2,1,2,3,2')
  const [result, setResult] = useState<ValidationResult | null>(null)
  const [error, setError] = useState('')

  const testValidator = () => {
    try {
      setError('')
      const validator = new GameValidator()
      const movesArray = moves.split(',').map(Number)
      const validationResult = validator.validate(movesArray)
      setResult(validationResult)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
      setResult(null)
    }
  }

  return (
    <div className="app">
      <h1>Quad Connect - Validator Test</h1>
      
      <div>
        <label>
          Введите ходы (через запятую): 
          <input 
            type="text" 
            value={moves} 
            onChange={(e) => setMoves(e.target.value)}
            placeholder="1,2,1,2,3,2"
            style={{ marginLeft: '10px', padding: '5px', width: '200px' }}
          />
        </label>
        <button 
          onClick={testValidator}
          style={{ marginLeft: '10px', padding: '5px 10px' }}
        >
          Проверить
        </button>
      </div>

      {error && (
        <div style={{ color: 'red', marginTop: '10px' }}>
          ❌ Ошибка: {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: '20px', textAlign: 'left' }}>
          <h3>Результат:</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}

export default App