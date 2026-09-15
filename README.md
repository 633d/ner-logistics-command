# NER Logistics Command

Build Phase 1 of the "NER Logistics Intelligence Platform" for SIH26002 (Smart Logistics & Accessibility Intelligence Platform for the North Eastern Region).

Frontend foundation, dashboard UI, and reusable components only (no real backend, auth, external APIs, real maps, or AI algorithms; use clear demo/placeholder data marked as simulation data).

Visual style:
- Clean, bright, professional logistics command center for logistics operators and government agencies.
- Professional neutral base with strong saturated semantic accents: strong blue (actions/routes), emerald/green (accessible routes, healthy states), amber (caution/moderate risk), red (critical disruptions/closures).
- High density, crisp cards, clean typography, subtle borders, no cyberpunk/neon/glassmorphic or dark-theme AI styling.
- Responsive desktop-first operational dashboard layout.

Structure & Navigation:
- Persistent sidebar: Overview, Live Operations, Deliveries, Vehicles, Route Intelligence, Disruptions, Field Reports, Analytics, and Settings at the bottom.
- Compact header: Page title, breadcrumb, System Status indicator ("DEMO MODE • NER NETWORK SIMULATION"), quick search, notifications, operator profile.

Overview Page (Main Centerpiece):
1. Operations Summary: 4 compact metric cards (Active Deliveries: 12, Vehicles in Transit: 8, Active Disruptions: 3, On-Time Delivery Rate: 94%) with semantic badges and trend indicators.
2. Live Logistics Network — Northeast India: Large visual map placeholder container titled "Live Logistics Network — Northeast India". Clean, high-tech architectural placeholder canvas ready for future Phase 2 map replacement, showing schematic NER geography (Guwahati, Shillong, Tawang, Silchar, Imphal, Aizawl, Kohima, Itanagar), interactive route nodes, simulated vehicle positions, disruption pins, and a clean legend (Blue Recommended Route, Neutral/grey Alternative Route, Red Disruption, Vehicle icon Active Vehicle).
3. Active Deliveries Panel: Deliveries list featuring:
   - Cargo: Medical Supplies | Guwahati → Tawang | Critical | ETA 14h 30m | In Transit
   - Cargo: Food Grains (PDS) | Silchar → Aizawl | High | ETA 6h 15m | In Transit
   - Cargo: Fuel Tanker | Guwahati → Shillong | Normal | ETA 3h 00m | On Schedule
   - Cargo: Construction Equipment | Tezpur → Bomdila | High | ETA 9h 45m | Delayed
4. Network Alerts Panel: Amber/red disruption alert cards (NH-13 Landslide near Sela Pass, Heavy Rainfall on NH-29, Road Closure near Dimapur).
5. Route Intelligence Preview: Guwahati → Tawang corridor comparison showing 3 candidate routes (Route A via NH-13/Bhalukpong - Recommended, Route B via Orang-Kalaktang, Route C via Assam-Arunachal border) with distance, ETA, accessibility index, risk score, clearly tagged as Demo Simulation Data.

Dedicated Pages (Functional layouts with realistic demo data):
- Live Operations: Dual pane map placeholder + active vehicle telemetry feed & live incident feed.
- Deliveries: Rich searchable/filterable table (by status, priority, corridor), delivery detail drawer/modal, and a "New Delivery" modal trigger.
- Vehicles: Fleet management grid with vehicle ID, vehicle type (e.g. 4x4 Heavy Hauler, All-Weather Medium Reefer), capacity, fuel/battery, current route/location.
- Route Intelligence: Corridor planner mockup (Origin & Destination inputs for NER cities, terrain profile preview, risk matrix).
- Disruptions: Incident management table/cards filtering Landslides, Floods, Closures, Bridge constraints with severity tags.
- Field Reports: Interface for field personnel accessibility reports with a "Submit Report" dialog and verification status.
- Analytics: Operations performance charts (delivery reliability, weather impact, corridor throughput) using Recharts.
- Settings: Control room preferences, alert notifications, and regional threshold settings.

Ensure modular components (sidebar, header, status badges, metric cards, route cards, alert banners) and clear simulation tags.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e6bc20e2-42e6-4b7f-926a-ca561261c95a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
