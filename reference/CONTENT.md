# BlueCycle Technologies — Content & Brand Reference

Everything scraped from https://bluecycle.org/ (captured 2026-07-09). This is the single source of truth for building the new site. Raw page HTML lives in `html/`, extracted copy in `copy/`, all downloaded media in `assets/` (mirrors the site's `/wp-content/uploads/YYYY/MM/` structure).

---

## 1. Company Snapshot

- **Name:** BlueCycle Technologies
- **Tagline / positioning:** "Nature-Based Blue Economy Solutions" — nature-based circular solutions for a resilient blue economy.
- **One-liner (footer boilerplate):** "Developing nature-based solutions that intercept water pollution, recover nutrients, and transform organic waste into renewable energy, building a cleaner, more resilient blue economy."
- **What they do:** Environmental-technology platform tackling nutrient pollution, harmful algal blooms (HABs), and organic-waste recovery for municipalities, utilities, and public agencies. They are a *science-driven innovation platform*, not a single-product company — each site is diagnosed and matched to the right mix of their three technologies.
- **Core concept / brand idea:** **The BlueCycle Economy™** — a circular "cradle-to-cycle" loop: intercept nutrients upstream → remove algae & toxins in-water → transform waste into renewable energy and nutrients.
- **Founded / team:** Co-founded by Daniel J. Levy, P.G. and Dr. Tammy Karst-Riddoch, PhD. 50+ years combined experience; both were senior leaders at AECOM.
- **Copyright line:** © 2026 BlueCycle Technologies. All rights reserved.

### Contacts
- General: **info@bluecycle.org**
- Dan Levy: **dan@bluecycle.org**
- Tammy Karst-Riddoch: **tammy@bluecycle.org**
- No phone number or social links present on the current site.

---

## 2. Brand / Visual Identity

- **Logo:** Circular "swirl" ring mark (an open cycle loop) + "BlueCycle" wordmark ("Blue" light weight, "Cycle" bold) with "TECHNOLOGIES" letter-spaced beneath.
- **Primary brand color:** deep indigo-blue **`#1E22AA`** (the logo color).
- **Secondary blue seen in CSS:** `#066AAB` (a mid cyan-blue accent).
- **Neutrals:** white `#FFFFFF`, black/near-black `#000000` / `#32373C`.
- **Fonts loaded:** **Poppins** (headings) and **Nunito Sans** (body) — both Google Fonts.
- **Note:** `#B31942 / #0A3161` hex values in the source are from a US-flag translate widget, NOT brand colors — ignore.

### Key logo/brand files (in `assets/`)
- `2025/12/BlueCycle-Horizontal-Logo-Blue.svg` — primary horizontal logo (blue, vector) ← use this
- `2025/12/BlueCycle-Horizontal-Logo-White.svg` — white version for dark backgrounds
- `2025/12/BlueCycle-Website-Logo-Blue-1.svg` / `-White-1.svg` — stacked/website variants
- `2025/10/BlueCycle-Favicon-Blue-2.png` / `BlueCycle-Favicon-White-3.png` — favicons (ring mark only)
- `2026/06/BlueCycle-Full-Logo-White-Large_11zon.png` — large white full logo
- `2026/03/BlueCycle-Checkmark.svg` — brand checkmark/bullet icon
- `2026/03/BlueCycle-Technologies-1200x675-1.jpg` — social/OG share image

---

## 3. Site Structure (existing)

Primary nav: **The Challenges We Face · Our Technologies (dropdown: HAB-PREVENT™, Algae Harvesting – HFT™, HTL-360™) · About Us · Contact Us · [Get Started]**

| Page | URL | Purpose |
|---|---|---|
| Home | `/` | Overview + 3 technologies + challenges + CTA |
| The Challenges We Face | `/challenges/` | 6 systemic water/waste problems |
| Our Technologies | `/technologies/` | Framework: Prevent / Mitigate / Transform |
| HAB-PREVENT™ | `/hab-prevent/` | Tech 1 — upstream nutrient interception |
| Algae Harvesting – HFT™ | `/algae-harvesting-hft/` | Tech 2 — algae removal |
| HTL-360™ | `/htl-360-transform/` | Tech 3 — waste-to-energy |
| About Us | `/about-bluecycle/` | Story + founder bios + mission |
| Blog | `/blog/` | **Empty** (no posts) |

A recurring **"Your challenge is where we start"** contact form + a **"Restoring Nature's Balance / Nature already has the answers"** block appear at the bottom of nearly every page.

---

## 4. The Three Technologies (product line)

**1. HAB-PREVENT™ — "Prevent"** — *Upstream Nutrient Interception & Advanced Algae Cultivation*
Diverts nutrient-rich water through a side-stream where cultivated beneficial algae assimilate dissolved N & P; algae are harvested, cleaner water returned downstream. Stops blooms before they form. Delivers: upstream dissolved-nutrient capture · managed algae cultivation · closing the nutrient loop (biomass → biofertilizers, bioplastics).

**2. Algae Harvesting – HFT™ (Hydronucleation Flotation Technology) — "Mitigate"**
Physically removes algae, nitrogen, phosphorus, organic carbon, and cyanotoxins already in the water. Returns clear, oxygenated, low-solids water. Harvested biomass feeds HTL-360™. Co-developed by BlueCycle; award-winning; field-proven for municipalities & agencies in emergency and long-term programs.

