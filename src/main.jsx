// Punto de entrada de la app en Vite + React.
// Aquí conectamos React con el div#root en index.html y activamos StrictMode para mejores avisos.
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles.css' // estilos simples para la demo

// React 18: createRoot en vez de ReactDOM.render
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* StrictMode monta los componentes dos veces en desarrollo para detectar efectos no puros. */}
    <App />
  </React.StrictMode>
)
