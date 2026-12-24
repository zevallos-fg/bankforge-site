/**
 * GTM8.D.5: what each offer delivers, drawn as page text so it stays sharp and readable. Every sheet is a labelled sample
 * of a made-up firm. Lines are questions or records, never a conclusion about a rule (Hard Rule 47).
 */
const Sheet = ({ title, meta, children, note = 'Sample, not a real firm.' }: { title: string; meta: string; children: React.ReactNode; note?: string }) => (
  <figure className="sheet"><div className="sheet-in"><p className="sheet-t">{title}</p><p className="sheet-m">{meta}</p>{children}</div><figcaption>{note}</figcaption></figure>
);

export const ReviewSheet = () => (
  <Sheet title="Simple Review" meta="Sample Adviser LLC, read December 2">
    <ol className="obs">
      <li><p className="obs-q">“Named a top adviser in 2023.”</p><p className="obs-s">Team page. Marketing Rule, 206(4)-1(c)</p><p>Who gave the rating, for what period, and did the firm pay for it?</p></li>
      <li><p className="obs-q">“Trusted by hundreds of families.”</p><p className="obs-s">Home page. Marketing Rule, 206(4)-1(a)(2)</p><p>Could the firm back up that number if asked?</p></li>
    </ol>
    <p className="sheet-f"><span>Checked by a person</span><span>For counsel to decide</span></p>
  </Sheet>
);

export const WatchSheet = () => (
  <Sheet title="Watch, November" meta="Sample Adviser LLC, compared with October">
    <table className="rec"><thead><tr><th scope="col">Date</th><th scope="col">What changed</th><th scope="col">Where</th></tr></thead><tbody>
      <tr className="hot"><td>Nov 6</td><td>“Fee-only” became “fee-based”</td><td>Home page</td></tr>
      <tr><td>Nov 14</td><td>Privacy notice link removed</td><td>Footer</td></tr>
      <tr><td>Nov 21</td><td>New Form ADV filed: Item 5 changed</td><td>SEC filing</td></tr>
      <tr><td>Nov 30</td><td>One page would not load, so it was not read</td><td>Blog</td></tr>
    </tbody></table>
  </Sheet>
);

/** The two yearly offers show a corner of what arrives, so the price sits beside the thing. Labelled on the sheet itself. */
export const Peek = ({ of }: { of: 'watch' | 'annual-review' }) => (
  <div className="peek"><p className="peek-t">{of === 'watch' ? 'November' : 'Exam file'}<span> Sample</span></p>
    <ul>{(of === 'watch'
      ? [['Nov 6', '“Fee-only” became “fee-based”'], ['Nov 14', 'Privacy notice link removed'], ['Nov 21', 'New Form ADV filed']]
      : [['Ratings you advertise', 'One rating, no date or source'], ['Your current Form CRS', 'Posted copy matches the filed copy'], ['Client quotes', 'Two quotes, no disclosure beside them']]
    ).map(([a, b]) => <li key={a}><b>{a}</b>{b}</li>)}</ul></div>
);

/** Annual Review, inside: one observation as it is written. It quotes both sides and asks; it does not conclude. */
export const ObservationSheet = () => (
  <Sheet title="One observation" meta="Sample Adviser LLC, Annual Review">
    <div className="pair"><div><p className="obs-s">Your website, Fees page</p><p className="pair-q"><mark>“One simple fee. Nothing else to pay.”</mark></p></div>
      <div><p className="obs-s">Form ADV Part 2A, Item 5</p><p className="pair-q">“Clients also pay custodian and fund expenses.”</p></div></div>
    <p className="pair-ask">Should the Fees page mention the costs a client pays to others?</p>
    <p className="sheet-f"><span>Marketing Rule, 206(4)-1(a)</span><span>For counsel to decide</span></p>
  </Sheet>
);

/** Edge Site: the finished page, with its approval record attached. */
export const SiteSheet = () => (
  <figure className="site"><div className="site-page"><p className="g-firm">Sample Adviser LLC</p><div className="g-pic" /><p className="site-h">Planning for families, one plan at a time</p><p className="g-sub">We are paid by a percentage of assets and, on some products, by commission.</p></div>
    <ul className="site-log"><li><b>Checked</b>Marketing Rule and Form ADV</li><li><b>Two lines changed</b>Marked for the adviser</li><li><b>Approved</b>Compliance officer, December 2</li></ul>
    <figcaption>Sample, not a real firm.</figcaption></figure>
);

/** From Lesson 1 itself (app/academy/sample-lesson): the one-page brief, word for word. */
export const LessonSheet = () => (
  <Sheet title="The one-page brief" meta="From Lesson 1, free to read" note="The example is about a made-up policy.">
    <table className="rec"><thead><tr><th scope="col">Part</th><th scope="col">Example</th></tr></thead><tbody>
      <tr><td>Goal</td><td>A half-page summary of our new gifts policy for branch managers.</td></tr>
      <tr className="hot"><td>Source</td><td>Use only the attached policy. If the policy does not say, write “the policy does not say”.</td></tr>
      <tr><td>Limits</td><td>Do not give an opinion on whether the policy meets any rule. Do not name anyone.</td></tr>
      <tr><td>Done</td><td>Every sentence points to a section number in the policy.</td></tr>
    </tbody></table>
  </Sheet>
);

export const ExamSheet = () => (
  <Sheet title="Exam file" meta="Sample Adviser LLC, Annual Review">
    <table className="rec"><thead><tr><th scope="col">An examiner may ask for</th><th scope="col">What we found in public</th></tr></thead><tbody>
      <tr className="hot"><td>Support for each rating you advertise</td><td>One rating, no date or source on the page</td></tr>
      <tr><td>Copies of your advertisements</td><td>14 pages saved, each with its date</td></tr>
      <tr><td>Your current Form CRS</td><td>Posted copy matches the filed copy</td></tr>
      <tr><td>How client quotes are disclosed</td><td>Two quotes, no disclosure beside them</td></tr>
    </tbody></table>
  </Sheet>
);
