import { useEffect, useRef } from 'react';

import { HowItWorks } from '@/components/sections/how-it-works';
import { Journey } from '@/components/sections/journey';

/**
 * Primera integración de la escena V15 en la landing.
 *
 * El iframe es deliberadamente una pieza aislada: conserva la escena Three.js
 * existente y permite validar el scroll de dos secciones sin reescribir el
 * motor todavía. El iframe no captura punteros ni teclado; el scroll es del
 * documento y la fase se envía por postMessage.
 */

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export function BusCityStory() {
  const storyRef = useRef<HTMLDivElement>(null);
  const usageRef = useRef<HTMLDivElement>(null);
  const evidenceRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const story = storyRef.current;
    const usage = usageRef.current;
    const evidence = evidenceRef.current;
    const frame = iframeRef.current;
    if (!story || !usage || !evidence || !frame) return;

    let raf = 0;

    const sendPhase = () => {
      const win = frame.contentWindow;
      if (!win || !frame.contentDocument) return;

      const storyRect = story.getBoundingClientRect();
      const usageRect = usage.getBoundingClientRect();
      const scrollTop = window.scrollY;

      const start = scrollTop + storyRect.top;
      const usageEnd = scrollTop + usageRect.bottom;
      const end = Math.max(usageEnd + 1, scrollTop + storyRect.bottom - window.innerHeight);

      let phase: number;
      if (scrollTop <= usageEnd) {
        phase = 0.08 + (scrollTop - start) / Math.max(1, usageEnd - start) * 0.22;
      } else {
        phase = 0.30 + ((scrollTop - usageEnd) / Math.max(1, end - usageEnd)) * 0.70;
      }

      win.postMessage(
        { type: 'bus-city-phase', value: clamp01(phase) },
        window.location.origin,
      );
    };

    const requestSend = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        sendPhase();
      });
    };

    const handleLoad = () => sendPhase();

    frame.addEventListener('load', handleLoad);
    window.addEventListener('scroll', requestSend, { passive: true });
    window.addEventListener('resize', requestSend);
    sendPhase();

    return () => {
      frame.removeEventListener('load', handleLoad);
      window.removeEventListener('scroll', requestSend);
      window.removeEventListener('resize', requestSend);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bus-city-story" ref={storyRef}>
      <div className="bus-city-story__stage" aria-hidden="true">
        <div className="bus-city-story__stage-inner">
          <iframe
            ref={iframeRef}
            className="bus-city-story__frame"
            src={`${import.meta.env.BASE_URL}bus-city/index.html?embed=1`}
            title="Animación del bus que se convierte en ciudad"
            loading="lazy"
            tabIndex={-1}
          />
        </div>
      </div>

      <div className="bus-city-story__content">
        <div ref={usageRef}>
          <HowItWorks />
        </div>
        <div ref={evidenceRef}>
          <Journey />
        </div>
      </div>
    </div>
  );
}
