import { SEO } from '../lib/seo';
import { MEGA_VERSION } from '../lib/releases';
import DecoderPage from './DecoderPage';

export default function Decoder() {
  return (
    <>
      <SEO
        title={`The decoding engine · QECTOR Mega v${MEGA_VERSION}`}
        description="What QECTOR Mega v5.0.0 contains: matching, Union-Find, BP-OSD, soft output, streaming and GPU decoders in 65 classes, what each family is for, and the limits of the release."
        alternates={[
          { lang: 'en', href: 'https://qector.store/decoder/' },
          { lang: 'fr', href: 'https://qector.store/fr/decoder/' },
          { lang: 'x-default', href: 'https://qector.store/decoder/' },
        ]}
      />
      <DecoderPage />
    </>
  );
}
