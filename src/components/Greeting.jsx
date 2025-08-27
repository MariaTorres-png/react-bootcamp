import Badge from './Badge'   // <-- importación nueva

export default function Greeting({ name, children }) {
  return (
    <div>
      <div className="row">
        <h2 style={{ margin: 0 }}>Hola, {name}</h2>
        <Badge>Componente funcional</Badge>  {/* <-- uso del Badge */}
      </div>
      <div>{children}</div>
    </div>
  )
}
