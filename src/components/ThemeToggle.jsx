import { useEffect, useState } from 'react'
import Badge from './Badge'

export default function ThemeToggle() {
  // Estado del tema (false = claro, true = oscuro)
  const [dark, setDark] = useState(() => {
    // persistencia opcional: recuerda el último tema
    const saved = localStorage.getItem('theme-dark')
    return saved ? JSON.parse(saved) : false
  })

  // Aplica el tema al <body>
  useEffect(() => {
    document.body.style.background = dark ? '#121212' : '#fafafa'
    document.body.style.color = dark ? '#eee' : '#222'
  }, [dark])

  // Guarda preferencia (opcional)
  useEffect(() => {
    localStorage.setItem('theme-dark', JSON.stringify(dark))
  }, [dark])

  return (
    <div>
      <div className="row">
        <h3 style={{ margin: 0 }}>Tema</h3>
        <Badge>Estado (useState)</Badge>
        <Badge>Hook: useEffect</Badge>
      </div>

      <button onClick={() => setDark(v => !v)}>
        {dark ? 'Cambiar a claro' : 'Cambiar a oscuro'}
      </button>
      <p className="muted" style={{ marginTop: 8 }}>
        Prueba: cambia el tema y recarga; debería recordar tu preferencia.
      </p>
    </div>
  )
}