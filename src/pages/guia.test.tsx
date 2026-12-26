import { describe, expect, test } from 'vitest';
import { render, rutas } from '../entry-server';
import { guias, guiasEn } from '../data/guias';
import { paquetes } from '../data/paquetes';
import { proyectos } from '../data/proyectos';
import { textos } from '../data/textos';

describe('guías SEO', () => {
  test('cada guía tiene su inglés, su paquete y su ejemplo reales', () => {
    expect(guiasEn).toHaveLength(guias.length);
    guias.forEach((g, i) => {
      expect(guiasEn[i].faq).toHaveLength(g.faq.length);
      expect(guiasEn[i].puntos).toHaveLength(g.puntos.length);
      expect(g.paquete === 'todos' || paquetes.some((p) => p.id === g.paquete)).toBe(true);
      expect(!g.ejemplo || proyectos.some((p) => p.slug === g.ejemplo)).toBe(true);
    });
    expect(textos.es.footer.guias).toHaveLength(guias.length);
    expect(textos.en.footer.guias).toHaveLength(guias.length);
  });

  test('se prerenderizan en es y en, sin sobrantes ni Maipú', () => {
    guias.forEach((g) => {
      for (const ruta of [`/servicios/${g.slug}`, `/en/servicios/${g.slug}`]) {
        expect(rutas).toContain(ruta);
        const { html, head } = render(ruta);
        expect(html).not.toMatch(/NaN|undefined|null/);
        expect(html).not.toMatch(/maip[uú]/i);
        expect(head).toContain(`<link rel="canonical" href="https://kurodev.cl${ruta}" />`);
        expect(head).toContain('FAQPage');
      }
    });
    expect(render('/en/servicios/carta-digital-qr').html).toContain('From $299,990 CLP');
    expect(render('/servicios/cuanto-cuesta-una-pagina-web-en-chile').html).toContain('Desde $149.990');
    expect(render('/servicios/paginas-web-para-negocios').head).toContain('<title>Páginas web para negocios en Chile');
    expect(render('/servicios/pagina-web-para-negocio-local').html).toContain('/servicios/paginas-web-para-negocios');
  });

  test('un slug inexistente cae en 404', () => {
    expect(render('/servicios/nada').head).not.toContain('FAQPage');
  });
});
