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
