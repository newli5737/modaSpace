# MODA SPACE --- 360° Virtual Showroom

## Antigravity implementation brief, acceptance criteria & QA gates

> **Project type:** Client-facing commercial demo\
> **Brand:** MODA SPACE\
> **Industry:** Furniture & interior design showroom\
> **Primary goal:** Demonstrate a real, browser-based 360° virtual
> showroom with working panorama navigation and interactive hotspots.\
> **Important:** This is a fictional demo brand. Do not invent real
> company credentials, awards, addresses, customer reviews,
> certifications, or business history.

------------------------------------------------------------------------

# 1. Instructions to the coding agent

Build the complete website in the current workspace. Do not stop after
producing a visual mockup or a plan.

Work in small, verifiable stages. After each stage:

1.  Implement the feature.
2.  Run the application.
3.  Test the feature in a real browser.
4.  Fix all discovered defects before moving on.
5.  Record what was tested and the actual result.

**Do not claim that something works because the code looks correct.** A
feature is complete only after it has been exercised in the running
application. Do not mark QA as passed without evidence.

If a requirement cannot be completed, state it explicitly as **NOT
IMPLEMENTED** or **BLOCKED**, explain why, and do not simulate success.

Do not replace real functionality with decorative UI. In particular, the
panorama viewer must render actual equirectangular 360° imagery and
support real interaction.

## 1.1 Required working method

-   First inspect the existing repository and preserve any useful
    project setup.
-   If the repository is empty, initialize the project using the stack
    below.
-   Before coding, provide a short implementation plan and identify any
    asset limitations.
-   Then proceed with implementation; do not wait for approval unless
    blocked by a genuinely missing credential or required input.
-   Keep the app runnable throughout development.
-   Use browser automation or the available browser interaction
    capability to verify the UI. If browser automation is unavailable,
    say so and provide the exact manual test steps that remain
    unverified.
-   Do not fabricate screenshots, test results, console output,
    Lighthouse scores, or completion claims.
-   Do not hide failing tests or weaken acceptance criteria to make the
    project appear complete.

------------------------------------------------------------------------

# 2. Product concept and brand

## Brand identity

-   **Name:** MODA SPACE
-   **Tagline:** Explore Every Space. Experience Every Detail.
-   **Business:** Contemporary furniture and interior design showroom
-   **Positioning:** Warm, understated, contemporary, premium but
    approachable
-   **Primary language:** English
-   **Currency:** USD, used only for fictional demo products

The website should communicate a simple idea: customers can explore a
furniture showroom remotely, look around a space in 360 degrees, move
between rooms, and click objects to learn about products.

## Target audience

Potential business clients evaluating whether to commission a website
with an integrated 360° virtual tour.

The site must make the business use case immediately understandable. It
should not feel like a VR technology company website, a SaaS dashboard,
a developer portfolio, or a generic AI-generated landing page.

------------------------------------------------------------------------

# 3. Art direction --- avoid AI slop

## Visual direction

Use an editorial interior-design aesthetic:

-   Warm minimalism and architectural photography.
-   Clear typographic hierarchy.
-   Deliberate composition and generous whitespace.
-   Restrained, consistent grid system.
-   Large photography used with purpose.
-   Subtle hover states and restrained transitions.
-   Strong alignment and consistent spacing.
-   A small number of distinctive layouts rather than repeating the same
    card grid.

## Suggested palette

  Role                   Color
  ---------------------- -----------
  Main background        `#F6F5F1`
  Secondary background   `#EAE8E1`
  Main text              `#252622`
  Secondary text         `#77766F`
  Accent                 `#A28A69`
  Dark section           `#292B27`
  Border                 `#DDDBD3`

## Typography

-   Headings: Playfair Display or Cormorant Garamond.
-   Body and navigation: Inter or Manrope.
-   Use serif type selectively for editorial headlines, not for every
    label.
-   Keep body text highly readable.

Use properly loaded font files or a reliable font provider. Provide
sensible fallback fonts.

## Do not use

