# Tiqsi design, version 2: one look from Cornerstone and Lens

GTM8.D.5 (GO 2d7a5e19, D-GTM8-38). Fernando, 2026-12-23: "combine 2 & 3". Replaces DESIGN-cornerstone.md and DESIGN-lens.md.

## The idea
Stones cut to fit, and a glass held over the join. A firm's website and its filings should fit like the wall; Tiqsi looks at where they meet.

## What comes from each
| Part | From | Rule |
|---|---|---|
| Headline | Cornerstone | "Does your website match your filings?" 96 to 104 px desktop, three lines at most; 44 px phone |
| Type | Cornerstone | Ysabeau for headlines, medium weight, not heavy everywhere; the plain body face as it is. Section heads 40 px or more on a phone, offer names 26 px or more |
| Hero photograph | Cornerstone | The wall, edge to edge, on the front door and one other place only |
| Product picture | Lens | The magnifier over "We are a fee-only firm." beside "Item 5.E: commissions" stands IN the hero, in front of the wall. Cut out with a clear background and a small contact shadow: no soft rectangle |
| Colour | Both | Sky blue, stone and white carry the page. Lens's coral is the one accent: the main button and the mark on a mismatch. No four-colour cards |
| Layout | Cornerstone | One second-column line on every two-part section. Offers share rows; prices and buttons sit on one line. Buttons in one stack have one width on a phone |
| Motion | New, from Lens | The glass moves along the page and settles on the line that does not match; the filing answer appears. It explains the product. Still picture when reduced motion is asked for. No sliding or growing on scroll |

## How it is built now (after five critic rounds)
1. **The glass is page text, not a picture.** It reads down the sample page, stops, returns to the line that does not match, and the filing answer lights up. A mouse or a finger can move it. With reduced motion it is already in place (`app/looks/Glass.tsx`).
2. **Every page shows what the buyer receives** (`app/looks/Sheets.tsx`): a printed Simple Review, a dated Watch record, an exam file, one observation, a finished Edge page with its approval record, and Lesson 1's brief word for word.
3. **The two printed pages on stone** are rendered from our own sample text on our own photograph of the wall (`design/render-print.py`). No image model.
4. **The stone idea is said once, in words,** under the first screen.
5. **Inner pages** put words on blue and the proof on a photograph, with a clean edge. Each has its own arrangement.
6. **Offers:** Simple Review leads, Watch and Annual Review follow as a pair with a corner of the deliverable, then three smaller ones. The first button on the page is the same offer.
7. **Coral marks only the line that matters,** and the main button.
8. The bar stays in view. Section spacing varies. No giant name in the footer.

## Must hold
No corpus counts; the comparison is "peer benchmarked". "No refunds" above the Academy button. Buttons in a row share height and baseline. No sideways scroll at 375 px. WCAG 2.1 AA. No people shown as clients. `/looks` stays preview only.
