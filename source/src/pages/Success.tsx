import { Link, useSearchParams } from 'react-router-dom';
import { SEO } from '../lib/seo';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';
import { CheckCircle2, Mail } from 'lucide-react';

export default function Success() {
  const [params] = useSearchParams();
  const sessionId = params.get('session_id');

  return (
    <>
      <SEO
        title="Licensing Confirmation · QECTOR"
        description="Confirmation and support instructions for QECTOR licences."
        noindex
      />

      <section className="page-hero section-padding">
        <div className="page-hero__inner page-hero__inner--narrow">
          <div className="page-hero__copy">
            <p className="page-hero__eyebrow">Orders and tokens</p>
            <h1>Checkout is closed. Licences are now issued by email.</h1>
            <p className="page-hero__lead">
              Online checkout was retired with QECTOR Mega v{MEGA_VERSION}. If you completed an order for the earlier
              product, or need a licence token sent again, write to{' '}
              <a href={MEGA_LINKS.mailto} className="link-accent">
                {MEGA_LINKS.email}
              </a>{' '}
              with your receipt reference.
            </p>
            {sessionId && (
              <p className="inspector__sig mt-5">
                <CheckCircle2 size={14} className="inline mr-2 text-[#76e5d3]" aria-hidden="true" />
                Your reference: {sessionId}
              </p>
            )}
            <div className="page-hero__actions">
              <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
                <Mail size={15} aria-hidden="true" />
                Email {MEGA_LINKS.email}
              </a>
              <Link to="/pricing" className="btn-outline text-sm">
                How licensing works now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
