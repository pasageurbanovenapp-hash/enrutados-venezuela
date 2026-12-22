import { Topbar } from '@/components/layout/topbar';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { ProofBand } from '@/components/sections/proof-band';
import { Problem } from '@/components/sections/problem';
import { ChapterBreak } from '@/components/sections/chapter-break';
import { Audiences } from '@/components/sections/audiences';
import { Ecosystem } from '@/components/sections/ecosystem';
import { BusCityStory } from '@/components/sections/bus-city-story';
import { Operations } from '@/components/sections/operations';
import { Honesty } from '@/components/sections/honesty';
import { FaqSection } from '@/components/sections/faq-section';
import { Contact } from '@/components/sections/contact';
import { useDocumentTitle } from '@/hooks/use-document-title';
import { useKineticText } from '@/hooks/use-kinetic-text';
import { useRevealOnScroll } from '@/hooks/use-reveal-on-scroll';

export function LandingPage() {
  useDocumentTitle('Enrutados Venezuela | Un transporte más claro para todos');
  const pageRef = useRevealOnScroll<HTMLDivElement>();
  useKineticText(pageRef);

  return (
    <div ref={pageRef} className="site-shell">
      <a className="skip-link" href="#hero-title">Saltar al contenido</a>
      <Topbar />
      <main>
        <Hero />
        <ProofBand />
        <Problem />
        <ChapterBreak />
        <Audiences />
        <Ecosystem />
        <BusCityStory />
        <Operations />
        <Honesty />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
