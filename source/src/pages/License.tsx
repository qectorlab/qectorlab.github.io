import { SEO } from '../lib/seo';
import { MEGA_VERSION } from '../lib/releases';
import LicensePage from './LicensePage';

export default function License() {
  return (
    <>
      <SEO
        title={`Licence overview · QECTOR Mega v${MEGA_VERSION}`}
        description="What the QECTOR Mega v5.0.0 licence is: proprietary compiled wheels, what a key does and does not grant, where the key is read from, and the archived terms of the v3 line."
        alternates={[
          { lang: 'en', href: 'https://qector.store/license/' },
          { lang: 'fr', href: 'https://qector.store/fr/license/' },
          { lang: 'x-default', href: 'https://qector.store/license/' },
        ]}
      />
      <LicensePage />
    </>
  );
}
