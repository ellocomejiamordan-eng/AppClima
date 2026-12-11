import React, { useEffect, useState } from "react";
import "../estilos/informacion.css";
import Informacion from "../componentes/informacion";

function Datos(){

    const [datos, setDatos] = useState(null)
    const [pais, setPais] = useState(()=> {
        const valor = localStorage.getItem("pais")
        return valor ? valor : "Dominican Republic"
    })
    const [enviar, setEnviar] = useState(false)

    useEffect(()=> {
        fetch(`https://api.weatherapi.com/v1/current.json?key=0e299dc3ede3467f8b5152204260812&q=${encodeURIComponent(pais)}`)
            .then((respuesta)=> {
                if (!respuesta.ok) {
                    throw new Error("Error al obtener los datos")
                }

                return respuesta.json()
            })

            .then((data) => {
                setDatos(data)
                console.log(data)
            })

            localStorage.setItem("pais", pais && "Dominican Republic")
    }, [enviar])

    //accedes a los datos mediante datos. y lo que quieras acceder al location o al current.

    if (!datos){
        return <p>Cargando...</p>
    }
    
    return(
        <div className="contenedor-principal">
            <form onSubmit={(e)=> e.preventDefault()} className="buscador-paises" method="GET">
                <input 
                    value={pais}
                    onChange={(e)=> setPais(e.target.value)}
                    placeholder="Escribe Tu Pais"
                    className="entrada-texto"
                />

                <button className="boton-enviar" onClick={()=> setEnviar(!enviar)}>Enviar</button>
            </form>

          
                <Informacion 
                    nombre={datos.location.name}
                    pais={datos.location.country}
                    capital={datos.location.region}

                    precipitacion={datos.current.chance_of_rain}
                    sensacionTermica={datos.current.feelslike_c}
                    nubes={datos.current.cloud}
                    uv={datos.current.uv}

                    humedad={datos.current.humidity}
                    temperatura={datos.current.temp_c}
                    velocidadVientos={datos.current.wind_kph}
                    presion={datos.current.pressure_mb}
                />
        </div>
    )
}

export default Datos;