-   Purple/blue gradients or generic AI gradients.
-   Glassmorphism as a default visual treatment.
-   Glowing borders, neon effects, or floating decorative blobs.
-   Excessive rounded cards or pill-shaped buttons.
-   Random decorative icons and emoji.
-   Fake statistics, fake testimonials, fake client logos, fake awards,
    or fake certifications.
-   Repeated identical card grids for every section.
-   Excessive scroll animations or parallax effects.
-   Lorem Ipsum or unfinished placeholder copy.
-   Controls that look interactive but do nothing.
-   Generic SaaS hero layouts.

The result should resemble a real furniture showroom website designed by
a competent digital agency.

------------------------------------------------------------------------

# 4. Sitemap and page requirements

Build these pages:

1.  Home
2.  Virtual Experience
3.  Collections
4.  About
5.  Contact

Use a consistent header and footer across all pages.

## 4.1 Global header

Navigation:

-   MODA SPACE wordmark
-   Home
-   Virtual Experience
-   Collections
-   About
-   Contact
-   Primary CTA: Explore Showroom

Requirements:

-   Sticky or fixed behavior must not obscure page content.
-   Active navigation state must reflect the current page.
-   Mobile navigation must open and close correctly.
-   All links must lead to valid routes.
-   Keyboard users must be able to navigate the menu.
-   Do not use placeholder `#` links.

## 4.2 Homepage

### Hero

Use one strong, high-quality image of a contemporary furniture showroom.

Copy:

**Eyebrow:** CONTEMPORARY LIVING

**Headline:** Spaces Designed to Be Experienced.

**Description:** Discover thoughtfully curated interiors, timeless
furniture and inspiring living spaces. Explore our showroom from
anywhere through an immersive 360° experience.

Primary CTA: **Explore Virtual Showroom**\
Secondary CTA: **Discover Collections**

The hero should feel editorial and spacious. Avoid overlaid gradients
unless required for text contrast.

### Featured virtual showroom section

Headline: **Your Next Space, Just a Click Away.**

Description: Walk through our showroom, discover every corner and
experience the details before your visit.

Include a clear preview image with a 360° label and a functional CTA to
the Virtual Experience page.

### Collections section

Show three editorial categories:

-   Living Room
-   Dining Room
-   Bedroom

Use varied image proportions or an asymmetric composition. Each item
must link to the relevant collection or filtered catalog.

### Brand philosophy section

Headline: **Thoughtful Design. Meaningful Living.**

Write concise, credible copy about considered materials, functional
design, and comfortable spaces. Do not invent a founding year or
unverifiable company claims.

### Footer

Include brand name, navigation, contact route, social links only if they
lead somewhere meaningful, and copyright.

Do not invent real-world contact details. If sample details are needed,
label them clearly as demo information.

## 4.3 Virtual Experience --- the primary feature

This is the most important page. Prioritize real functionality and
usability over decorative effects.

### Layout

Create a dedicated immersive viewer page containing:

-   Compact global header or a viewer-specific top bar.
-   Breadcrumb: Home / Virtual Experience.
-   Page title and one-line instruction.
-   Main panorama viewer.
-   Scene selector.
-   Zoom controls.
-   Reset view.
-   Fullscreen control.
-   Help / interaction guide.
-   Product information panel or modal.
-   Clear loading, error, and empty states.

The viewer should occupy a substantial portion of the viewport and feel
like the central product experience.

### Panorama engine

Use one established panorama library:

-   Pannellum, or
-   Marzipano.

Choose the library that is most reliable with the available assets and
current framework. Do not build a fake 360 viewer from a normal image.

### Panorama asset requirements

A true equirectangular panorama should normally have a 2:1 aspect ratio,
with a full 360° horizontal field of view and the expected vertical
coverage.

Requirements:

-   Use actual 360° equirectangular panorama assets.
-   Do not stretch, crop, or relabel ordinary 16:9 photography as 360°.
-   Do not use a static image with a fake drag interaction.
-   Do not use a sequence of ordinary images to imitate continuous
    panorama movement.
