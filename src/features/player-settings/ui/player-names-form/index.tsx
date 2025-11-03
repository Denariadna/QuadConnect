import { useState } from 'react'
import { Button } from '@/shared/ui'
import styles from './player-names-form.module.css'

interface PlayerNamesFormProps {
  player1Name: string
  player2Name: string
  onSave: (name1: string, name2: string) => void
  onStart: () => void
}

export const PlayerNamesForm = ({ 
  player1Name: initialName1, 
  player2Name: initialName2,
  onSave,
  onStart 
}: PlayerNamesFormProps) => {
  const [player1Name, setPlayer1Name] = useState(initialName1)
  const [player2Name, setPlayer2Name] = useState(initialName2)
  const [errors, setErrors] = useState({ name1: '', name2: '' })

  const validate = (): boolean => {
    const newErrors = { name1: '', name2: '' }
    let isValid = true

    if (!player1Name.trim()) {
      newErrors.name1 = 'Имя игрока 1 не может быть пустым'
      isValid = false
    }

    if (!player2Name.trim()) {
      newErrors.name2 = 'Имя игрока 2 не может быть пустым'
      isValid = false
    }

    if (player1Name.trim() === player2Name.trim()) {
      newErrors.name2 = 'Имена игроков должны отличаться'
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleStart = () => {
    if (validate()) {
      onSave(player1Name.trim(), player2Name.trim())
      onStart()
    }
  }

  return (
    <div className={styles.form}>
      <h2 className={styles.title}>Введите имена игроков</h2>
      
      <div className={styles.inputGroup}>
        <label className={styles.label}>
          <span className={styles.labelText}>Игрок 1</span>
          <input
            type="text"
            value={player1Name}
            onChange={(e) => setPlayer1Name(e.target.value)}
            className={`${styles.input} ${errors.name1 ? styles.inputError : ''}`}
            placeholder="Введите имя игрока 1"
            maxLength={20}
          />
          {errors.name1 && <span className={styles.error}>{errors.name1}</span>}
        </label>
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.label}>
          <span className={styles.labelText}>Игрок 2</span>
          <input
            type="text"
            value={player2Name}
            onChange={(e) => setPlayer2Name(e.target.value)}
            className={`${styles.input} ${errors.name2 ? styles.inputError : ''}`}
            placeholder="Введите имя игрока 2"
            maxLength={20}
          />
          {errors.name2 && <span className={styles.error}>{errors.name2}</span>}
        </label>
      </div>

      <div className={styles.buttons}>
        <Button onClick={handleStart} variant="primary">
          Начать игру
        </Button>
      </div>
    </div>
  )
}

