// Single source of truth for QECTOR Mega v5.0.0 (current flagship) and
// legacy QECTOR Decoder v3 / companion tool releases.
// Every page, prerender shell, metadata file, and citation reads from here.

export interface WheelArtifact {
  filename: string;
  platform: string;
  python: string;
  abi: string;
  features: string;
  sha256: string;
  sizeBytes: number;
  crates: number;
}

export interface ZenodoRecord {
  doi: string;
  url: string;
  title: string;
  scope: string;
  date: string;
  access: 'open' | 'embargoed';
  pages?: string;
}

export const MEGA_VERSION = '5.0.0';
export const MEGA_RELEASE_DATE = '2026-12-15';
export const MEGA_PACKAGE = 'qector-mega';
export const MEGA_MODULE = 'qector_mega';
export const MEGA_INSTALL_SPEC = 'qector-mega==5.0.0';
export const MEGA_WHEELS_COUNT = 7;
export const MEGA_PYTHON_RANGE = '3.9–3.13';
export const MEGA_PYTHON_RANGE_FR = '3.9 à 3.13';
export const MEGA_LICENSE_SPDX = 'LicenseRef-Qector-Proprietary';

export const MEGA_LINKS = {
  zenodoCommunity: 'https://zenodo.org/communities/id01t/',
  githubRepo: 'https://github.com/GuillaumeLessard/qector-mega',
  githubRelease: 'https://github.com/GuillaumeLessard/qector-mega/releases/tag/v5.0.0',
  githubDiscussion: 'https://github.com/GuillaumeLessard/qector-mega/discussions/1',
  pypiRoot: 'https://pypi.org/project/qector-mega/',
  pypiRelease: 'https://pypi.org/project/qector-mega/5.0.0/',
  email: 'admin@qector.store',
  mailto: 'mailto:admin@qector.store',
  callMailto: 'mailto:admin@qector.store?subject=QECTOR%20Mega%20v5.0.0%20Technical%20Call',
  licensingMailto:
    'mailto:admin@qector.store?subject=QECTOR%20Mega%20v5.0.0%20Licensing%20%26%20Evaluation',
  bluesky: 'https://bsky.app/profile/id01t.bsky.social',
  orcid: 'https://orcid.org/0009-0000-3465-3753',
  linkedin: 'https://www.linkedin.com/in/qector/',
  githubOrg: 'https://github.com/qectorlab',
  githubAuthor: 'https://github.com/GuillaumeLessard',
  // Legacy / companion repos
  legacyPypi: 'https://pypi.org/project/qector-decoder-v3/',
  legacyGithub: 'https://github.com/GuillaumeLessard/qector-decoder',
  proofRepo: 'https://github.com/GuillaumeLessard/qector-proof',
  claudePluginRepo: 'https://github.com/GuillaumeLessard/qector-claude-plugin',
  workbenchWinRepo: 'https://github.com/qectorlab/qector-decoder-workbench-windows/releases',
  workbenchLinuxRepo: 'https://github.com/qectorlab/qector-decoder-workbench-linux/releases',
} as const;

export const MEGA_ZENODO_RECORDS: ZenodoRecord[] = [
  {
    doi: '10.5281/zenodo.25178874',
    url: 'https://doi.org/10.5281/zenodo.25178874',
    title: 'White paper',
    scope: 'What the engine guarantees and why: the faithfulness rule, the proofs, the measured results and their limits. 29 pages.',
    date: '2026-12-14',
    access: 'open',
    pages: '29 pages',
  },
  {
    doi: '10.5281/zenodo.25176184',
    url: 'https://doi.org/10.5281/zenodo.25176184',
    title: 'Release test results (revision 3)',
    scope: 'Every measurement of the release: 6.5 million shots, the 98 matching points, the gross code, and the GPU against the CPU. 78 pages.',
    date: '2026-12-13',
    access: 'open',
    pages: '78 pages',
  },
  {
    doi: '10.5281/zenodo.25175013',
    url: 'https://doi.org/10.5281/zenodo.25175013',
    title: 'User manual',
    scope: 'How to use the library: the 65 classes and 83 functions, the typed errors, the sinter and Qiskit adapters, and licence keys. 52 pages.',
    date: '2026-12-13',
    access: 'open',
    pages: '52 pages',
  },
  {
    doi: '10.5281/zenodo.25180612',
    url: 'https://doi.org/10.5281/zenodo.25180612',
    title: 'Signed provenance for the Linux wheels',
    scope: 'Signed build records, bills of materials and raw results for the five Linux wheels.',
    date: '2026-12-15',
    access: 'open',
  },
  {
    doi: '10.5281/zenodo.25227313',
    url: 'https://doi.org/10.5281/zenodo.25227313',
    title: 'Python wheels for Linux, Windows and macOS',
    scope: 'All seven release wheels with their SHA-256 digests. The Windows and macOS builds were made after the Linux signature.',
    date: '2026-12-15',
    access: 'open',
  },
];

