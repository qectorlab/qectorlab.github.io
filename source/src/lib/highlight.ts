// A small, dependency-free syntax highlighter for the snippets on this site
// (Python, shell, PowerShell, BibTeX). It only classifies text: the output is
// the input cut into pieces, so copying a block always yields the exact code.
// Deterministic, so the HTML rendered at build time matches the browser's.

export type TokenKind = 'c' | 's' | 'k' | 'n' | 'f' | 'b';

export interface Token {
  /** c comment · s string · k keyword/command · n number/variable · f call/field · b builtin/flag */
  kind?: TokenKind;
  text: string;
}

const PY_KEYWORDS =
  'import|from|as|def|class|return|for|in|if|elif|else|while|try|except|finally|with|raise|assert|lambda|yield|pass|break|continue|and|or|not|is|None|True|False|async|await|global|nonlocal|del';
const PY_BUILTINS =
  'print|len|range|enumerate|zip|int|float|str|list|dict|set|tuple|bool|type|isinstance|sum|min|max|sorted|open|any|all|abs|round|map|filter|repr|next|iter';
const SHELL_COMMANDS =
  'pip3?|python3?(?:\\.\\d+)?|uv|export|unset|sha256sum|shasum|ldd|cd|source|sudo|npm|npx|git|curl|echo|mkdir|unzip|Get-FileHash|py';

const GRAMMARS: Record<string, RegExp> = {
  python: new RegExp(
    [
      '(?<c>#[^\\n]*)',
      '(?<s>(?<![\\w])[rRbBfFuU]{0,2}(?:"""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'))',
      '(?<n>\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b)',
      `(?<k>\\b(?:${PY_KEYWORDS})\\b)`,
      `(?<b>\\b(?:${PY_BUILTINS})\\b(?=\\s*\\())`,
      '(?<f>\\b[A-Za-z_]\\w*(?=\\())',
    ].join('|'),
    'g',
  ),
  shell: new RegExp(
    [
      '(?<c>(?<=^|\\s)#[^\\n]*)',
      '(?<s>"(?:\\\\.|[^"\\\\])*"|\'[^\']*\')',
      '(?<n>\\$\\{[^}\\n]+\\}|\\$[A-Za-z_][\\w:]*)',
      `(?<k>(?<=^|&&\\s|\\|\\s|;\\s)\\s*(?:${SHELL_COMMANDS})(?=\\s|$))`,
      '(?<b>(?<=\\s)--?[A-Za-z][\\w-]*)',
    ].join('|'),
    'gm',
  ),
  bibtex: new RegExp(['(?<k>@\\w+)', '(?<f>^\\s*[A-Za-z]+(?=\\s*=))', '(?<n>\\b\\d{4}\\b)'].join('|'), 'gm'),
};

const ALIASES: Record<string, string> = {
  py: 'python',
  bash: 'shell',
  sh: 'shell',
  console: 'shell',
  powershell: 'shell',
  ps1: 'shell',
  bib: 'bibtex',
};

export function tokenize(code: string, language: string): Token[] {
  const name = language.toLowerCase();
  const grammar = GRAMMARS[ALIASES[name] ?? name];
  if (!grammar) return [{ text: code }];

  const tokens: Token[] = [];
  let last = 0;
  for (const match of code.matchAll(grammar)) {
    const index = match.index ?? 0;
    const kind = Object.entries(match.groups ?? {}).find(([, value]) => value !== undefined)?.[0] as TokenKind | undefined;
    if (!kind || match[0] === '') continue;
    if (index > last) tokens.push({ text: code.slice(last, index) });
    tokens.push({ kind, text: match[0] });
    last = index + match[0].length;
  }
  if (last < code.length) tokens.push({ text: code.slice(last) });
  return tokens;
}
