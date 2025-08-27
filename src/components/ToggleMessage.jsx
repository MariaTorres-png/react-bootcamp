// src/components/ToggleMessage.jsx
import { useState } from 'react'
import Badge from './Badge'

export default function ToggleMessage() {
  // Estado: ¿el mensaje está visible?
  const [visible, setVisible] = useState(false)

  // Evento: alterna el valor (true -> false -> true ...)
  const toggle = () => setVisible(v => !v)

  return (
    <div>
      <div className="row">
        <h3 style={{ margin: 0 }}>Mostrar / Ocultar</h3>
        <Badge>Estado (useState)</Badge>
        <Badge>Evento (onClick)</Badge>
      </div>

      <button onClick={toggle}>
        {visible ? 'Ocultar' : 'Mostrar'}
      </button>

      {/* Renderizado condicional: solo se pinta si visible === true */}
      {visible && <p style={{ marginTop: 8 }}>👋 Hola, este es el mensaje.</p>}
    </div>
  )
}
