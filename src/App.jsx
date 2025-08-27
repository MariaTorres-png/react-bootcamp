// Componente raíz de la aplicación.
// En esta lección mostramos:
// 1) Componente funcional (Greeting) con props/children.
// 2) Componente de clase (GreetingClass) para comparar estilos.
// 3) Estado con useState en Counter y actualización basada en estado previo.
// 4) Manejo de eventos e inputs controlados en SignupForm.
import Greeting from './components/Greeting'
import ToggleMessage from './components/ToggleMessage'
import GreetingClass from './components/GreetingClass'
import Counter from './components/Counter'
import SignupForm from './components/SignupForm'
import CharCounter from './components/CharCounter'
import ThemeToggle from './components/ThemeToggle'

export default function App() {
  return (
    <main className="stack">
      <header className="card">
        <h1>Lección 1 — Componentes, Estado y Eventos</h1>
        <p className="muted">
          React (Vite): comparación entre componentes funcionales y de clase, estado con useState y eventos controlados.
        </p>
      </header>

      {/* 1) Componente funcional con props y children */}
      <section className="card">
        <Greeting name="Yesica">
          <em>(children):</em> ¡Bienvenida al bootcamp! ✨
        </Greeting>
      </section>

      {/* 2) Componente de clase (legado) */}
      <section className="card">
        <GreetingClass name="Estudiantes">
          <span className="muted">Ejemplo con this.props y render()</span>
        </GreetingClass>
      </section>

      {/* 3) Estado con useState (Counter) */}
      <section className="card">
        <Counter initialValue={0} />
      </section>

      {/* 4) Eventos / inputs controlados (SignupForm) */}
      <section className="card">
        <SignupForm />
      </section>

      <section className="card">
        <h2 style={{ marginTop: 0 }}>Ejercicio simple: Mostrar/Ocultar</h2>
        <p className="muted">Estado booleano + evento onClick + renderizado condicional</p>
        <ToggleMessage />
      </section>

 
      <section className="card">
        <h2 style={{ marginTop: 0 }}>Ejercicio simple: Contador de caracteres</h2>
        <p className="muted">useState + onChange + (opcional) useEffect</p>
        <CharCounter max={50} />
      </section>

      
      <section className="card">
        <h2 style={{ marginTop: 0 }}>Ejercicio: Tema claro/oscuro</h2>
        <p className="muted">useState + useEffect (aplicar estilo y persistencia)</p>
        <ThemeToggle />
      </section>

    </main>
  )
}
