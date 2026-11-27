import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { linkWhatsApp } from '../lib/whatsapp';
import { useIdioma } from '../lib/idioma';
import { IconoWhatsApp } from './IconoWhatsApp';

// Secciones que ya tienen su propio botón de WhatsApp: ahí el flotante estorba.
const CON_BOTON = ['#cotizar', '#contacto'];

export function BotonWhatsApp() {
  const { t } = useIdioma();
  const { pathname } = useLocation();
  const [oculto, setOculto] = useState(false);

  useEffect(() => {
    const secciones = CON_BOTON.map((s) => document.querySelector(s)).filter((s) => s !== null);
    if (!secciones.length || !('IntersectionObserver' in window)) return setOculto(false);
    const visibles = new Set<Element>();
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
        setOculto(visibles.size > 0);
      },
      { rootMargin: '-35% 0px -35% 0px' },
    );
    secciones.forEach((s) => obs.observe(s));
    return () => {
      obs.disconnect();
      setOculto(false);
    };
  }, [pathname]);

  return (
    <a
      className={`whatsapp-flotante${oculto ? ' whatsapp-flotante--oculto' : ''}`}
      href={linkWhatsApp(t.mensajeDefault)}
      target="_blank"
      rel="noopener"
      aria-label={t.hero.whatsapp}
      aria-hidden={oculto || undefined}
      tabIndex={oculto ? -1 : undefined}
    >
      <IconoWhatsApp />
    </a>
  );
}
