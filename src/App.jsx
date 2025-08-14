import "./App.css";
import Footer from "./components/Footer/footer";
import Investir from "./components/Investir/investir";
import Navbar from "./components/Navbar/navbar";
import Orcamento from "./components/Orçamento/orcamento";
import Produto from "./components/Produtos/produtos";
import SobreNos from "./components/SobreNos/sobreNos";


function App() {
  return (
    <>
      <header className="header-app">
        <h1>Energia Solar 365</h1>
        <p>Economize com o sol. Invista no seu futuro!</p>

        <Navbar />
      </header>
      <main className="main-app">
        <SobreNos />
        <Investir />
        <Produto />
        <Orcamento />
        <Footer />
      </main>
    </>
  );
}

export default App;
