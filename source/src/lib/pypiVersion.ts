import { MEGA_VERSION } from './releases';

const FALLBACK_VERSION = MEGA_VERSION;
const PYPI_JSON_URL = 'https://pypi.org/pypi/qector-mega/json';

let cachedVersion: string | null = null;
let inflight: Promise<string> | null = null;

export async function fetchLatestQectorVersion(): Promise<string> {
  if (cachedVersion) return cachedVersion;
  if (inflight) return inflight;

  inflight = (async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const response = await fetch(PYPI_JSON_URL, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
      clearTimeout(timeoutId);
      if (!response.ok) return FALLBACK_VERSION;
      const data = (await response.json()) as { info?: { version?: string } };
      const version = data?.info?.version;
      if (typeof version === 'string' && /^\d+\.\d+\.\d+/.test(version)) {
        cachedVersion = version;
        return version;
      }
      return FALLBACK_VERSION;
    } catch {
      return FALLBACK_VERSION;
    } finally {
      inflight = null;
    }
  })();

  return inflight;
}
