# Covai Airconditioners — Corporate Web Architecture

Technical foundation and frontend architecture for **Covai Airconditioners** — professional commercial, industrial, and residential air conditioning sales, installation, maintenance, and turnkey HVAC solutions.

---

## 1. Technology Stack

- **Core Framework**: React 19 (`react` ^19.0.0, `react-dom` ^19.0.0)
- **Bundler & Tooling**: Vite 6 (`vite` ^6.2.0, `@vitejs/plugin-react` ^4.3.4)
- **Language**: TypeScript 5.7+ (`typescript` ^5.7.3) with Strict Mode enabled
- **CSS Framework**: Tailwind CSS 4 (`tailwindcss` ^4.0.9, `@tailwindcss/vite` ^4.0.9)
- **Routing**: React Router 7 (`react-router-dom` ^7.2.0) with `createBrowserRouter`
- **Animations**: Motion for React (`motion` ^12.4.7)
- **Carousels & Sliders**: Swiper.js (`swiper` ^14.5.0)
- **Iconography**: Lucide React (`lucide-react` ^1.16.0)
- **Code Quality**: ESLint 9 (`eslint` ^9.21.0), Prettier (`prettier` ^3.5.2), TypeScript ESLint

---

## 2. Directory Structure

```text
covai/
├── public/
│   ├── .htaccess            # Hostinger / Apache rewrite fallback for SPA routing
│   ├── favicon.svg          # Corporate SVG brand mark
│   └── robots.txt           # Search crawler directives
├── src/
│   ├── assets/              # Static media, icons, and image formats (WebP, AVIF, SVG)
│   ├── components/
│   │   ├── common/          # Reusable design primitives (Button, Card, Container, SectionHeader)
│   │   └── ui/              # Interactive components (HeroSlider with Swiper & Motion, Badge)
│   ├── constants/           # Navigation items, footer links, and site configuration
│   ├── data/                # Static business content (company, services, products, projects)
│   ├── hooks/               # Custom React hooks (useScrollHeader, useMediaQuery)
│   ├── layouts/             # Top-level shell (MainLayout, Header, Footer)
│   ├── pages/               # Route components (Home, About, Products, Services, Projects, Contact, 404)
│   ├── routes/              # Centralized route definitions
│   ├── sections/            # Page-specific composite sections (HeroSection, ServicesOverview, etc.)
│   ├── services/            # Static inquiry and lead management services
│   ├── styles/              # Tailwind CSS 4 setup, design tokens, and Swiper styles
│   ├── types/               # TypeScript interfaces and domain models
│   ├── utils/               # Classname merging utilities (cn = clsx + tailwind-merge)
│   ├── App.tsx              # Application root provider
│   └── main.tsx             # DOM entry point
├── .env.example             # Environment template
├── .gitignore               # Git exclusions
├── .prettierrc              # Prettier code formatting rules
├── .prettierignore          # Prettier file exclusions
├── eslint.config.js         # ESLint 9 flat configuration
├── index.html               # HTML5 entry with Google Font preconnects
├── package.json             # Project scripts and dependency declarations
├── tsconfig.json            # Root TS workspace references
├── tsconfig.app.json        # Strict browser TypeScript configuration with @/* path aliases
├── tsconfig.node.json       # Node configuration for vite.config.ts
└── vite.config.ts           # Vite bundler, Tailwind 4 plugin, and chunk optimization
```

---

## 3. Approved Design System Tokens

The application design tokens adhere to the approved corporate industrial palette:

| Token Name | Hex Code | Tailwind Utility Class | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Background** | `#FFFFFF` | `bg-primary-bg` | Main page backgrounds |
| **Primary Text** | `#111827` | `text-primary-text` | Primary body typography & dark footer |
| **Industrial Red** | `#D71920` | `bg-industrial-red` / `text-industrial-red` | Brand accent, primary CTAs, active states |
| **Secondary Background** | `#F1F4F7` | `bg-secondary-bg` | Card backgrounds, alternate section fills |
| **Steel Grey** | `#667085` | `text-steel-grey` | Secondary body text & technical specs |
| **Accent Yellow** | `#F2C94C` | `text-accent-yellow` / `bg-accent-yellow` | Badges, highlight alerts, ratings |

---

## 4. Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server on `http://localhost:5173` |
| `npm run build` | Compiles TypeScript and builds production bundles into `dist/` |
| `npm run preview` | Locally serves the production `dist/` build on `http://localhost:4173` |
| `npm run lint` | Runs ESLint 9 across all `.ts` and `.tsx` source files |
| `npm run format` | Auto-formats source code with Prettier |
| `npm run format:check` | Verifies code formatting compliance |

---

## 5. Deployment to Hostinger Static Web Hosting

1. Run `npm run build` to generate the production bundle in the `dist` folder.
2. Upload the entire contents of `dist/` to your Hostinger `public_html/` root directory (via FTP, File Manager, or Git deployment).
3. The included `.htaccess` file ensures:
   - Client-side routes (`/about`, `/products`, `/services`, `/projects`, `/contact`) resolve to `index.html` without 404 errors.
   - Long-term caching headers are set for images (WebP, AVIF, SVG), styles, and JavaScript bundles.
