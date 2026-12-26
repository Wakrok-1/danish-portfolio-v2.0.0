# Revamp notes

What was decided, so the work can continue from any tool.

## Workflow

- One section at a time: requirements → preview → feedback → build → next section.
- Branches: `feature/*` → pull request → `develop` → `main`. Never commit to `main` directly.
- The only commit author is Wakrok-1. No co-author lines.
- Pull requests are opened, edited and merged by Wakrok-1 on GitHub. Tools only push the branch and hand over the title and description as text.
- Small files with one job each. Text lives in `src/data`, never inside components.

## Style

- A game feeling: start menu (landing), choose a class (What I do), weapon wheel (Projects).
- Shared effect: things start as a **line sketch** and turn to colour with an **azure edge**.
- Dark is the default, light must look just as finished. Colours come from the tokens in `globals.css`.
- All characters are original designs. No existing characters, logos or costumes.
- Must work with reduced motion, with no WebGL, on phones and in page view (`/page`).

## Sections

| Section    | Status                                                             |
| ---------- | ------------------------------------------------------------------ |
| Landing    | Done                                                               |
| What I do  | Done, see below                                                    |
| Projects   | Built, waiting for review. See the progress log                    |
| Experience | Built, waiting for review. See the progress log                    |
| Tech stack | Built, waiting for review. See the progress log                    |
| Contact    | Built, waiting for review. See the progress log                    |

The CV PDF is still missing: put it in `public/` and set `cvUrl` in `src/data/profile.ts`.

## The four cats

Folder: `src/features/classes/three/cats`. One file per cat, `baseCat.ts` is the shared body.

| Class      | File          | Breed                      | Gear and entrance                                                                 | Status |
| ---------- | ------------- | -------------------------- | --------------------------------------------------------------------------------- | ------ |
| Full Stack | `builder.ts`  | Maine Coon, brown tabby    | Work suit made from his stack clicks on part by part: database boots, `< >` vest, server backpack, gloves, wrench, hard hat last               | Done   |
| AI         | `voice.ts`    | Orange Bengal, spotted     | Surfs in on a sound wave, backflip, lands beside his robot friend who cheers       | Done   |
| ML         | `wizard.ts`   | Siamese, cream, blue eyes  | Floats up, the network's balls fly into a glowing magic paw on his staff, it bursts and throws the network out again | Done   |
| Data       | `explorer.ts` | Persian, blue and white    | His map falls on the table and rolls open, a light travels the road and every city grows a chart bar | Done   |

### How to change a cat

- **Units:** feet at y = 0, a cat is about 2.2 tall, +x is right on screen, +z is towards the viewer.
- **Colours:** edit the `Coat` at the top of the cat's file.
- **Add a part:** `kit.add(parent, shape, color, { position, rotation, scale })`. Shapes are in `shapes.ts`.
- **Fur:** use `tuft()`, a few chunky tufts, not many thin hairs.
- **Clothes must fit, not cut through the body.** Every cat has a `cat.skin`: `skin.wrap(from, to, gap, opening)` for
  anything around the body, `skin.at(height, angle, gap)` for a point on the fur. `cat.shoulders`, `cat.elbows` and
  `cat.feet` give the joints. Hats sit between the ears, so move the ears with `earPose`.
- **Body size:** `girth` in `createBaseCat`. 1 is normal, the Maine Coon is 1.38. Clothes follow it by themselves.
- **Gear waits for the paint.** Start any entrance at `PAINTED_AT` (`timing.ts`), never earlier.
- **Animate:** put the parts in a `group()` and move that group in `tick(time, since)`. `since` is the
  seconds since the cat was picked, and `Infinity` while it waits as a sketch.
- **Move a single part directly:** give it `live: true`, otherwise it is merged with its neighbours for speed.
- **Suit-up timing:** in `builder.ts`, the number after the parent in `part(cat.body, 0.55, ...)` is how long after `PAINTED_AT` it starts to land.

### Speed

Open `/?fps#whatido` to see frames per second, draw calls and which graphics card the browser uses.
The stage tries a lower resolution on slow devices and keeps it only if it helps.

- Colours are stored in the shapes, so a whole cat needs only a few materials. Do not add materials by hand, use `kit.add`.
- Waiting cats are pictures (`sketchPictures.ts`), refreshed in turns. Only the front cat is drawn on every frame.
- Test on an Intel graphics card, not only on a gaming one. Many visitors have one.

## Progress log

- **Security** (`feature/security`): `npm audit` went from 21 issues (2 critical) to 0. Next.js 16.1.6 → 16.5.3, the rest are small updates inside the lock file. No major upgrades.
- **Projects** (`feature/project-wheel`): one wheel, one slice per project.
  - Ideas looked at: a flat icon wheel (too close to the old one), 3D pickups (a second 3D scene is too heavy), and a wheel of drawn "weapons" that turn from sketch to colour. The last one was built.
  - Text is in `src/data/projects.ts`. Add a project there and the wheel makes room for it. Drawings are in `src/features/projects/art`, one file each.
  - The mouse aims (needle and name in the middle, the panel dims), a click equips. Arrow keys work too.
  - No 3D and no animation library, only SVG and CSS.
  - Gaps: Iqra'Now needs a link and a screenshot. The HR system has no code link on purpose, its live page shows a company name.
