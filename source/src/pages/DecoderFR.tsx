import { SEO } from '../lib/seo';
import { MEGA_VERSION } from '../lib/releases';
import DecoderPage from './DecoderPage';

export default function DecoderFR() {
  return (
    <>
      <SEO
        title={`Le moteur de décodage · QECTOR Mega v${MEGA_VERSION}`}
        description="Ce que contient QECTOR Mega v5.0.0 : appariement, Union-Find, BP-OSD, sortie souple, flux et GPU en 65 classes, l’usage de chaque famille et les limites de la version."
        lang="fr"
        alternates={[
          { lang: 'en', href: 'https://qector.store/decoder/' },
          { lang: 'fr', href: 'https://qector.store/fr/decoder/' },
          { lang: 'x-default', href: 'https://qector.store/decoder/' },
        ]}
      />
      <DecoderPage fr />
    </>
  );
}
