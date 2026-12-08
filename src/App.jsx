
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
      <div className='contenedor-principal'>
        <Datos />
      </div>
    </div>
  )
}

export default App
