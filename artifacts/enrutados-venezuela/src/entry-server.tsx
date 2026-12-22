import { renderToStaticMarkup } from 'react-dom/server';

import { LandingPage } from '@/features/landing/landing-page';

export function render(): string {
  return renderToStaticMarkup(<LandingPage />);
}
