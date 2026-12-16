import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useIsFrench } from '../lib/i18n';

/**
 * A "back to top" control for the long pages (API index, manual, articles).
 * It is added by the browser once the reader is well down the page, so the
 * HTML rendered at build time does not contain it.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const fr = useIsFrench();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 1400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;
  return (
    <button
      type="button"
      className="to-top"
      aria-label={fr ? 'Retour en haut de la page' : 'Back to top'}
      onClick={() => {
        window.scrollTo({ top: 0 });
        document.getElementById('main-content')?.focus({ preventScroll: true });
      }}
    >
      <ArrowUp size={19} aria-hidden="true" />
    </button>
  );
}
