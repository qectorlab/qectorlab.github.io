import { SEO } from '../lib/seo';
import { MEGA_VERSION } from '../lib/releases';
import LicensePage from './LicensePage';

export default function LicenseFR() {
  return (
    <>
      <SEO
        title={`Licence · QECTOR Mega v${MEGA_VERSION}`}
        description="La licence de QECTOR Mega v5.0.0 : des roues compilées propriétaires, ce qu’une clé accorde ou non, où la clé est lue, et les conditions archivées de la série v3."
        lang="fr"
        alternates={[
          { lang: 'en', href: 'https://qector.store/license/' },
          { lang: 'fr', href: 'https://qector.store/fr/license/' },
          { lang: 'x-default', href: 'https://qector.store/license/' },
        ]}
      />
      <LicensePage fr />
    </>
  );
}
