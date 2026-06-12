# Wyatt Harris — Personal Portfolio

Apple-inspired dark portfolio built with Next.js (App Router), Tailwind CSS, Framer Motion, and TypeScript. Deployed on Vercel.

## Updating content

**All site content lives in [`lib/data.ts`](lib/data.ts).** Edit text, links, tags, timeline entries, projects, etc. there — no component changes needed.

## Adding photos

Drop image files into `public/photos/` with these exact filenames and they replace the placeholders automatically (no code changes):

| File | Where it appears |
| --- | --- |
| `profile.jpg` | About section headshot |
| `aegis.jpg` | AEGIS featured project screenshot |
| `soccer.jpg` | Gallery — soccer |
| `campus.jpg` | Gallery — campus / Gainesville |
| `fraternity.jpg` | Gallery — ETPi Psi |
| `hackathon.jpg` | Gallery — SwampHacks XI team |
| `outdoors.jpg` | Gallery — outdoors |
| `workspace.jpg` | Gallery — workspace |

To change filenames or add/remove gallery slots, edit `aboutPhoto` / `gallery` in `lib/data.ts`.

## PDFs

- `public/resume.pdf` — wired to the Resume buttons in the nav and contact section
- `public/research-poster.pdf` / `public/research-paper.pdf` — wired to the Research section links

## Development

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```
