# Design reference: "Charming Natural Wedding" (Figma Community Site)

Source: Figma Site `v2YhQMSYlQrpu1vuSdGD4I` ("Charming Natural Wedding (Community)").
The Figma connector refused to read that file ("you don't have edit access to this file"), so everything here
comes from the template's **published public site: https://floral-manga-rapid.figma.site/**. Its URL is listed
on the Figma Community page of "Charming Natural Wedding". I took the screenshots with headless Chrome. The layout,
colour, typography, spacing and animation values come from the site's published page data (the JSON behind
`/_json/...`), which has the original Figma node tree.

> Content note: the template's text (Jenny & Jason, Sept 20 2025, Golden Elm Manor, etc.) is placeholder copy.
> Do **not** reuse it for Vlad & Dasha. Their wedding is 28.08.2027 and the registration is an off-site (выездная) ceremony.

---

## 1. Site structure

The template is a **3-page site**, not a single long landing page:

| Page | URL | Desktop size | Tablet | Mobile |
|---|---|---|---|---|
| Home | `/` | 1280×3367 | 800×2908 | 375×2992 |
| Our Story | `/our-story` | 1280×3144 | 800×3214 | 375×2867 |
| Details | `/details` | 1280×5980 | 800×5883 | 375×5823 |

The RSVP and Registry nav items/cards are links in the template (the buttons point to `figma.com/sites`). There is
no RSVP form page in the template. For Vlad & Dasha, the coding agent will need to add an RSVP form in the same style.

**Breakpoints** (from the published CSS): Desktop ≥1280px, Tablet 800–1279px, Mobile <800px. Each breakpoint is a
separate frame in the Figma file, so sizes and paddings change in steps rather than fluidly.

### Home (`/`), top to bottom
1. **Nav** (fixed/overlay at top, 1280×73 desktop, 800×73 tablet, 375×57 mobile).
2. **Header / title**: white band with the couple names "Jenny & Jason" in huge display type, centred.
   Height 337 desktop / 278 tablet / 217 mobile. Padding 120 top, 48 bottom (same on all breakpoints).
3. **Hero image** ("image"): full-bleed photo of wildflowers, black overlay 10%, centred white invitation text
   (intro sentence + blank line + date + venue on 3 lines). Height 660 desktop/tablet, 480 mobile.
4. **Link cards**: 2×2 grid of photo cards with rounded corners (10px) and a centred uppercase label:
   OUR STORY → /our-story, THE DETAILS → /details, RSVP, REGISTRY.
   - Desktop: cards 500×600, gap 24, section padding 48 top/bottom, grid width 1024 (side margins 128).
   - Tablet: cards 300×400, 2×2, gap 24, side padding 36.
   - Mobile: cards 320×320, **1 column × 4**, gap 24, side margins ~28.
   - Overlay per card: card 1 black 10%, card 2 black 20%, card 3 black 30%, card 4 black 20%.
5. **Registry section**: full-bleed photo (tulips in a glass vase), centred content block 684 wide:
   "REGISTRY" heading, body paragraph, pill button "GO TO REGISTRY". Height 747 desktop/tablet, 544 mobile.
   Gap between heading/body/button: 30.
6. **Footer**: beige band 303 tall with the J&J monogram and "SATURDAY, SEPTEMBER 20, 2025" on two lines.

### Our Story (`/our-story`)
1. Nav (overlay).
2. **Header**: white area with one **polaroid photo** centred (the polaroid frame and the handwritten date
   "06/10/19" are part of the image). Polaroid 506×600 desktop/tablet, 317×376 mobile, rotated **+2.7°**,
   drop shadow 0 4 4 rgba(0,0,0,.25), radius 8. Section height 834 desktop/tablet, 534 mobile; top padding 186 (110 mobile).
3. **Title**: "Where The Wild Things Wed", Aboreto, centred.
4. **Text block 1**: left-aligned story paragraph, column 806 wide on desktop (text block frame 1014, padding 48/104).
5. **Text block 2**: second left-aligned paragraph.
6. **Polaroid pair**: two overlapping tilted polaroids. Left one 366×556, rotated −2.5°; right one 420×496,
   rotated +5.4°, offset down-right. Both have drop shadow 0 4 4 rgba(0,0,0,.25). The section is 885 tall.
7. **Text block 3**: closing paragraph (left-aligned).
8. **Pill button "RSVP"** (mauve), centred, 511×68 desktop.
9. Footer.

### Details (`/details`)
1. Nav (overlay).
2. **Hero**: full-bleed countryside photo (stone cottage, gorse, wooden gate) with black overlay 40%,
   centred "THE DETAILS" in Marcellus 50 (40 mobile). Height 720 desktop/tablet, 480 mobile.
