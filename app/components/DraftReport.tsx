/**
 * Building blocks for the State of RIA 2026 DRAFT pages (GTM5.WB.1, from the
 * GTM5.P.1d handoff). Copy is carried from the handoff drafts; nothing new is
 * computed here. Charts are not drawn in this leg: each figure shows its data file
 * and its caption so the placement can be reviewed.
 */
export function DraftBanner() {
  return (
    <div
      role="note"
      className="border-b-2 border-amber-500 bg-amber-50 px-6 py-3 text-center text-sm font-medium text-amber-900"
    >
      DRAFT. Not published. This page is a preview for internal review only and is
      not linked from the site.
    </div>
  );
}

export function Figure({ file, caption }: { file: string; caption: string }) {
  return (
    <figure className="my-6 rounded-xl border border-dashed border-gray-300 bg-bf-slate p-5">
      <div className="text-xs uppercase tracking-wide text-gray-500">
        Chart placeholder: {file}
      </div>
      <figcaption className="mt-2 text-sm italic leading-relaxed text-gray-600">
        {caption}
      </figcaption>
    </figure>
  );
}

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className="border-b border-gray-300 px-3 py-2 text-left font-medium text-bf-navy-deep">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border-b border-gray-100 px-3 py-2 text-gray-700">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-12 text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
      {children}
    </h2>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-base leading-relaxed text-gray-700">{children}</p>;
}

export function Ul({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-gray-700">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}