-   If licensed or usable panorama assets are not available, clearly
    report the limitation.
-   Keep panorama paths configurable so real client photography can
    replace demo assets later.
-   Add source/attribution information for third-party assets where
    required by the license.
-   Do not hotlink images from unstable sources for the final demo.
-   Optimize assets without visibly damaging image quality.

If no genuine panorama assets can be sourced, build the viewer
integration and clearly label the current asset as a temporary preview.
Do not claim that the full 360° experience has passed acceptance
testing.

### Required scenes

Create at least four scene entries:

  Scene ID        Display name     Description
  --------------- ---------------- ---------------------------------
  `living-room`   Living Room      Contemporary living room
  `dining-room`   Dining Room      Modern dining space
  `bedroom`       Master Bedroom   Minimalist bedroom
  `showroom`      Main Showroom    Main furniture exhibition space

Each scene must have its own panorama asset and configuration.

### Viewer interactions

The user must be able to:

1.  Drag with a mouse to look around horizontally and vertically.
2.  Use touch gestures to look around on mobile.
3.  Zoom in and out using visible controls.
4.  Use mouse wheel zoom if supported by the chosen library.
5.  Reset to the configured initial camera position.
6.  Enter and exit fullscreen.
7.  Switch between scenes.
8.  Activate product hotspots.
9.  Activate navigation hotspots.
10. Understand how to interact through a short help hint.

The viewer must not trap the user in fullscreen. Escape should exit
fullscreen where browser behavior allows.

### Scene selector

Show a thumbnail and scene name for each scene.

Requirements:

-   Active scene is visually distinct.
-   Selecting a scene loads the correct panorama.
-   The selected scene name and available hotspots update.
-   Loading feedback is visible during scene changes.
-   A failed scene load displays an error and a recovery action.
-   Avoid a scene selector that covers too much of the panorama.

### Product hotspots

Implement at least three real hotspots in the appropriate scene(s).

Example fictional products:

**Oslo Modular Sofa** - Description: Designed for relaxed living,
featuring clean lines, premium upholstery and modular flexibility. -
Demo price: \$1,890

**Forma Coffee Table** - Description: A sculptural centerpiece crafted
with natural materials and minimalist proportions. - Demo price: \$590

**Arc Floor Lamp** - Description: Elegant ambient lighting designed to
complement contemporary interiors. - Demo price: \$320

Clicking a hotspot must open a usable information panel or modal with
the product name, description, price, and close action.

Important:

-   Hotspot positions must use actual panorama yaw/pitch or the
    coordinate system required by the selected library.
-   Do not position hotspots using arbitrary CSS coordinates over the
    viewer.
-   Ensure hotspots remain attached to the correct point in the panorama
    while the camera rotates and zooms.
-   Test every hotspot after changing camera direction.
-   Hotspots must be reachable and usable on touch devices.
-   The product panel must not permanently block the viewer or prevent
    closing.

### Navigation hotspots

Allow users to move between scenes using panorama markers where
practical.

Example route:

-   Living Room → Dining Room
-   Dining Room → Bedroom
-   Bedroom → Main Showroom

The navigation marker must load the intended scene and update the active
scene selector.

If a scene transition cannot be represented convincingly with the
available panorama assets, retain working scene-selector navigation and
clearly document the limitation. Do not fake a spatial transition.

### Viewer controls

Include only functional controls:

-   Zoom in.
-   Zoom out.
-   Reset view.
-   Fullscreen.
-   Help / interaction guide.

A sound control is optional and must only be shown if real audio is
implemented. Do not include inert controls.

## 4.4 Collections page

Create a furniture catalog with these categories:

-   Living Room
-   Dining Room
-   Bedroom
-   Lighting
-   Accessories

Each product item should include:

-   Product image.
-   Product name.
-   Category.
-   Fictional demo price.
-   Short description.
-   View details action.

Use a consistent image treatment and believable product copy.

This is a showroom demonstration, not a full e-commerce platform. Do not
implement checkout or payment.

If category filters are displayed, they must actually filter the product
list. If a search field is displayed, it must actually search.

