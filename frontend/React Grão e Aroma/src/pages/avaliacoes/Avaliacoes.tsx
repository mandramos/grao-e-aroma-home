import React from 'react';
import './Avaliacoes.css';

const avaliacoes = [
  {
    id: 1,
    cliente: 'Mariana Costa',
    cafe: 'Chocolatudo — Torra Média',
    nota: 5,
    data: '12/12/2026',
    comentario:
      'Aroma incrível assim que abre o pacote! As notas de chocolate belga são bem presentes e não fica nada amargo na prensa francesa.',
  },
  {
    id: 2,
    cliente: 'Rafael Mendes',
    cafe: 'Aveludado — Caramelo Salgado',
    nota: 5,
    data: '08/12/2026',
    comentario:
      'Virou meu café favorito da manhã. Corpo super cremoso e um final adocicado natural que dispensa açúcar.',
  },
  {
    id: 3,
    cliente: 'Camila Oliveira',
    cafe: 'Frutado & Refrescante',
    nota: 4,
    data: '03/12/2026',
    comentario:
      'Acidez cítrica muito equilibrada, excelente para passar no método V60. Entrega super rápida e grãos bem frescos.',
  },
  {
    id: 4,
    cliente: 'Lucas Ferreira',
    cafe: 'Café Clássico — Grão e Aroma',
    nota: 5,
    data: '27/11/2026',
    comentario:
      'Perfeito para o dia a dia no espresso. Faz uma crema bonita e mantém o sabor consistente em todas as xícaras.',
  },
];

export const Avaliacoes: React.FC = () => {
  return (
    <main className="avaliacoes_page">
      <section className="avaliacoes_section">
        <div className="box_h2">
          <span>AVALIAÇÕES DOS CLIENTES</span>
          <hr />
        </div>

        <ul className="lista_avaliacoes">
          {avaliacoes.map((item) => (
            <li key={item.id} className="item_avaliacao">
              <div className="item_avaliacao_topo">
                <div className="item_avaliacao_info">
                  <strong>{item.cliente}</strong>
                  <span>{item.cafe}</span>
                </div>
                <div className="item_avaliacao_meta">
                  <span className="estrelas">
                    {'★'.repeat(item.nota)}
                    {'☆'.repeat(5 - item.nota)}
                  </span>
                  <small>{item.data}</small>
                </div>
              </div>

              <p className="item_avaliacao_comentario">"{item.comentario}"</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default Avaliacoes;