# DESIGN: Tiqsi, Marker look, v1

Status: a direction for Fernando to pick or drop (GTM8.D.4a). Not approved. Code: `app/looks`, `data-look="marker"`.

**Idea.** The oldest tool for reading a document closely is a yellow highlighter. The first screen is the product: a page with four marked lines, and the question each one raises.
**Character.** Direct, quick, a little blunt.

| Token | Value | Why |
|---|---|---|
| `--mark` | `#ffe22e` | Highlighter yellow. It fills the first and last screens and marks one thing everywhere else |
| `--ink` | `#17160f` | Black ink on the page, warm enough to sit with the yellow |
| `--pen` | `#2b3fd6` | Ballpoint blue. One section only |
| `--fog` | `#eeeee8` | A rest between loud sections |
| Headings | Archivo 800, 118% width, tracking -0.035em, leading 0.94 | A wide, heavy face carries a screen with no picture |
| Text | Archivo 17 px, normal width | One family, two widths |
| Sizes | 92, 64, 44, 22, 17 px on desktop; 44 and 34 px headings on a phone | |
| Radius | 0 for paper, full pill for buttons | Paper is square; anything you press is round |

**Components.** One button (52 px pill). The marked line: yellow under it, filled when chosen. Offers as wide rows, name first, that mark themselves on hover. The peer bars, always labelled as an illustration.
**Pictures.** One: a highlighter on a printed website and its Form ADV, rendered in Blender by us.
**Motion.** The mark draws itself across the chosen line.

**Never.** Yellow on white text or yellow text on white. A highlighted word inside a headline: the mark belongs to the sample page. Two yellows. Tilted paper, tape, doodles or handwriting fonts. A chart without its "illustration" label.