## 4.5 About page

Introduce MODA SPACE as a contemporary furniture and interior showroom.

Include:

-   Brand philosophy.
-   Design principles.
-   Materials and craftsmanship.
-   Interior photography.
-   CTA to explore the virtual showroom.

Do not invent company history, awards, certifications, press coverage,
customer counts, or partnerships.

## 4.6 Contact page

Create a professional contact form with:

-   Name.
-   Email.
-   Phone (optional).
-   Subject.
-   Message.
-   Submit button.

Requirements:

-   Validate required fields.
-   Validate email format.
-   Display field-level errors accessibly.
-   Display a clear success state after valid submission.
-   Since this is a frontend demo, explicitly state in the
    implementation notes that no email is sent unless a backend/email
    integration is added.
-   Do not falsely tell the visitor that an email has been delivered.

------------------------------------------------------------------------

# 5. Technical requirements

## Preferred stack

-   React
-   TypeScript
-   Vite
-   Tailwind CSS
-   Pannellum or Marzipano
-   React Router
-   Lucide icons

Use the existing repository stack if it is already configured and
suitable. Do not rewrite a working project unnecessarily.

## Suggested project structure

``` text
src/
  components/
    layout/
      Header.tsx
      Footer.tsx
    virtual-tour/
      PanoramaViewer.tsx
      SceneSelector.tsx
      Hotspot.tsx
      ProductPanel.tsx
      ViewerControls.tsx
      ViewerHelp.tsx
    ui/
  pages/
    Home.tsx
    VirtualExperience.tsx
    Collections.tsx
    About.tsx
    Contact.tsx
  data/
    scenes.ts
    products.ts
  assets/
    images/
    panoramas/
  styles/
```

Adapt the structure if the existing project has a better convention.

## Architecture requirements

-   Keep scene data separate from viewer implementation.
-   Store scene IDs, panorama paths, initial camera positions, and
    hotspot coordinates in data files.
-   Use TypeScript interfaces for scenes, hotspots, and products.
-   Avoid hardcoding scene configuration inside UI components.
-   Handle loading, missing assets, and rendering errors.
-   Lazy-load panorama assets where appropriate.
-   Optimize image loading and avoid loading all large panoramas on the
    homepage.
-   Avoid unnecessary dependencies.
-   Avoid `any` unless justified.
-   No secrets or API keys in frontend source.
-   No dead code, unused demo components, or duplicated configuration.

## Accessibility and semantics

-   Use semantic HTML landmarks.
-   All interactive controls must have accessible names.
-   Ensure visible keyboard focus.
-   Maintain sufficient text contrast.
-   Do not communicate state through color alone.
-   Modals/panels must have a clear close action and sensible focus
    behavior.
-   Respect reduced-motion preferences.
-   Ensure the site remains usable when animations are disabled.

------------------------------------------------------------------------

# 6. Responsive requirements

Test at these viewport sizes:

  Device profile   Viewport
  ---------------- ------------
  Small mobile     360 × 800
  Large mobile     390 × 844
  Tablet           768 × 1024
  Laptop           1366 × 768
  Desktop          1440 × 900

### Desktop

-   Spacious editorial layouts.
-   Large architectural photography.
-   Immersive panorama viewer.
-   Full navigation.

### Tablet

-   Adapt grids and typography.
-   Keep panorama controls usable.
-   Prevent scene selector and product panel overlap.

### Mobile

-   Compact navigation.
-   Touch-based panorama interaction.
-   Mobile-friendly scene selector.
-   Product panel must fit the viewport.
-   No horizontal page overflow.
-   Viewer controls must be easy to tap.
-   Do not let fixed elements cover essential content.

------------------------------------------------------------------------

# 7. Definition of Done --- acceptance criteria

A feature is not complete just because its component exists. It must
satisfy the observable behavior below.

## 7.1 Navigation

