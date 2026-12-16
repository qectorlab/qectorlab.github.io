import { SEO } from '../lib/seo';
import { MEGA_VERSION } from '../lib/releases';
import HomePage from './HomePage';

export default function HomeFR() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} · Décodeurs de correction d’erreurs quantiques pour Python`}
        description="Un moteur de décodage en Rust pour la correction d’erreurs quantiques, utilisé depuis Python. Une correction n’est renvoyée que si elle reproduit le syndrome : 0 infidèle sur 6,5 millions de tirs."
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
