import "./investir.css";

function Investir() {
  return (
    <>
      <div className="investir"id="porque-investir">
          <h2>Por que investir em Energia Solar?</h2>
      </div>

      <div className="cards-pai">
        <div className="cards">
          <h3>Redução da conta</h3>
          <p>Economize até 90% na conta de energia</p>
        </div>

        <div className="cards">
          <h3>Sustentabilidade</h3>
          <p>Energia limpa e renovavel, ajuudando o planeta.</p>
        </div>

        <div className="cards">
          <h3>Valorização do imóvel</h3>
          <p>
            Residencias com placas solares aumentam até 10% no valor do mercado.
          </p>
        </div>

        <div className="cards">
          <h3>Retorno garantido</h3>
          <p>Payback em 4-6 anos e economia mensal garantida.</p>
        </div>
      </div>
    </>
  );
}

export default Investir;