-   [ ] Every header link opens the correct route.
-   [ ] The active route is indicated correctly.
-   [ ] The mobile menu opens and closes.
-   [ ] The logo returns to Home.
-   [ ] No navigation item points to `#` or an empty URL.
-   [ ] Browser back and forward navigation work.

## 7.2 Genuine 360° viewer

-   [ ] At least four scene configurations exist.
-   [ ] Each accepted scene loads a genuine 2:1 equirectangular
    panorama.
-   [ ] The panorama fills the viewer without distortion.
-   [ ] Mouse drag changes the viewing direction.
-   [ ] Touch drag changes the viewing direction on mobile.
-   [ ] Zoom controls change the field of view.
-   [ ] Reset restores the configured initial view.
-   [ ] Fullscreen enters and exits correctly.
-   [ ] Scene switching loads the correct panorama.
-   [ ] Loading feedback appears when a panorama is loading.
-   [ ] A missing or failed panorama produces a visible error state.
-   [ ] No fake 360 behavior is used.

**Evidence required:** Record the actual panorama asset dimensions and
format for each scene. Verify interaction in the running browser, not
only by inspecting source code.

## 7.3 Hotspots

-   [ ] At least three product hotspots are implemented.
-   [ ] Hotspots use the panorama library's spatial coordinate system.
-   [ ] Hotspots remain anchored to the intended panorama location while
    rotating.
-   [ ] Each hotspot opens the correct product information.
-   [ ] Product panel/modal can be closed.
-   [ ] Hotspots remain usable after zooming.
-   [ ] Hotspots are usable on mobile.
-   [ ] No hotspot is accidentally positioned outside the visible
    panorama or permanently hidden.

**Evidence required:** Test each hotspot at more than one camera
direction and record pass/fail.

## 7.4 Scene navigation

-   [ ] Scene selector shows all available scenes.
-   [ ] Active scene state updates correctly.
-   [ ] Selecting each scene loads the intended panorama.
-   [ ] Navigation hotspots load the intended destination scene.
-   [ ] Scene changes update the available product hotspots.
-   [ ] Failed scene loads can be recovered from.

## 7.5 Collections

-   [ ] Product list renders without broken images.
-   [ ] Category filters work if present.
-   [ ] Search works if present.
-   [ ] Product details open and close correctly.
-   [ ] Product data is consistent between catalog and hotspots.

## 7.6 Contact

-   [ ] Required-field validation works.
-   [ ] Invalid email is rejected.
-   [ ] Valid submission displays a success state.
-   [ ] No claim is made that an email was sent without a real
    integration.

## 7.7 Visual quality

-   [ ] No horizontal overflow at any required viewport.
-   [ ] No overlapping text or controls.
-   [ ] No broken images or missing assets.
-   [ ] Typography hierarchy is consistent.
-   [ ] Spacing and alignment are consistent.
-   [ ] Buttons and links have hover, focus, and active states where
    appropriate.
-   [ ] No generic AI-style gradients or decorative clutter.
-   [ ] No fake reviews, awards, statistics, or company credentials.
-   [ ] The site looks like a coherent real furniture brand across all
    pages.

## 7.8 Engineering quality

-   [ ] Application starts using documented commands.
-   [ ] Production build completes successfully.
-   [ ] TypeScript check completes successfully.
-   [ ] Lint completes successfully if configured.
-   [ ] No uncaught runtime errors during the test flows.
-   [ ] No broken internal routes.
-   [ ] No missing asset requests.
-   [ ] No obvious memory/resource leak when switching scenes
    repeatedly.
-   [ ] No secrets are exposed in client code.

------------------------------------------------------------------------

# 8. Mandatory QA process

Do not skip this section. A visually attractive page is not proof that
the application works.

## Stage A --- repository and implementation inspection

1.  Inspect the project structure and package scripts.
2.  Identify the panorama library and confirm it is actually integrated.
3.  Identify the real panorama files and inspect their dimensions.
4.  Identify all routes and interactive components.
5.  List any missing assets or blocked requirements.
6.  Do not report completion at this stage.

## Stage B --- static checks

Run the relevant commands for the actual project, including:

``` bash
npm install
npm run build
```

