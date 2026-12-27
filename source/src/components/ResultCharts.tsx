import BarChart from './BarChart';
import { CORRELATED_MATCHING, GROSS_CODE, LATENCY_P50, TEST_REPORT, THREAD_SCALING, WHITE_PAPER, formatCount } from '../lib/results';

interface ChartProps {
  className?: string;
  fr?: boolean;
}

function Source({ where, fr, report = false }: { where: string; fr?: boolean; report?: boolean }) {
  const record = report ? TEST_REPORT : WHITE_PAPER;
  const name = report
    ? fr
      ? 'Source : résultats d’essais de la version'
      : 'Source: Release Test Results'
    : fr
      ? 'Source : livre blanc technique'
      : 'Source: Technical White Paper';
  return (
    <>
      {name}, {where} ·{' '}
      <a href={record.url} target="_blank" rel="noopener noreferrer">
        doi:{record.doi}
      </a>
    </>
  );
}

const comma = (text: string) => text.replace('.', ',');
/** Microseconds with one decimal, as in the report. */
const micro = (value: number) => formatCount(Number(value.toFixed(1))).replace(/^(\d[\d,]*)$/, '$1.0');

/** Correlated matching against plain matching, d = 15 to 21. */
export function CorrelatedMatchingChart({ className, fr = false }: ChartProps) {
  return (
    <BarChart
      fr={fr}
      className={className}
      title={
        fr
          ? 'L’appariement corrélé échoue moins souvent que l’appariement simple'
          : 'Correlated matching fails fewer shots than plain matching'
      }
      subtitle={
        fr
          ? 'Échecs logiques sur 100 000 tirs. Expériences de mémoire en code de surface, bruit de circuit, p = 0,5 %. Le mode corrélé de PyMatching fait jeu égal. Le gain à d = 21 repose sur 7 échecs.'
          : 'Logical failures in 100,000 shots. Surface-code memory experiments, circuit-level noise, p = 0.5 %. PyMatching’s correlated mode is statistically tied. The gain at d = 21 rests on 7 failures.'
      }
      series={[
        { name: fr ? 'Appariement corrélé' : 'Correlated matching', tone: 'a' },
        { name: fr ? 'Appariement simple' : 'Plain matching', tone: 'b' },
      ]}
      rows={CORRELATED_MATCHING.map((row) => ({
        label: `d = ${row.d}`,
        values: [row.correlated, row.plain],
        note: fr ? `${comma(row.gain)} de moins` : `${row.gain} fewer`,
      }))}
      rowHeader={fr ? 'Distance du code' : 'Code distance'}
      noteHeader={fr ? 'Gain' : 'Gain'}
      source={<Source where="p. 9" fr={fr} />}
    />
  );
}

/** Share of ldpc's failures avoided on the gross code, all 12 pairs or one noise level. */
export function GrossCodeChart({ className, fr = false, noise }: ChartProps & { noise?: string }) {
  const rows = noise ? GROSS_CODE.filter((row) => row.p === noise) : GROSS_CODE;
  const level = fr && noise ? noise.replace(' %', '\u00a0%') : noise;
  return (
    <BarChart
      fr={fr}
      className={className}
      title={
        fr
          ? noise
            ? `Sur le code « gross » à p = ${level}, chaque décodeur BP échoue moins souvent que ldpc 2.4.1`
            : 'Sur le code « gross », QECTOR Mega échoue moins souvent que ldpc 2.4.1 dans les 12 paires'
          : noise
            ? `On the gross code at p = ${noise}, every BP decoder fails fewer shots than ldpc 2.4.1`
            : 'On the gross code, QECTOR Mega fails fewer shots than ldpc 2.4.1 in all 12 pairs'
      }
      subtitle={
        fr
          ? 'Part des échecs de ldpc que QECTOR Mega évite. Code [[144, 12, 12]], bruit de capacité de code, 20 000 tirs par niveau de bruit, mêmes tirs et mêmes réglages pour les deux bibliothèques.'
          : 'Share of ldpc’s failures that QECTOR Mega avoids. [[144, 12, 12]] code, code-capacity noise, 20,000 shots per noise level, the same shots and settings for both libraries.'
      }
      series={[{ name: fr ? 'Échecs évités' : 'Failures avoided', tone: 'a' }]}
      rows={rows.map((row) => ({
        label: noise ? row.decoder : `${row.p} · ${row.decoder.replace('BP + ', '')}`,
        values: [Number(row.avoided.replace(' %', ''))],
        text: [row.avoided],
        note: `z = ${fr ? comma(row.z) : row.z}`,
      }))}
      rowHeader={fr ? (noise ? 'Décodeur' : 'Bruit · décodeur') : noise ? 'Decoder' : 'Noise · decoder'}
      noteHeader={fr ? 'z de McNemar' : 'McNemar z'}
      source={<Source where={fr ? 'tableau 4, p. 22' : 'Table 4, p. 22'} fr={fr} />}
    />
  );
}

