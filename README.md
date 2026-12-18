<div align="center">
  <div>
    <img src="./src/assets/sbh-logo-azure.png" alt="SBH Afrique" width="64" style="vertical-align: middle;" />
    <strong style="font-size: 1.15rem; vertical-align: middle;">Shittu Business Hub</strong>
  </div>

# SBH Afrique

**Real-economy growth, powered by ethical digital finance.**

A polished Vite + React landing page for Shittu Business Hub Ltd and the CH₂ Islamic fintech platform.

</div>

## About the Project

SBH Afrique brings together three productive operating arms—Shittu Herbs & Spices, Shittu Homes & Properties, and The Grain & Gold Hub—under a unified corporate identity.

The website introduces the SBH ecosystem, CH₂ digital finance capabilities, escrow protection, and the platform's early-access program.

## Key Sections

- **Dark Navy Hero** — Presents the SBH Afrique vision and CH₂ platform preview.
- **Corporate Ecosystem** — Highlights the group's three real-economy operating businesses.
- **CH2 Platform** — Covers payments, utility and bill payments, investment access, and ethical financing.
- **Escrow Flow** — Explains the protected buyer and merchant transaction process.
- **Early Access** — Provides a waitlist form for prospective customers and partners.

## Built With

- React
- Vite
- JavaScript
- Vanilla CSS
- Strict BEM naming
- Lucide icons
- Intersection Observer for editorial scroll reveals

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local address displayed by Vite.

### Production Build

```bash
npm run build
```

The optimized output is generated in `dist/`.

### Preview the Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── Ecosystem/
│   ├── EscrowFlow/
│   ├── Footer/
│   ├── Hero/
│   ├── Navbar/
│   └── PlatformCH2/
├── data/
├── hooks/
├── styles/
├── App.jsx
└── main.jsx
```

## Branding

The Azure SBH logo is stored at:

```text
src/assets/sbh-logo-azure.png
```

Additional brand artwork is available in `src/assets/`, including the dark and light logo variants.

## Development Notes

- Component styles are kept in their own `Component.css` files.
- CSS class names follow strict BEM conventions.
- Shared design tokens are centralized in `src/styles/variables.css`.
- Scroll reveal behavior is managed by `src/hooks/useScrollReveal.js`.

## License

Copyright © Shittu Business Hub Ltd (SBH Afrique). All rights reserved.
