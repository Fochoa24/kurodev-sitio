import { useState } from 'react';
import { textos } from '../data/textos';
import { linkWhatsApp } from '../lib/whatsapp';
import { useIdioma } from '../lib/idioma';
import { IconoWhatsApp } from './IconoWhatsApp';

type TextosCotizar = (typeof textos)['es']['cotizar'];

/** Líneas del mensaje de WhatsApp: saludo + una por pregunta respondida.
 * Se guardan índices (no textos) para que cambiar de idioma no deje opciones huérfanas. */
export function lineasCotizacion(t: TextosCotizar, nombre: string, elegidos: number[][]): string[] {
  const lineas = [t.saludo(nombre.trim())];
  t.pasos.forEach((p, i) => {
    if (elegidos[i]?.length) lineas.push(`${p.etiqueta}: ${elegidos[i].map((k) => p.opciones[k]).join(', ')}`);
  });
  return lineas;
}

export function Cotizador() {
  const { t: tt } = useIdioma();
  const t = tt.cotizar;
  const [nombre, setNombre] = useState('');
  const [elegidos, setElegidos] = useState<number[][]>(() => t.pasos.map(() => []));

  const alternar = (i: number, opcion: number) =>
    setElegidos((prev) =>
      prev.map((sel, j) => {
        if (j !== i) return sel;
        if (!t.pasos[i].varios) return sel[0] === opcion ? [] : [opcion];
        return sel.includes(opcion) ? sel.filter((o) => o !== opcion) : [...sel, opcion];
      }),
    );

  const lineas = lineasCotizacion(t, nombre, elegidos);
  const respondidas = elegidos.filter((s) => s.length).length;
  const total = t.pasos.length;

  return (
    <section className="seccion" id="cotizar" aria-labelledby="titulo-cotizar">
      <div className="contenedor">
        <div className="seccion__cabecera">
          <span className="etiqueta">{t.etiqueta}</span>
          <h2 id="titulo-cotizar">{t.titulo}</h2>
          <p>{t.bajada}</p>
        </div>

        <div className="cotizador">
          <div className="cotizador__preguntas">
            <label className="cotizador__paso cotizador__nombre">
              <span>{t.nombre}</span>
              <input value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={60} autoComplete="organization" />
            </label>
            {t.pasos.map((p, i) => (
              <fieldset className="cotizador__paso" key={p.titulo}>
                <legend>
                  <b>0{i + 1}</b> {p.titulo}
                  {p.varios && <small>{t.varios}</small>}
                </legend>
                <div className="cotizador__opciones">
                  {p.opciones.map((o, k) => (
                    <button
                      type="button"
                      key={o}
                      className="chip"
                      aria-pressed={elegidos[i].includes(k)}
                      onClick={() => alternar(i, k)}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <aside className="cotizador__resumen" aria-live="polite">
            <div className="cotizador__barra" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={respondidas} aria-label={t.progreso(respondidas, total)}>
              <i style={{ width: `${(respondidas / total) * 100}%` }} />
            </div>
            <p className="cotizador__progreso">
              <span className="etiqueta">{t.resumen}</span>
              <span>{t.progreso(respondidas, total)}</span>
            </p>
            <p className="chat__burbuja chat__burbuja--yo cotizador__burbuja">
              {/* La key cambia con el texto: cada línea nueva o editada vuelve a animarse. */}
              {lineas.map((l) => (
                <span key={l}>{l}</span>
              ))}
              <small>✓✓</small>
            </p>
            <a
              className={`boton boton--lima cotizador__enviar${respondidas === total ? ' cotizador__enviar--listo' : ''}`}
              href={linkWhatsApp(lineas.join('\n'))}
              target="_blank"
              rel="noopener"
            >
              <IconoWhatsApp /> {t.enviar}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
