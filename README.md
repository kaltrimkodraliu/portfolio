# Kaltrim Kodraliu — Portfolio

Personal portfolio built with Next.js and published on GitHub Pages as a static export.

## Development

```bash
npm install
npm run dev
```

The development site runs at `http://localhost:3000`.

## Publishing

```bash
git add .
git commit -m "Redesign portfolio"
git push
npm run deploy
```

`git push` updates the `main` branch. `npm run deploy` builds the static site into `out` and publishes it to the `gh-pages` branch. The live site stays at `https://kaltrimkodraliu.github.io/portfolio/`.
