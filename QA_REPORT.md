# MODA SPACE — QA Evidence & Verification Report

## 9.1 Environment

- **Date of test:** 2026-12-07
- **Browser and version:** Google Chrome `153.0.8010.36` (Headless with ANGLE/SwiftShader WebGL enabled)
- **Operating system:** Linux (`x86_64`)
- **Commands executed:**
  - `npx tsc --noEmit` (exit 0)
  - `npm run lint` (exit 0)
  - `npm run build` (exit 0)
  - `npx vite preview --port 4173 --host 127.0.0.1`
  - Automated Chrome DevTools Protocol test suite (`qa_runner.mjs`)
- **Application URL used during testing:** `http://127.0.0.1:4173`
- **Viewports tested:** `360×800`, `390×844`, `768×1024`, `1366×768`, `1440×900`

---

## 9.2 Asset Verification

All four 360° panoramas are genuine equirectangular interior photographs sourced from Poly Haven (Greg Zaal, CC0 Public Domain), originally 8192×4096 tonemapped JPEGs and optimized to 4096×2048 progressive JPEGs for web delivery.

| Scene | Asset path | Dimensions (Raw → Optimized) | File size | Aspect ratio | Genuine 360° source confirmed? | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Living Room | `/panoramas/living-room.jpg` | `8192×4096` → `4096×2048` JPEG | 1,096,997 B | 2:1 (`2.00`) | Yes — Poly Haven `wooden_lounge` (Greg Zaal, CC0) | PASS |
| Dining Room | `/panoramas/dining-room.jpg` | `8192×4096` → `4096×2048` JPEG | 1,074,544 B | 2:1 (`2.00`) | Yes — Poly Haven `cayley_interior` (Greg Zaal, CC0) | PASS |
| Bedroom | `/panoramas/bedroom.jpg` | `8192×4096` → `4096×2048` JPEG | 735,732 B | 2:1 (`2.00`) | Yes — Poly Haven `hotel_room` (Greg Zaal, CC0) | PASS |
| Main Showroom | `/panoramas/showroom.jpg` | `8192×4096` → `4096×2048` JPEG | 1,176,664 B | 2:1 (`2.00`) | Yes — Poly Haven `lythwood_lounge` (Greg Zaal, CC0) | PASS |

---

## 9.3 Test Results

| Test | Expected result | Actual result | Status | Evidence |
| --- | --- | --- | --- | --- |
| Homepage loads | No runtime error, all images load, no horizontal overflow | `h1="Spaces Designed to Be Experienced."`, 5 images loaded, 0 broken, `overflow=false` | **PASS** | `01-home-desktop.png`, `02-home-mobile.png` |
| Navigation | Correct routes, active state, logo returns Home, back/forward work | Navigated all 5 routes; `history.back()` → `/about`, `history.forward()` → `/contact`, logo → `/` | **PASS** | Automated CDP Flow 1 |
| Panorama drag | View rotates horizontally & vertically | WebGL canvas `1262×558` active; mouse drag shifted anchored hotspot `267.2px` | **PASS** | Automated CDP Flow 2 |
| Panorama zoom & reset | Field of view changes and resets cleanly | Zoom in shifted hotspot to `(337, 774)`; Reset restored view within `0.0px` | **PASS** | Automated CDP Flow 2 |
| Fullscreen | Enters/exits without trapping user | `document.fullscreenElement` entered (`true`) and exited (`true`) | **PASS** | Automated CDP Flow 2 |
| Scene switching | Correct panorama loads across all 4 scenes | Cycled 5 switches across Living Room, Dining Room, Master Bedroom, Main Showroom; active indicator synced | **PASS** | `05-scene-selector-dining.png` |
| Product hotspots | Correct product panel opens and closes | Clicking pins opened Oslo Modular Sofa (`$1,890`), Forma Coffee Table (`$590`), Arc Floor Lamp (`$320`) | **PASS** | `04-virtual-experience-product-panel.png` |
| Hotspot anchoring | Remains spatially fixed while rotating | Hotspot screen position tracked 3D camera rotation (`267.2px` shift under drag, `0.0px` delta after reset) | **PASS** | Automated CDP Flow 2 & 4 |
| Navigation hotspots | Correct destination loads and selector updates | Clicking `Enter Dining Room` pin switched viewer and Scene Selector to Dining Room with table hotspots | **PASS** | `05-scene-selector-dining.png` |
| Failure state & recovery | Missing/failed panorama shows error + recovery works | Intercepted `/panoramas/bedroom.jpg` with HTTP 404 → error overlay displayed → `Retry Scene` recovered Master Bedroom | **PASS** | Automated CDP Stage E |
| Collections catalog | All images load; filters & search work | 12 product images loaded (0 broken), `Lighting` filter → 2 items, search `"Oslo"` → 1 item | **PASS** | `06-collections-desktop.png` |
| Mobile interaction | Touch controls, mobile nav, panel fit, 0 overflow | At `360×800`: mobile menu opened/closed, touch drag moved hotspot `118.2px`, product panel `360×387px` fit inside viewport; 0 overflow across all 25 viewport/route checks | **PASS** | `08-virtual-experience-mobile.png` |
| Contact validation | Empty/invalid rejected, valid submit honest | Empty submit raised 4 field alerts, invalid email rejected, valid submit stated no email was transmitted | **PASS** | `07-contact-desktop.png` |
| Bilingual EN / VI mode | Instant EN ↔ VI switching, persistence, 360° hotspot sync, 0 overflow | `EN` default → `VI` persisted across reload; live hotspot labels updated without WebGL reload; Collections VI filter/search & Contact VI validation worked; 0 overflows across all 25 viewport/route checks in `VI` | **PASS** | `09-home-vi-desktop.png`, `10-virtual-experience-vi-desktop.png` |
| Production build | Build, TS check, and lint succeed | `tsc --noEmit`, `npm run lint` (0 warnings), and `npm run build` exited 0 (`0` console errors, `0` page exceptions) | **PASS** | Build & CDP run logs |

