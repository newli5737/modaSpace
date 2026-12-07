# MODA SPACE — 360° Virtual Furniture Showroom

**MODA SPACE** is a bilingual (English / Vietnamese) contemporary furniture and interior design showroom web application featuring a genuine WebGL-based 360° equirectangular virtual tour, spatially anchored product and room-navigation hotspots, a filterable furniture catalog, and an editorial multi-page layout.

> **Disclaimer:** MODA SPACE is a fictional commercial demonstration brand. All product prices (USD) and showroom contact details (`showroom@modaspace.example`) are fictional demo values.

## Features

- **Bilingual EN / VI Switcher:** Defaults to English (`en`) with an `EN | VI` toggle in the header persisted in `localStorage` (`moda_space_lang`). Translates navigation, editorial pages, catalog items, validation messages, and 360° panorama hotspot labels live without reloading WebGL.

## Tech Stack

- **Framework:** React 18, TypeScript 5.6, Vite 6
- **Routing:** React Router v6 (`BrowserRouter`)
- **Styling:** Tailwind CSS 3.4 with editorial typography (`Playfair Display` + `Inter`)
- **360° Panorama Engine:** [Pannellum](https://pannellum.org/) (`pannellum` 2.5.7) rendering genuine 2:1 equirectangular panoramas via WebGL
- **Icons:** Lucide React

## Local Development & Build

```bash
# Install dependencies
npm install

# Start local dev server (http://127.0.0.1:5173)
npm run dev

# TypeScript check
npx tsc --noEmit

# Lint
npm run lint

# Production build (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```text
public/
  panoramas/          # 4 genuine 4096x2048 (2:1) equirectangular 360° JPEGs
  images/
    scenes/           # 640x400 room thumbnails for SceneSelector
    editorial/        # Editorial interior photography
    products/         # 960x720 (4:3) catalog & hotspot product photos
src/
  components/
    layout/           # Header, Footer, Layout
    virtual-tour/     # PanoramaViewer, ViewerControls, SceneSelector, ProductPanel, ViewerHelp
    collections/      # ProductDetailModal
    ui/               # SafeImage with error fallback
  data/
    products.ts       # Single source of truth for all 12 catalog & hotspot products
    scenes.ts         # Configurable scene URLs, initial camera views & (pitch, yaw) hotspots
  pages/
    Home.tsx
    VirtualExperience.tsx
    Collections.tsx
    About.tsx
    Contact.tsx
  types/
    showroom.ts
    pannellum.d.ts
```

To swap in client-shot 360° photography later, replace the files in `public/panoramas/` or update `panoramaUrl`, `initialView`, and hotspot `(pitch, yaw)` coordinates in `src/data/scenes.ts`.

## Asset Sources & Licenses

### 360° Equirectangular Panoramas (CC0 Public Domain)

All four showroom rooms use genuine 2:1 equirectangular interior photographs from **Poly Haven** (originally 8192×4096 tonemapped JPEGs, optimized to 4096×2048 progressive JPEGs for web delivery):

| Scene ID | Room Name | Source Asset | Author | License |
| --- | --- | --- | --- | --- |
| `living-room` | Living Room | [Wooden Lounge](https://polyhaven.com/a/wooden_lounge) | Greg Zaal | CC0 |
| `dining-room` | Dining Room | [Cayley Interior](https://polyhaven.com/a/cayley_interior) | Greg Zaal | CC0 |
| `bedroom` | Master Bedroom | [Hotel Room](https://polyhaven.com/a/hotel_room) | Greg Zaal | CC0 |
| `showroom` | Main Showroom | [Lythwood Lounge](https://polyhaven.com/a/lythwood_lounge) | Greg Zaal | CC0 |

### Editorial & Product Photography

- **AI-Generated Studio Visuals:** `hero-showroom.jpg`, `oslo-modular-sofa.jpg`, and `sora-dining-chair.jpg` (created specifically for this demo).
- **Rectilinear 360° Perspective Extracts:** `virtual-preview.jpg` (from `wooden_lounge`, CC0) and `atelier-platform-bed.jpg` (from `hotel_room`, CC0).
- **Wikimedia Commons / Unsplash CC0 & CC-BY Photographs:**
  - `category-living.jpg`: *Budapest Apartment (Unsplash)* — Wikimedia Commons, CC0.
  - `category-dining.jpg`: *Wooden dining table with white moulded chairs* (`picsum.photos/id/625`) — Unsplash / Picsum, curated stock.
  - `category-bedroom.jpg`: *Open bedroom window in Paris* — Wikimedia Commons, CC0 / Unsplash.
  - `about-craft.jpg`: *Woodworking artisan (Unsplash)* (`61684689`) — Wikimedia Commons, CC0.
  - `forma-coffee-table.jpg`: *Coffee tables in front of a comfy sofa (Unsplash)* — Wikimedia Commons, CC0.
  - `nordic-linen-armchair.jpg`: *Kari Shea 2016-06-06 (Unsplash)* — Wikimedia Commons, CC0.
  - `kanso-oak-dining-table.jpg`: *Dining table (Unsplash)* (`61845247`) — Wikimedia Commons, CC0.
  - `vero-lounge-chair.jpg`: *Breather Montreal interior (Unsplash)* — Wikimedia Commons, CC0.
  - `arc-floor-lamp.jpg`: *Floor lamp (Unsplash)* (`62118191`) — Wikimedia Commons, CC0.
  - `luma-pendant-light.jpg`: *Pendant light (Unsplash)* (`61857150`) — Wikimedia Commons, CC0.
  - `solis-ceramic-vessel.jpg`: *Jar (Guan) with Textured Surface* (LACMA / Fæ) — Openverse / Flickr, CC BY 2.0.
  - `tactile-wool-throw.jpg`: *Blanket (AM 8075-3)* — Auckland Museum / Wikimedia Commons, CC BY 4.0.
  - `travertine-side-table.jpg`: *Side table (Unsplash)* (`61806395`) — Wikimedia Commons, CC0.

## Known Limitations

- **Contact Form:** Client-side validation and confirmation preview only. No email is sent unless a backend API or transactional email service is connected.
- **Showroom Panoramas:** The 360° rooms are sourced from CC0 Poly Haven interiors; hotspot products map to curated demo catalog items rather than bespoke 3D-scanned client inventory.
- **No Checkout/Cart:** By design, this is a showroom demonstration rather than an e-commerce storefront.
