import { useState } from 'react'

export default function SignupForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleName = e => setName(e.target.value)
  const handleEmail = e => setEmail(e.target.value)

  const handleSubmit = e => {
    e.preventDefault()

    if (name.trim().length < 3) {
      setError('El nombre debe tener al menos 3 caracteres.')
      setSubmitted(false)
      return
    }
    if (!email.includes('@')) {
      setError('Incluye un correo válido.')
      setSubmitted(false)
      return
    }

    setError('')
    setSubmitted(true)
  }

  return (
    <div>
      <h3>Formulario de registro</h3>
      <form onSubmit={handleSubmit} className="stack">
        <label>
          <span>Nombre</span>
          <input value={name} onChange={handleName} placeholder="Tu nombre" />
        </label>

        <label>
          <span>Email</span>
          <input value={email} onChange={handleEmail} placeholder="tucorreo@ejemplo.com" />
        </label>

        <button>Enviar</button>
      </form>

      {error && <p className="error">{error}</p>}
      {submitted && <p className="muted">Formulario enviado correctamente ✅</p>}
    </div>
  )
}
