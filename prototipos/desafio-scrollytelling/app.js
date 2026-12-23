(() => {
  'use strict';

  const challenge = document.querySelector('[data-challenge]');
  if (!challenge) return;

  function splitIntoMaskedWords(element) {
    const words = element.textContent.trim().split(/\s+/);
    if (words.length === 0 || !words[0]) return;

    const fragment = document.createDocumentFragment();
    words.forEach((word, index) => {
      if (index > 0) fragment.appendChild(document.createTextNode(' '));

      const mask = document.createElement('span');
      const inner = document.createElement('span');
      mask.className = 'kt-w';
      inner.className = 'kt-wi';
      inner.style.setProperty('--delay', `${110 + index * 65}ms`);
      inner.textContent = word;
      mask.appendChild(inner);
      fragment.appendChild(mask);
    });

    element.replaceChildren(fragment);
    element.classList.add('kt-cascade');
  }

  function setupMiniFlow() {
    const flow = document.querySelector('[data-mini-flow]');
    if (!flow) return null;

    const controls = flow.querySelector('[data-flow-controls]');
    const modeButtons = Array.from(flow.querySelectorAll('[data-flow-mode]'));
    const graphic = flow.querySelector('[data-flow-graphic]');
    const status = flow.querySelector('[data-flow-status]');
    if (!controls || modeButtons.length === 0 || !graphic) return null;

    const labels = {
      current:
        'Hoy: sin trazabilidad. Pasajero, Unidad 018 · Ruta 05 y Asociación no comparten un registro: los datos se pierden en el hueco y quedan registros huérfanos.',
      connected:
        'Con la plataforma: el registro atraviesa la unidad y conecta al pasajero, la unidad y la asociación; registro verificable.',
    };

    let connected = false;

    /* Reinicia las animaciones de una pasada (paquetes y X) para que cada
       alternancia cuente otra vez la pérdida o el trayecto conectado. */
    function replay() {
      flow.classList.remove('is-anim');
      void flow.offsetWidth;
      flow.classList.add('is-anim');
    }

    function apply(nextConnected) {
      connected = nextConnected;
      flow.dataset.state = connected ? 'connected' : 'current';
      modeButtons.forEach((button) => {
        const isConnected = button.dataset.flowMode === 'connected';
        button.setAttribute('aria-pressed', String(isConnected === connected));
      });
      graphic.setAttribute(
        'aria-label',
        connected ? labels.connected : labels.current,
      );
      if (status) {
        status.textContent = connected
          ? 'Con la plataforma: el registro se comparte y se vuelve verificable.'
          : 'Hoy: sin trazabilidad. Los registros se pierden en el hueco y quedan huérfanos.';
      }
      if (challenge.classList.contains('is-revealed')) replay();
    }

    controls.hidden = false;
    modeButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const nextConnected = button.dataset.flowMode === 'connected';
        if (nextConnected !== connected) apply(nextConnected);
      });
    });
    apply(false);
    return { replay };
  }

  const miniFlow = setupMiniFlow();

  const sticky = challenge.querySelector('.challenge-sticky');
  const cards = Array.from(challenge.querySelectorAll('.card'));
  const cardProgress = challenge.querySelector('[data-card-progress]');
  const challengeTitle = challenge.querySelector('.challenge-title');
  if (!sticky || cards.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReducedMotion.matches) return;

  if (challengeTitle) splitIntoMaskedWords(challengeTitle);

  const pinQuery = window.matchMedia('(min-width: 1000px) and (min-height: 700px)');
  const canObserve = 'IntersectionObserver' in window;
  const firstCardEntryProgress = 0.16;

  let pinEnabled = false;
  let revealed = false;
  let queued = false;
  let revealObserver = null;
  let cardObserver = null;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const smoothstep = (start, end, value) => {
    const progress = clamp((value - start) / (end - start), 0, 1);
    return progress * progress * (3 - 2 * progress);
  };

  const showCardsFrom = (index) => {
    cards.slice(index).forEach((card) => card.classList.add('is-visible'));
  };

  const setActiveCard = (index) => {
    cards.forEach((card, cardIndex) => {
      const isActive = cardIndex === index;
      card.classList.toggle('is-active', isActive);
      if (isActive && card.classList.contains('is-visible')) {
        card.classList.add('is-text-revealed');
      }
    });
  };

  function revealNow() {
    if (revealed) return;
    revealed = true;
    challenge.classList.add('is-revealed');
    challengeTitle?.classList.add('is-in');
    miniFlow?.replay();
    if (pinEnabled) {
      showCardsFrom(1);
      requestUpdate();
    }
  }

  function observeReveal() {
    if (!canObserve) {
      challenge.classList.add('reveal-ready');
      revealNow();
      return;
    }

    challenge.classList.add('reveal-ready');
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        revealNow();
        observer.disconnect();
        revealObserver = null;
      },
      { threshold: 0.2 },
    );
    revealObserver.observe(sticky);
  }

  function observeCards() {
    if (pinEnabled || cardObserver) return;
    if (!canObserve) {
      cards.forEach((card) =>
        card.classList.add('is-visible', 'is-text-revealed'),
      );
      return;
    }

    cardObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible', 'is-text-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    );

    cards.forEach((card) => cardObserver.observe(card));
  }

  function stopObservingCards() {
    if (!cardObserver) return;
    cardObserver.disconnect();
    cardObserver = null;
  }

  function setPin(enabled) {
    if (enabled === pinEnabled) return;
    pinEnabled = enabled;

    if (enabled) {
      stopObservingCards();
      challenge.setAttribute('data-pinned', 'true');
      showCardsFrom(1);
      update();
      return;
    }

    challenge.removeAttribute('data-pinned');
    challenge.style.removeProperty('--track');
    challenge.style.removeProperty('--parallax');
    cards.forEach((card) => card.classList.remove('is-active'));
    observeCards();
  }

  function update() {
    if (!pinEnabled) return;

    const rect = challenge.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const stickyHeight = sticky.offsetHeight;
    const outerHeight = challenge.offsetHeight;
    const topDocument = rect.top + window.scrollY;

    // El fondo acompaña desde que la sección asoma hasta que termina el pin.
    const parallaxSpan = outerHeight + viewportHeight;
    const parallaxProgress = clamp(
      (window.scrollY - (topDocument - viewportHeight)) / parallaxSpan,
      0,
      1,
    );

    challenge.style.setProperty(
      '--parallax',
      (parallaxProgress * 2 - 1).toFixed(4),
    );

    const pinSpan = outerHeight - stickyHeight;
    const pinProgress = pinSpan > 0 ? clamp(-rect.top / pinSpan, 0, 1) : 0;

    if (revealed && pinProgress >= firstCardEntryProgress) {
      cards[0].classList.add('is-visible');
      challenge.classList.add('is-card-stage-entered');
    }

    // Deja tiempo para leer el texto fijado antes de avanzar entre tarjetas.
    const trackIndex =
      smoothstep(0.32, 0.52, pinProgress) +
      smoothstep(0.68, 0.88, pinProgress);
    const activeIndex = clamp(Math.round(trackIndex), 0, cards.length - 1);

    challenge.style.setProperty('--track', trackIndex.toFixed(4));
    setActiveCard(activeIndex);
    if (cardProgress) {
      cardProgress.dataset.step = String(activeIndex);
    }
  }

  function requestUpdate() {
    if (!pinEnabled || queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  }

  observeReveal();

  if (pinQuery.matches) {
    setPin(true);
  } else {
    observeCards();
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', () => {
    setPin(pinQuery.matches);
    requestUpdate();
  });

  if (typeof pinQuery.addEventListener === 'function') {
    pinQuery.addEventListener('change', () => {
      setPin(pinQuery.matches);
      requestUpdate();
    });
  }

  update();
})();
