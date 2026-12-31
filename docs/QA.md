# Initial release verification

- Node unit tests: 6 passed.
- Production dependency audit: 0 known vulnerabilities after upgrading PDF.js to 6.5.438 and adapting loading-task cleanup.
- Browser smoke tests: all 11 tools passed using generated non-sensitive PDF/image fixtures. The tests inspect real downloads, validate output page counts and selected page order, check rotation metadata and compression size, validate JPG/ZIP signatures, verify previews, and exercise individual and grouped downloads.
- Responsive checks: 360, 390, 768, 1024 and 1440 pixel viewport widths; all 11 tool pages also checked after processing at 390px. No horizontal overflow or uncaught browser errors observed.
- Google DESIGN.md CLI v0.5.0: 0 errors / 0 warnings.
- Design Slop Cop: homepage plus every individual tool route checked; all scored 0/100 with 0 of 14 patterns flagged. This is a heuristic result, not proof of usability or aesthetic quality. Desktop, mobile, and populated reorder views were visually inspected independently.
- Compression intentionally retains the original if optimized output would be larger. Raster compression has the tradeoffs described on the tool page and in README.
- Testing used Chrome for Testing 151.0.7922.34. The standard Playwright CDN was blocked in the development environment; the same official browser was downloaded from Google's Chrome for Testing storage.

Limitations: real-world complex documents and all browsers are not exhaustively covered. Encrypted PDFs, preservation of signatures, and large/complex files have the limitations documented in README.
