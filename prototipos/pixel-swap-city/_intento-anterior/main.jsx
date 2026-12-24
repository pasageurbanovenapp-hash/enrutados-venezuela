import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import PixelSwap from './PixelSwap.jsx';
import './prototype.css';

const cityImage = `${import.meta.env.BASE_URL}images/city-night.webp`;

function RouteTrace() {
  return (
    <svg
      className="city-trace"
      viewBox="0 0 1000 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        className="city-trace__underlay"
        d="M 508 0 C 512 46 505 76 516 112 S 508 182 523 218 S 521 270 530 300"
      />
      <path
        className="city-trace__line"
        d="M 508 0 C 512 46 505 76 516 112 S 508 182 523 218 S 521 270 530 300"
      />
      <g className="city-trace__nodes">
        <circle cx="510" cy="38" r="4" />
        <circle cx="513" cy="111" r="4" />
        <circle cx="518" cy="184" r="4" />
        <circle cx="526" cy="258" r="4" />
      </g>
    </svg>
  );
}

function CityScene({ traced }) {
  return (
    <PixelSwap
      className="city-scene"
      active={traced}
      pixelSize={68}
      duration={500}
      pixelDuration={260}
      randomness={0.04}
      bounce={0.04}
      firstContent={
        <img
          className="city-scene__image"
          src={cityImage}
          width="1672"
          height="941"
          alt=""
          fetchPriority="high"
        />
      }
      secondContent={
        <>
          <img
            className="city-scene__image"
            src={cityImage}
            width="1672"
            height="941"
            alt=""
          />
          <RouteTrace />
        </>
      }
    />
  );
}

function PixelSwapPrototype() {
  const [traced, setTraced] = useState(false);

  return (
    <main className="pixel-prototype">
      <header className="prototype-header">
        <a className="prototype-brand" href="/" aria-label="Enrutados, inicio">
          <span aria-hidden="true">enrutados</span>
          <span>Venezuela</span>
        </a>
        <p>Prototipo aislado</p>
      </header>

      <section aria-labelledby="prototype-title">
        <div className="prototype-intro">
          <h1 id="prototype-title">La ciudad se mueve. El registro también.</h1>
          <p>Una toma nocturna, con y sin una ruta visible.</p>
        </div>

        <CityScene traced={traced} />

        <div className="prototype-controls">
          <div className="view-switch" role="group" aria-label="Vista de la ciudad">
            <button
              type="button"
              aria-pressed={!traced}
              onClick={() => setTraced(false)}
            >
              Foto original
            </button>
            <button
              type="button"
              aria-pressed={traced}
              onClick={() => setTraced(true)}
            >
              Ruta trazada
            </button>
          </div>
          <p className="prototype-status" role="status">
            {traced
              ? 'La ruta aparece sobre la avenida.'
              : 'La escena conserva su imagen original.'}
          </p>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('pixel-prototype-root')).render(
  <PixelSwapPrototype />,
);
