import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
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
              Indique um detalhe com uma seta, destaque uma equação ou circule uma região. Cada
              apontamento reúne a página, o comentário, a resposta e a situação.
            </p>
            <a className="button button-primary" href="https://revisastruct-openstruct.vercel.app/">
              Abrir RevisaStruct no navegador
            </a>{' '}
            <a className="button button-outline" href={app.repository.url}>
              Ver no GitHub
            </a>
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
          Salve a revisão em .revisa para retomá-la com o PDF original. Para enviar o parecer,
          exporte uma cópia do PDF com as marcações e um relatório que mostra o recorte de cada
          item.
        </p>
        <ProductInstallation app={app} />
      </section>
    </>
  );
}
