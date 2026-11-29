import { ArrowDown, ArrowLeft, ArrowUpRight, ClipboardPaste, GitFork, Pencil } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductAvailability } from '../components/CatalogAvailability';
import { ProductInstallation } from '../components/ProductInstallation';
import { useProductAvailability } from '../components/CatalogProvider';
import { AppStatus } from '../components/AppStatus';
import { getCurrentApp } from '../lib/apps';
import './whiteboardstruct.css';

const app = getCurrentApp('whiteboardstruct');

export function WhiteboardStruct() {
  const availability = useProductAvailability(app.id);
  return (
    <>
      <section className="product-hero container whiteboard-hero">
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
        <div className="product-intro whiteboard-intro">
          <div>
            <h2>
              Uma aula inteira em um <em>quadro infinito.</em>
            </h2>
            <p>
              Comece com uma pergunta e amplie o quadro à medida que a turma participa. Salve os
              trechos da aula como cenas e, em <strong>Apresentar</strong>, percorra o roteiro pelas
              setas. Use <strong>L</strong> para apontar sem marcar o quadro.
            </p>
            <div className="button-row">
              <a className="button button-primary" href={app.previewAnchor}>
                Ver o quadro em uso <ArrowDown size={16} />
              </a>
              <a className="button button-outline" href="#instalar">
                Opções de instalação <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <img
            className="whiteboard-portrait"
            src={app.image}
            alt={app.imageAlt}
            width="768"
            height="768"
            fetchPriority="high"
          />
        </div>
      </section>
      <div className="container">
        <ProductAvailability app={app} />
      </div>
      <section
        className="section container whiteboard-example"
        id="roteiro-de-aula"
        aria-labelledby="whiteboard-example-title"
      >
        <div className="section-heading">
          <h2 id="whiteboard-example-title">Do primeiro esboço à síntese</h2>
          <p>
            Abra o modelo editável <strong>Roteiro de aula</strong> na biblioteca. A pergunta
            inicial, a exploração e a síntese já vêm conectadas. Arraste uma etapa para reorganizar
            a explicação.
          </p>
        </div>
        <figure className="whiteboard-capture">
          <a
            href="/assets/whiteboardstruct-roteiro.webp"
            aria-label="Ampliar a captura do Roteiro de aula"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/assets/whiteboardstruct-roteiro.webp"
              width="1280"
              height="820"
              loading="lazy"
              alt="Editor do WhiteboardStruct com a caneta selecionada e quatro etapas conectadas no modelo Roteiro de aula."
            />
          </a>
          <figcaption>Roteiro de aula aberto no editor. Clique na imagem para ampliar.</figcaption>
        </figure>
        <div className="feature-grid whiteboard-features">
          <article>
            <Pencil aria-hidden="true" />
            <h3>Escreva e desenhe</h3>
            <p>
              Guarde canetas e marca-textos no estojo. Use 1, 2 e 3 para trocar de favorito e
              desenhe setas à mão livre para destacar uma direção no croqui.
            </p>
          </article>
          <article>
            <ClipboardPaste aria-hidden="true" />
            <h3>Cole uma imagem</h3>
            <p>
              Use Ctrl+V para colar uma figura copiada, arraste um arquivo para o quadro ou procure
              uma imagem no computador.
            </p>
          </article>
          <article>
            <GitFork aria-hidden="true" />
            <h3>Organize o raciocínio</h3>
            <p>
              Ligue as etapas em um fluxograma ou transforme um roteiro em um mapa mental
              editável. Alterne entre o mapa radial, o organograma e a lista de tópicos.
            </p>
          </article>
        </div>
      </section>
      <section
        className="section container whiteboard-files"
        aria-labelledby="whiteboard-file-title"
      >
        <div className="access-grid">
          <div className="access-main">
            <h2 id="whiteboard-file-title">Leve o quadro para a próxima aula</h2>
            <p>
              Escolha a pasta da biblioteca ao abrir o aplicativo. <strong>Salvar</strong> guarda o
              quadro inteiro em um arquivo <code>.wbs</code>, inclusive as imagens e os desenhos
              fora da tela. Use <strong>Exportar</strong> para levar uma cópia a outro computador e
              retome a aula em <strong>Abrir arquivo</strong>.
            </p>
            <p>
              Para compartilhar com a turma sem enviar o quadro editável, salve ou copie apenas
              a seleção, uma cena ou o quadro inteiro como PNG.
            </p>
            <a className="text-link" href={`${app.documentation.url}#arquivo-portátil`}>
              Como funciona o arquivo .wbs <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="access-secondary" id="instalar">
            <h3>Instale o WhiteboardStruct</h3>
            {availability?.release && <ProductInstallation app={app} />}
            <a className="text-link" href={app.repository.url}>
              WhiteboardStruct no GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
