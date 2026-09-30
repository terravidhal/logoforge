/**
 * A tiny syntax highlighter for the four kinds of code the site shows: shell
 * commands, JSON, TSX and SVG/XML. Regex scanning, no dependency, runs on the
 * server and in the client (logo cloud builder). Colors live in globals.css
 * (`.tok-*`), with a light and a dark palette.
 */
export type Lang = "bash" | "json" | "tsx" | "xml" | "text";

export type TokenType =
  | "keyword"
  | "string"
  | "number"
  | "comment"
  | "tag"
  | "attr"
  | "prop"
  | "fn"
  | "type"
  | "flag"
  | "punct"
  | "plain";

export type Token = { type: TokenType; value: string };

type Rule = [TokenType, RegExp];

const TSX_KEYWORDS =
  "import|from|export|default|const|let|var|return|function|type|interface|extends|if|else|as|async|await|new|typeof|in|of|true|false|null|undefined";

const RULES: Record<Exclude<Lang, "text">, Rule[]> = {
  bash: [
    ["comment", /#[^\n]*/y],
    ["punct", /\$ /y],
    ["string", /"[^"\n]*"|'[^'\n]*'/y],
    ["string", /https?:\/\/[^\s"']+/y],
    ["flag", /--?[A-Za-z][\w-]*/y],
    ["prop", /@[\w.-]+\/[\w./@-]+/y],
    ["fn", /(?<=^|\n|&& |\| )[A-Za-z][\w.-]*/y],
    ["punct", /&&|\||\\/y],
  ],
  json: [
    ["prop", /"(?:[^"\\\n]|\\.)*"(?=\s*:)/y],
    ["string", /"(?:[^"\\\n]|\\.)*"/y],
    ["number", /-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/y],
    ["keyword", /\b(?:true|false|null)\b/y],
    ["punct", /[{}[\]:,]/y],
  ],
  tsx: [
    ["comment", /\{?\/\*[\s\S]*?\*\/\}?|\/\/[^\n]*/y],
    ["string", /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/y],
    ["tag", /<\/?(?=[A-Za-z])|\/?>/y],
    ["type", /(?<=<\/?)[A-Za-z][\w.]*/y],
    ["attr", /[A-Za-z_][\w-]*(?==)/y],
    ["keyword", new RegExp(`\\b(?:${TSX_KEYWORDS})\\b`, "y")],
    ["number", /\b\d+(?:\.\d+)?\b/y],
    ["fn", /[A-Za-z_$][\w$]*(?=\()/y],
    ["type", /\b[A-Z][\w$]*/y],
    ["punct", /[{}()[\];,.=:?]/y],
  ],
  xml: [
    ["comment", /<!--[\s\S]*?-->/y],
    ["tag", /<\/?[\w:-]+|\/?>/y],
    ["attr", /[\w:-]+(?==)/y],
    ["string", /"[^"]*"|'[^']*'/y],
    ["punct", /=/y],
  ],
};

/** Split code into typed tokens; unmatched text is kept as "plain". */
export function tokenize(code: string, lang: Lang): Token[] {
  if (lang === "text") return [{ type: "plain", value: code }];
  const rules = RULES[lang];
  const tokens: Token[] = [];
  let plain = "";
  let i = 0;
  const flush = () => {
    if (plain) tokens.push({ type: "plain", value: plain });
    plain = "";
  };
  outer: while (i < code.length) {
    for (const [type, re] of rules) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m[0].length > 0) {
        flush();
        tokens.push({ type, value: m[0] });
        i += m[0].length;
        continue outer;
      }
    }
    // Skip a whole word at once so keywords never match inside identifiers.
    const word = /[\w$-]+|[^\w$-]/y;
    word.lastIndex = i;
    const w = word.exec(code)![0];
    plain += w;
    i += w.length;
  }
  flush();
  return tokens;
}

/** Guess the language from a code block's label (file name or kind). */
export function langFromLabel(label: string): Lang {
  const l = label.toLowerCase();
  if (l === "terminal" || l.includes("cli")) return "bash";
  if (l.endsWith(".json") || l.startsWith("response")) return "json";
  if (l.endsWith(".svg")) return "xml";
  if (l.endsWith(".tsx") || l.endsWith(".jsx") || l === "react" || l === "examples") return "tsx";
  return "text";
}
