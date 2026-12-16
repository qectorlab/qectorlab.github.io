import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Check, Download, ExternalLink, FileText, Mail, Plus, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CopyTextButton from '../components/CopyEmailButton';
import CodeBlock from '../components/CodeBlock';
import { CAPABILITY_GROUPS, INQUIRY_CHECKLIST, INQUIRY_CHECKLIST_FR } from '../lib/pricing';
import { FAQ_ITEMS, FAQ_ITEMS_FR } from '../lib/faqData';
import { MEGA_INSTALL_SPEC, MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';

// Real output of the 5.0.0 wheel with no key installed (user manual, example 14).
const CHECK_CODE = `import qector_mega as qm

info = qm.license_info()
print(info["tier"], info["valid"], info["features"])

# With a token: raises ConfigError with the reason if it does not verify.
# qm.activate_license("QM4....")`;

const CHECK_OUTPUT = `community True ['core']`;

// Where the key is read from, in order (user manual, Part I § 12.1).
const SOURCES = [
  {
    code: 'activate_license(key)',
    en: 'For this process. Raises ConfigError with the reason if the key does not verify.',
    fr: 'Pour ce processus. Lève ConfigError avec la raison si la clé n’est pas valide.',
  },
  {
    code: 'QECTOR_LICENSE_KEY',
    en: 'The token itself. An environment variable shows up in process listings, so prefer a file in deployments.',
    fr: 'Le jeton lui-même. Une variable d’environnement apparaît dans la liste des processus : préférez un fichier en production.',
  },
  {
    code: 'QECTOR_LICENSE_FILE',
    en: 'Path of a file holding the token. Set but unreadable is an error, never a silent fall-through.',
    fr: 'Chemin d’un fichier contenant le jeton. Défini mais illisible : c’est une erreur, jamais un repli silencieux.',
  },
  {
    code: '~/.config/qector/license.key',
    en: 'The default file. If it is missing, the library runs with the core capability.',
    fr: 'Le fichier par défaut. S’il est absent, la bibliothèque fonctionne avec la capacité « core ».',
  },
];

const STEPS = {
  en: [
    { title: 'Install and try the core', text: 'One pip command. 35 classes run with no key and no network call, so you can test on your own data first.' },
    { title: 'Tell us what you need', text: 'Email your platform, your intended use and the capabilities you want. There is no checkout and no price list.' },
    { title: 'Receive a signed token', text: 'A token names the capabilities it unlocks. The library verifies it offline, once, when a decoder is built.' },
  ],
  fr: [
    { title: 'Installez et essayez le cœur', text: 'Une commande pip. 35 classes fonctionnent sans clé ni appel réseau : vous testez d’abord sur vos propres données.' },
    { title: 'Dites-nous ce qu’il vous faut', text: 'Écrivez-nous votre plateforme, votre usage et les capacités voulues. Il n’y a ni paiement en ligne ni grille tarifaire.' },
    { title: 'Recevez un jeton signé', text: 'Un jeton nomme les capacités qu’il déverrouille. La bibliothèque le vérifie hors ligne, une fois, à la construction du décodeur.' },
  ],
};

const VERIFY = [
  { icon: Download, href: MEGA_LINKS.githubRelease, en: 'Wheels and SHA256SUMS', fr: 'Roues et SHA256SUMS' },
  { icon: FileText, href: MEGA_ZENODO_RECORDS[0].url, en: 'White paper, 29 pages', fr: 'Livre blanc, 29 pages' },
  { icon: ShieldCheck, href: MEGA_ZENODO_RECORDS[1].url, en: 'Test report, 78 pages', fr: 'Rapport d’essais, 78 pages' },
  { icon: FileText, href: MEGA_ZENODO_RECORDS[3].url, en: 'Signed provenance and SBOM', fr: 'Provenance signée et SBOM' },
];

/** The licensing page, in English at `/pricing` and in French at `/fr/pricing`. */
export default function PricingPage({ fr = false }: { fr?: boolean }) {
  const t = <T,>(en: T, french: T): T => (fr ? french : en);
  const steps = fr ? STEPS.fr : STEPS.en;
  const faq = fr ? FAQ_ITEMS_FR : FAQ_ITEMS;
  const checklist = fr ? INQUIRY_CHECKLIST_FR : INQUIRY_CHECKLIST;

  return (
    <>
      <PageHero
        narrow
        eyebrow={t('Licensing', 'Licences')}
        title={t('The core runs with no key. A token unlocks the rest.', 'Le cœur fonctionne sans clé. Un jeton déverrouille le reste.')}
        lead={t(
          `QECTOR Mega v${MEGA_VERSION} is proprietary software distributed as compiled wheels. Licences are issued by email as signed tokens and verified offline: there is no licence server, no activation call and no telemetry.`,
          `QECTOR Mega v${MEGA_VERSION} est un logiciel propriétaire distribué sous forme de roues compilées. Les licences sont délivrées par courriel sous forme de jetons signés et vérifiées hors ligne : aucun serveur de licence, aucun appel d’activation, aucune télémétrie.`,
        )}
        actions={
          <>
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={16} aria-hidden="true" />
              {t('Email', 'Écrire à')} {MEGA_LINKS.email}
            </a>
            <CopyTextButton text={MEGA_LINKS.email} />
            <Link to={fr ? '/pricing' : '/fr/pricing'} hrefLang={fr ? 'en' : 'fr'} className="btn-outline text-sm">
              {fr ? 'English version' : 'Version française'}
            </Link>
          </>
        }
        facts={[
          { label: t('Without a key', 'Sans clé'), value: t('35 of 65 classes', '35 classes sur 65') },
          { label: t('Token', 'Jeton'), value: t('QM4, signed with Ed25519', 'QM4, signé avec Ed25519') },
          { label: t('Verification', 'Vérification'), value: t('Offline, no network call', 'Hors ligne, sans appel réseau') },
          { label: t('Prices', 'Tarifs'), value: t('On request, by scope', 'Sur demande, selon le périmètre') },
        ]}
      />

      {/* 01 · How it works */}
      <section className="section-feature section-padding" aria-labelledby="pricing-how">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="pricing-how"
            index="01"
            eyebrow={t('How licensing works', 'Fonctionnement')}
            heading={t('Three steps, no checkout.', 'Trois étapes, sans paiement en ligne.')}
            description={t(
              'Self-serve checkout was retired with version 5. Each licence is scoped to the capabilities and platforms a team actually needs.',
              'Le paiement libre-service a été retiré avec la version 5. Chaque licence est limitée aux capacités et aux plateformes dont une équipe a réellement besoin.',
            )}
          />
          <ol className="steps3">
            {steps.map((step, index) => (
              <li key={step.title}>
                <div className="steps3__card">
                  <span className="steps3__n">{index + 1}</span>
                  <span className="steps3__title">{step.title}</span>
                  <span className="steps3__text">{step.text}</span>
                </div>
              </li>
            ))}
          </ol>
          <div className="note mt-4">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>{t('A key opens constructors; it does not define your rights.', 'Une clé ouvre des constructeurs ; elle ne définit pas vos droits.')}</strong>{' '}
              {t(
                'What you may do with the software is set by the licence terms you received. If you plan to use it in a business or ship it inside a product, ask for the terms that cover that use.',
                'Ce que vous pouvez faire du logiciel dépend des conditions de licence que vous avez reçues. Pour un usage en entreprise ou une intégration dans un produit, demandez les conditions qui couvrent cet usage.',
              )}{' '}
              <Link to={fr ? '/fr/license' : '/license'} className="link-accent">
                {t('Licence overview', 'Aperçu de la licence')}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 02 · Capabilities */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="pricing-capabilities">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="pricing-capabilities"
            index="02"
            eyebrow={t('Capabilities', 'Capacités')}
            heading={t('Twelve capabilities, one of them with no key.', 'Douze capacités, dont une sans clé.')}
            description={t(
              'A token carries its tier, the capabilities it unlocks, an expiry and the highest major version it covers. Tiers are bundles of the capabilities below.',
              'Un jeton porte son palier, les capacités qu’il déverrouille, une date d’expiration et la version majeure la plus haute qu’il couvre. Les paliers sont des ensembles des capacités ci-dessous.',
            )}
          />
          <div className="data-table data-table--stack data-table--wide" tabIndex={0} role="region" aria-label={t('Licence capabilities', 'Capacités de licence')}>
            <table>
              <thead>
                <tr>
                  <th scope="col">{t('Capability', 'Capacité')}</th>
                  <th scope="col">{t('What it unlocks', 'Ce qu’elle déverrouille')}</th>
                  <th scope="col">{t('Classes and functions', 'Classes et fonctions')}</th>
                  <th scope="col">{t('Key', 'Clé')}</th>
                </tr>
              </thead>
              <tbody>
                {CAPABILITY_GROUPS.map((cap) => (
                  <tr key={cap.id}>
                    <th scope="row">
                      <code>{cap.id === 'commercial_use' ? 'commercial_use, c_abi_oem' : cap.id}</code>
                    </th>
                    <td data-label={t('What it unlocks', 'Ce qu’elle déverrouille')}>{fr ? cap.summaryFr : cap.summary}</td>
                    <td data-label={t('Classes and functions', 'Classes et fonctions')}>
                      <span className="data-table__sub data-table__sub--flow">{cap.symbols}</span>
                    </td>
                    <td data-label={t('Key', 'Clé')}>
                      <span className={cap.id === 'core' ? 'badge-v5' : 'badge-legacy'}>
                        {cap.id === 'core' ? t('None', 'Aucune') : t('Token', 'Jeton')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm text-slate-400 leading-relaxed max-w-3xl">
            {t(
              'A class without its capability refuses at construction with ConfigError; the core decoders keep working whatever key is installed.',
              'Sans sa capacité, une classe refuse dès la construction avec ConfigError ; les décodeurs du cœur continuent de fonctionner quelle que soit la clé installée.',
            )}{' '}
            <Link to="/how-it-works#decoders" className="link-accent">
              {t('Which decoder needs which capability', 'Quel décodeur demande quelle capacité (en anglais)')}
            </Link>
          </p>
        </div>
      </section>

      {/* 03 · What to send */}
      <section className="section-feature section-padding" aria-labelledby="pricing-request">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="pricing-request"
            index="03"
            eyebrow={t('Request a licence', 'Demander une licence')}
            heading={t('Four things to put in your email.', 'Quatre éléments à mettre dans votre courriel.')}
            description={t(
              'With these, a reply can state the scope and the terms directly. Everything below is public, so you can check the software before you write.',
              'Avec ces éléments, la réponse peut préciser directement le périmètre et les conditions. Tout ce qui suit est public : vous pouvez vérifier le logiciel avant d’écrire.',
            )}
          />
          <div className="tiers">
            <div className="tier tier--free">
              <span className="badge-v5">{t('Your email', 'Votre courriel')}</span>
              <ul className="tier__list">
                {checklist.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="tier__actions">
                <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
                  <Mail size={15} aria-hidden="true" />
                  {t('Open a pre-filled email', 'Ouvrir un courriel prérempli')}
                </a>
                <Link to="/commercial" className="btn-outline text-sm">
                  {t('Enterprise and OEM scope', 'Périmètre entreprise et OEM (en anglais)')}
                </Link>
              </div>
            </div>
            <div className="tier">
              <span className="badge-legacy">{t('Check first', 'À vérifier d’abord')}</span>
              <ul className="verify-list">
                {VERIFY.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <a href={item.href} target="_blank" rel="noopener noreferrer" hrefLang="en" className="tile">
                        <span>
                          <Icon size={16} aria-hidden="true" />
                          {fr ? item.fr : item.en}
                        </span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Activate */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="pricing-activate">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="pricing-activate"
            index="04"
            eyebrow={t('Activate a token', 'Activer un jeton')}
            heading={t('Four places the key is read from, in order.', 'Quatre emplacements où la clé est lue, dans l’ordre.')}
            description={t(
              'The first source that is set wins. Read license_info() after installing a key: it says whether the key is valid and which capabilities it grants.',
              'La première source définie l’emporte. Lisez license_info() après avoir installé une clé : elle indique si la clé est valide et quelles capacités elle accorde.',
            )}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <ol className="sources">
              {SOURCES.map((source, index) => (
                <li key={source.code}>
                  <span className="sources__n">{index + 1}</span>
                  <div>
                    <code>{source.code}</code>
                    <p>{fr ? source.fr : source.en}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="space-y-3">
              <CodeBlock code={`pip install ${MEGA_INSTALL_SPEC}`} language="bash" filename="install.sh" />
              <CodeBlock code={CHECK_CODE} language="python" filename="check_licence.py" />
              <CodeBlock code={CHECK_OUTPUT} language="text" filename={t('output, no key installed', 'sortie, sans clé installée')} />
            </div>
          </div>
        </div>
      </section>

      {/* 05 · FAQ */}
      <section className="section-feature section-padding" aria-labelledby="pricing-faq">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="pricing-faq"
            index="05"
            eyebrow={t('Questions', 'Questions')}
            heading={t('Licensing and distribution.', 'Licences et distribution.')}
          />
          <div className="faq2 max-w-4xl">
            {faq.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <Plus size={18} aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-sm text-slate-400 leading-relaxed max-w-3xl">
            <strong className="text-slate-200">{t('QECTOR Decoder v3 customers:', 'Clients de QECTOR Decoder v3 :')}</strong>{' '}
            {t(
              'existing paid qector-decoder-v3 licences stay governed by their original terms, archived on the',
              'les licences payantes existantes de qector-decoder-v3 restent régies par leurs conditions d’origine, archivées sur la page',
            )}{' '}
            <Link to={fr ? '/fr/license' : '/license'} className="link-accent">
              {t('licence page', 'de la licence')}
            </Link>
            {t('. Write to', '. Écrivez à')}{' '}
            <a href={MEGA_LINKS.mailto} className="link-accent">
              {MEGA_LINKS.email}
            </a>{' '}
            {t('for a renewal, a reissued token or a move to version 5.', 'pour un renouvellement, une réémission de jeton ou un passage à la version 5.')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/installer" className="btn-outline text-sm">
              {t('Install the core', 'Installer le cœur (en anglais)')}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/evidence" className="btn-outline text-sm">
              {t('See the measurements', 'Voir les mesures (en anglais)')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
