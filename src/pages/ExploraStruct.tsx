import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppStatus } from '../components/AppStatus';
import { getCurrentApp } from '../lib/apps';
import './explorastruct.css';

const app = getCurrentApp('explorastruct');
const releaseUrl = `${app.repository.url}/releases/tag/v0.4.0`;

export function ExploraStruct() {
  return (
    <>
      <section className="product-hero container explora-hero">
        <Link className="back-link" to="/apps">
          <ArrowLeft size={15} /> Todos os aplicativos
        </Link>
        <div className="product-identity">
          <div>
            <span className="eyebrow">{app.category}</span>
            <h1>{app.name}</h1>
          </div>
          <AppStatus app={app} />
        </div>
        <div className="product-intro explora-intro">
          <div>
            <h2>
              Inspecione o modelo. <em>Depois, entre nele.</em>
            </h2>
            <p>
              Abra um IFC ou GLB para conferir peças, fazer cortes, medir e salvar vistas. No mesmo
              modelo, escolha por onde começar o Passeio a pé ou explore de drone. Para jogar sem
              importar um arquivo, comece pela Estação Maré.
            </p>
            <div className="button-row">
              <a
                className="button button-primary"
                href="https://explorastruct-openstruct.vercel.app/"
              >
                Abrir no navegador <ArrowUpRight size={16} />
              </a>
              <a className="button button-outline" href={releaseUrl}>
                Downloads e notas da 0.4.0 <ArrowUpRight size={16} />
              </a>
              <a className="button button-outline" href={app.previewAnchor}>
                Conhecer a Estação Maré <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <img
            className="explora-portrait"
            src={app.image}
            alt={app.imageAlt}
            width="768"
            height="768"
            fetchPriority="high"
          />
        </div>
      </section>
      <section
        className="section container explora-game"
        id="estacao-mare"
        aria-labelledby="explora-stage-title"
      >
        <div className="section-heading">
          <h2 id="explora-stage-title">Do cais ao mirante</h2>
          <p>
            A primeira fase da campanha Vão Livre começa no cais da Estação Maré. No Desafio,
            encontre os três relés e acerte os cristais com o emissor de pulso enquanto as
            sentinelas patrulham a estrutura. No Passeio, você escolhe o percurso.
          </p>
        </div>
        <figure>
          <a
            href="/assets/explorastruct-estacao-mare.webp"
            target="_blank"
            rel="noreferrer"
            aria-label="Ampliar a captura da Estação Maré"
          >
            <img
              src="/assets/explorastruct-estacao-mare.webp"
              alt="Personagem sobre a passarela do cais, de frente para o primeiro relé e a escada da galeria."
              width="1280"
              height="800"
              loading="lazy"
            />
          </a>
          <figcaption>O primeiro relé fica junto à escada que liga o cais à galeria.</figcaption>
        </figure>
        <div className="feature-grid">
          <article>
            <h3>Inspecione seu modelo</h3>
            <p>
              Em <strong>Abrir modelo</strong>, confirme a unidade e entre em Inspecionar. Filtre o IFC
              por pavimento ou classe, isole peças e salve o corte e os apontamentos na sua vista.
              O arquivo é processado no seu computador.
            </p>
            <a className="text-link" href={app.documentation.url}>
              Guias de inspeção, jogo e instalação <ArrowUpRight size={15} />
            </a>
          </article>
          <article>
            <h3>Assuma o drone</h3>
            <p>
              Pressione <kbd>V</kbd> no teclado ou o triângulo no controle. Segure o botão de salto
              para ganhar altura e solte para descer. Acione o drone de novo para voltar ao
              personagem.
            </p>
          </article>
          <article>
            <h3>Experimente o pavilhão IFC</h3>
            <p>
              Use a unidade do arquivo, filtre a Galeria e meça a borda de 12 m da laje. Depois,
              marque um ponto no minimapa para iniciar o Passeio no pavimento.
            </p>
            <a
              className="text-link"
              href={
                app.repository.url +
                '/blob/' +
                app.code.ref +
                '/public/modelos/pavilhao-de-concreto.ifc'
              }
            >
              Ver o IFC de exemplo <ArrowUpRight size={15} />
            </a>
          </article>
        </div>
      </section>
    </>
  );
}
