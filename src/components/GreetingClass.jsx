// Componente de clase (legado). Aún existe en muchos proyectos.
// Se utiliza this.props y un método render(). No usa Hooks.
import { Component } from 'react'

export default class GreetingClass extends Component {
  render() {
    const { name, children } = this.props
    return (
      <div>
        <h2>(Clase) Hola, {name}</h2>
        <div>{children}</div>
      </div>
    )
  }
}
