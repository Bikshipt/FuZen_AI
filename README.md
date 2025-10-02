## FutureFlux Theme — AI-Powered Digital Experiences

> Elevate your brand with AI tools, immersive websites, and premium design.

FutureFlux Theme is a production-ready landing site for a company that builds AI-powered tools, immersive 2D/3D web experiences, and premium branding/design solutions. It showcases services, products, portfolio highlights, client testimonials, and a contact CTA — designed for clarity, performance, and modern UX.

### 🌟 Features

- **Hero section**: Bold value proposition with primary CTAs to start a project or explore services
- **Services**: Three flagship offerings
  - AI Agents & Automation
  - 2D/3D Immersive Websites
  - Design Kits & Branding
- **Products**: Three product spotlights
  - AI Customer Service Agents (multi-channel, self-learning, analytics)
  - 3D Website Builder (model library, interactions, mobile-optimized)
  - Canva Brand Kit Creator (palette generator, templates, one‑click export)
- **Portfolio**: Filterable gallery (AI solutions, 3D websites, branding)
- **Testimonials**: Social proof carousel + trusted brands strip
- **CTA**: Conversion-focused call-to-action
- **Contact**: Form entry (via UI components) to initiate projects

### 🎯 Purpose

Provide a polished, easily extensible marketing site for studios or teams offering:
- AI agents/automation and analytics
- Immersive 2D/3D websites (WebGL/AR/VR integrations)
- Premium branding systems and design kits

### 🛠️ Technology Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS
- **Routing**: wouter
- **UI**: shadcn-inspired components (Radix UI primitives), Lucide icons
- **State/Data**: TanStack Query (configured)
- **Server**: Express (Node), Vite dev middleware in dev, static serving in prod
- **Build**: Vite (client), esbuild (server)

### 📋 Prerequisites

- Node.js 18+ (recommended 20+)
- pnpm, npm, or yarn

### 🚀 Quick Start

1) Install dependencies

```bash
pnpm install
# or
npm install
```

2) Development

```bash
npm run dev
# Starts Express and Vite middleware; visit http://localhost:8081
```

3) Production build

```bash
npm run build
npm start
# Serves built client from dist/public and runs the Node server
```

### 📁 Project Structure

```text
FutureFluxTheme/
├─ client/
│  ├─ index.html
│  └─ src/
│     ├─ App.tsx                 # App shell with Router and Toaster
│     ├─ pages/
│     │  └─ Home.tsx             # Assembles landing sections
│     ├─ components/
│     │  ├─ layout/
│     │  │  ├─ Header.tsx        # Sticky nav, smooth scroll
│     │  │  └─ Footer.tsx        # Links, social, copyright
│     │  ├─ sections/
│     │  │  ├─ Hero.tsx          # Headline, subheading, CTAs
│     │  │  ├─ Services.tsx      # AI, 3D websites, branding
│     │  │  ├─ Products.tsx      # 3 product showcases
│     │  │  ├─ Portfolio.tsx     # Filterable projects grid
│     │  │  ├─ Testimonials.tsx  # Quotes + brand strip
│     │  │  ├─ Cta.tsx           # Call-to-action block
│     │  │  └─ Contact.tsx       # Contact section / form UI
│     │  └─ ui/                   # Reusable UI components
│     ├─ hooks/                   # use-scroll, use-toast, etc.
│     ├─ lib/                     # queryClient, utils
│     ├─ index.css                # Tailwind layers + CSS variables
│     └─ main.tsx                 # Client entry
├─ server/
│  ├─ index.ts                    # Express app, API + static serving
│  └─ vite.ts                     # Vite dev middleware / static helper
├─ shared/                        # Shared types/schemas
├─ vite.config.ts                 # Vite config (React, aliases)
├─ tailwind.config.ts             # Tailwind theme and tokens
├─ package.json                   # Scripts and dependencies
└─ tsconfig.json                  # TypeScript config
```

### 🎮 How to Use

- Scroll or use header links to jump to `Services`, `Products`, `Portfolio`, `Testimonials`, and `Contact`.
- Use the `Contact` CTA or button to begin a project inquiry.
- Extend `services`, `products`, and `projects` arrays in their respective section files to tailor offerings.

### 🧪 Development Notes

- Components follow a Tailwind-first approach with CSS variables in `index.css`.
- Colors/spacing/animations are centralized in `tailwind.config.ts`.
- Replace placeholder images/links with your assets and routes.

### 🤝 Contributing

Contributions are welcome:
1. Fork the repo
2. Create a feature branch (`git checkout -b feature/xyz`)
3. Commit changes (`git commit -m "feat: add xyz"`)
4. Push and open a PR

### 📄 License

MIT — see `LICENSE` if present. Otherwise, include one before distribution.

### 📞 Support

- Open an issue for bugs/requests
- Or contact your team email/handle

### 🗺️ Roadmap (suggested)

- [ ] Add real form submit handling and backend endpoint
- [ ] Swap image URLs for CDN assets
- [ ] Add analytics + A/B testing hooks
- [ ] Integrate 3D/AR demos (optional)
- [ ] Add i18n and dark/light modes switcher


"# FuZen_AI" 
