// src/components/CharCounter.jsx
import { useState, useEffect } from 'react'
import Badge from './Badge'

export default function CharCounter({ max = 50 }) {
  const [text, setText] = useState('')

  const remaining = max - text.length
  const tooLong = remaining < 0

  useEffect(() => {
    document.title = `Chars: ${text.length}/${max}`
  }, [text.length, max])

  return (
    <div>
      <div className="row">
        <h3 style={{ margin: 0 }}>Contador de caracteres</h3>
        <Badge>Estado (useState)</Badge>
        <Badge>Evento (onChange)</Badge>
        <Badge>Hook: useEffect</Badge>
      </div>

      <textarea
        rows={3}
        placeholder={`Escribe aquí (máx. ${max})`}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: '100%', padding: 8, resize: 'vertical' }}
      />

      <div className="row" style={{ justifyContent: 'space-between', marginTop: 6 }}>
        <small className="muted">Longitud: {text.length}</small>
        <small style={{ color: tooLong ? '#c62828' : '#666' }}>
          {tooLong ? `Te pasaste por ${Math.abs(remaining)}` : `Te quedan ${remaining}`}
        </small>
      </div>
    </div>
  )
}
