// Contador con estado local usando useState (componente funcional).
// Claves didácticas:
// - Inmutabilidad: no "mutamos" el estado, pedimos a React que lo reemplace.
// - Actualización basada en el valor previo: setCount(prev => prev + 1).
import { useState } from 'react'

export default function Counter({ initialValue = 0 }) {
  // Declaramos una "variable de estado" y su actualizador.
  const [count, setCount] = useState(initialValue)

  // Handlers: funciones que responden a eventos del usuario.
  const increment = () => setCount(prev => prev + 1) // depende del valor anterior
  const decrement = () => setCount(prev => prev - 1)
  const reset = () => setCount(initialValue)

  return (
    <div>
      <h3>Contador</h3>
      <p style={{ fontSize: 24, margin: '8px 0' }}>{count}</p>

      {/* onClick recibe una función. No la ejecutes aquí, solo referencia. */}
      <div className="row">
        <button onClick={increment}>+1</button>
        <button onClick={decrement}>-1</button>
        <button onClick={reset}>Reset</button>
      </div>

      <p className="muted">
        Nota: múltiples setState en un mismo tick pueden agruparse (batched updates).
      </p>
    </div>
  )
}
