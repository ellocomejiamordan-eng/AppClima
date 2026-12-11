
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Datos from './datos/datos'

function App() {
 

  return (
    <div>
      <header className='cabecera'>
          <h1>Weather App</h1>
      </header>

      <div className='alineamiento'>
        <h2>Busca Tu Pais Y Revisa Las Condiciones Meteorologicas De Tu Pais</h2>
      </div>

      <div className='contenedor-principal'>
        <Datos />
      </div>
    </div>
  )
}

export default App
