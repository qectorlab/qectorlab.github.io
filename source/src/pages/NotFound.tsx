import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Cpu, FlaskConical, Home, Mail, Workflow } from 'lucide-react';
import { SEO } from '../lib/seo';

const HELPFUL_LINKS = [
  { to: '/how-it-works', icon: Workflow, title: 'How it works', desc: 'What a decoder does, in plain language' },
  { to: '/decoder', icon: Cpu, title: 'QECTOR Mega', desc: 'The engine and its 65 decoder classes' },
  { to: '/docs', icon: BookOpen, title: 'Documentation', desc: 'Install, tutorial, manual and API index' },
  { to: '/evidence', icon: FlaskConical, title: 'Evidence', desc: 'Every measurement, with its source' },
];

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found · QECTOR" description="The requested page could not be found." noindex />

      <section className="page-hero section-padding">
        <div className="page-hero__inner page-hero__inner--narrow">
          <div className="page-hero__copy">
            <p className="page-hero__eyebrow">Error 404</p>
            <h1>This page does not exist.</h1>
            <p className="page-hero__lead">
              The address may be mistyped, or the page was moved when the site was reorganised for version 5. Nothing is
              wrong on your side.
            </p>
            <div className="page-hero__actions">
              <Link to="/" className="btn-cyan text-sm">
                <Home size={16} aria-hidden="true" />
                Back to the home page
              </Link>
              <Link to="/contact" className="btn-outline text-sm">
                <Mail size={15} aria-hidden="true" />
                Report a broken link
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pb-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="sub-head">You may be looking for</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HELPFUL_LINKS.map(({ to, icon: Icon, title, desc }) => (
              <li key={to}>
                <Link to={to} className="concept concept--link h-full">
                  <Icon size={20} className="text-[#76e5d3]" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <span className="post-card__more">
                    Open <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
