import React, { useEffect, useState } from "react";

function Datos(){

    const [datos, setDatos] = useState(null)

    useEffect(()=> {
        fetch("https://api.weatherapi.com/v1/current.json?key=0e299dc3ede3467f8b5152204260812&q=London")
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
    }, [])

    if (!datos){
        return <p>Cargando...</p>
    }
    
    return(
        <div>
            <li>
                <ul>Nombre: {datos.location.name}</ul>
                <ul>Region: {datos.location.region}</ul>
                <ul>Pais: {datos.location.country}</ul>
                <ul>Hora: {datos.location.localtime}</ul>
                <ul>Condiciones Meteorologicas: {datos.current.temp_f}</ul>
            </li>
        </div>
    )
}

export default Datos;