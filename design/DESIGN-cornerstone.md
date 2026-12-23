# DESIGN: Tiqsi, Cornerstone look, v1

Status: a direction for Fernando to pick or drop (GTM8.D.4a). Not approved. Code: `app/looks`, `data-look="cornerstone"`.

**Idea.** Inca walls hold because each block is cut to fit the next. A firm's website should fit its filings the same way. *Tiqsi* is an old Quechua word: a colonial dictionary (González Holguín, 1608, as cited by Mujica and Córdova, 2025) gives origin, foundation and cornerstone. The site does not state this meaning; that is Fernando's call.
**Character.** Permanent, calm, plain-spoken.

| Token | Value | Why |
|---|---|---|
| `--sky` | `#2c5f95` | From the photograph's sky, deepened so white text passes contrast |
| `--stone`, `--stone-2`, `--stone-3` | `#b9b3a7`, `#cdc8be`, `#a49d90` | The sunlit blocks |
| `--grass` | `#e2cf6a` | Dry grass at the foot of the wall. The one warm colour, used where we want the eye |
| `--ink` | `#211e1a` | The shadow in the joints; text and buttons |
| `--paper` | `#f1f0ed` | Quiet ground between pictures |
| Headings | Ysabeau 700, tracking -0.022em, leading 0.98 | Its strokes swell at the ends like letters cut in stone |
| Text | Hanken Grotesk 17 px, 1.5 | Neutral beside a face with character |
| Sizes | 100, 64, 26, 22, 17 px on desktop; 44 and 34 px headings on a phone | Large jumps, few steps, as in the references |
| Radius | 4 px | Cut stone has edges |

**Components.** One button (52 px, 4 px radius, dark, or white on pictures). The offer wall: six straight blocks with 8 px joints, prices and buttons on shared lines. (v1 tried slanted joints; the critic read them as mistakes.) Photo sections with one solid block of text.
**Pictures.** Real stonework, wide, daylight, no people. Licences: `public/looks/LICENSES.md`.
**Motion.** Buttons lift 2 px; a marked line fills. The offer blocks slide together as they come into view.

**Never.** Ruins as decoration behind text that is hard to read. Slanted text. Stone textures drawn in code. Rounded cards. Shadows on blocks. A claim about Inca engineering we cannot source. Pictures of people. A second yellow.
