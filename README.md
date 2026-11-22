# 🌐 Borhan Uddin — Modern Developer Portfolio

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

**A high-performance, modern, and fully accessible developer portfolio website with bilingual localization (English & Bengali), customizable theme preferences, and an integrated CV generator.**

[Live Demo](https://www.wapborhan.com) • [View CV](https://www.wapborhan.com/cv) • [Report Issue](https://github.com/wapborhan/wapborhan-portfolio/issues)

</div>

---

## 📖 Overview

This repository hosts the source code for the personal portfolio and digital resume of **Borhan Uddin** (বোরহান উদ্দিন), a Front-End & Full-Stack Developer specializing in **React.js, Next.js, and modern TypeScript architecture**.

Built from the ground up using **Next.js 16 (App Router)** and **Tailwind CSS v4**, the site features bespoke interactive UI components, dynamic language switching, full theme customization (light, dark, system, and custom color accents), and an integrated WhatsApp instant chat modal.

---

## ✨ Key Features

### 🌍 1. Full Bilingual Localization (English & Bengali)

- **Typed Translation Schema**: Strictly typed locale files (`src/data/locales/en.ts` and `src/data/locales/bn.ts`) ensuring 100% schema parity.
- **Cultural Typography Rules**:
  - Headings in Bengali automatically use **Hind Siliguri**.
  - Body text in Bengali seamlessly uses **SolaimanLipi**.
  - Numeric figures and code spans preserve monospace/system styling without unwanted glyph conversion.
- **Persistent Language Preference**: Automatically saves the user's choice in `localStorage` and updates document `lang` attributes.

### 🎨 2. Advanced Theme & Color Preference Engine

- **Triple Theme Mode**: Instant switching between **Light**, **Dark**, and **System** mode (listens to OS changes in real time via `window.matchMedia`).
- **Dynamic Color Accents**: Multi-palette color switcher (Cyan, Emerald, Violet, Amber, Rose) dynamically injecting CSS variable tokens (`--primary`, `--primary-hover`).
- **Tactile Popover Menus**: Designed with Framer Motion spring physics, backdrop blur, and accessible keyboard navigation.

### 💼 3. Redesigned Project Showcase

- **Equal Height & Width Cards**: Grid items use flex alignment and clamped typography guarantees (`min-h` baselines) for a uniform layout across all devices.
- **Active Color Preference Titles**: Project titles always reflect the user's chosen color accent (`text-primary`).
- **Dual Source Code Links**: Direct access to both **Frontend** and **Backend** GitHub repositories alongside live preview buttons.

### 📄 4. Interactive CV & Print-Ready Resume (`/cv`)

- Dedicated `/cv` route displaying structured technical proficiencies, work history at **Crafely**, featured projects, development workflows, and value propositions.
- Synchronized with the global **Language Switcher** (read in English or Bengali).
- Built-in **"Print / Save PDF"** utility with custom `@media print` stylesheets that strip interactive controls, normalize colors, and format the layout for standard A4/Letter paper export.

### 💬 5. Floating Actions & WhatsApp Quick Chat

- **Smart Back to Top Button**: Automatically hides on the home hero section to avoid ghost triggers, smoothly appearing upon scrolling down.
- **Interactive WhatsApp Modal**: Popover chat dialog featuring online presence pulse indicators, pre-configured question prompts, and a custom message dispatch.

---

## 🛠️ Tech Stack & Architecture

| Layer             | Technology                                         | Description                                                                             |
| :---------------- | :------------------------------------------------- | :-------------------------------------------------------------------------------------- |
| **Framework**     | [Next.js 16](https://nextjs.org/)                  | App Router, Server-Side Rendering (SSR), Static Generation                              |
| **Language**      | [TypeScript 5](https://www.typescriptlang.org/)    | Strict static typing across components, locales, and data                               |
| **Styling**       | [Tailwind CSS v4](https://tailwindcss.com/)        | Modern utility-first CSS engine with PostCSS integration                                |
| **Motion**        | [Framer Motion 12](https://www.framer.com/motion/) | Spring physics, scroll viewport reveals, AnimatePresence                                |
| **Icons**         | [Lucide React](https://lucide.dev/)                | Consistent, lightweight open-source system UI icons                                     |
| **Brand Vectors** | Custom SVG Components                              | Pixel-perfect brand logos (GitHub, LinkedIn, WhatsApp, React, etc.) in `BrandIcons.tsx` |
| **Typography**    | Google Fonts & CDNs                                | Rajdhani, Geist Mono, Hind Siliguri, SolaimanLipi                                       |
| **Analytics**     | [@vercel/analytics](https://vercel.com/analytics)  | Real-time performance and audience analytics                                            |

---

## 📁 Project Structure

```bash
wapborhan-portfolio/
├── public/                 # Static assets (images, icons, logos)
├── src/
│   ├── app/                # Next.js App Router routes & layouts
│   │   ├── cv/             # Dedicated CV / Resume page
│   │   ├── global.css      # Core styles, theme variables & font bindings
│   │   ├── layout.tsx      # Root layout, fonts, contexts, and metadata
│   │   └── page.tsx        # Portfolio landing page
│   ├── components/         # Reusable UI & section components
│   │   ├── block/          # Layout framing blocks (SectionHeader, BlockSection)
│   │   ├── icons/          # BrandIcons.tsx (lightweight custom SVG brand logos)
│   │   ├── sections/       # Hero (Info), About, WhatIDo, Skills, WhyChooseMe, Projects, Footer
│   │   ├── ColorPreferenceSwitcher.tsx  # Dynamic accent palette selector
│   │   ├── FloatingActions.tsx          # Back to top & WhatsApp launcher
│   │   ├── LanguageSwitcher.tsx         # Modern circular language dropdown
│   │   ├── ProjectCard.tsx              # Equal-height modern project cards
│   │   ├── ThemeSwitcher.tsx            # Light / Dark / System mode popover
│   │   └── WhatsAppChatModal.tsx        # Interactive chat modal
│   ├── context/            # React Context providers
│   │   ├── LanguageContext.tsx          # Language state, translations, and persistence
│   │   └── ThemeContext.tsx             # Theme mode & active color preference provider
│   ├── data/               # Content, projects & translation schemas
│   │   ├── locales/
│   │   │   ├── en.ts       # English translation dictionary & TranslationSchema
│   │   │   └── bn.ts       # Bengali translation dictionary
│   │   ├── project.json    # Project data (titles, descriptions, repo links, tags)
│   │   └── translations.ts # Unified barrel export for locales
│   ├── lib/                # Utility helpers, metadata & font definitions
│   │   ├── fonts.ts        # Next.js font loaders (Rajdhani, Geist)
│   │   └── metadata.ts     # Site metadata & viewport configuration
│   └── types/              # TypeScript type definitions
│       └── project.ts      # ProjectType interface definition
├── next.config.ts          # Next.js configuration (remote image patterns)
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
└── README.md               # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:

- **Node.js** (v18.17.0 or later recommended)
- **npm**, **yarn**, or **pnpm**

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/wapborhan/wapborhan-portfolio.git
   cd wapborhan-portfolio
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Start the local development server:**

   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the portfolio.

---

## 📜 Available Scripts

| Command         | Description                                                       |
| :-------------- | :---------------------------------------------------------------- |
| `npm run dev`   | Starts the Next.js development server with hot-module replacement |
| `npm run build` | Compiles an optimized static production build                     |
| `npm run start` | Starts the production server using the compiled build             |
| `npm run lint`  | Runs ESLint to check for code quality and syntax issues           |

---

## ⚡ Performance & Optimization Highlights

- **Zero Unused Heavy Icon Bundles**: Replaced legacy multi-megabyte `react-icons` packages with tree-shakable **`lucide-react`** and custom SVGs in **`BrandIcons.tsx`**.
- **Modern Viewport API**: Conforms to Next.js 16 requirements by utilizing dedicated `export const viewport` configurations instead of deprecated metadata attributes.
- **Fast Local Development**: `.next` build caches are optimized to run smoothly across SSDs without disk latency or antivirus scan bottlenecks.

---

## 📬 Connect with Me

- **Website**: [wapborhan.com](https://www.wapborhan.com)
- **Email**: [borhaninfos@gmail.com](mailto:borhaninfos@gmail.com)
- **WhatsApp**: [+880 1620-557840](https://wa.me/+8801620557840)
- **LinkedIn**: [linkedin.com/in/wapborhan](https://www.linkedin.com/in/wapborhan)
- **GitHub**: [github.com/wapborhan](https://github.com/wapborhan)
- **Twitter / X**: [@wapborhan](https://twitter.com/wapborhan)
- **Facebook**: [facebook.com/wapborhan](https://www.facebook.com/wapborhan)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

<div align="center">
  <sub>Designed & Built with ❤️ by Borhan Uddin.</sub>
</div>
