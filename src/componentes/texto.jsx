import React from "react";
import "../estilos/texto.css"

function Texto({titulo, texto, clase}){
    return(
        <div>
           <article className={clase}>
                <h2>{titulo}</h2>
                <p>{texto}</p>
           </article>
        </div>
    )
}

export default Texto;