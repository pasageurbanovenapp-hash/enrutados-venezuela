export function Brand() {
  return (
    <a
      className="brand"
      href="#inicio"
      data-testid="link-brand"
    >
      <span className="brand-mark" aria-hidden="true">
        <span>e</span>
      </span>
      <span>
        Enrutados <span style={{ color: 'var(--cyan)' }}>Venezuela</span>
      </span>
    </a>
  );
}
