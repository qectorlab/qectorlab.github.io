import { SEO } from '../lib/seo';
import { MEGA_VERSION } from '../lib/releases';
import PricingPage from './PricingPage';

export default function PricingFR() {
  return (
    <>
      <SEO
        title={`Licences · QECTOR Mega v${MEGA_VERSION}`}
        description="Le fonctionnement des licences de QECTOR Mega v5.0.0 : 35 classes sans clé, un jeton signé vérifié hors ligne pour le reste, et des conditions convenues par courriel à admin@qector.store."
        lang="fr"
        alternates={[
          { lang: 'en', href: 'https://qector.store/pricing/' },
          { lang: 'fr', href: 'https://qector.store/fr/pricing/' },
          { lang: 'x-default', href: 'https://qector.store/pricing/' },
        ]}
      />
      <PricingPage fr />
    </>
  );
}
