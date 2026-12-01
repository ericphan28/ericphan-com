// Trình hiển thị markdown rút gọn cho bài viết (server component, không thêm thư viện).
// Hỗ trợ: ## / ###, đoạn văn, "- " danh sách, "1. " danh sách số, "> " trích dẫn, bảng |a|b|, **đậm**, `mã`, [chữ](link).
import type { ReactNode } from "react";

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyBase}-${m.index}`;
    if (tok.startsWith("**")) {
      out.push(<strong key={key} className="font-semibold text-ink">{tok.slice(2, -2)}</strong>);
    } else if (tok.startsWith("`")) {
      out.push(<code key={key} className="rounded bg-accent-bg px-1.5 py-0.5 text-[0.9em] text-accent">{tok.slice(1, -1)}</code>);
    } else {
      const lm = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (lm) {
        const external = /^https?:/.test(lm[2]);
        out.push(
          <a
            key={key}
            href={lm[2]}
            className="font-medium text-accent underline underline-offset-4 decoration-accent/30 hover:decoration-accent"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {lm[1]}
          </a>,
        );
      }
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function ArticleBody({ source }: { source: string }) {
  const lines = source.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const key = `b${i}`;

    if (!line.trim()) {
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(<h2 key={key} className="mt-12 mb-4 text-2xl sm:text-[1.65rem] font-bold tracking-[-0.015em] text-ink">{line.slice(3)}</h2>);
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      blocks.push(<h3 key={key} className="mt-8 mb-3 text-xl font-bold text-ink">{line.slice(4)}</h3>);
      i++;
      continue;
    }

    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!/^\|[\s:|-]+\|$/.test(lines[i])) {
          rows.push(lines[i].split("|").slice(1, -1).map((c) => c.trim()));
        }
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={key} className="my-6 overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-[0.95rem]">
            <thead className="bg-soft">
              <tr>
                {head?.map((h, hi) => (
                  <th key={hi} className="px-4 py-3 font-semibold text-ink">{inline(h, `${key}h${hi}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri} className="border-t border-border align-top">
                  {r.map((cell, ci) => (
                    <td key={ci} className={`px-4 py-3 leading-relaxed ${ci === 0 ? "font-medium text-ink whitespace-nowrap" : "text-foreground/85"}`}>
                      {inline(cell, `${key}r${ri}c${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (/^- /.test(line) || /^\d+\. /.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const items: string[] = [];
      while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i]) : /^- /.test(lines[i]))) {
        items.push(lines[i].replace(ordered ? /^\d+\. / : /^- /, ""));
        i++;
      }
      const ListTag = ordered ? "ol" : "ul";
      blocks.push(
        <ListTag key={key} className={`my-5 space-y-2.5 pl-6 text-foreground/85 leading-relaxed ${ordered ? "list-decimal" : "list-disc"} marker:text-accent`}>
          {items.map((it, ii) => (
            <li key={ii} className="pl-1">{inline(it, `${key}i${ii}`)}</li>
          ))}
        </ListTag>,
      );
      continue;
    }

    if (line.startsWith("> ")) {
      blocks.push(
        <blockquote key={key} className="my-6 border-l-4 border-accent bg-accent-bg/50 px-5 py-3 text-foreground/85 italic">
          {inline(line.slice(2), key)}
        </blockquote>,
      );
      i++;
      continue;
    }

    blocks.push(<p key={key} className="my-5 text-[1.05rem] leading-[1.8] text-foreground/85">{inline(line, key)}</p>);
    i++;
  }

  return <>{blocks}</>;
}