Also run the available TypeScript and lint commands, for example:

``` bash
npx tsc --noEmit
npm run lint
```

Only run commands that exist or are appropriate for the project. If a
script does not exist, report that fact rather than pretending it
passed.

Fix all errors caused by the implementation. Do not suppress TypeScript
errors or disable lint rules merely to obtain a green result.

## Stage C --- browser-based functional tests

Start the app and test it in a real browser at the required viewport
sizes.

At minimum, execute these flows:

### Flow 1: Main navigation

1.  Open Home.
2.  Navigate to Virtual Experience.
3.  Navigate to Collections.
4.  Navigate to About.
5.  Navigate to Contact.
6.  Use browser back and forward.
7.  Confirm each route renders correctly.

### Flow 2: Panorama interaction

1.  Open Virtual Experience.
2.  Wait for the panorama to load.
3.  Drag horizontally.
4.  Drag vertically.
5.  Zoom in.
6.  Zoom out.
7.  Reset view.
8.  Enter fullscreen.
9.  Exit fullscreen.
10. Confirm the panorama is genuinely interactive and not a static
    image.

### Flow 3: Scene switching

1.  Select Living Room.
2.  Select Dining Room.
3.  Select Bedroom.
4.  Select Main Showroom.
5.  Confirm each scene displays the correct asset.
6.  Confirm the active scene indicator updates.
7.  Repeat scene switching several times to check for rendering errors.

### Flow 4: Product hotspots

1.  Locate each product hotspot.
2.  Click it.
3.  Confirm the correct product name, description, and price appear.
4.  Close the product panel.
5.  Rotate the panorama and confirm the hotspot remains spatially
    anchored.
6.  Repeat on mobile/touch viewport.

### Flow 5: Navigation hotspots

1.  Activate each room navigation hotspot.
2.  Confirm it opens the intended scene.
3.  Confirm the scene selector updates.
4.  Confirm the destination scene has the correct hotspots.

### Flow 6: Mobile usability

At 360 × 800 and 390 × 844:

1.  Open and close mobile navigation.
2.  Navigate to Virtual Experience.
3.  Drag the panorama using touch emulation or a real touch device if
    available.
4.  Use zoom and scene controls.
5.  Open and close a product panel.
6.  Confirm controls do not overlap or become inaccessible.
7.  Check for horizontal overflow.

### Flow 7: Contact form

1.  Submit an empty form.
2.  Confirm validation errors appear.
3.  Enter an invalid email.
4.  Confirm the email is rejected.
5.  Enter valid demo data.
6.  Submit and confirm the success state.
7.  Confirm the UI does not falsely claim an email was delivered.

## Stage D --- responsive visual review

Inspect screenshots or the running page at:

-   360 × 800
-   390 × 844
-   768 × 1024
-   1366 × 768
-   1440 × 900

Look specifically for:

-   Text clipping.
-   Horizontal overflow.
-   Unbalanced whitespace.
-   Incorrect image cropping.
-   Navigation overlap.
-   Viewer controls covering important areas.
-   Product panel extending beyond the viewport.
-   Buttons that are too small to tap.
-   Layouts that collapse awkwardly.

Fix defects and re-check the affected viewport.

## Stage E --- failure-state testing

Verify that the app behaves sensibly when:

-   A panorama URL is invalid.
-   A panorama file is missing.
-   A scene is selected while another scene is still loading.
-   A product has no image.
-   A form is submitted with invalid data.
-   The browser is resized while the viewer is open.

The app must show a helpful state and must not crash or silently pretend
that the operation succeeded.

------------------------------------------------------------------------

# 9. QA evidence and final report

At the end, create a file named `QA_REPORT.md` in the project root.

The report must include:

## 9.1 Environment

-   Date of test.
-   Browser and version, if known.
-   Operating system, if known.
-   Commands executed.
-   Application URL used during testing.
-   Viewports tested.

## 9.2 Asset verification

