import"./estilo1.css";

function Componente1(props)
{
    return(
        <div className="Padre">
                <div className="titulo">
                    <h1>TITULO: {props.titulo}</h1>
                </div>
                <div className="titulo">
                    <img src={props.img} alt="" />
                </div>
                <div className="contenido">
                    <p>{props.desc}</p>
                </div>
        </div>
    );
}
export default Componente1;