3. **Intro card**: large rounded (10px) **olive #7D7662** card 1020×696 desktop (704×540 tablet, 319×445 mobile),
   centred white paragraph + beige pill button "RSVP". Section padding 96 top / 48 bottom (desktop), side 130.
4. **Image divider**: rounded photo 1020×555 (stone building and sky), radius 10, side margins 130.
5. **Info cards**: two cards side by side, 498×600 each, gap 24, fill **#EEEEEB at 70% opacity**, radius 10.
   Each item is a label + value pair, centred:
   - Card 1: Date: / Saturday, September 20, 2025 · Venue: / The Golden Elm Manor, St. Augustine, NY ·
     Ceremony Begins: / 4:30 PM · Reception: / 6:00 PM – Midnight
   - Card 2: Musical Guest: / … · Dinner: / …
   - Label: EB Garamond Medium 24. Value: EB Garamond Regular 28 (desktop). Gap label→value 10, gap between items 48.
   - Tablet and mobile: the two cards stack vertically (full width 704 / 319).
6. **Travel header**: full-bleed green hills photo, black overlay 30%, centred "TRAVEL & STAY" (EB Garamond 32 uppercase). Height 747 (400 mobile).
7. **Travel cards**: two horizontal split cards 1022×554 desktop, stacked with gap 96:
   - Card 1: text on the left (#EEEEEB 70%) + photo on the right (dried flowers on wall).
   - Card 2: photo on the left (bedroom with mirror) + text on the right.
   - Outer corners radius 10. Mobile: each card stacks vertically with the image on top (319×554 image + 319×554 text).
8. **Registry section**: same as on Home.
9. Footer.

---

## 2. Colour palette

| Role | Hex | Notes |
|---|---|---|
| Page background | `#FFFFFF` | pure white |
| Main text | `#000000` | headings and body on white |
| Text on photos / dark | `#FFFFFF` | hero, cards, registry |
| Nav background (desktop/tablet) | `#44423E` @ 80% | dark warm grey, semi-transparent, over content |
| Nav background (mobile) + mobile menu panel | `#EEEEEB` | light warm grey |
| Olive / "mauve" (primary button, Details intro card) | `#7D7662` | component is named "Button/Mauve" but the colour is olive-khaki |
| Olive hover | `#49463E` | button hover state |
| Beige (footer, secondary button) | `#E1DBCB` | |
| Light card fill | `#EEEEEB` @ 70% | info cards, travel card text halves |
| Button label on olive | `#EEEEEB` | |
| Button label on beige | `#000000` | |
| Photo overlays | `#000000` @ 10–40% | hero home 10%, details hero 40%, travel header 30%, link cards 10/20/30/20% |

Photographic tones: muted sage/olive greens, dusty blue-greys, warm beige, film-like faded colours.

---

## 3. Typography

All fonts are on Google Fonts: **Aboreto**, **Marcellus**, **EB Garamond**, **Cormorant Garamond**, **Geist**.

| Style | Font / weight | Desktop | Tablet | Mobile | Letter-spacing | Line-height | Used for |
|---|---|---|---|---|---|---|---|
| Header 1 | Aboreto Regular | 144 | 94 | 42 | −3% | 117% | Couple names on Home |
| Header 2 | Marcellus Regular | 50 | 50 | 40 | 0 | 120% | "THE DETAILS" hero title |
| Header 3 | EB Garamond Regular, UPPERCASE | 32 | 32 | 32 | 0 | 120% | Link-card labels, "TRAVEL & STAY" |
| Header 4 | Aboreto Regular | 32 | 28 | 24 | −3% | 110% | "Where The Wild Things Wed", "REGISTRY", footer date |
| Header 5 | EB Garamond Medium | 28 | 24 | 22 | −1% | 120% | Info-card labels ("Date:", "Venue:") |
| Paragraph 1 | EB Garamond Regular | 32 | 28 | 26 | 0 | 120% | Hero text, story paragraphs, intro card |
| Paragraph 2 | EB Garamond Regular | 28 | 24 | 22 | −1% | 120% | Registry body, info-card values, travel text |
| Caption | Cormorant Garamond Medium | 14 | 14 | 14 | +10% | 120% | Date next to logo in nav ("June 23rd, 2025") |
| Link (nav) | Geist Regular, UPPERCASE | 14 | 14 | 14 | +10% | 120% | Nav links, MENU/CLOSE |
| Button | Geist Regular | 16 | 16 | 16 | +10% | 110% | Button labels (rendered uppercase) |

The display face Aboreto gives the "elegant, slightly art-deco caps" look. Body text is a classic Garamond serif.

---

## 4. Spacing & layout rhythm

- Base spacing steps: **10, 24, 30, 48, 96**. Section vertical padding is usually 48 or 96.
- Desktop content width: **1020–1024px** (side margins ≈128–130 on a 1280 canvas). Story text column: 806px.
- Tablet side padding: 36–48. Mobile side padding: **28** (content width 319 on 375).
- Corner radius: **10px** for cards/images (polaroid header 8px). Buttons are **pills** (radius 500).
- Buttons: height 68, padding 25, width 511 desktop (≈510 tablet), full content width on mobile (319) or 300.
- Nav: desktop/tablet 73 tall, padding 24×48. Left: J&J logo (40×34) + 30px gap + date in caption style.
  Right: HOME · OUR STORY · DETAILS · RSVP with 63px gaps. Mobile 57 tall, padding 16×24, right side "MENU".
- Footer: 303 tall on all breakpoints, padding 24 top/bottom, vertical gap 24 between logo (≈62×47) and date text.

---

## 3b. Components

**Nav (desktop/tablet)**: fixed at the top, bg `#44423E` 80%. White J&J monogram + caption date on the left,
uppercase Geist links on the right.
**Nav (mobile)**: bg `#EEEEEB`, black monogram + date on the left, "MENU" on the right. Tapping MENU opens a
full-width dropdown panel (`#EEEEEB`, 375×470) with big underlined EB Garamond 32 links HOME / OUR STORY / DETAILS
(gap 48) and an olive pill "RSVP" button. The MENU label becomes CLOSE. Transition: smart-animate 0.3s ease-out-cubic.
See `00-mobile-menu-open.png`.
**Button/Mauve (primary)**: pill, bg `#7D7662`, label `#EEEEEB` Geist 16 +10% tracking. Hover: bg `#49463E`, 0.3s.
**Button (secondary, beige)**: pill, bg `#E1DBCB`, black label. Hover: bg `#FFFFFF`.
**Footer**: bg `#E1DBCB`, centred black J&J monogram, below it "SATURDAY, / SEPTEMBER 20, 2025" in Aboreto 32.

---

## 5. Decorative elements

- **J&J monogram logo**: elegant swashy serif "J&J". SVGs are in `assets/logo-jj-*.svg`. The colour is set with
  `fill="var(--fill-0, black|white)"`, so set `--fill-0` or replace it.
- **Polaroid photos** (Our Story): the polaroid frame (and a handwritten date on the header one) is **baked into the
  image files**. They are tilted a few degrees with a soft drop shadow.
- **Photo cards** with dark overlays and centred serif uppercase labels.
- There are no botanical vector illustrations or drawn dividers. The "natural" feel comes entirely from the
  photography (wildflowers, tulips, dried flowers, countryside) and the muted olive/beige palette.
- Section "dividers" are full-bleed photo bands (Travel & Stay header) or a rounded photo block (image divider).

---

## 6. Animations & interactions

- **Appear on scroll (fade-in)**: most content fades in when it enters the viewport. Opacity 0 → 1, ease-out-cubic,
  duration 1s, delay 0–0.25s. Plays every time it enters the view (`playsOnce: false`).
  - Home link cards: fade + rise from `translateY(12px)`, delay 0.25s.
  - Home hero text: fade-in, 2s, delay 0.5s (custom cubic).
  - Registry content: fade-in, 1s, delay 0.1s.
  - Details: intro card, image divider, info section, travel header, info items, registry content: fade-in, 1s.
- **Scroll parallax**: the Home "Header section" (title band) has vertical scroll parallax, speed 0.3.
- **Hover**: link cards go to opacity 0.8 (0.3s ease-out-cubic). Olive button: `#7D7662` → `#49463E`.
  Beige button: `#E1DBCB` → `#FFFFFF`.
- **Mobile menu**: MENU ⇄ CLOSE, smart-animate 0.3s ease-out-cubic.
- Respect `prefers-reduced-motion` (the published CSS has a reduced-motion media query).

---

## 7. Assets (`/workspace/wedding-ref/assets/`)

These are the original images served by the published template. They are downscaled to max 2400px and saved as JPEG q86.
Photos are stock/Unsplash-style images (some layer names include Unsplash credits). **Use them only as style
reference.** For the real invitation, use Vlad & Dasha's own photos.

| File | Where used |
|---|---|
| `home-hero-wildflowers.jpg` | Home hero image (soft-focus wildflowers, blue-grey background) |
| `home-card-our-story-hands.jpg` | Home link card 1 "OUR STORY" (hands, dark, moody) |
| `home-card-the-details-pear-plate.jpg` | Home link card 2 "THE DETAILS" (pear on plate, linen) |
| `home-card-rsvp-and-details-image-divider-stone-roof.jpg` | Home link card 3 "RSVP" + Details image divider (stone house, sky) |
| `home-card-registry-flower-on-linen.jpg` | Home link card 4 "REGISTRY" (pressed flower on linen) |
| `registry-bg-tulips-in-vase.jpg` | Registry section background (all pages) |
| `our-story-polaroid-couple-on-couch-unsplash-andrea-riondino.jpg` | Our Story header polaroid (has frame + "06/10/19") |
| `our-story-polaroid-hand-with-flowers-unsplash-rochelle-lee.jpg` | Our Story polaroid pair, left (has frame) |
| `our-story-polaroid-balloons-sunset-unsplash-roland-deason.jpg` | Our Story polaroid pair, right (has frame) |
| `details-hero-cottage-garden-layer1.jpg`, `details-hero-cottage-garden-layer2.jpg` | Details hero (two stacked image fills: countryside cottage) |
| `details-travel-header-green-hills.jpg` | Details "TRAVEL & STAY" photo band |
| `details-travel-card1-dried-flowers-on-wall.jpg` | Details travel card 1 photo |
| `details-travel-card2-bedroom-mirror.jpg` | Details travel card 2 photo |
| `social-share-image.png` | Template social/OG image |
| `logo-jj-nav-desktop-white.svg` | Nav logo, desktop/tablet (white) |
| `logo-jj-nav-mobile-black.svg` | Nav logo, mobile (black) |
| `logo-jj-footer-desktop-black.svg`, `logo-jj-footer-tablet-black.svg`, `logo-jj-footer-mobile-black.svg` | Footer monogram |

---

## 8. Screenshots (`/workspace/wedding-ref/`)

Full pages:
- `00-full-home-desktop.png` (1280), `00-full-home-tablet.png` (800), `00-full-home-mobile.png` (375)
- `00-full-our-story-desktop.png`, `00-full-our-story-tablet.png`, `00-full-our-story-mobile.png`
- `00-full-details-desktop.png`, `00-full-details-tablet.png`, `00-full-details-mobile.png`
- `00-mobile-menu-open.png`: mobile menu expanded

Desktop sections:
- `01-home-nav-and-title.png`, `02-home-hero-image.png`, `03-home-link-cards.png`, `04-home-registry.png`, `05-footer.png`
- `06-our-story-header-polaroid.png`, `07-our-story-title-and-text.png`, `08-our-story-polaroids.png`, `09-our-story-closing-and-button.png`
- `10-details-hero.png`, `11-details-intro-card.png`, `12-details-image-divider.png`, `13-details-info-cards.png`,
  `14-details-travel-header.png`, `15-details-travel-cards.png`, `16-details-registry.png`

---

## 9. Adaptation hints for Vlad & Dasha's invitation

- Keep: the muted olive/beige/white palette, Aboreto display + EB Garamond body, pill buttons, photo cards with
  overlays, polaroid motif, fade-in on scroll, fixed translucent nav, beige footer with monogram.
- Replace: names → Влад & Даша. **Cyrillic check (done with fontTools):** Aboreto and Marcellus have **no Cyrillic glyphs**.
  EB Garamond, Cormorant Garamond and Geist do support Cyrillic. So Russian display headings need a Cyrillic
  substitute in the same spirit (e.g. a flared/engraved caps serif with Cyrillic), or the names can stay in Latin. Date → 28 августа 2027.
- The template has no RSVP form and no countdown. Add them in the same visual language (olive pill submit button,
  EB Garamond labels, #EEEEEB card backgrounds).
- Sections from the brief that map naturally: hero (Home title + hero image), story (Our Story), details/schedule
  (Details info cards), location/travel (Travel & Stay), registry (Registry band), footer.

---

## 10. Other files

- `reference-code.html`: plain HTML/CSS skeleton of the Home page. It uses the tokens, sizes and breakpoints above,
  plus an IntersectionObserver fade-in. I wrote it by hand from the node data. It is **not** a Figma code export.
  It was checked visually against the desktop and mobile Home screenshots and matches closely.
- `source-data-home.json`, `source-data-our-story.json`, `source-data-details.json`: the published site's raw page
  data (Figma node tree: sizes, paddings, fills, text styles, interactions/behaviors, asset map). Use it to check
  any exact value.

## 11. Caveats

- The Figma connector (`get_design_context`, `get_metadata`, `get_screenshot`, `download_assets`) returned
  "Looks like you don't have edit access to this file" for `v2YhQMSYlQrpu1vuSdGD4I`. Nothing in Figma was modified.
- The public link-preview thumbnail of the user's file shows, besides site frames, a board of personal photos.
  Those photos were not extracted. If the user's copy was edited away from the Community template, those edits
  are not reflected here.
- Scroll-triggered animations start hidden, and images are lazy-loaded. Some headless captures came out with blank
  sections. The saved screenshots were checked one by one and all show their full content.
