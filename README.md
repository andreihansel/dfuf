# 🕵️ DFUF - Dork Faster u Fools!

A powerful multi-engine OSINT platform for generating search queries across Google, Shodan, GitHub, Censys, VirusTotal, and Wayback Machine.

**Curated by [tameSec](https://github.com/andreihansel)**

## ✨ Features

### Multi-Engine Support
- **Google** - Advanced search operators and dorks
- **Shodan** - Internet-connected device searches
- **GitHub** - Code and repository searches
- **Censys** - Certificate and host searches
- **VirusTotal** - Threat intelligence queries
- **Wayback Machine** - Historical website data

### Attack Surface Presets
29 curated presets across 6 categories with 1000+ queries:
- 🔍 **Reconnaissance** - Directory listings, sensitive files, config exposure
- 🖥️ **Infrastructure** - Server tech, cloud assets, web technologies
- 🔑 **Credentials** - Login portals, exposed credentials, API keys
- 👥 **Social/OSINT** - Employee enumeration, social profiles, document metadata
- ⚠️ **Vulnerability** - CVE searches, vulnerable technologies, exposed panels
- 💻 **Code Intelligence** - GitHub secrets, repository analysis, code patterns

### User Experience
- 🌙 **Dark/Light Mode** - Easy on the eyes
- ⭐ **Favorites** - Save frequently used presets
- 📜 **Query History** - Restore previous searches
- ⌨️ **Keyboard Shortcuts** - Ctrl+Enter (Generate), Ctrl+Shift+K (Copy), Ctrl+H (History)
- 💾 **Session Persistence** - Auto-saves your work
- 📊 **Export** - JSON and CSV export options
- 🔍 **Search & Filter** - Find queries quickly
- 🚀 **Rate-Limited Bulk Open** - Open multiple tabs safely

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/andreihansel/dfuf.git
cd dfuf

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

## 📖 Usage

1. **Select a Preset** - Choose from 29 attack surface presets or use custom queries
2. **Enter Target** - Domain, company name, username, IP, etc.
3. **Select Engines** - Choose which search engines to use
4. **Generate** - Click Generate or press `Ctrl+Enter`
5. **Use Results** - Copy, open in tabs, or export queries

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Enter` | Generate queries |
| `Ctrl+Shift+K` | Copy selected |
| `Ctrl+Shift+X` | Clear all fields |
| `Ctrl+H` | Toggle history |
| `Escape` | Close/Clear |

## 🏗️ Project Structure

```
dfuf/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main application
│   └── favicon.ico          # App icon
├── components/
│   ├── PresetSelector.tsx   # Attack surface preset picker
│   ├── EngineFilter.tsx     # Search engine selector
│   ├── OSINTFields.tsx      # OSINT input fields
│   └── ...                  # Other UI components
├── data/
│   ├── attackSurfacePresets.ts  # 29 curated presets
│   ├── searchEngines.ts         # Engine configurations
│   └── *Templates.ts            # Query templates
├── utils/
│   └── resolveTemplate.ts   # Template resolution
└── package.json
```

## ⚠️ Disclaimer

**DFUF is intended for educational, research, OSINT, and authorized security testing only.**

- Only use these queries on systems you have explicit permission to test
- Unauthorized access to computer systems is illegal
- The developers are not responsible for misuse of this tool
- Always follow responsible disclosure practices

## 📄 License

MIT

## 🙏 Credits

Built with [Next.js](https://nextjs.org/) and TypeScript.

---

<p align="center">
  <strong>DFUF</strong> — Dork Faster u Fools! 🕵️
</p>
