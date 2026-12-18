import { Link } from 'react-router-dom';
import '../../styles/elements/footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col logo-col">
          <img src="/essenciais/logo-sem-fundo.png" alt="Brothers Coffee" className="footer-logo" />
          <p className="footer-tagline">
            Entre em contato para o desenvolvimento de projetos.
          </p>
        </div>

        <div className="footer-col">
          <h3>Institucional</h3>
          <Link to="/">Início</Link>
          <Link to="/restaurantes">Lojas</Link>
          <Link to="/contatos">Contato</Link>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <Link to="/cardapio">Cardápio</Link>
          <Link to="/sobre">Sobre</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          O Brothers Coffe é um projeto demonstrativo fictício, desenvolvido para fins de portfólio.
          Produtos, preços, endereços e informações apresentados são ilustrativos.
        </p>
        <p>Projeto desenvolvido inteiramente do zero. Imagens meramente ilustrativas. © 2026</p>
      </div>
    </footer>
  );
}
