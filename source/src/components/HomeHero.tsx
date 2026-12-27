import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  MEGA_INSTALL_SPEC,
  MEGA_LINKS,
  MEGA_PYTHON_RANGE,
  MEGA_PYTHON_RANGE_FR,
  MEGA_VERSION,
  MEGA_ZENODO_RECORDS,
} from '../lib/releases';
import CopyTextButton from './CopyEmailButton';
import HeroConsole from './HeroConsole';

/**
 * Home-page hero: what the product does in one sentence, the two things a
 * visitor can do next, and a console showing the engine doing it.
 */
export default function HomeHero({ fr = false }: { fr?: boolean }) {
  const chips = fr
    ? [`Python ${MEGA_PYTHON_RANGE_FR}`, 'Linux x86-64', 'macOS Apple Silicon', 'Windows x64', '35 classes sans clé']
    : [`Python ${MEGA_PYTHON_RANGE}`, 'Linux x86-64', 'macOS Apple Silicon', 'Windows x64', '35 classes with no key'];

  return (
    <section className="hero2 section-padding">
      <div className="hero2__backdrop" aria-hidden="true">
        <img src="/images/lattice.webp" width="1024" height="1024" fetchPriority="high" alt="" />
      </div>
      <div className="hero2__stage">
        <div className="hero2__copy">
          <Link to="/changelog" className="hero2__tag">
            <i aria-hidden="true" />
            <strong>QECTOR Mega {MEGA_VERSION}</strong>
            <span>{fr ? 'publié le 15 déc. 2026' : 'released 15 Dec 2026'}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <h1>
            {fr ? (
              <>
                Des décodeurs qui <em>vérifient leurs réponses</em>.
              </>
            ) : (
              <>
                Decoders that <em>check their own answers</em>.
              </>
            )}
          </h1>
          <p className="hero2__lead">
            {fr
              ? 'QECTOR Mega est un moteur Rust pour Python qui décode les codes de surface et les codes qLDPC. Avant de renvoyer une correction, il vérifie qu’elle reproduit le syndrome mesuré. Si le contrôle échoue, il refuse au lieu de deviner. Savoir si l’état logique a survécu est une autre question, mesurée décodeur par décodeur.'
              : 'QECTOR Mega is a Rust engine for Python that decodes surface codes and qLDPC codes. It checks every correction against the syndrome you measured and refuses when the check fails. Whether the logical state survived is a separate question, measured decoder by decoder.'}
          </p>
          <div className="hero2__actions">
            <Link className="btn-cyan" to="/installer">
              <Download size={17} aria-hidden="true" />
              {fr ? `Installer la version ${MEGA_VERSION}` : `Install ${MEGA_VERSION}`}
            </Link>
            <Link className="btn-outline" to="/evidence">
              {fr ? 'Voir les mesures' : 'See the measurements'}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero2__tools">
            <CopyTextButton text={`pip install ${MEGA_INSTALL_SPEC}`} copiedLabel={fr ? 'Copié' : 'Copied'} />
            <a href={MEGA_ZENODO_RECORDS[0].url} target="_blank" rel="noopener noreferrer">
              {fr ? 'Livre blanc' : 'White paper'} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer">
              {fr ? 'Version sur GitHub' : 'GitHub release'} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <ul className="hero2__chips" aria-label={fr ? 'Plateformes prises en charge' : 'Supported platforms'}>
            {chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>
        <div className="hero2__panel">
          <HeroConsole fr={fr} />
        </div>
      </div>
    </section>
  );
}
