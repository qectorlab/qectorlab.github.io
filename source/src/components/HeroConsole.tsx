import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { tokenize } from '../lib/highlight';
import { MEGA_INSTALL_SPEC, MEGA_VERSION } from '../lib/releases';

type LineKind = 'sh' | 'py' | 'out' | 'err' | 'note';

interface Line {
  kind: LineKind;
  text: string;
}

interface Tab {
  id: string;
  label: string;
  labelFr: string;
  title: string;
  lines: Line[];
  caption: string;
  captionFr: string;
}

/*
 * Every output line below was printed by qector-mega 5.0.0 on CPython 3.13
 * (Linux x86_64) with no licence key. Change a command only together with its
 * output, after running it.
 */
const TABS: Tab[] = [
  {
    id: 'install',
    label: 'Install',
    labelFr: 'Installer',
    title: 'bash',
    lines: [
      { kind: 'sh', text: `pip install ${MEGA_INSTALL_SPEC}` },
      { kind: 'sh', text: 'python -c "import qector_mega as qm; print(qm.__version__)"' },
      { kind: 'out', text: MEGA_VERSION },
      { kind: 'sh', text: `python -c "import qector_mega as qm; print(qm.license_info()['tier'])"` },
      { kind: 'out', text: 'community' },
    ],
    caption: 'One wheel from PyPI. The community tier needs no key and makes no network calls.',
    captionFr: 'Un seul paquet depuis PyPI. Le niveau communautaire ne demande ni clé ni connexion.',
  },
  {
    id: 'decode',
    label: 'Decode',
    labelFr: 'Décoder',
    title: 'python',
    lines: [
      { kind: 'py', text: 'import numpy as np, qector_mega as qm' },
      { kind: 'py', text: 'checks, n = qm.py_generate_repetition_code_checks(5)' },
      { kind: 'py', text: 'dec = qm.SparseBlossomDecoder(checks, n)' },
      { kind: 'py', text: 'syndrome = np.array([0, 1, 1, 0], dtype=np.uint8)' },
      { kind: 'py', text: 'print(dec.decode(syndrome))' },
      { kind: 'out', text: '[0 0 1 0 0]' },
    ],
    caption: 'Checks 1 and 2 fired, so the decoder flips qubit 2. That correction reproduces the syndrome exactly.',
    captionFr: 'Les contrôles 1 et 2 ont réagi : le décodeur corrige le qubit 2. Cette correction reproduit exactement le syndrome.',
  },
  {
    id: 'refuse',
    label: 'Refuse',
    labelFr: 'Refuser',
    title: 'python',
    lines: [
      { kind: 'note', text: '# a syndrome with one check missing' },
      { kind: 'py', text: 'dec.decode(np.array([0, 1, 1], dtype=np.uint8))' },
      { kind: 'err', text: 'LengthMismatchError: length mismatch: expected 4, got 3' },
      { kind: 'note', text: '# a plain list instead of a uint8 array' },
      { kind: 'py', text: 'dec.decode([0, 1, 1, 0])' },
      { kind: 'err', text: "TypeError: argument 'syndrome': 'list' object cannot be converted to 'PyArray<T, D>'" },
    ],
    caption: 'Bad input raises a typed error. A decoder never guesses and never returns an unchecked correction.',
    captionFr: 'Une entrée invalide lève une erreur typée. Un décodeur ne devine jamais et ne renvoie jamais une correction non vérifiée.',
  },
];

function Code({ line }: { line: Line }) {
  if (line.kind === 'out' || line.kind === 'err' || line.kind === 'note') return <>{line.text}</>;
  const tokens = tokenize(line.text, line.kind === 'sh' ? 'shell' : 'python');
  return (
    <>
      {tokens.map((token, index) =>
        token.kind ? (
          <span key={index} className={`tok-${token.kind}`}>
            {token.text}
          </span>
        ) : (
          token.text
        ),
      )}
    </>
  );
}

/**
 * The console in the home-page hero: three short sessions (install, decode,
 * refuse) shown as tabs. Plain text in the page, so it is readable without
 * scripts and copies as typed.
 */
export default function HeroConsole({ fr = false }: { fr?: boolean }) {
  const [active, setActive] = useState(1);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % TABS.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = TABS.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const tab = TABS[active];

  return (
    <div className="console">
      <div className="console__bar">
        <span className="console__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div className="console__tabs" role="tablist" aria-label={fr ? 'Exemples de session' : 'Example sessions'}>
          {TABS.map((item, index) => (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={index === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {fr ? item.labelFr : item.label}
            </button>
          ))}
        </div>
        <span className="console__title" aria-hidden="true">
          {tab.title}
        </span>
      </div>
      <div
        className="console__body"
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${tab.id}`}
        tabIndex={0}
      >
        <pre>
          <code>
            {tab.lines.map((line, index) => (
              <span key={`${tab.id}-${index}`} className={`console__line console__line--${line.kind}`}>
                <Code line={line} />
                {'\n'}
              </span>
            ))}
          </code>
        </pre>
        <p className="console__caption">{fr ? tab.captionFr : tab.caption}</p>
      </div>
      <div className="console__foot">
        {fr
          ? `Sorties réelles de qector-mega ${MEGA_VERSION}, CPython 3.13, sans clé de licence.`
          : `Real output from qector-mega ${MEGA_VERSION} on CPython 3.13, no licence key.`}
      </div>
    </div>
  );
}
