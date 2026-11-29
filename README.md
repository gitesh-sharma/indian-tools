# Indian Tools

**Useful Tools. Less Effort.**

Indian Tools is an independent collection of free, easy-to-use online utilities for everyday digital tasks. The project is designed to work without user registration and to process files locally in the browser wherever practical.

**Live website:** https://indiantools.pages.dev  
**Repository:** https://github.com/gitesh-sharma/indian-tools

> **Project status:** Active development. The directory contains both released tools and tools planned for future releases. Only tools marked as available on the website should be considered released. This README does not claim that the full reference-site catalogue has been completed.

## Goals

- Free access without a mandatory account.
- Responsive experience for desktop and mobile.
- Simple search and category-based tool discovery.
- Browser-side processing for supported file tools.
- Individual, shareable tool pages.
- Clear distinction between available and upcoming tools.

## Available tools

The current implementation includes these tools:

### Calculators and everyday utilities
- **Age Calculator** — calculate age in years, months and days between two dates.
- **Percentage Calculator** — calculate a value as a percentage of a total.
- **Date Difference Calculator** — calculate the number of days between two dates.
- **Unit Converter** — convert selected length, mass and temperature units.
- **Password Generator** — generate a random password in the browser.
- **Word Counter** — count words, characters and sentences, with an estimated reading time.

### Image and PDF
- **Image to PDF** — create a PDF from selected JPG and PNG images.
- **Image Compressor** — compress an image in the browser and download a JPEG copy.
- **PDF Merge** — combine multiple PDF documents.
- **PDF Split** — extract selected pages or page ranges.
- **PDF Rotate** — rotate pages in a PDF.
- **PDF Page Number Adder** — add page numbers to PDF pages.
- **PDF Watermark** — add a text watermark to PDF pages.

### QR
- **QR Code Generator** — generate a QR code from text or a URL and download it as a PNG.

Tool availability can change as features are tested and released. Check the live directory for the current public status.

## Categories and roadmap

The catalogue is being expanded in batches, with the aim of covering the broad range of everyday utilities found in large online tool directories. Planned areas include:

- PDF and document utilities
- Image and photo utilities
- Calculators and finance
- Text, writing and SEO
- Developer utilities
- QR tools
- Date and time
- Education
- Business and office
- Design and print layouts
- Games and fun utilities
- CSC and shop utilities

Examples of future work include PDF compression and conversion, image format conversion, photo/signature resizing, passport-photo sheets, ID-card and print layouts, invoice tools, GST calculators, education calculators, JSON utilities and additional QR tools. These are roadmap items, not promises that they are already available.

## Technology

The current site is a lightweight static website built with:

- HTML for page structure
- CSS for responsive styling
- Vanilla JavaScript for directory behaviour and tool interactions
- Cloudflare Pages for hosting and deployment
- GitHub for source control

Browser libraries currently used by selected tools are loaded from public CDNs, including:

- [jsPDF](https://github.com/parallax/jsPDF) for creating PDFs from images
- [pdf-lib](https://github.com/Hopding/pdf-lib) for PDF page operations
- [QRCode.js](https://github.com/davidshimjs/qrcodejs) for QR generation

Third-party libraries are subject to their respective licences and availability. A network connection may be required to load CDN-hosted libraries.

## Repository structure

```text
.
├── index.html              # Homepage and searchable tool directory
├── tool.html               # Shared tool-page template
├── about/
│   └── index.html
├── privacy/
│   └── index.html
├── contact/
│   └── index.html
├── assets/
│   ├── app.js              # Tool catalogue, search, categories and filters
│   ├── tool.js             # Tool-page behaviour and tool implementations
│   └── site.css            # Shared responsive styles
├── _redirects              # Clean /tools/<slug>/ routes
├── robots.txt
├── sitemap.xml
└── 404.html
```

## Run locally

This is a static site and does not currently require a build step.

1. Clone the repository.
2. Open the repository folder in your editor.
3. Start a local static web server from the repository root.
4. Open the local server URL in your browser.

For example, with Python installed:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

Some tool libraries are loaded from CDNs, so an internet connection is needed for those tools. Opening the HTML files directly with a `file://` URL is not recommended; use a local server so clean routes and assets behave correctly.

## Deploy on Cloudflare Pages

The production site is hosted on Cloudflare Pages and connected to this GitHub repository.

For the current static setup:

- Framework preset: **None**
- Build command: **Leave empty**
- Build output directory: **/** (repository root)
- Production branch: use the repository's configured production branch (currently expected to be `main`)

Every push to the configured production branch can trigger a Pages deployment. Check the Cloudflare Pages deployment screen for the actual deployment status before treating a change as live.

The `_redirects` file maps clean tool URLs such as:

```text
/tools/age-calculator/
/tools/image-to-pdf/
/tools/pdf-merge/
```

to the shared `tool.html` template.

## Privacy and file handling

- Tools that are implemented for browser-side processing are intended to process selected files locally in the browser.
- Files should not be uploaded to a server unless a specific tool clearly discloses that behaviour.
- Avoid using online tools with confidential or sensitive documents unless you understand the processing and third-party dependencies involved.
- External fonts and CDN libraries may make requests to their providers.
- The privacy page on the website provides the project's current general privacy explanation.

## Development and quality checklist

Before a tool is marked as released, it should be checked for:

- Correct output with ordinary and edge-case inputs.
- Clear validation and helpful error messages.
- Working download or export behaviour, where applicable.
- Mobile layout and touch usability.
- Keyboard accessibility and readable labels.
- Local processing and privacy claims that match the actual implementation.
- Correct title, description, canonical URL and internal links.

Do not list a tool as available merely because its card or page exists. A tool should be marked as released only after its core workflow has been implemented and tested.

## Contributing

Suggestions, bug reports and feature requests are welcome. Please open an issue in the [GitHub issue tracker](https://github.com/gitesh-sharma/indian-tools/issues) and include:

- The tool or page concerned.
- Steps to reproduce the issue.
- Expected behaviour and actual behaviour.
- Browser and device details, if relevant.

## Disclaimer

Indian Tools is an independent utility project. It is not affiliated with, endorsed by, or a copy of other tool-directory websites. Similar categories or workflows may be implemented independently, but third-party branding, proprietary source code and protected content are not reproduced.

---

**Indian Tools** · Useful Tools. Less Effort.
