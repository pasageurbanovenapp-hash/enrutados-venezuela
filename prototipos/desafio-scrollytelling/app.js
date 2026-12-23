(() => {
  'use strict';

  const challenge = document.querySelector('[data-challenge]');
  if (!challenge) return;

  function setupMiniFlow() {
    const flow = document.querySelector('[data-mini-flow]');
    if (!flow) return;

    const toggle = flow.querySelector('[data-flow-toggle]');
    const graphic = flow.querySelector('[data-flow-graphic]');
    const status = flow.querySelector('[data-flow-status]');
    if (!toggle || !graphic) return;

    const labels = {
      current: 'Flujo de datos incompleto: la información no conecta a los actores',
      connected:
        'Flujo de datos conectado: pasajero, unidad y asociación comparten el mismo registro',
    };

    let connected = false;

    function apply(nextConnected) {
      connected = nextConnected;
      flow.dataset.state = connected ? 'connected' : 'current';
      toggle.textContent = connected
        ? 'Ver situación actual'
        : 'Ver con la plataforma';
      graphic.setAttribute(
        'aria-label',
        connected ? labels.connected : labels.current,
      );
      if (status) {
        status.textContent = connected
          ? 'Vista con la plataforma: la información se conecta.'
          : 'Situación actual: la información está desconectada.';
      }
    }

    toggle.hidden = false;
    toggle.addEventListener('click', () => apply(!connected));
    apply(false);
  }

  setupMiniFlow();

  const sticky = challenge.querySelector('.challenge-sticky');
  const cards = Array.from(challenge.querySelectorAll('.card'));
  const cardProgress = challenge.querySelector('[data-card-progress]');
  if (!sticky || cards.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReducedMotion.matches) return;

  const pinQuery = window.matchMedia('(min-width: 1000px) and (min-height: 700px)');
  const canObserve = 'IntersectionObserver' in window;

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
      card.classList.toggle('is-active', cardIndex === index);
    });
  };

  function revealNow() {
    if (revealed) return;
    revealed = true;
    challenge.classList.add('is-revealed');
    cards[0].classList.add('is-visible');
    if (pinEnabled) showCardsFrom(1);
  }

  function observeReveal() {
    if (!canObserve) {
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
    if (!canObserve || pinEnabled || cardObserver) return;

    cardObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    );

    cards.slice(1).forEach((card) => cardObserver.observe(card));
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

    // La tarjeta 1 se queda; luego sale hacia arriba y entra la 2;
    // luego sale la 2 y entra la 3. El scroll rápido salta el gesto.
    const trackIndex =
      smoothstep(0.18, 0.38, pinProgress) +
      smoothstep(0.58, 0.78, pinProgress);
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
