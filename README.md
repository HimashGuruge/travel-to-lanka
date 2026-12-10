# Travel to Lanka 🇱🇰

![Travel to Lanka homepage](screenshot.png)

A Sri Lanka travel guide built with **Next.js (App Router) + Tailwind CSS**, serving English and Sinhala content from a **MongoDB Atlas** database.

Live dev URL: `http://localhost:5174`

## What's inside

| Page | Route | Content |
|---|---|---|
| Home | `/` | Hero, intro, 8 destination cards (Sigiriya, Galle Fort, Blue Train, Yala, Kandy, Adam's Peak, tea hills, Mirissa) |
| Mountains | `/mountains` | Top-10 peaks table (Pidurutalagala → Namunukula) + special detail cards |
| Facts | `/facts` | Sri Lanka by the numbers (UNESCO sites, history, distance, …) |
| Food | `/food` | 8 Sri Lankan dishes (rice & curry, kottu, hoppers, watalappan, Ceylon tea) + eating tips |
| About | `/about` | Trip-planning tips + working inquiry form |
| History | `/history` | 6 sections: ancient kingdoms → colonial era → post-independence politics → 2022 crisis & 2024 upheaval, plus a UNESCO World Heritage sites table and cultural heritage |
| Cinema | `/cinema` | 16 Sinhala films in 3 categories with watch links |

- Sinhala typography via **Noto Sans Sinhala**, headings in **Chakra Petch**, mono labels in **JetBrains Mono**
- `*text*` markers in the database render as **bold** (see `components/RichText.jsx`)
- Server components fetch data directly with Mongoose; API routes mirror the same data as JSON

## Page screenshots

| Mountains | Food |
|---|---|
| ![Mountains page](screenshot-mountains.png) | ![Food page](screenshot-food.png) |

| Cinema | History |
|---|---|
| ![Cinema page](screenshot-cinema.png) | ![History page](screenshot-history.png) |

## Tech stack

- **Next.js 15** (App Router, route handlers)
- **React 19**
- **Tailwind CSS v4** (`@tailwindcss/postcss`, design tokens in `app/globals.css` `@theme`)
- **Mongoose 8** + MongoDB Atlas
- Port: **5174** (chosen to avoid clashing with other local dev servers)

## Project structure

```
nextjs/
├── app/
│   ├── layout.js          # fonts, metadata (OpenGraph/Twitter), Header/Footer, skip link
│   ├── page.js            # home (hero + destinations)
│   ├── loading.js         # Suspense loading state (spinner, aria-live)
│   ├── error.js           # error boundary with reset button
│   ├── icon.svg           # favicon
│   ├── mountains/ facts/ about/ history/ cinema/ food/
│   ├── not-found.js
│   ├── globals.css        # Tailwind v4 @theme tokens
│   └── api/               # destinations, mountains, facts, history, films, inquiries, health
├── components/            # Header, Hero, Intro, Destinations, LinkChips, InquiryForm, RichText, …
├── lib/
│   ├── db.js              # cached Mongoose connection (global)
│   └── models.js          # 7 schemas (Destination, Mountain, MountainDetail, Fact, HistorySection, Film, Inquiry)
├── scripts/seed.mjs       # fills the DB with all Sinhala content
└── public/images-small/   # 18 photos
```

## Setup

```bash
# 1. install
npm install

# 2. configure the database
cp .env.example .env
# edit .env and paste your MongoDB Atlas URI:
#   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/srilankatravel

# 3. seed the content (clears collections, keeps existing inquiries)
npm run seed
# → destinations:8  mountains:10  mountainDetails:6  facts:4  history:6  films:16

# 4. run
npm run dev          # http://localhost:5174
```

Production: `npm run build` then `npm start -- -p 5174`.

## API

| Method | Route | Response |
|---|---|---|
| GET | `/api/destinations` | `{ ok, items }` |
| GET | `/api/mountains` | `{ ok, rows, details }` |
| GET | `/api/facts` | `{ ok, items }` |
| GET | `/api/history` | `{ ok, items }` |
| GET | `/api/films` | `{ ok, items }` |
| POST | `/api/inquiries` | needs `name` + `email` → `201 { ok, id }` or `400 { ok:false, error }` |
| GET | `/api/health` | `{ ok, db, uptime }` |

Photos from [Pexels](https://www.pexels.com) (free to use). Made with ❤ for travellers.