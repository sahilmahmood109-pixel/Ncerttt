import React from 'react';
import katex from 'katex';

const katexCache = new Map<string, string>();

function renderKatexHtml(tex: string, displayMode: boolean): string {
  const key = `${displayMode ? 'D' : 'I'}:${tex}`;
  const cached = katexCache.get(key);
  if (cached !== undefined) return cached;
  let html: string;
  try {
    html = katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
      output: 'html',
    });
  } catch {
    html = tex;
  }
  if (katexCache.size > 4000) {
    katexCache.clear();
  }
  katexCache.set(key, html);
  return html;
}

/**
 * Strips custom markup ([[IMG:...]], [[TABLE]], [[SUB:...]], [[SUP:...]], $...$)
 * into clean human-readable plain text for previews, exports, or accessibility labels.
 */
export function stripTextbookMarkup(text: string): string {
  if (!text) return '';
  return text
    .replace(/\[\[IMG:https?:\/\/[^\]]+\]\]/g, '[Diagram]')
    .replace(/\[\[TABLE\]\]([\s\S]*?)\[\[\/TABLE\]\]/g, (_, body: string) =>
      body
        .split('\n')
        .map((r) => r.replace(/^\[\[TH\]\]/, '').replace(/\s*\|\|\s*/g, ' | ').trim())
        .filter(Boolean)
        .join('; ')
    )
    .replace(/\[\[SUB:([\s\S]*?)\]\]/g, '$1')
    .replace(/\[\[SUP:([\s\S]*?)\]\]/g, '^$1')
    .replace(/\[\[U:([\s\S]*?)\]\]/g, '$1')
    .replace(/\$\$([\s\S]*?)\$\$/g, '$1')
    .replace(/\$([^$\n]+?)\$/g, '$1')
    .replace(/\\(?:mathrm|text|mathbf|underline)\{([^{}]*)\}/g, '$1')
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1/$2)')
    .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
    .replace(/\\rightleftharpoons/g, '⇌')
    .replace(/\\rightarrow|\\longrightarrow/g, '→')
    .replace(/\\times/g, '×')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\pi/g, 'π')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function renderInlineSegments(text: string, keyPrefix: string): React.ReactNode {
  if (!text) return null;
  if (!text.includes('$') && !text.includes('[[')) {
    return text;
  }

  // Tokenize $$...$$, $...$, [[SUB:...]], [[SUP:...]], [[U:...]]
  const tokenRegex =
    /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n])+?\$|\[\[SUB:[\s\S]*?\]\]|\[\[SUP:[\s\S]*?\]\]|\[\[U:[\s\S]*?\]\])/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const k = `${keyPrefix}-t${tokenIdx++}`;

    if (token.startsWith('$$') && token.endsWith('$$')) {
      const tex = token.slice(2, -2).trim();
      const html = renderKatexHtml(tex, true);
      nodes.push(
        <span
          key={k}
          className="block my-2 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (token.startsWith('$') && token.endsWith('$')) {
      const tex = token.slice(1, -1).trim();
      const html = renderKatexHtml(tex, false);
      nodes.push(
        <span
          key={k}
          className="inline-block align-baseline"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (token.startsWith('[[SUB:') && token.endsWith(']]')) {
      const inner = token.slice(6, -2);
      nodes.push(
        <sub key={k} className="text-[0.76em] leading-none align-sub">
          {renderInlineSegments(inner, `${k}-sub`)}
        </sub>
      );
    } else if (token.startsWith('[[SUP:') && token.endsWith(']]')) {
      const inner = token.slice(6, -2);
      nodes.push(
        <sup key={k} className="text-[0.76em] leading-none align-super">
          {renderInlineSegments(inner, `${k}-sup`)}
        </sup>
      );
    } else if (token.startsWith('[[U:') && token.endsWith(']]')) {
      const inner = token.slice(4, -2);
      nodes.push(
        <u key={k} className="underline decoration-1 underline-offset-2">
          {renderInlineSegments(inner, `${k}-u`)}
        </u>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function renderTableBlock(tableBody: string, key: string): React.ReactNode {
  const rows = tableBody
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (rows.length === 0) return null;

  return (
    <span key={key} className="my-2.5 block overflow-x-auto">
      <table className="w-auto min-w-[220px] max-w-full border-collapse rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm">
        <tbody>
          {rows.map((rowStr, rIdx) => {
            const isHeader = rowStr.startsWith('[[TH]]');
            const cleanRow = isHeader ? rowStr.slice(6) : rowStr;
            const cells = cleanRow.split('||').map((c) => c.trim());
            return (
              <tr
                key={`${key}-r${rIdx}`}
                className={
                  isHeader
                    ? 'bg-zinc-100/90 dark:bg-zinc-800/80 font-semibold text-zinc-900 dark:text-zinc-100'
                    : 'border-t border-zinc-200 dark:border-zinc-700/80'
                }
              >
                {cells.map((cell, cIdx) => {
                  const CellTag = isHeader ? 'th' : 'td';
                  return (
                    <CellTag
                      key={`${key}-r${rIdx}-c${cIdx}`}
                      className="px-3 py-1.5 text-left border-r last:border-r-0 border-zinc-200 dark:border-zinc-700/80 align-top"
                    >
                      {renderInlineSegments(cell, `${key}-r${rIdx}-c${cIdx}`)}
                    </CellTag>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </span>
  );
}

interface TextbookTextProps {
  text: string;
  className?: string;
  inline?: boolean;
}

/**
 * Renders NCERT/NEET textbook-quality prompts, options, and solutions with:
 * - KaTeX math ($...$ and $$...$$) for stacked fractions, roots, charges, and equations
 * - Crisp HTML subscripts ([[SUB:...]]) & superscripts ([[SUP:...]])
 * - Bordered tables ([[TABLE]]...[[/TABLE]])
 * - Embedded figure diagrams ([[IMG:url]])
 */
export const TextbookText: React.FC<TextbookTextProps> = React.memo(
  ({ text, className, inline = false }) => {
    if (!text) return null;

    // Fast path for plain text without math or rich markers
    if (!text.includes('$') && !text.includes('[[')) {
      if (inline) {
        return <span className={className}>{text}</span>;
      }
      return <span className={className}>{text}</span>;
    }

    // Split by block-level tokens: [[IMG:url]] and [[TABLE]]...[[/TABLE]]
    const blockRegex =
      /(\[\[IMG:https?:\/\/[^\]]+\]\]|\[\[TABLE\]\][\s\S]*?\[\[\/TABLE\]\])/g;
    const parts = text.split(blockRegex);

    const rendered = parts.map((part, idx) => {
      if (!part) return null;
      const imgMatch = part.match(/^\[\[IMG:(https?:\/\/[^\]]+)\]\]$/);
      if (imgMatch) {
        return (
          <span key={`b-${idx}`} className="my-2.5 block">
            <img
              src={imgMatch[1]}
              alt="Question diagram"
              loading="lazy"
              className="max-h-60 w-auto max-w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white p-2 object-contain"
            />
          </span>
        );
      }

      const tblMatch = part.match(/^\[\[TABLE\]\]([\s\S]*?)\[\[\/TABLE\]\]$/);
      if (tblMatch) {
        return renderTableBlock(tblMatch[1], `b-${idx}`);
      }

      const trimmedBlock =
        parts.length > 1 ? part.replace(/^\n+|\n+$/g, '') : part;
      if (!trimmedBlock) return null;

      return (
        <span key={`b-${idx}`} className="whitespace-pre-line">
          {renderInlineSegments(trimmedBlock, `b-${idx}`)}
        </span>
      );
    });

    return <span className={className}>{rendered}</span>;
  }
);

TextbookText.displayName = 'TextbookText';

/**
 * Rich inline renderer for AI responses (Sahil AI & AI Mistake Analysis).
 * Supports KaTeX math ($$...$$, \[...\], $...$, \(...\)), **bold** (including
 * nested math/italics), *italics*, `inline code`, and [[SUB]]/[[SUP]]/[[U]] markers.
 */
function renderAiInline(text: string, keyPrefix: string): React.ReactNode {
  if (!text) return null;

  // Left-to-right alternation:
  // 1. Display math: $$...$$ or \[...\]
  // 2. Inline math: $...$ or \(...\)
  // 3. Bold: **...**
  // 4. Inline code: `...`
  // 5. Italic: *...* (non-space boundaries so "2 * 3" is preserved)
  // 6. Custom textbook tags: [[SUB:...]], [[SUP:...]], [[U:...]]
  const tokenRegex =
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$(?:\\.|[^$\n])+?\$|\\\([\s\S]+?\\\)|\*\*(?:(?!\*\*).)+?\*\*|`[^`\n]+`|\*(?!\s)(?:\\.|[^*\n])+?(?<!\s)\*|\[\[SUB:[\s\S]*?\]\]|\[\[SUP:[\s\S]*?\]\]|\[\[U:[\s\S]*?\]\])/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const k = `${keyPrefix}-ai${tokenIdx++}`;

    if (
      (token.startsWith('$$') && token.endsWith('$$')) ||
      (token.startsWith('\\[') && token.endsWith('\\]'))
    ) {
      const tex = token.slice(2, -2).trim();
      const html = renderKatexHtml(tex, true);
      nodes.push(
        <span
          key={k}
          className="block my-2 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (
      (token.startsWith('$') && token.endsWith('$')) ||
      (token.startsWith('\\(') && token.endsWith('\\)'))
    ) {
      const tex = token.startsWith('$')
        ? token.slice(1, -1).trim()
        : token.slice(2, -2).trim();
      const html = renderKatexHtml(tex, false);
      nodes.push(
        <span
          key={k}
          className="inline-block align-baseline"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      const inner = token.slice(2, -2);
      nodes.push(
        <strong key={k} className="font-semibold text-zinc-900 dark:text-zinc-100">
          {renderAiInline(inner, `${k}-b`)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      nodes.push(
        <code
          key={k}
          className="px-1 py-0.5 rounded bg-zinc-200/70 dark:bg-zinc-800 text-[0.9em] font-mono text-zinc-900 dark:text-zinc-100"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      const inner = token.slice(1, -1);
      nodes.push(
        <em key={k} className="italic">
          {renderAiInline(inner, `${k}-i`)}
        </em>
      );
    } else if (token.startsWith('[[SUB:') && token.endsWith(']]')) {
      nodes.push(
        <sub key={k} className="text-[0.76em] leading-none align-sub">
          {renderAiInline(token.slice(6, -2), `${k}-sub`)}
        </sub>
      );
    } else if (token.startsWith('[[SUP:') && token.endsWith(']]')) {
      nodes.push(
        <sup key={k} className="text-[0.76em] leading-none align-super">
          {renderAiInline(token.slice(6, -2), `${k}-sup`)}
        </sup>
      );
    } else if (token.startsWith('[[U:') && token.endsWith(']]')) {
      nodes.push(
        <u key={k} className="underline decoration-1 underline-offset-2">
          {renderAiInline(token.slice(4, -2), `${k}-u`)}
        </u>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

type AiBlock =
  | { kind: 'math'; tex: string }
  | { kind: 'table'; rows: { isHeader: boolean; cells: string[] }[] }
  | { kind: 'heading'; level: number; text: string }
  | { kind: 'bullet'; text: string }
  | { kind: 'numbered'; num: string; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'spacer' };

function parseAiBlocks(rawText: string): AiBlock[] {
  const blocks: AiBlock[] = [];
  // Normalize CRLF and isolate multi-line $$...$$ / \[...\] blocks first
  const normalized = rawText.replace(/\r\n/g, '\n');
  const displayMathSplit = normalized.split(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\])/g);

  for (const chunk of displayMathSplit) {
    if (!chunk) continue;
    if (
      (chunk.startsWith('$$') && chunk.endsWith('$$')) ||
      (chunk.startsWith('\\[') && chunk.endsWith('\\]'))
    ) {
      const tex = chunk.slice(2, -2).trim();
      if (tex) {
        blocks.push({ kind: 'math', tex });
      }
      continue;
    }

    const lines = chunk.split('\n');
    let i = 0;
    while (i < lines.length) {
      const line = lines[i].trim();
      if (!line) {
        blocks.push({ kind: 'spacer' });
        i++;
        continue;
      }

      // Markdown pipe table (requires at least 2 consecutive pipe rows)
      if (
        line.startsWith('|') &&
        line.endsWith('|') &&
        i + 1 < lines.length &&
        lines[i + 1].trim().startsWith('|')
      ) {
        const tableLines: string[] = [];
        while (
          i < lines.length &&
          lines[i].trim().startsWith('|') &&
          lines[i].trim().endsWith('|')
        ) {
          tableLines.push(lines[i].trim());
          i++;
        }
        const parsedRows: { isHeader: boolean; cells: string[] }[] = [];
        const hasSeparator =
          tableLines.length >= 2 && /^\|[\s:|-]+\|$/.test(tableLines[1]);
        tableLines.forEach((tl, rIdx) => {
          if (hasSeparator && rIdx === 1) return;
          const cells = tl
            .slice(1, -1)
            .split('|')
            .map((c) => c.trim());
          parsedRows.push({
            isHeader: hasSeparator && rIdx === 0,
            cells,
          });
        });
        if (parsedRows.length > 0) {
          blocks.push({ kind: 'table', rows: parsedRows });
        }
        continue;
      }

      const headingMatch = line.match(/^(#{1,4})\s+(.*)$/);
      if (headingMatch) {
        blocks.push({
          kind: 'heading',
          level: headingMatch[1].length,
          text: headingMatch[2].trim(),
        });
        i++;
        continue;
      }

      const bulletMatch = line.match(/^[-•*]\s+(.*)$/);
      if (bulletMatch) {
        blocks.push({ kind: 'bullet', text: bulletMatch[1] });
        i++;
        continue;
      }

      const numberedMatch = line.match(/^(\d+[.)])\s+(.*)$/);
      if (numberedMatch) {
        blocks.push({
          kind: 'numbered',
          num: numberedMatch[1],
          text: numberedMatch[2],
        });
        i++;
        continue;
      }

      blocks.push({ kind: 'paragraph', text: line });
      i++;
    }
  }

  return blocks;
}

interface AiMarkdownTextProps {
  text: string;
  className?: string;
  inline?: boolean;
  streaming?: boolean;
}

/**
 * Renders AI mentor / mistake-note responses with full KaTeX textbook math,
 * bold/italic/code formatting, headings, bullet/numbered lists, and tables.
 */
export const AiMarkdownText: React.FC<AiMarkdownTextProps> = React.memo(
  ({ text, className, inline = false, streaming = false }) => {
    if (!text) return null;

    if (inline) {
      return <span className={className}>{renderAiInline(text, 'ai-inline')}</span>;
    }

    const blocks = parseAiBlocks(text);
    const lastContentIdx = (() => {
      for (let i = blocks.length - 1; i >= 0; i--) {
        if (blocks[i].kind !== 'spacer') return i;
      }
      return -1;
    })();

    return (
      <div
        className={
          className ??
          'space-y-1.5 text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-200'
        }
      >
        {blocks.map((block, idx) => {
          const isLast = idx === lastContentIdx;
          const cursorNode =
            streaming && isLast ? (
              <span className="inline-block w-1.5 h-3.5 ml-1 align-middle rounded-xs bg-emerald-500 animate-pulse" />
            ) : null;

          if (block.kind === 'spacer') {
            return <div key={idx} className="h-1" />;
          }

          if (block.kind === 'math') {
            const html = renderKatexHtml(block.tex, true);
            return (
              <div
                key={idx}
                className="my-2 overflow-x-auto py-1"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          }

          if (block.kind === 'table') {
            return (
              <div key={idx} className="my-2 overflow-x-auto">
                <table className="w-auto min-w-[200px] max-w-full border-collapse rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs">
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={
                          row.isHeader
                            ? 'bg-zinc-100/90 dark:bg-zinc-800/80 font-semibold text-zinc-900 dark:text-zinc-100'
                            : 'border-t border-zinc-200 dark:border-zinc-700/80'
                        }
                      >
                        {row.cells.map((cell, cIdx) => {
                          const CellTag = row.isHeader ? 'th' : 'td';
                          return (
                            <CellTag
                              key={cIdx}
                              className="px-2.5 py-1.5 text-left border-r last:border-r-0 border-zinc-200 dark:border-zinc-700/80 align-top"
                            >
                              {renderAiInline(cell, `t-${idx}-${rIdx}-${cIdx}`)}
                            </CellTag>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          if (block.kind === 'heading') {
            return (
              <div
                key={idx}
                className="font-semibold text-zinc-900 dark:text-zinc-100 pt-1"
              >
                {renderAiInline(block.text, `h-${idx}`)}
                {cursorNode}
              </div>
            );
          }

          if (block.kind === 'bullet') {
            return (
              <div key={idx} className="flex items-start gap-2 pl-0.5">
                <span className="text-emerald-600 dark:text-emerald-400 mt-0.5 select-none">
                  •
                </span>
                <span className="flex-1 min-w-0">
                  {renderAiInline(block.text, `b-${idx}`)}
                  {cursorNode}
                </span>
              </div>
            );
          }

          if (block.kind === 'numbered') {
            return (
              <div key={idx} className="flex items-start gap-2 pl-0.5">
                <span className="text-emerald-700 dark:text-emerald-400 font-mono text-[11px] sm:text-xs font-semibold mt-0.5 shrink-0 select-none">
                  {block.num}
                </span>
                <span className="flex-1 min-w-0">
                  {renderAiInline(block.text, `n-${idx}`)}
                  {cursorNode}
                </span>
              </div>
            );
          }

          return (
            <p key={idx}>
              {renderAiInline(block.text, `p-${idx}`)}
              {cursorNode}
            </p>
          );
        })}
      </div>
    );
  }
);

AiMarkdownText.displayName = 'AiMarkdownText';

