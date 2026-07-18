# Airbnb Clone — Listing Page

A pixel-perfect clone of an Airbnb listing page built with Next.js 15 and vanilla CSS.

## 🏠 Live Demo

> Deploy to Vercel for a live demo.

## ✨ Features

### Three Views
1. **Listing Page** — Full property page with hero gallery, property details, booking card, amenities, reviews, map, and host info
2. **Photo Tour** — Full-screen scrollable gallery opened from "Show all photos" or hero images
3. **Lightbox** — Single-photo viewer with prev/next arrows and keyboard ←/→/Escape navigation

### Design Fidelity
- Pixel-perfect recreation of Airbnb's listing page UI
- Exact color palette (#ff385c, #222222, #6a6a6a, #dddddd)
- Figtree font (closest free alternative to Airbnb Cereal VF)
- 8px spacing grid system
- Smooth animations and hover transitions

### Accessibility
- Semantic HTML (header, main, section, footer)
- ARIA attributes on dialogs and interactive elements
- Keyboard navigation (Tab, Escape, Arrow keys)
- Focus-visible styling
- Screen-reader friendly

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 (App Router) |
| Backend | Node.js + Express.js |
| Styling | Vanilla CSS Modules |
| Font | Figtree (Google Fonts) |
| Icons | Custom inline SVGs |
| Images | AI-generated property photos |
| Deployment | Vercel (Frontend) / Render, Fly.io, or VPS (Backend) |

## 📁 Project Structure

```
airbnb-clone/
├── backend/               # Node.js + Express backend
│   ├── data/
│   │   └── listing.js     # Backend property data
│   ├── package.json       # Backend dependencies
│   └── server.js          # Express app and endpoint routing
├── src/                   # Next.js frontend
│   ├── app/
│   │   ├── layout.js      # Root layout with SEO
│   │   ├── page.js        # Main listing page (State & Fetching)
│   │   ├── page.module.css# Page layout styles
│   │   └── globals.css    # Design tokens + resets
│   ├── components/        # Frontend components
│   │   ├── Navbar/        # Search bar, logo, menus
│   │   ├── Header/        # Title, share, save (wishlist)
│   │   ├── PhotoGallery/  # 5-image hero grid
│   │   ├── PhotoTour/     # Full-screen scroll gallery overlay
│   │   ├── Lightbox/      # Single photo viewer & keyboard nav
│   │   ├── ReservationCard/# Sticky checkout/booking card
│   │   ├── Amenities/     # Amenities grid + modal
│   │   ├── Reviews/       # Rating breakdown + review cards
│   │   ├── LocationMap/   # Location & Map view
│   │   ├── HostSection/   # Host card & profile stats
│   │   ├── ThingsToKnow/  # House rules, safety, cancellation policies
│   │   ├── Footer/        # Copyright & link grids
│   │   └── shared/
│   │       └── Icons.js   # 50+ SVG icons
│   └── data/
│       └── listing.js     # Local static fallback data
├── package.json           # Root package.json (with concurrently pipeline)
└── README.md
```

## 🔌 API Endpoints
The Express backend runs on port `3001` and serves the following endpoints:
- `GET /api/listing`: Returns the listing detail payload, including the wishlist state.
- `POST /api/bookings`: Registers a new booking, computes totals, and returns a detailed receipt with a unique reservation ID.
- `GET /api/wishlist` & `POST /api/wishlist`: Manages wishlist persistence and updates.
- `GET /api/health`: Health status endpoint.

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation
Install both frontend and backend dependencies:
```bash
# Install root/frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Running the Application
To run both the **Next.js frontend** and **Node.js backend** concurrently:
```bash
npm run dev
```
- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend: [http://localhost:3001](http://localhost:3001)

### Running Separately
- **Start Frontend only**: `npm run dev:frontend`
- **Start Backend only**: `npm run dev:backend`


## 🏗 Architecture

See [architecture-diagram.md](./architecture-diagram.md) for a production-scale vacation rental marketplace architecture with:
- Microservices (Listing, Booking, User, Search, Payment, etc.)
- PostgreSQL + Elasticsearch + Redis + MongoDB
- Event-driven architecture with Kafka
- Kubernetes deployment with autoscaling
- CDN-first delivery strategy

## 🤖 AI-Assisted Development

This project was built using AI-native development workflows:
- **Claude** for architecture planning and component generation
- **Subagent system** for parallel component creation
- **AI image generation** for property photos
- Skill config files in `.agents/skills/` for code quality standards

## 📐 Design Tokens

| Token | Value |
|---|---|
| Primary Color | `#ff385c` |
| Text Primary | `#222222` |
| Text Secondary | `#6a6a6a` |
| Border Color | `#dddddd` |
| Surface | `#ffffff` |
| Font Family | Figtree |
| Border Radius | 8px / 12px |
| Max Width | 1120px |

## 📄 License

MIT
