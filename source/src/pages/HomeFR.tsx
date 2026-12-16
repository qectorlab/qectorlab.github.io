import { SEO } from '../lib/seo';
import { MEGA_VERSION } from '../lib/releases';
import HomePage from './HomePage';

export default function HomeFR() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} · Décodage QEC vérifié pour Python`}
        description="QECTOR Mega v5.0.0 · Moteur Rust/Python de correction d’erreurs quantiques avec fidélité algébrique vérifiée (0/6,5 M), 65 classes, parité GPU f64 et licences Ed25519 QM4 hors ligne."
        lang="fr"
        alternates={[
          { lang: 'en', href: 'https://qector.store/' },
          { lang: 'fr', href: 'https://qector.store/fr/' },
          { lang: 'x-default', href: 'https://qector.store/' },
        ]}
      />
      <HomePage fr />
    </>
  );
}
