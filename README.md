# DFUF - Dork Faster u Fool

A Google Dork generator built with Next.js and TypeScript.

## Features

- Generate Google dork queries from templates
- Two modes: **Domain** (for sites like `example.com`) and **Keyword** (for search phrases)
- Multiple categories: Login/Admin, Files & Documents, Indexes, Code, Errors, Sensitive Info
- Copy individual or bulk queries to clipboard
- Open searches in new browser tabs
- Select and manage multiple dorks at once

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Usage

1. Enter a domain (e.g., `example.com`) or keyword (e.g., `invoice payment`)
2. Select the appropriate mode (Domain or Keyword)
3. Optionally filter by categories
4. Click "Generate dorks"
5. Use Copy/Search buttons on individual dorks, or select multiple and use bulk actions

## Project Structure

```
dfuf-app/
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main page component
├── components/
│   ├── DorkCategorySection.tsx  # Category block with bulk actions
│   ├── DorkRow.tsx              # Individual dork row
│   └── ModeToggle.tsx           # Domain/Keyword mode selector
├── data/
│   └── dorkTemplates.ts  # Dork templates and categories
├── package.json
├── tsconfig.json
└── next.config.js
```

## ⚠️ Disclaimer

**DFUF is intended for educational, research, OSINT, and authorized security testing only.**

Only use these queries on systems you have explicit permission to test. Unauthorized access to computer systems is illegal. The developers are not responsible for misuse of this tool.

## License

MIT