---

## 9.4 Defect Log

| ID | Severity | Description | Steps to reproduce | Fix applied | Retest result |
| --- | --- | --- | --- | --- | --- |
| DEF-01 | High | Pannellum's `loadScene()` silently no-ops when called while a scene is still loading or after a load error. | Trigger a 404 panorama error and click `Retry Scene` or select another scene. | Updated `PanoramaViewer.tsx` to check `viewer.isLoaded()` before `loadScene()` and re-initialize the viewer instance on retry or interrupted loads. | **PASS** — Verified in Stage E 404 retry test (`0` uncaught exceptions). |
| DEF-02 | Medium | Pannellum's default `.pnlm-panorama-info` label overlapped `ViewerControls` at the bottom-left on `360×800` mobile viewports. | Open `/virtual-experience` at `360×800` and inspect bottom-left corner (`08-virtual-experience-mobile.png`). | Hid `.pnlm-panorama-info` in `src/styles/index.css` since the custom top-left room badge already displays room title/subtitle cleanly. | **PASS** — Re-captured `08-virtual-experience-mobile.png`; zero overlap. |
| DEF-03 | Low | Desktop `ProductPanel` height required inner scrolling to see Dimensions and Materials on `1440×900`. | Click `Oslo Modular Sofa` hotspot on `1440×900`. | Adjusted `ProductPanel.tsx` image aspect to `16/10` and tightened padding/spacing so key specifications remain immediately readable. | **PASS** — Verified in `04-virtual-experience-product-panel.png`. |

---

## 9.5 Screenshots

Captured from the running production build (`http://127.0.0.1:4173`):

1. `qa-screenshots/01-home-desktop.png` — Homepage desktop (`1440×900`)
2. `qa-screenshots/02-home-mobile.png` — Homepage mobile (`390×844`)
3. `qa-screenshots/03-virtual-experience-desktop.png` — Virtual Experience desktop (`1440×900`)
4. `qa-screenshots/04-virtual-experience-product-panel.png` — Virtual Experience with Oslo Modular Sofa panel open (`1440×900`)
5. `qa-screenshots/05-scene-selector-dining.png` — Scene selector switched to Dining Room (`1440×900`)
6. `qa-screenshots/06-collections-desktop.png` — Collections page (`1440×900`)
7. `qa-screenshots/07-contact-desktop.png` — Contact page (`1440×900`)
8. `qa-screenshots/08-virtual-experience-mobile.png` — Virtual Experience mobile (`360×800`)
9. `qa-screenshots/09-home-vi-desktop.png` — Homepage Vietnamese mode (`1440×900`)
10. `qa-screenshots/10-virtual-experience-vi-desktop.png` — Virtual Experience Vietnamese mode with localized hotspot & drawer (`1440×900`)

---

## 9.6 Final Status

- **Overall status:** **READY FOR DEMO**
- **Number of PASS tests:** 15
- **Number of FAIL tests:** 0
- **Number of BLOCKED tests:** 0
- **Number of NOT TESTED tests:** 0
- **Known limitations:**
  - Contact form validates locally and displays a demo confirmation without sending real email (frontend-only demo).
  - Panoramas are CC0 Poly Haven architectural interiors paired with curated demo furniture catalog data.
- **Missing or temporary assets:** None missing. All 4 panorama assets, 4 scene thumbnails, 6 editorial photos, and 12 product photos are present locally in `public/` and verified loaded in-browser.
- **Remaining work:** None for the commercial frontend demonstration.
