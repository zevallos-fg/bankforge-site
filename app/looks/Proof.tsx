/** One small, true-to-the-product sheet per offer page (GTM8.D.4a). Every sheet is a labelled sample. */
const SHEETS = {
  watch: { rows: [['November 4', 'We are a fee-only firm.', false], ['December 2', 'We are a fee-based firm.', true]] },
  'annual-review': { rows: [['Your website', 'We are a fee-only firm.', true], ['Form ADV, Item 5.E', 'Commissions', false]] },
  academy: { rows: [['Before', 'Summarize this rule.', false], ['After Lesson 1', 'Summarize this rule for a new analyst. Quote each part you rely on.', true]] },
} as const;

/** GTM8.D.5: the front door already shows fee-only, so Annual Review opens on another line. */
const FIT_ANNUAL = [['Your website', 'Named a top adviser in 2023.', true], ['Your records', 'Who gave it, for what period, and was it paid for?', false]] as const;

export default function Proof({ page, fit }: { page: keyof typeof SHEETS; fit?: boolean }) {
  const rows = fit && page === 'annual-review' ? FIT_ANNUAL : SHEETS[page].rows;
  return (
    <figure className="proof">
      {rows.map(([label, text, marked]) => (
        <div key={label}>
          <p className="proof-l">{label}</p>
          <p className={marked ? 'proof-t on' : 'proof-t'}><span>{text}</span></p>
        </div>
      ))}
      <figcaption className="demo-note">{page === 'academy' ? 'Sample prompts.' : 'Sample. Not a real firm.'}</figcaption>
    </figure>
  );
}
