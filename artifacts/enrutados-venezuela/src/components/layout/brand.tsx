import brandSymbol from '@/assets/brand/enrutados-symbol.svg';

export function Brand() {
  return (
    <a
      className="brand"
      href="#inicio"
      data-testid="link-brand"
      aria-label="Enrutados Venezuela"
    >
      <img
        className="brand-mark"
        src={brandSymbol}
        alt=""
        width="42"
        height="33"
        aria-hidden="true"
      />
      <span className="brand-wordmark" aria-hidden="true">
        <span className="brand-name">enrutados</span>
        <span className="brand-country">Venezuela</span>
      </span>
    </a>
  );
}
