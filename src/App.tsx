import { useMemo } from 'react';
import { MotionConfig } from 'motion/react';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { BenefitsSection } from './components/BenefitsSection';
import { DeliverablesSection } from './components/DeliverablesSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { HeroVslSection } from './components/HeroVslSection';
import { IdentificationSection } from './components/IdentificationSection';
import { MarqueeBanner } from './components/MarqueeBanner';
import { OfferSection } from './components/OfferSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TopBar } from './components/TopBar';
import { buildCheckoutUrl, OFFICIAL_CHECKOUT_URL } from './utils/links';

export default function App() {
  const checkoutUrl = useMemo(() => {
    const search = typeof window !== 'undefined' ? window.location.search : '';
    return buildCheckoutUrl(OFFICIAL_CHECKOUT_URL, search);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white">
        <TopBar checkoutUrl={checkoutUrl} />
        <main>
          <HeroVslSection />
          <MarqueeBanner />
          <IdentificationSection />
          <DeliverablesSection />
          <BenefitsSection />
          <BeforeAfterSection />
          <OfferSection checkoutUrl={checkoutUrl} />
          <TestimonialsSection />
          <GuaranteeSection />
          <FaqSection />
        </main>
        <FooterSection checkoutUrl={checkoutUrl} />
      </div>
    </MotionConfig>
  );
}
