# Danish Raimi: portfolio

Next.js 16, TypeScript, Tailwind CSS and Framer Motion.

```bash
npm install
npm run dev     # http://localhost:3000
```

## Views

| Route   | What it is                                              |
| ------- | ------------------------------------------------------- |
| `/`     | Game view: loading, intro, landing page and sections    |
| `/page` | Page view: the same data, with no intro, scene or music |

## Where things live

```
src/
├── app/                 routes, layout and global styles (theme colours in globals.css)
├── data/                all text and links: edit content here
├── lib/boot.ts          sets the theme and intro state before first paint
├── components/ui/       small reusable parts: Button, CvButton, Icon, ThemeToggle
├── components/layout/   Header, MusicPlayer
├── components/          older sections, moved into features/ as each one is revamped
├── features/classes/    What I do: ClassSelect, ClassInfo, ClassTabs, CatStage, ClassList
│   └── three/           3D stage, material, shapes and one file per cat
└── features/landing/    LoadingScreen, Intro, Hero, FactsCard, BridgeScene,
                         SketchReveal, SectionIndex
```

## Common edits

- **Job title, tagline, facts:** `src/data/profile.ts`
- **CV:** put the PDF in `public/` and set `cvUrl` in `src/data/profile.ts`
- **Colours:** the two token blocks at the top of `src/app/globals.css`

## Branches

`feature/*` → `develop` → `main`. `main` is always the live version.