export const MEGA_WHEELS: WheelArtifact[] = [
  {
    filename: 'qector_mega-5.0.0-cp39-cp39-manylinux_2_35_x86_64.whl',
    platform: 'Linux x86_64 (manylinux_2_35)',
    python: 'CPython 3.9',
    abi: 'cp39',
    features: 'full (CPU + CUDA + OpenCL + MCP + gRPC + FPGA host)',
    sha256: 'e97ec900eac76f6f6bd31ddc319973ba3112a9d1a7631da12c005832a73d08cd',
    sizeBytes: 3830137,
    crates: 301,
  },
  {
    filename: 'qector_mega-5.0.0-cp310-cp310-manylinux_2_35_x86_64.whl',
    platform: 'Linux x86_64 (manylinux_2_35)',
    python: 'CPython 3.10',
    abi: 'cp310',
    features: 'full (CPU + CUDA + OpenCL + MCP + gRPC + FPGA host)',
    sha256: '319192f8655665eee4b32ba4ea65b1fde1cb3fd2c5b4d86bec985d85d3eac77c',
    sizeBytes: 3828666,
    crates: 301,
  },
  {
    filename: 'qector_mega-5.0.0-cp311-cp311-manylinux_2_35_x86_64.whl',
    platform: 'Linux x86_64 (manylinux_2_35)',
    python: 'CPython 3.11',
    abi: 'cp311',
    features: 'full (CPU + CUDA + OpenCL + MCP + gRPC + FPGA host)',
    sha256: 'f08f1e99232cf17ddce5419b4a01211463613ba6084e0453ebc18b2f7252313e',
    sizeBytes: 3828693,
    crates: 301,
  },
  {
    filename: 'qector_mega-5.0.0-cp312-cp312-manylinux_2_35_x86_64.whl',
    platform: 'Linux x86_64 (manylinux_2_35)',
    python: 'CPython 3.12',
    abi: 'cp312',
    features: 'full (CPU + CUDA + OpenCL + MCP + gRPC + FPGA host)',
    sha256: 'cfab54f0556e2805ad60223daa76aed13b8e852c04303980600aeaef090197af',
    sizeBytes: 3821184,
    crates: 301,
  },
  {
    filename: 'qector_mega-5.0.0-cp313-cp313-manylinux_2_35_x86_64.whl',
    platform: 'Linux x86_64 (manylinux_2_35)',
    python: 'CPython 3.13',
    abi: 'cp313',
    features: 'full (CPU + CUDA + OpenCL + MCP + gRPC + FPGA host)',
    sha256: 'a1d7da7bdc1d9c91a78de619581a59f4393150757de3703c07450a18e2c2d3e8',
    sizeBytes: 3820968,
    crates: 301,
  },
  {
    filename: 'qector_mega-5.0.0-cp39-abi3-macosx_11_0_arm64.whl',
    platform: 'macOS 11+ ARM64 (Apple Silicon)',
    python: 'CPython 3.9+ (abi3)',
    abi: 'cp39-abi3',
    features: 'wheel_macos (CPU decoders, Sinter/Qiskit, MCP)',
    sha256: '5dd8048a1625be6eee4244924acb6104fff8f93985b66f06381bd074d86b5a06',
    sizeBytes: 2616241,
    crates: 203,
  },
  {
    filename: 'qector_mega-5.0.0-cp39-abi3-win_amd64.whl',
    platform: 'Windows x64 (amd64)',
    python: 'CPython 3.9+ (abi3)',
    abi: 'cp39-abi3',
    features: 'wheel_windows (CPU decoders, Sinter/Qiskit, MCP)',
    sha256: '45ac70872bfd67fbe5a70a24bfe7e3d15b53638821617ef636a37ba9714d5ca0',
    sizeBytes: 2822740,
    crates: 203,
  },
];

