# DESIGN: Tiqsi, Lens look, v1

Status: a direction for Fernando to pick or drop (GTM8.D.4a). Not approved. Code: `app/looks`, `data-look="lens"`.

**Idea.** Put the website and the filing under one glass. Real-looking objects, lit in a studio, each showing one thing we do.
**Character.** Bold, bright, exact.

| Token | Value | Why |
|---|---|---|
| `--hot` | `#ff5a38` | Loud and far from finance blue; matches the studio floor in the pictures |
| `--wine` | `#3a0a14` | The lens rim. Dark sections and buttons |
| `--blush` | `#ffd9cd` | The same red with the light on. Quiet cards |
| `--sun` | `#ffc94d` | The one marked sheet: "this one is you" |
| `--ink` | `#2e0710` | Text on every ground, including red (white on this red fails for small text) |
| Headings | Gabarito 700, tracking -0.03em, leading 0.96 | Round and heavy like the objects |
| Text | Gabarito 17 px | One family |
| Sizes | 100, 64, 26, 22, 17 px on desktop; 44 and 34 px headings on a phone | |
| Radius | 28 px cards, full pill buttons | The bevel of the glass |

**Components.** One button (52 px pill). Offer cards in uneven widths and four grounds, so no two neighbours match. One object per picture.
**Pictures.** Rendered in Blender from our own scene file, `design/render-lens.py`. No image model, no stock. Every word in a picture is real text.
**Motion.** Buttons lift 2 px. Objects rise into place as they come into view.

**Never.** White body text on red. An object that shows nothing we do. Blobs, spheres, floating coins, glows, gradients. More than one object scene per screen. People.
