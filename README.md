# PDFForge

A free, open-source document workbench for everyday PDF tasks. Files stay in the browser; no uploads, accounts or backend are required.

**[Open PDFForge](https://ashokkumar562002-coder.github.io/pdf-forge/)**

![PDFForge page organization workspace](docs/workspace.png)

## Tools

| Tool | What it does |
| --- | --- |
| Merge PDF | Combine files in a custom order |
| Split PDF | Export separate pages, or a selected range |
| Reorder pages | Arrange visual thumbnails using drag and drop or arrows |
| Extract pages | Select or enter ranges to keep |
| Delete pages | Remove selected pages |
| Rotate PDF | Rotate a document or selected pages |
| Images to PDF | Build a PDF from JPG and PNG files |
| PDF to JPG | Export individual pages as JPG images |
| Compress PDF | Lossless rewrite or selectable raster compression; never returns a larger file |
| Watermark PDF | Apply text, angle and opacity to all pages |
| Page numbers | Configure starting number, position and size |

Multiple outputs can be downloaded individually or as a ZIP. ZIP archives use store mode because image/PDF data is already compressed.

## Development

Requires Node.js 22 or later and Python 3 for the included local server.

```sh
npm ci
npm test
npm run build
npm run serve
```

Open `http://localhost:4173`. The build creates static pages, local PDF-processing libraries, robots.txt, sitemap.xml and metadata for each tool in `dist/`. GitHub Actions validates and publishes the built site on every push to `main`.

```sh
npx playwright install chromium
# With the local server running:
npm run test:browser
npm run design:lint
npm run design:check
```

## Architecture

- Vanilla JavaScript ES modules and CSS; no framework or server-side application code.
- PDF-Lib performs document editing and writing. PDF.js renders pages and thumbnails.
- Libraries are served locally with the app. No files or analytics are sent to third parties.
- Pure functions are covered by Node tests; Chromium smoke tests exercise every tool and verify downloaded PDF page counts, image headers, ZIP signatures, and responsive navigation.
- `DESIGN.md` defines the visual system; `AGENTS.md` preserves the design and privacy rules.

## Limitations

Password-protected/encrypted documents are intentionally unsupported. Each file is limited to 100 MB; large or unusually complex documents may exceed browser memory. Raster compression trades text selection, forms, links and vector detail for smaller output. Lossless structural optimization may not reduce an already-optimized file. PDF page-copy operations may not retain document-level bookmarks, signatures, attachments, accessibility structure, or interactive forms. PDF watermark and numbering work on normal document pages; inspect rotated or unusually sized pages before distributing the result. This is not an archival/signature-preservation tool.

## Contributing

Report reproducible issues on GitHub. Include the expected behavior, browser version and a non-sensitive sample PDF if appropriate. Do not upload confidential documents. See [AGENTS.md](AGENTS.md) and [DESIGN.md](DESIGN.md) before contributing UI changes.

## License

MIT for PDFForge source. PDF-Lib (MIT) and PDF.js (Apache-2.0) retain their own licenses; the build includes their license files.
