

function Saludo(props)
{
    return(
        <div>
            <h1>Hola: {props.nom}</h1>
            <h2>Pais: {props.pais}</h2>
        </div>
    );
}
export default Saludo;