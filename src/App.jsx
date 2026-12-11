
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Datos from './datos/datos'
import Texto from './componentes/texto'
import Optimizacion from './componentes/optimizandoApp'

function App() {
 

  return (
    <div>
      <header className='cabecera'>
          <h1>Weather App</h1>
      </header>

      <div className='alineamiento'>
        <h2>Busca tu pais y revisa las condiciones meteorologicas del mismo</h2>
      </div>

      <div className='contenedor-principal'>
        <Datos />
      </div>

      <Optimizacion />
    </div>
  )
}

export default App