Create a table:

  ---------------------------------------------------------------------------
  Scene      Asset path     Dimensions   Aspect ratio Genuine 360° Result
                                                      source       
                                                      confirmed?   
  ---------- ---------- -------------- -------------- ------------ ----------
  Living                                                           
  Room                                                             

  Dining                                                           
  Room                                                             

  Bedroom                                                          

  Main                                                             
  Showroom                                                         
  ---------------------------------------------------------------------------

Do not mark "Genuine 360° source confirmed" as Yes merely because an
image is 2:1. Verify that the asset is actually a full equirectangular
panorama or identify the provenance/limitations.

## 9.3 Test results

Create a table:

  Test                  Expected result               Actual result   Status              Evidence
  --------------------- ----------------------------- --------------- ------------------- ----------
  Homepage loads        No runtime error                              PASS/FAIL/BLOCKED   
  Navigation            Correct routes                                                    
  Panorama drag         View rotates                                                      
  Panorama zoom         Field of view changes                                             
  Fullscreen            Enters/exits                                                      
  Scene switching       Correct panorama loads                                            
  Product hotspots      Correct product panel opens                                       
  Hotspot anchoring     Remains spatially fixed                                           
  Navigation hotspots   Correct destination loads                                         
  Mobile interaction    Touch controls work                                               
  Contact validation    Invalid data rejected                                             
  Production build      Build succeeds                                                    

Use only these statuses:

-   **PASS** --- directly tested and observed to work.
-   **FAIL** --- tested and did not work.
-   **BLOCKED** --- could not be tested due to a documented blocker.
-   **NOT TESTED** --- not tested. Never convert this into PASS.

## 9.4 Defect log

For every defect found, record:

-   ID.
-   Severity: Critical / High / Medium / Low.
-   Description.
-   Steps to reproduce.
-   Fix applied.
-   Retest result.

Critical and High defects must be fixed before claiming the demo is
ready.

## 9.5 Screenshots

If browser screenshot capability is available, capture at least:

1.  Homepage desktop.
2.  Homepage mobile.
3.  Virtual Experience desktop.
4.  Virtual Experience with a product hotspot panel open.
5.  Scene selector showing multiple scenes.
6.  Collections page.
7.  Contact page.

Screenshots must come from the running application. Do not create
illustrative mock screenshots and present them as QA evidence.

## 9.6 Final status

At the end of `QA_REPORT.md`, provide:

-   Overall status: READY FOR DEMO / NOT READY FOR DEMO.
-   Number of PASS tests.
-   Number of FAIL tests.
-   Number of BLOCKED tests.
-   Number of NOT TESTED tests.
-   Known limitations.
-   Missing or temporary assets.
-   Remaining work.

**READY FOR DEMO** is allowed only when all critical acceptance criteria
pass, the genuine 360° viewer is verified with suitable panorama assets,
and there are no unresolved Critical or High severity defects.

If those conditions are not met, report **NOT READY FOR DEMO**.

------------------------------------------------------------------------

# 10. Final delivery checklist

Deliver:

1.  Complete source code.
2.  Working local development setup.
3.  Production build.
4.  `README.md` with setup and run instructions.
5.  `QA_REPORT.md` with actual test evidence.
6.  List of panorama and image asset sources/licenses.
7.  List of known limitations and any temporary assets.

The final response must summarize:

-   What was implemented.
-   Which features were actually tested.
-   Which tests passed or failed.
-   Which requirements remain blocked or untested.
-   Exact commands to run the project.
-   Whether the project is genuinely READY FOR DEMO.

Do not say "everything works perfectly" or "100% complete" without
evidence.

------------------------------------------------------------------------

# 11. Priority order

If time or asset availability becomes constrained, follow this priority:

1.  Genuine working 360° panorama viewer.
2.  Correct scene switching.
3.  Spatially anchored product hotspots.
4.  Navigation hotspots.
5.  Professional homepage and coherent visual identity.
6.  Responsive behavior.
7.  Collections, About, and Contact pages.
8.  Additional animation and polish.

A smaller, genuinely working demo is better than a beautiful multi-page
mockup with a fake VR experience.
