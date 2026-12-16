import { SEO } from '../lib/seo';
import { MEGA_VERSION } from '../lib/releases';
import HomePage from './HomePage';

export default function Home() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} · Quantum error correction decoders for Python`}
        description="A Rust decoding engine for quantum error correction, used from Python. A correction is returned only if it reproduces the syndrome: 0 unfaithful in 6.5 million test shots."
        alternates={[
          { lang: 'en', href: 'https://qector.store/' },
          { lang: 'fr', href: 'https://qector.store/fr/' },
          { lang: 'x-default', href: 'https://qector.store/' },
        ]}
      />
      <HomePage />
    </>
  );
}
