import { SEO } from '../lib/seo';
import { MEGA_VERSION } from '../lib/releases';
import PricingPage from './PricingPage';

export default function Pricing() {
  return (
    <>
      <SEO
        title={`Licensing · QECTOR Mega v${MEGA_VERSION}`}
        description="How licensing works for QECTOR Mega v5.0.0: 35 classes run with no key, a signed offline token unlocks the rest, and terms are agreed by email at admin@qector.store."
        alternates={[
          { lang: 'en', href: 'https://qector.store/pricing/' },
          { lang: 'fr', href: 'https://qector.store/fr/pricing/' },
          { lang: 'x-default', href: 'https://qector.store/pricing/' },
        ]}
      />
      <PricingPage />
    </>
  );
}
