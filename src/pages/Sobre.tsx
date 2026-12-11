import '../../styles/sobre.css';
import '../../styles/media/mobile.css';
import '../../styles/media/tablet.css';

const Sobre = () => {
  return (
    <main className="sobre-container">
      <section className="sobre-card">
        <h1>Sobre o Brothers Coffee</h1>
        <p>
          O <strong>Brothers Coffee</strong> é um projeto fictício e demonstrativo: a cafeteria,
          as lojas, os produtos, os preços, os endereços e os telefones exibidos neste site não
          existem na vida real e são utilizados apenas de forma ilustrativa.
        </p>
        <p>
          Este projeto foi desenvolvido com o objetivo de demonstrar habilidades práticas de
          desenvolvimento web moderno, reunindo front-end com React, TypeScript e Vite, rotas
          protegidas, painel administrativo e integração com back-end em Supabase (autenticação,
          banco de dados com políticas RLS e Edge Functions).
        </p>
      </section>
    </main>
  );
};

export default Sobre;