**3. HTL-360™ — "Transform"** — *Full-Cycle Hydrothermal Liquefaction System*
Uses heat, pressure, and water to convert algae, biosolids, manure, and food waste into renewable **biocrude oil** (→ Sustainable Aviation Fuel, marine fuel, drop-in transport fuel) plus recovered ammonia & phosphate fertilizer. Also isolates emerging contaminants (PFAS, pharmaceuticals, microplastics). "The engine of the BlueCycle Economy™." Strategic partner: **Genifuel**.

---

## 5. The Six Challenges (`/challenges/`)

1. **Nutrient Overload** — excess N & P from wastewater, agriculture, urban runoff driving eutrophication.
2. **Harmful Algal Blooms (HABs)** — more frequent, widespread, persistent.
3. **Legacy Sediment Pollution** — nutrients stored in lake sediment fuel blooms for decades.
4. **Emerging Contaminants** — PFAS, pharmaceuticals, microplastics, often from biosolids land application.
5. **Increasing Hydrologic Extremes** — storms/droughts mobilizing nutrients, extending residence time.
6. **Waste Management Constraints** — shrinking biosolids/organic-waste disposal options.

---

## 6. Founders (About page)

**Daniel J. Levy, P.G. — Co-Founder & President** (`dan@bluecycle.org`)
Professional geologist, 35+ yrs. Nutrient management, HAB mitigation, sediment remediation, circular resource recovery. Co-inventor of patented nutrient-recovery/sediment tech incl. the award-winning HFT for algae harvesting. Former senior leader at AECOM. Focus: commercialization, partnerships, full-scale implementation.
Photo: `assets/2026/03/Image-1.1_Dan-03222026.webp` (also `Image-1.1_Dan.webp`).

**Dr. Tammy Karst-Riddoch, PhD — Co-Founder & Chief Science Officer** (`tammy@bluecycle.org`)
Limnologist, 30+ yrs in lake/reservoir management. Nutrient cycling, HAB dynamics, sediment–water interactions. Leads system diagnostics, scientific integration, performance verification. Former senior leader at AECOM.
Photo: `assets/2026/02/Image-1.1_Tammy.webp` (alt on site was mislabeled "Chief Science Officer").

---

## 7. Collaborators / Partners (logos on home page)

Zeero · Village of Southampton (NY) · UF/IFAS · Pacific Northwest National Laboratory (PNNL) · Harbor Branch (FAU) · Genifuel · ERDC (US Army Corps) · Ecosa · City of Lakeland · California Natural Resources Agency · Big Water Science Inc. · Big Valley Band of Pomo Indians · ARC Surveyors · Algae Biomass Organization.
Logo files: `assets/2026/02/Image-16.9_<Partner>.jpg` (+ AECOM in `2026/03/`).

---

## 8. Media Inventory (329 files, ~249 MB in `assets/`)

- **159 webp** — hero/section photography (algae harvesting rigs, HTL facility, dairy/manure, biosolids trucks, microscope algae, before/after canal shots, founder headshots).
- **64 jpg / 7 jpeg** — partner/collaborator logos (16:9), OG share image.
- **60 svg** — logos, challenge icons, checkmarks, process diagrams (e.g. `Image-4.3_HTL-360_5` circular flow diagram, nutrient-overload icons).
- **30 png** — logo/favicon variants, email signature.
- **5 mp4** — `AACT-Video-*.mp4` (algae cultivation process clips) + **`2026/01/BlueCycle-Technologies-Video-DRAFT-02.mp4`** (company overview video).
- **4 gif** — animated process loops (`Image-16.9_HAB-PREVENT_5.gif` upstream-capture animation, AACT video-to-gif conversions).

**Notable hero images to reuse:**
- Algae harvesting: `2026/03/Image-4.3_Algae-Harvesting_1..6-scaled.webp`, aerial rig `_3`
- Before/after canal: `2026/02/Image-16.9_Algae-Harvesting_BeforeAfter-1-scaled.webp`
- HTL facility (amber biocrude funnels): `2026/03/Image-4.3_HTL-360_8.webp`
- HAB-PREVENT animation: `2026/02/Image-16.9_HAB-PREVENT_5.gif`
- Challenge photos: `2026/02/Image-4.3_<Challenge>-scaled.webp`

---

## 9. Recurring Copy Blocks (reusable verbatim)

**Hero (home):** "Nature-Based Circular Solutions for a Resilient Blue Economy" / sub: "Intercepting pollution. Recovering nutrients. Transforming waste into energy and value." / CTA: *Explore Our Technologies*.

**Brand-story block (site-wide):** "Restoring Nature's Balance — BlueCycle Technologies was founded on a simple belief: **Nature already has the answers.** We unite leading researchers, proven technologies, and forward-thinking communities to put those answers to work on impacted waterways, transforming environmental liabilities into long-term legacy." → CTA *Our Story*.

**Contact block (site-wide):** "Your challenge is where we start — From harmful algal blooms to biosolids challenges, our team is ready to help you find the right path forward. Connect with BlueCycle today." Form fields: Full Name (First/Last) · Email · "Which technology interests you most?" (All Technologies / Algae Cultivation (HAB-PREVENT™) / Algae Harvesting (HFT™) / Waste-to-Energy (HTL-360™)) · "Tell us about your water solution needs" · CTA *Get Started*.

**Note on tone:** Original copy has several typos/grammar slips ("no longer rare events, they're a frequently growing reality", "waterbodies and fuel HABs", duplicated sentences on the HTL page). Clean these up in the rebuild.
