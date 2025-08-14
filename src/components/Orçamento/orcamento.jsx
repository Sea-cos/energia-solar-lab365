import "./orcamento.css";


function Orcamento() {
  return (
    <>
    <h2>Solicite seu orçamento</h2>

    <div className="formulario" id="orcamentos">
        <form action="">
            <input type="text" placeholder="Seu nome"/>
            <input type="email" placeholder="Seu e-mail"/>
            <textarea name="" id="" placeholder="Descreva seu projeto..."></textarea>
            <button>Enviar</button>
        </form>
    </div>

    </>
  );
}

export default Orcamento;
