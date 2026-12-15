import { useMemo } from "react";
import { renderLegalHtml, type LegalDocId, LEGAL_DOCS } from "@/content/legal";

export function LegalLayout({ id }: { id: LegalDocId }) {
  const doc = LEGAL_DOCS[id];
  const { html, headings } = useMemo(() => renderLegalHtml(doc.markdown), [doc.markdown]);
  return (
    <div className="legal-layout">
      <aside className="legal-toc" aria-label="On this page">
        <p className="label-sm">On this page</p>
        <nav>
          {headings.map((h) => (
            <a key={h.id} href={`#${h.id}`} style={{ paddingLeft: h.level === 3 ? "1rem" : undefined }}>
              {h.text}
            </a>
          ))}
        </nav>
      </aside>
      <article className="legal-body" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
