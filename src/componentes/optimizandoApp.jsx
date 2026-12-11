import React from "react";
import "../estilos/texto.css"
import Texto from "./texto";

function Optimizacion(){
    return(
        <div className="caja-principal">
            <Texto 
                clase={"articulo-caja"}
                titulo={"Los rayos ultravioleta"}
                texto={"Los rayos UV (radiación ultravioleta) son una forma de energía electromagnética invisible proveniente del Sol que atraviesa la atmósfera hasta llegar a la superficie terrestre. Tienen longitudes de onda más cortas que la luz visible y mayor energía, por lo que no se sienten como calor ni se ven a simple vista."}
            />

            <Texto 
                clase={"articulo-caja"}
                titulo={"La presion atmosferica"}
                texto={"La presión atmosférica es la fuerza que ejerce el peso del aire de la atmósfera sobre la superficie terrestre y sobre todo lo que está en ella. A nivel del mar, su valor promedio es de 1013,25 hPa (hectopascales) o 1 atm (atmósfera), equivalente a 760 mmHg o unos 14,7 psi."}
            />

            <Texto 
                clase={"articulo-caja"}
                titulo={"Velocidad De Viento"}
                texto={"La velocidad del viento es la rapidez con la que se mueve el aire en la atmósfera (generalmente su componente horizontal) y, en sentido estricto, una magnitud vectorial que combina esa rapidez con la dirección desde la que sopla. Se mide con anemómetros en unidades como km/h, m/s o nudos."}
            />
        </div>
    )
}

export default Optimizacion;