import "./produtos.css";
import Kit from "../../assets/kit-solar.jpg"
import Painel from "../../assets/painel-solar.webp"
import Inversor from "../../assets/inversor-solar.png"

function Produto() {
  return (
    <>
    <div><h2>Nossos produtos</h2></div>

    <div className="produtos-pai" id="produtos">

        <div className="produtos">
            <img src={Painel} alt="" />
            <h4>Placa Solar</h4>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. </p>
        </div>
        <div className="produtos">
            <img src={Kit} alt="" />
            <h4>Kit solar completo</h4>
            <p>Lorem ipsum dolor sit amet</p>
        </div>
        <div className="produtos">
            <img src={Inversor} alt="" />
            <h4>Inversor solar</h4>
            <p>Ipsam qui dolorem, perspiciatis eaque esse illum excepturi dolorum?</p>
        </div>


    </div>
     
    </>
  );
}

export default Produto;
