import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductInstallation } from '../components/ProductInstallation';
import { useProductAvailability } from '../components/CatalogProvider';
import { AppStatus } from '../components/AppStatus';
import { getCurrentApp } from '../lib/apps';
import './mathstruct.css';

const app = getCurrentApp('mathstruct');

export function MathStruct() {
  const product = useProductAvailability(app.id);
  return (
    <>
      <section className="product-hero container math-hero">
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
        <div className="product-intro math-intro">
          <div>
            <h2>
              Uma <em>folha livre</em> para a sua memória de cálculo.
            </h2>
            <p>
              Escreva as equações ao lado do croqui, escolha as unidades e acompanhe o gráfico. Ao
              alterar um dado de entrada, a folha recalcula os resultados que dependem dele.
            </p>
            <div className="button-row">
              <a className="button button-primary" href="https://mathstruct-openstruct.vercel.app/">
                Abrir MathStruct no navegador <ArrowUpRight size={16} />
              </a>
              <a className="button button-outline" href={app.previewAnchor}>
                Ver a viga em cálculo <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <img
            className="math-portrait"
            src={app.image}
            alt={app.imageAlt}
            width="768"
            height="768"
            fetchPriority="high"
          />
        </div>
      </section>
      <section
        className="section container math-example"
        id="viga-biapoiada"
        aria-labelledby="math-example-title"
      >
        <div className="section-heading">
          <h2 id="math-example-title">Do vão ao diagrama de momento</h2>
          <p>
            Na folha de exemplo, uma carga uniforme de 12 kN/m atua sobre um vão de 6 m. A reação em
            cada apoio é de 36 kN e o momento máximo, no meio do vão, é de 54 kN·m.
          </p>
        </div>
        <figure>
          <a
            href="/assets/mathstruct-viga.webp"
            target="_blank"
            rel="noreferrer"
            aria-label="Ampliar a captura da viga biapoiada"
          >
            <img
              src="/assets/mathstruct-viga.webp"
              alt="Folha do MathStruct com croqui da viga, equações das reações de apoio e gráfico parabólico do momento fletor."
              width="1440"
              height="940"
              loading="lazy"
            />
          </a>
          <figcaption>
            Exemplo editável “Viga biapoiada”, disponível no navegador de regiões do MathStruct.
          </figcaption>
        </figure>
        <div className="feature-grid">
          <article>
            <h3>Da planilha ao cálculo</h3>
            <p>
              Importe um CSV, associe unidades aos cabeçalhos e use uma coluna nas fórmulas. Ao
              corrigir uma medição, a folha recalcula os resultados que usam aquela coluna.
            </p>
          </article>
          <article>
            <h3>Escolha a unidade de saída</h3>
            <p>
              Uma seção de 200 mm por 300 mm tem área de 60.000 mm². Selecione cm² no inspetor para
              apresentar o mesmo resultado como 600 cm².
            </p>
          </article>
          <article>
            <h3>Prepare a entrega em PDF</h3>
            <p>
              Escolha o papel, as margens e as páginas do relatório. Confira na prévia se as
              equações e os gráficos cabem antes de exportar.
            </p>
          </article>
        </div>
      </section>
      <section className="section container math-access" aria-labelledby="math-source-title">
        <div className="access-grid">
          <div className="access-main">
            <h2 id="math-source-title">Abra e edite a memória</h2>
            <p>
              O arquivo <code>.mathstruct</code> guarda regiões, expressões, tabelas e unidades. Os
              exemplos da viga e do oscilador amortecido podem ser alterados no editor.
            </p>
            <a
              className="text-link"
              href={app.repository.url + '/tree/' + app.code.ref + '/examples'}
            >
              Ver os arquivos de exemplo <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="access-secondary">
            <h3>MathStruct no computador</h3>
            {product?.status === 'ready' && product.release ? (
              <ProductInstallation app={app} />
            ) : (
              <p>
                Consulte o <a href={app.documentation.url + '#experimentar'}>guia de execução</a>{' '}
                para abrir o editor localmente ou compilar o aplicativo para Windows e Linux.
              </p>
            )}
            <a className="text-link" href={app.repository.url}>
              MathStruct no GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
