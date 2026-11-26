import { useState } from "react";
function Nuevo() {
    const[contador, setContador]=useState(0);
    
    const sumar = () =>
    {
        setContador(contador + 1)
    }
    const restar = () =>
    {
        setContador(contador - 1)
    }
    return(
        <div>
            <h1>Contador de Azael illca Rhu</h1>
            <h2>{contador}</h2>
            <button onClick={sumar}>
                Click para sumar
            </button>
            <button onClick={restar}>
                Click para restar
            </button>
        </div>
    )
}
export default Nuevo;