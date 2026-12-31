import { useEffect, useRef } from 'react';

import { HowItWorks } from '@/components/sections/how-it-works';
import { Journey } from '@/components/sections/journey';

/**
 * Escena bus → ciudad como fondo de la sección, no como pieza empotrada.
 *
 * El lienzo ocupa todo el viewport y permanece fijo (sticky) mientras los
 * dos paneles de texto suben por encima: HowItWorks a la derecha mientras el
 * bus existe a la izquierda, Journey a la izquierda cuando la ciudad se
 * forma a la derecha. El scroll del documento sigue siendo el único control;
 * la fase se envía al iframe por postMessage.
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
    let retryTimer = 0;
    let retryStopTimer = 0;
    /* Eventos narrativos pendientes: si el usuario llega a una sección antes
       de que el iframe instale su escena, el evento espera al ready. */
    const pendingEvents: string[] = [];
    let erodeSent = false;
    let citySent = false;

    const sendEvent = (name: string) => {
      const win = frame.contentWindow;
      if (!win || !frame.contentDocument) return;
      win.postMessage(
        { type: 'bus-city-event', event: name },
        window.location.origin,
      );
    };

    const flushEvents = () => {
      const win = frame.contentWindow as (Window & {
        __v4?: { ready?: boolean };
      }) | null;
      if (!win?.__v4?.ready) return;
      while (pendingEvents.length > 0) {
        const name = pendingEvents.shift() as string;
        sendEvent(name);
        if (name === 'erode-start') erodeSent = true;
        else if (name === 'city-start') citySent = true;
      }
    };

    const sendPhase = () => {
      const win = frame.contentWindow;
      if (!win || !frame.contentDocument) return;

      const scrollTop = window.scrollY;
      const vh = window.innerHeight;
      const docTop = (el: HTMLElement) => scrollTop + el.getBoundingClientRect().top;

      /* La fase se ancla a los momentos de lectura, no a píxeles sueltos:
         el bus termina de llegar cuando el primer texto se centra, la nube
         viaja en el hueco entre textos y la ciudad está formada cuando el
         segundo texto se centra. */
      const storyTop = docTop(story);
      const panelUno = docTop(usage) + usage.offsetHeight / 2 - vh / 2;
      const panelDos = docTop(evidence) + evidence.offsetHeight / 2 - vh / 2;

      const anchors: Array<readonly [number, number]> = [
        [storyTop - vh * 0.75, 0],
        [panelUno, 0.17],
        [panelUno + (panelDos - panelUno) * 0.45, 0.55],
        [panelDos, 0.92],
        [storyTop + story.offsetHeight - vh, 1],
      ];

      let phase = 1;
      if (scrollTop <= anchors[0][0]) {
        phase = 0;
      } else {
        for (let i = 1; i < anchors.length; i += 1) {
          if (scrollTop <= anchors[i][0]) {
            const [x0, y0] = anchors[i - 1];
            const [x1, y1] = anchors[i];
            phase = y0 + ((scrollTop - x0) / Math.max(1, x1 - x0)) * (y1 - y0);
            break;
          }
        }
      }

      /* Disparadores narrativos por posición: cuando el panel entró o ya
         pasó (top < 50 % del viewport: la escena ya está establecida y el
         usuario está leyendo), su acto queda armado. Funciona con entrada
         por scroll y con saltos directos (teclado, atajo, rueda fuerte).
         One-shot: no se desarma. */
      const limite = vh * 0.5;
      if (usage.getBoundingClientRect().top < limite && !erodeSent) {
        pendingEvents.push('erode-start');
      }
      if (evidence.getBoundingClientRect().top < limite && !citySent) {
        pendingEvents.push('city-start');
      }

      win.postMessage(
        { type: 'bus-city-phase', value: clamp01(phase) },
        window.location.origin,
      );
      /* Los eventos encolados salen con el mismo envío de fase (la cola se
         vacía dentro del propio ciclo de scroll, no depende del retry). */
      flushEvents();
    };

    const requestSend = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        sendPhase();
      });
    };

    const stopRetry = () => {
      if (retryTimer) {
        window.clearInterval(retryTimer);
        retryTimer = 0;
      }
      if (retryStopTimer) {
        window.clearTimeout(retryStopTimer);
        retryStopTimer = 0;
      }
    };

    /* El `load` del iframe ocurre antes de que termine de cargar el GLB y de
       que la escena instale su listener. Si solo se enviara la fase en `load`,
       la escena podía quedarse en phase 0. Reintentamos hasta que __v4.ready
       esté disponible; después, el scroll normal toma el control. */
    const beginSync = () => {
      stopRetry();

      const trySend = () => {
        sendPhase();
        flushEvents();
        try {
          const win = frame.contentWindow as (Window & {
            __v4?: { ready?: boolean };
          }) | null;
          if (win?.__v4?.ready) stopRetry();
        } catch {
          /* Mientras el iframe no esté listo, seguimos intentando. */
        }
      };

      trySend();
      retryTimer = window.setInterval(trySend, 250);
      retryStopTimer = window.setTimeout(stopRetry, 12000);
    };

    const handleLoad = () => beginSync();

    frame.addEventListener('load', handleLoad);
    window.addEventListener('scroll', requestSend, { passive: true });
    window.addEventListener('resize', requestSend);
    beginSync();

    return () => {
      frame.removeEventListener('load', handleLoad);
      window.removeEventListener('scroll', requestSend);
      window.removeEventListener('resize', requestSend);
      if (raf) window.cancelAnimationFrame(raf);
      stopRetry();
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
        <div className="bus-city-story__panel bus-city-story__panel--derecha" ref={usageRef}>
          <HowItWorks />
        </div>
        <div className="bus-city-story__panel bus-city-story__panel--izquierda" ref={evidenceRef}>
          <Journey />
        </div>
      </div>
    </div>
  );
}