// Measured verification highlights from r6 (e409dda) · Release Test Results v3 (DOI 10.5281/zenodo.25176184)
export const MEGA_EVIDENCE_METRICS = [
  {
    label: 'Answers that failed their check',
    value: '0 / 6.5M',
    sublabel: 'Unfaithful corrections in 6.5 million decoded shots',
    detail: 'Across 658 combinations of decoder and workload. 37 decodes ended in a typed refusal instead.',
  },
  {
    label: 'Against PyMatching 2.4.0',
    value: '1.58×',
    sublabel: 'Lower median time per shot, same failing shots',
    detail: 'Both decoders failed the same shots at 98 test points, from distance 3 to 99.',
  },
  {
    label: 'Against ldpc 2.4.1',
    value: '0.6–9.7 %',
    sublabel: 'Fewer failures on the [[144, 12, 12]] gross code, code-capacity noise',
    detail: 'Four settings at three noise levels, same shots for both libraries. A second run with fresh samples agreed.',
  },
  {
    label: 'GPU against CPU',
    value: '0 / 3.4M',
    sublabel: 'Shots where the two returned different corrections',
    detail: 'Measured on one Tesla T4. Other GPU models were not tested.',
  },
] as const;

// ---------------------------------------------------------------------------
// Legacy v3 & Companion Tooling Registry (retained for archive & compatibility)
// ---------------------------------------------------------------------------

export interface ReleaseEntry {
  version: string;
  releaseDate: string;
  label: string;
}

export const LEGACY_V3_VERSION = '1.0.1';
export const LEGACY_V3_RELEASE_DATE = '2026-11-06';
export const LEGACY_V3_INSTALL_SPEC = 'qector-decoder-v3==1.0.1';
export const LEGACY_V3_WHEELS = 18;
export const LEGACY_V3_PYTHON_RANGE = '3.9–3.14';

// Backwards-compatible aliases used by existing components during transition
export const PYPI_VERSION = MEGA_VERSION;
export const PYPI_INSTALL_SPEC = MEGA_INSTALL_SPEC;
export const PYPI_WHEELS = MEGA_WHEELS_COUNT;
export const PYTHON_RANGE = MEGA_PYTHON_RANGE;
export const PYTHON_RANGE_FR = MEGA_PYTHON_RANGE_FR;

export const PYPI_RELEASES: ReleaseEntry[] = [
  { version: '5.0.0', releaseDate: '2026-12-15', label: 'QECTOR Mega v5.0.0 (current · 7 wheels · proprietary)' },
  { version: '1.0.1', releaseDate: '2026-11-06', label: 'Legacy v3 maintenance release (18 wheels, Python 3.9–3.14)' },
  { version: '1.0.0', releaseDate: '2026-08-06', label: 'Legacy v3 first stable release' },
  { version: '0.9.5', releaseDate: '2026-07-12', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.9.4', releaseDate: '2026-07-04', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.9.3', releaseDate: '2026-07-04', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.9.2', releaseDate: '2026-07-04', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.9.1', releaseDate: '2026-07-03', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.9.0', releaseDate: '2026-06-29', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.8.1', releaseDate: '2026-06-29', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.8.0', releaseDate: '2026-06-29', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.7.0', releaseDate: '2026-06-28', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.6.1', releaseDate: '2026-06-23', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.6.0', releaseDate: '2026-06-23', label: 'Legacy v3 pre-1.0 series' },
  { version: '0.5.0', releaseDate: '2026-06-22', label: 'Legacy v3 pre-1.0 series' },
];

