# SDG Compass 🌐

A full-stack, multilingual, data-driven dashboard for monitoring all 17 UN Sustainable Development Goals.

---

## ✨ Features

| Feature | Details |
|---|---|
| **17 SDG Goals** | All goals with indicators, trend data, 2030 targets |
| **i18n** | Full English 🇬🇧 / Ukrainian 🇺🇦 translations |
| **Dark / Light Theme** | Seamless toggle, persists in settings |
| **Authentication** | Login / Register with form validation |
| **Dashboard** | Interactive charts, country rankings, SDG selector |
| **Reports** | Per-goal deep-dive with trend charts & indicators |
| **News Feed** | Searchable, filterable SDG news by topic |
| **Settings** | Profile, preferences, API connector status |
| **Collapsible Sidebar** | Icon-only or full-label mode |
| **Responsive** | Desktop & mobile optimized |

---

## 🗂 File Structure

```
SDGCompass/
├── SDGCompass.jsx          # Main single-file React app (all pages)
├── README.md               # This file
│
├── src/                    # Recommended modular breakdown
│   ├── contexts/
│   │   └── AppContext.jsx  # Theme, i18n, Auth context
│   ├── constants/
│   │   ├── themes.js       # TH light/dark tokens
│   │   ├── translations.js # TR en/uk strings
│   │   ├── sdgData.js      # All 17 SDG_GOALS
│   │   └── newsData.js     # NEWS_DATA, COUNTRIES
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── TopBar.jsx
│   │   ├── StatCard.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── Badge.jsx
│   │   └── CustomTooltip.jsx
│   ├── pages/
│   │   ├── WelcomePage.jsx
│   │   ├── AuthPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── ReportsPage.jsx
│   │   ├── NewsPage.jsx
│   │   └── SettingsPage.jsx
│   └── App.jsx
│
├── public/
│   └── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Quick Start

### 1. Create Vite + React project

```bash
npm create vite@latest sdg-compass -- --template react
cd sdg-compass
npm install
```

### 2. Install dependencies

```bash
npm install recharts lucide-react
# For full-stack backend:
npm install express jsonwebtoken bcryptjs cors dotenv axios
```

### 3. Replace `src/App.jsx`

Copy `SDGCompass.jsx` contents → `src/App.jsx`

### 4. Configure Tailwind (optional)

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 5. Run

```bash
npm run dev   # → http://localhost:5173
```

---

## 🔌 API Integration Architecture

### Connector Pattern

Each data source is a modular connector. Create `src/api/connectors/`:

```js
// worldBankConnector.js
export const worldBankAPI = {
  baseURL: 'https://api.worldbank.org/v2',
  async getIndicator(countryCode, indicatorCode, dateRange) {
    const url = `${this.baseURL}/country/${countryCode}/indicator/${indicatorCode}` +
      `?format=json&date=${dateRange}&per_page=10`;
    const res = await fetch(url);
    const [meta, data] = await res.json();
    return data.map(d => ({ year: d.date, value: d.value, country: d.country.value }));
  },
  // SDG 1 - Poverty
  getPovertyRate: (country) => worldBankAPI.getIndicator(country, 'SI.POV.DDAY', '2018:2024'),
  // SDG 3 - Health
  getLifeExpectancy: (country) => worldBankAPI.getIndicator(country, 'SP.DYN.LE00.IN', '2018:2024'),
  // SDG 7 - Energy
  getRenewableShare: (country) => worldBankAPI.getIndicator(country, 'EG.FEC.RNEW.ZS', '2018:2024'),
};

// unSDGConnector.js
export const unSDGAPI = {
  baseURL: 'https://unstats.un.org/sdgapi/v1',
  async getGoalData(goal) {
    const res = await fetch(`${this.baseURL}/sdg/Goal/${goal}/GeoAreas`);
    return res.json();
  },
};
```

### Available Free APIs

| API | Coverage | SDGs |
|---|---|---|
| [World Bank](https://api.worldbank.org/v2) | 195 countries | All |
| [UN SDG API](https://unstats.un.org/sdgapi) | Official indicators | All 17 |
| [IEA](https://www.iea.org/data-and-statistics) | Energy data | SDG 7 |
| [FAO](https://www.fao.org/faostat/en/) | Food/agriculture | SDG 2 |
| [WHO](https://www.who.int/data/gho) | Health metrics | SDG 3 |
| [OECD](https://stats.oecd.org/) | OECD nations | Multiple |

---

## 🔐 Backend Authentication (Express + JWT)

```js
// server/index.js
import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import cors from 'cors';

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const users = []; // Replace with MongoDB/PostgreSQL

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = { id: Date.now(), name, email, password: hashed };
  users.push(user);
  const token = jwt.sign({ id: user.id, email }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name, email } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user || !await bcrypt.compare(password, user.password))
    return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, email }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email } });
});

// Protected SDG data endpoint
app.get('/api/sdg/:goalId', authenticate, async (req, res) => {
  // Fetch from World Bank / UN API here
  res.json({ goal: req.params.goalId, data: [] });
});

function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch { res.status(401).json({ error: 'Invalid token' }); }
}

app.listen(3001, () => console.log('API running on :3001'));
```

---

## 🌍 i18n Expansion

To add more languages, extend the `TR` object in `SDGCompass.jsx`:

```js
const TR = {
  en: { /* ... */ },
  uk: { /* ... */ },
  fr: { /* add French translations */ },
  de: { /* add German translations */ },
  ar: { /* add Arabic translations */ },
};
```

---

## 🧪 Testing

```bash
# Unit tests
npm install -D vitest @testing-library/react @testing-library/jest-dom

# Run tests
npx vitest
```

Example test:
```js
// src/__tests__/SDGCard.test.jsx
import { render, screen } from '@testing-library/react';
import { SDGCard } from '../components/SDGCard';

test('renders SDG title', () => {
  render(<SDGCard goal={{ id: 7, title: { en: "Clean Energy" }, progress: 68 }} />);
  expect(screen.getByText(/Clean Energy/i)).toBeInTheDocument();
});
```

---

## 📦 Build & Deploy

```bash
# Production build
npm run build

# Preview build
npm run preview

# Deploy to Vercel
npx vercel --prod

# Deploy to Netlify
npx netlify deploy --prod --dir=dist
```

### Environment Variables

```env
# .env
VITE_API_URL=http://localhost:3001/api
VITE_WORLD_BANK_URL=https://api.worldbank.org/v2
JWT_SECRET=your-super-secret-key-here
```

---

## ♿ Accessibility (WCAG 2.1)

- All interactive elements have `cursor:pointer` and focus states
- Color contrast ratios meet AA standards (dark: 4.5:1+, light: 4.5:1+)
- Semantic HTML structure with proper heading hierarchy
- `title` attributes on collapsed sidebar icon buttons
- Form labels associated with inputs

---

## 📐 Design System

| Token | Dark | Light |
|---|---|---|
| Background | `#05101e` | `#eef3fd` |
| Card | `#0c1c30` | `#ffffff` |
| Text | `#c4d4ec` | `#1c2e45` |
| Accent (Teal) | `#06d6a0` | `#059669` |
| Accent (Blue) | `#4da6ff` | `#2563eb` |
| Border | `#132540` | `#d0dde8` |

**Fonts:** Syne (headings) + Outfit (body) via Google Fonts

---

*Built for the UN SDG framework. Data sources: World Bank, UN SDG API, IEA, FAO, WHO, OECD.*
