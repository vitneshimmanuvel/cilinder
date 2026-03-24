# Cycle World 🚲

Premium Billing and Stock Clearance Management for Cycle World - The ultimate bicycle shop management system.

## Features

- 📊 **Dashboard** — Overview of sales, inventory, and key metrics
- 🧾 **Billing** — Create and manage customer bills
- 📦 **Inventory** — Track stock levels and product catalog
- 🏷️ **Clearance** — Manage stock clearance and discounts
- 📈 **Analytics** — Revenue charts and sales insights
- ⚙️ **Settings** — App configuration and preferences
- 🌙 **Dark Mode** — Toggle between light and dark themes

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — Fast build tool
- **Tailwind CSS v4** — Utility-first styling
- **Framer Motion** — Smooth animations
- **Recharts** — Data visualizations
- **Lucide Icons** — Beautiful icon set

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/cycle-world.git
cd cycle-world

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env and add your Gemini API key (if needed)

# Start development server
npm run dev
```

### Available Scripts

| Command            | Description                    |
| ------------------ | ------------------------------ |
| `npm run dev`      | Start dev server on port 5173  |
| `npm run build`    | Type-check & build for production |
| `npm run preview`  | Preview production build locally  |
| `npm run lint`     | Run TypeScript type checking   |

## Deployment on Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Vercel will auto-detect Vite — just click **Deploy**
5. (Optional) Add environment variables in Vercel Dashboard → Settings → Environment Variables:
   - `VITE_GEMINI_API_KEY` = your API key

## Project Structure

```
cycle-world/
├── public/              # Static assets
├── src/
│   ├── components/
│   │   ├── screens/     # Page components (Dashboard, Billing, etc.)
│   │   └── Layout.tsx   # App shell / navigation
│   ├── lib/
│   │   ├── ThemeContext.tsx  # Dark/light theme provider
│   │   └── utils.ts         # Utility functions
│   ├── App.tsx          # Main app with routing
│   ├── constants.ts     # Sample data & config
│   ├── types.ts         # TypeScript interfaces
│   ├── index.css        # Global styles & Tailwind
│   └── main.tsx         # Entry point
├── .env.example         # Environment template
├── .gitignore
├── index.html           # HTML entry
├── package.json
├── tsconfig.json
├── vercel.json          # Vercel deployment config
└── vite.config.ts       # Vite configuration
```

## License

MIT