export const PYPI_CURRENT_RELEASE = PYPI_RELEASES[0];
export const PYPI_FIRST_STABLE_RELEASE = PYPI_RELEASES[2];

export const LEGACY_V3_ZENODO_RECORDS: ZenodoRecord[] = [
  {
    doi: '10.5281/zenodo.21941046',
    url: 'https://doi.org/10.5281/zenodo.21941046',
    title: 'Normative Reference Manual (v3 v1.0.0)',
    scope: 'Legacy v3 mathematical specification and 15-backend architecture',
    date: '2026-08-14',
    access: 'open',
  },
  {
    doi: '10.5281/zenodo.22046403',
    url: 'https://doi.org/10.5281/zenodo.22046403',
    title: 'Verification Proof Bundle (v3)',
    scope: 'Legacy v3 formal proof artifacts and validation transcripts',
    date: '2026-08-21',
    access: 'open',
  },
  {
    doi: '10.5281/zenodo.21850315',
    url: 'https://doi.org/10.5281/zenodo.21850315',
    title: 'Technical Monograph (v3)',
    scope: 'Legacy v3 multi-backend architecture monograph',
    date: '2026-08-08',
    access: 'open',
  },
  {
    doi: '10.5281/zenodo.21823755',
    url: 'https://doi.org/10.5281/zenodo.21823755',
    title: 'Scientific Verification & Validation Report (v3)',
    scope: 'Legacy v3 verification report',
    date: '2026-08-06',
    access: 'open',
  },
  {
    doi: '10.5281/zenodo.21611214',
    url: 'https://doi.org/10.5281/zenodo.21611214',
    title: 'User Manual (v3 v1.0.0)',
    scope: 'Legacy v3 user documentation',
    date: '2026-08-06',
    access: 'open',
  },
  {
    doi: '10.5281/zenodo.21822738',
    url: 'https://doi.org/10.5281/zenodo.21822738',
    title: 'Restricted Source Custody (v3)',
    scope: 'Embargoed v3 source custody deposit',
    date: '2026-08-06',
    access: 'embargoed',
  },
];

export const WORKBENCH_RELEASES = {
  windows: {
    version: '1.0.7',
    releaseDate: '2026-09-04',
    backend: 'qector-decoder-v3 1.0.0 (Legacy v3)',
    artifact: 'QectorWorkbench-Portable.exe',
    sha256: 'c53ca5f4fc49152f242a847d0ca11f147164dda426ae29ec170c451871b8ab13',
    url: 'https://github.com/qectorlab/qector-decoder-workbench-windows/releases/tag/v1.0.7',
    downloadUrl:
      'https://github.com/qectorlab/qector-decoder-workbench-windows/releases/download/v1.0.7/QectorWorkbench-Portable.exe',
  },
  linux: {
    version: '1.0.7',
    releaseDate: '2026-09-04',
    backend: 'qector-decoder-v3 1.0.0 (Legacy v3)',
    artifact: 'QectorWorkbench-Portable',
    sha256: 'aa3949d25082165dc3b89115486e1ea4e210cd5254659da32185fe6a8e71a1c8',
    url: 'https://github.com/qectorlab/qector-decoder-workbench-linux/releases/tag/v1.0.7',
    downloadUrl:
      'https://github.com/qectorlab/qector-decoder-workbench-linux/releases/download/v1.0.7/QectorWorkbench-Portable',
  },
} as const;

export const CLAUDE_PLUGIN_RELEASE = {
  version: '2.0.2',
  releaseDate: '2026-11-28',
  backend: 'qector-decoder-v3 1.0.1 (Legacy v3)',
  repoUrl: 'https://github.com/GuillaumeLessard/qector-claude-plugin',
  releasesUrl: 'https://github.com/GuillaumeLessard/qector-claude-plugin/releases',
} as const;
