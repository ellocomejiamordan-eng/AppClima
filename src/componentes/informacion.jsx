import React from "react";

function Informacion({nombre, pais, capital, precipitacion, sensacionTermica, nubes, humedad, temperatura, velocidadVientos}){


    return (
        <div>
            <section className="informacion-pais">
                <ul className="padre-lista">
                    <li>Nombre Del Pais: {nombre}</li>  
                    <li>Pais: {pais}</li>
                    <li>Capital: {capital}</li>          
                </ul>

                <ul>
                    <li>Probabilidad De Precipitación: {precipitacion}%</li>
                    <li>Sensación Termica: {sensacionTermica}℃</li>
                    <li>Nubosidad: {nubes}%</li>
                </ul>

                <ul>
                    <li>Humedad: {humedad}%</li>
                    <li>Temperatura: {temperatura}℃</li>
                    <li>Vientos Velocidad: {velocidadVientos} km/h</li>
                </ul>
            </section>
        </div>
    )
}

export default Informacion;