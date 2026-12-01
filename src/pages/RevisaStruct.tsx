import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import { AppStatus } from '../components/AppStatus';
import { ProductInstallation } from '../components/ProductInstallation';
import { getCurrentApp } from '../lib/apps';
import './mathstruct.css';
const app = getCurrentApp('revisastruct');
export function RevisaStruct() {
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
            <h2>Da marcação na prancha ao parecer de revisão.</h2>
            <p>
              Destaque uma equação, circule um detalhe ou aponte para ele com uma chamada de
              texto. Reúna várias marcas no mesmo apontamento e localize pendências por texto,
              autor, página ou situação.
            </p>
            <div className="button-row">
              <a className="button button-primary" href="#instalar">
                Opções de instalação <ArrowDown size={16} />
              </a>
              <a className="button button-outline" href={app.repository.url}>
                Ver no GitHub
              </a>
            </div>
          </div>
          <img
            className="math-portrait"
            src={app.image}
            alt={app.imageAlt}
            width="512"
            height="512"
          />
        </div>
      </section>
      <section className="section container" id="revisao">
        <h2>Revisar e compartilhar</h2>
        <p>
          Salve a revisão em .revisa para retomá-la com o PDF original. Na devolutiva, escolha entre
          o PDF comentado com o relatório anexo ou o relatório avulso pesquisável, com os apontamentos
          e os recortes dos detalhes.
        </p>
        <div id="instalar">
          <ProductInstallation app={app} />
        </div>
      </section>
    </>
  );
}
