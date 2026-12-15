# Givi's developer portfolio

A React and Vite portfolio of my frontend and Python projects, an original Godot game, and three merged open-source contributions. It includes case studies for Mira Flowers, Pandora: The Forbidden Gift, Invoice & Quote Studio, Category Dashboard, and [Milo](https://givi588.github.io/givi-portfolio/#case-study-milo), a personal Flutter/Android AAC project for Georgian-language assistive communication. The Milo case study covers the visual board, on-device vocabulary, speech dependencies, and device-test scope; the app source and APK are not published here.

[Live portfolio](https://givi588.github.io/givi-portfolio/)

## Run locally

Use Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

## Tests and build

```sh
npm test
npm run build
npm run preview
```

The test script checks project data and renders the React page with Vite. The production build goes to `dist/`. The preview URL includes the GitHub Pages base path, `/givi-portfolio/`.

## Update the portfolio

- Edit project links, case studies, and services in `src/siteData.js`.
- Put optimized screenshots from real builds in `public/projects/`. The images come from the actual Mira Flowers storefront, Pandora gameplay, Invoice & Quote Studio, and Category Dashboard 2.1. The invoice preview uses the app's sample document.
- Update metadata in `index.html`.

The contact section links to [LinkedIn](https://www.linkedin.com/in/givi-pruidze-43929944a/) for professional inquiries, the GitHub profile, and the public GitHub inquiry template. The portfolio has no contact backend.

## GitHub Pages

Set the Pages source to GitHub Actions. The workflow in `.github/workflows/deploy.yml` tests and builds pull requests. Pushes to `main` can publish the build to GitHub Pages.