/** Raw failure counts behind GrossCodeChart. */
export function GrossCodeTable() {
  return (
    <div className="data-table" tabIndex={0} role="region" aria-label="Gross code: failures by decoder and noise level">
      <table>
        <caption>
          Failures in 20,000 shots on the [[144, 12, 12]] gross code. A negative z favours QECTOR Mega.
        </caption>
        <thead>
          <tr>
            <th scope="col">Noise</th>
            <th scope="col">Decoder</th>
            <th scope="col">QECTOR Mega</th>
            <th scope="col">ldpc 2.4.1</th>
            <th scope="col">Avoided</th>
            <th scope="col">z</th>
          </tr>
        </thead>
        <tbody>
          {GROSS_CODE.map((row) => (
            <tr key={`${row.p}-${row.decoder}`}>
              <td>{row.p}</td>
              <th scope="row">{row.decoder}</th>
              <td>{formatCount(row.qector)}</td>
              <td>{formatCount(row.ldpc)}</td>
              <td>{row.avoided}</td>
              <td>{row.z}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Speed-up of one process on 8 threads over 1 thread. */
export function ThreadScalingChart({ className }: ChartProps) {
  return (
    <BarChart
      className={className}
      title="Eight threads on four cores decode about four times as many shots"
      subtitle="Batch throughput of one process on 8 threads, relative to 1 thread. Sparse blossom, p = 0.1 %, host with 4 physical cores."
      series={[{ name: 'Speed-up on 8 threads', tone: 'a' }]}
      rows={THREAD_SCALING.map((row) => ({
        label: `d = ${row.d}`,
        values: [Number(row.scaling.replace('×', ''))],
        text: [row.scaling],
        note: `${formatCount(row.eight)} shots/s`,
      }))}
      rowHeader="Code distance"
      noteHeader="Throughput on 8 threads"
      unit="×"
      source={<Source where="Table 6, p. 24" />}
    />
  );
}

/** Median per-shot latency of PyMatching divided by that of sparse blossom, d = 5 to 25. */
export function LatencyChart({ className }: ChartProps) {
  return (
    <BarChart
      className={className}
      title="Sparse blossom’s median latency is 1.3 to 2.2 times lower than PyMatching’s"
      subtitle="PyMatching 2.4.0’s median per-shot latency divided by QECTOR Mega’s. Circuit-level noise, p = 0.5 %, the same shots, one Python call per shot on one pinned CPU."
      series={[{ name: 'PyMatching latency ÷ QECTOR Mega latency', tone: 'a' }]}
      rows={LATENCY_P50.map((row) => ({
        label: `d = ${row.d}`,
        values: [row.ratio],
        text: [`${row.ratio.toFixed(2)}×`],
        note: `${micro(row.qector)} vs ${micro(row.pymatching)} µs`,
      }))}
      rowHeader="Code distance"
      noteHeader="Median latency, QECTOR Mega vs PyMatching"
      unit="×"
      source={<Source where="Table 24" report />}
    />
  );
}
