import { Link, useParams } from 'react-router-dom';
import { guias, guiasEn } from '../data/guias';
import { paquetes, paquetesEn } from '../data/paquetes';
import { proyectos, proyectosEn } from '../data/proyectos';
import { sitio } from '../data/sitio';
import { enRuta, traducir, useIdioma } from '../lib/idioma';
import { linkWhatsApp } from '../lib/whatsapp';
import { Seo } from '../components/Seo';
import { Servicios } from '../components/Servicios';
import { TarjetaPaquete } from '../components/TarjetaPaquete';
import { NoEncontrado } from './NoEncontrado';

const principal = 'paginas-web-para-negocios';

export function Guia() {
  const { slug } = useParams();
  const { idioma, t: tt, r } = useIdioma();
  const t = tt.guia;
  const guia = traducir(guias, idioma, guiasEn).find((g) => g.slug === slug);
  if (!guia) return <NoEncontrado />;

  const paquete = traducir(paquetes, idioma, paquetesEn).find((p) => p.id === guia.paquete);
  const ejemplo = traducir(proyectos, idioma, proyectosEn).find((p) => p.slug === guia.ejemplo);
  const url = sitio.url + enRuta(idioma, `/servicios/${guia.slug}`);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: guia.h1,
        description: guia.descripcion,
        url,
        areaServed: { '@type': 'Country', name: 'Chile' },
        provider: { '@type': 'ProfessionalService', name: sitio.nombre, url: sitio.url },
      },
      {
        '@type': 'FAQPage',
        mainEntity: guia.faq.map((f) => ({
          '@type': 'Question',
          name: f.p,
          acceptedAnswer: { '@type': 'Answer', text: f.r },
        })),
      },
    ],
  };

  return (
    <article className="caso guia">
      <Seo titulo={guia.titulo} descripcion={guia.descripcion} ruta={`/servicios/${guia.slug}`} jsonLd={jsonLd} />
      <div className="contenedor">
        <Link to={r('/')} className="caso__volver">
          {t.volver}
        </Link>

        <header className="caso__cabecera">
          <h1>{guia.h1}</h1>
          <p>{guia.intro}</p>
        </header>

        <div className="caso__bloques">
          <section className="caso__bloque">
            <span className="etiqueta">{t.incluye}</span>
            <ul>
              {guia.puntos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
          <section className="caso__bloque">
            <span className="etiqueta">{t.faq}</span>
            {guia.faq.map((f) => (
              <div key={f.p} className="guia__pregunta">
                <h2>{f.p}</h2>
                <p>{f.r}</p>
              </div>
            ))}
          </section>
        </div>

        {paquete && (
          <div className="servicios__grilla guia__oferta">
            <TarjetaPaquete paquete={paquete} />
          </div>
        )}
      </div>

      {guia.paquete === 'todos' && <Servicios />}

      <div className="contenedor">
        <div className="caso__acciones guia__cierre">
          {guia.slug !== principal && (
            <Link className="boton boton--borde" to={r(`/servicios/${principal}`)}>
              {t.todas}
            </Link>
          )}
          {ejemplo && (
            <Link className="boton boton--borde" to={r(`/proyectos/${ejemplo.slug}`)}>
              {t.verEjemplo(ejemplo.nombre)}
            </Link>
          )}
          <a className="boton boton--lima" href={linkWhatsApp(t.mensaje(guia.h1))} target="_blank" rel="noopener">
            {t.cta}
          </a>
        </div>
      </div>
    </article>
  );
}
