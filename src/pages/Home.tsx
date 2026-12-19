import { Link } from 'react-router-dom';
import '../../styles/style.css';
import '../../styles/media/mobile.css';
import '../../styles/media/tablet.css';

export default function Home() {
  return (
    <main>
      <section id="img" className="dark-showcase-section">
        <div className="hero-media" aria-hidden="true">
          <img src="/cafehero.jpg" alt="" className="hero-media-img" />
        </div>

        <div className="hero-container">
          <div className="text-content">
            <h1>
              Café de verdade
              <br />
              para quem entende.
            </h1>
            <p>Grãos selecionados e preparo diário.</p>
            <Link id="pp" to="/cardapio" className="btn-hero-solid">
              Veja o cardápio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
