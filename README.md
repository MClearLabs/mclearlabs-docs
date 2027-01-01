# MClearLabs — Documentation & Legal Hub

Official public documentation, Privacy Policy, EULA, and Support portal for **MClearLabs** Atlassian Forge applications (*Runs on Atlassian*).

🌐 **Live Site:** https://mclearlabs.com/

## Published & Upcoming Apps

- **Icon Studio for Confluence** — 6,200+ crisp vector icons, 156 tech brands, and client-side Custom SVG / Image-to-SVG converter (`scopes: []`, 100% Forge).
  - [Documentation](https://mclearlabs.com/icon-studio/docs.html)
- **Image Editor & Markup for Confluence** — Non-destructive screenshot editor & markup studio with arrows, freehand draw, numbered steps, editable text, crop, and opaque redaction (100% Forge).
  - [Documentation](https://mclearlabs.com/image-editor/docs.html)

## Legal & Support

- [Privacy Policy](https://mclearlabs.com/privacy.html)
- [End User License Agreement (EULA)](https://mclearlabs.com/eula.html)
- [Support](https://mclearlabs.com/support.html)

## Editing the site

Plain HTML, served by GitHub Pages. The header, menus and footer are shared: edit them in `tools/layout.mjs`, then run `node tools/layout.mjs` to update every page.

To add a platform (for example Android): create its folder and `index.html`, then add it to `MENU`, `SECTIONS` and `FOOTER` in that file and to `sitemap.xml`.
