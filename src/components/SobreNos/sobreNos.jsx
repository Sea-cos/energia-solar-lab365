import Painel from "../../assets/painel.jpeg";
import "./sobreNos.css";

function SobreNos() {
  return (
    <>
      <article className="sobre" id="sobre-nos">
        <h2>Sobre nós</h2>

        <img src={Painel} alt="" />
        <p>
          Somos a Energia 365, referência em projetos sustentáveis. Instalamos e
          gerenciamos sistemas residenciais, comerciais e rurais com alta
          eficiência e confiabilidade.{" "}
        </p>
        <section className="dados-merc">
          <h3>Dados do Mercado Brasileiro (até 2025)</h3>

          <ul>
            <li><strong>Economia na conta de luz:</strong> até 90%</li>
            <li><strong>Payback médio:</strong> 4 a 6 anos</li>
            <li><strong>Redução de CO2:</strong> ~1,5 tCO2 por sistema/ano</li>
            <li><strong>Sistemas conectados:</strong> mais de 400.000(fonte: ANEEL)</li>
          </ul>
        </section>

      </article>
    </>
  );
}

export default SobreNos;
