import { SEO } from '../lib/seo';
import { MEGA_VERSION } from '../lib/releases';
import HomePage from './HomePage';

export default function Home() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} · Verified Quantum Error Correction for Python`}
        description="QECTOR Mega v5.0.0 · Rust-core Python quantum error correction engine with type-enforced residual faithfulness (0 unfaithful in 6.5M shots), 65 classes, GPU f64 parity, and offline QM4 licensing."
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
