import React from "react";
import "../estilos/informacion.css"
import Texto from "./texto";

function Informacion({nombre, pais, capital, precipitacion, sensacionTermica, nubes, humedad, temperatura, velocidadVientos, presion, uv}){


    return (
        <div className="espacio">
            <section className="informacion-pais">
                    <ul className="padre-lista">
                        <div className="descripcion-tarjeta">
                            <h3>Informacion Del Pais</h3>
                        </div>
                        <li>Nombre Del Pais: {nombre}</li>  
                        <li>Pais: {pais}</li>
                        <li>Capital: {capital}</li>          
                    </ul>
  
                    <ul className="padre-lista">
                        <div className="descripcion-tarjeta">
                            <h3>Estado Ambiental</h3>
                        </div>
                        <li>Probabilidad De Precipitación: {precipitacion}%</li>
                        <li>Sensación Termica: {sensacionTermica}℃</li>
                        <li>Nubosidad: {nubes}%</li>
                        <li>Rayos Ultravioleta: {uv} IUV</li>
                    </ul>

                    <ul className="padre-lista">
                        <div className="descripcion-tarjeta">
                            <h3>Datos Atmosfericos</h3>
                        </div>
                        <li>Humedad: {humedad}%</li>
                        <li>Temperatura: {temperatura}℃</li>
                        <li>Vientos Velocidad: {velocidadVientos} km/h</li>
                        <li>Presion Atmosferica: {presion} hPa</li>
                    </ul>
            </section>
        </div>
    )
}

export default Informacion;