- **Tech stack** (`feature/tech-stack`, starts from `feature/project-wheel`): a keyboard with one key per skill and a cat that taps the keys.
  - Ideas looked at: an RPG skill tree (hard to read on a phone), an inventory bag (too close to the old grid), and the keyboard with the cat. The last one was built.
  - The Expert / Proficient / Learning dots are gone. Every key says where the skill was used instead.
  - Text is in `src/data/skills.ts`. Gaps: JavaScript, Java, C, C++, Node.js, MongoDB, Scikit-learn, Pandas, NumPy and Jupyter have no "used in" line yet. Express, Matplotlib, Seaborn, HuggingFace, VS Code, EDA, Data Cleaning, Feature Engineering and Deep Learning from the old list were left out.
  - Keys react to the mouse, to touch and to the visitor's own keyboard. The cat waits 7 seconds after the visitor did something. With reduced motion it stays still.

- **Experience** (`feature/experience`, starts from `feature/tech-stack`): a side-scroller. Scrolling makes the cat walk from IIUM over the bridge to Jabil, Lingkail and a signpost.
  - Ideas looked at: a quest log (a normal timeline with a game skin), a metro map (no link to the cats or the sketch style), and the side-scroller. The last one was built.
  - Text is in `src/data/experience.ts`, in general words on purpose: no company data. Drawings are in `src/features/experience/places`.
  - `useWalk.ts` writes the scroll position into the CSS variable `--walk`. React only works when a new stop is reached.
  - With reduced motion or without JavaScript, visitors get the plain list from the page view.
  - The sketch to colour effect moved to `src/components/art` and is shared with the project wheel.

- **Contact** (`feature/contact`, starts from `feature/experience`): a phone, like the one in GTA. The visitor picks a mission and it writes the first message, for WhatsApp or email.
  - Ideas looked at: an arcade "Continue?" screen (a countdown puts pressure on people), a cat courier with a contact form (needs a mail server and brings spam), and the phone. The last one was built.
  - Messages and the email address are in `src/data/contact.ts`.
  - The "Download CV" button shows up here by itself once `cvUrl` is set in `src/data/profile.ts`.
  - The peeking cat moved to `src/components/cat` and is shared with the keyboard.

- **Page view, header, skill levels** (`feature/page-view`, starts from `feature/contact`), after the first review:
  - Page view is now a document, not a copy of the game: a menu that stays, short rows, and projects as a list with the details next to it. About three screens in total. "Choose a class" is "What I do" there.
  - The header button says what you get ("Quick read" / "Play it"), and a note points at it once per visit. Light and dark is a lamp with a cord.
  - Expert, Proficient and Learning are back on the keyboard. Each level can light up its keys. Levels marked CHECK in `src/data/skills.ts` need a look from Danish.
  - Study notes (where each skill was used) are not in this repo any more. Danish has them in a private doc. Do not add them back.
  - The public CV is a copy without the References part, because it has the private contact of someone else.

- **Project stories** (`feature/project-stories`, starts from `feature/page-view`): under the wheel, scrolling follows a line over a map, from the pain to the result of the equipped project.
  - Text and demos are in `src/data/projectStories.ts`, one list of steps per project. Demo kinds: talk, picture, compare, frames, bars, flow, fixes, ticks. A new kind gets a component in `src/features/projects/story/demos.tsx`.
  - `useWalk` moved to `src/components/walk` and is shared with Experience.
  - Gap: the hard part of Iqra'Now (training the model, how well it works).

- **Experience, second version** (`feature/experience-story`, starts from `feature/project-stories`): cartoon Danish walks his tuxedo cat through the story.
  - Opening: only shadows in front of a low sun, and his clothes change like the years. It is position 0 of the walk, so the first stop is position 1.
  - `src/features/experience/duo`: `Danish.tsx` (one body, one drawing per outfit), `Tuxedo.tsx` (walking cat and shoulder cat), `Duo.tsx` (which outfit and which act at every stop), `duo.css` (all movement).
  - Acts: calm walk (IIUM, next), the cat pulls him along (Jabil), a jump in the IIUM robe with the cat on his shoulder (Lingkail).
  - Clothes are in `outfits.tsx`: loreng with three cadet lines (IIUM), No. 1 dress of a Second Lieutenant (Jabil), IIUM robe with KICT hood (Lingkail), suit (next). Uniforms follow his own photos.
  - New clothes: add a name to `Outfit`, colours to `cloth`, a drawing to `torsos`, then use it in `scenes` in `Duo.tsx`.
  - Places follow real photos: the Sultan Haji Ahmad Shah Mosque in Gombak and Jabil Plant 1. The sign says P1, no company logo.

- **Lighter** (`feature/lighter`, starts from `main`): the same look with less work for the browser.
  - `framer-motion`, `react-fast-marquee` and `lucide-react` are gone. The skills bar and the leaves are only CSS now, the cursor cat is CSS plus a small spring (`src/components/cursorCat`).
  - Things that move forever get `content-visibility: auto`, so they stop while they are off screen. Do the same for new ones.
  - 120 and 144 Hz screens draw every second 3D picture (`FASTEST` in `stage.ts`). While someone turns a cat it runs at full speed.
  - The intro frame moves with `transform`. Moving it with left and top counted as a page that jumps.
  - Measured on a local build: game view 530 KB to 492 KB, quick read 337 KB to 302 KB, layout shift 0.16 to 0.004, processor work at the tech stack 29% to 11%.

### Next

1. The Reflec health check is done, on `feature/health-check` in that repo (see its `docs/health-check.md`).
