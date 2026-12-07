# DESIGN.md — apple-iphone-duo-light

Source: https://styles.refero.design/style/a73148b9-449b-42cd-9f38-86ef694f500e

**North star:** foldable device in a white gallery. Center product renders as the visual event, with typography and blue controls kept deliberately quiet around it.

**Theme:** light

## Colors
- `#ffffff` **Gallery White** — Primary page canvas, hero background, product story sections, and feature-card surfaces
- `#f5f5f7` **Studio Mist** — Alternate full-width section background, feature-stage backdrop, footer surface, and muted content blocks
- `#fafafc` **Paper Frost** — Opened global-navigation surface and secondary pale fill
- `#d6d6d6` **Hairline Silver** — 1px dividers, restrained control outlines, and subtle separators
- `#e6e6e8` **Control Gray** — Disabled control fills, subdued utility surfaces, and single-pixel navigation edge treatment
- `#1d1d1f` **Ink** — Headlines, primary body copy, navigation labels, and dark utility icons
- `#707070` **Slate** — Secondary copy, legal text, subdued navigation content, and low-emphasis glyphs
- `#86868b` **Steel** — Input outlines, inactive indicators, and fine outlined-control edges
- `#0066cc` **Apple Blue** — Inline links, section links, and blue text controls — a precise blue punctuation against monochrome product storytelling
- `#0071e3` **Pricing Blue** — Filled pricing and learn-more controls — the brighter blue reserves visual urgency for compact conversion moments
- `#b64400` **Launch Orange** — Small launch-status labels such as new-product markers

## Type scale
- global-nav: SF Pro Text 12px / 400, line-height 1, tracking -0.12px
- compact-control: SF Pro Text 12px / 400, line-height 1.33, tracking -0.12px
- body-small: SF Pro Text 14px / 400, line-height 1.29, tracking -0.224px
- body: SF Pro Text 17px / 400, line-height 1.47, tracking -0.374px
- feature-copy: SF Pro Text 17px / 400, line-height 1.24, tracking -0.374px
- product-nav-title: SF Pro Display 19px / 600, line-height 1.21, tracking 0.228px
- product-kicker: SF Pro Display 21px / 600, line-height 1, tracking 0.231px
- feature-heading: SF Pro Display 40px / 600, line-height 1, tracking 0px
- hero-display: SF Pro Display 80px / 600, line-height 1.05, tracking -1.2px

## Spacing & radius
```json
{
  "radius": {
    "cards": "28px",
    "links": "10px",
    "pills": "36px",
    "badges": "0px",
    "images": "28px",
    "inputs": "980px",
    "buttons": "9999px",
    "navigation": "20px"
  },
  "elementGap": "20px",
  "sectionGap": "90px",
  "cardPadding": "28px",
  "pageMaxWidth": null
}
```

## Components
- **Global Store Navigation** (Persistent utility navigation): A 44px-tall white navigation bar with Apple glyph, compact SF Pro Text 12px/400 links, and rgba(0,0,0,0.8) labels. Keep controls unboxed; opened navigation uses #fafafc with a 1px #e6e6e8 edge and blur(20px).
- **Product Local Navigation** (Product-page header and conversion controls): A white local bar carries the product name in SF Pro Display 19px/600 and compact right-aligned pill controls. Use a 20px container radius where the local bar is floated over the page, with #d6d6d6 as the hairline boundary.
- **Outlined Explore Pill** (Secondary product-navigation control): Use transparent fill, #1d1d1f text, a 1px #86868b outline, and a 9999px radius. Set compact SF Pro Text 12px/400 type with 16px line height; do not give this secondary control a colored fill.
- **Pricing Blue Pill** (Filled conversion control): Use #0071e3 fill with #ffffff SF Pro Text 12px/400 at 16px line height and -0.12px tracking. Set a 9999px radius; this blue treatment stays compact inside the product bar and floating pricing callout.
- **Hero Product Stage** (Launch introduction): Set a #ffffff full-bleed visual stage with centered product name in SF Pro Display 21px/600, then an 80px/600 display statement at 84px line height and -1.2px tracking. Place the foldable-device render directly beneath the text without a containing card.
- **Floating Pricing Callout** (Purchase context over product imagery): Float a #ffffff rounded 28px capsule near the lower product render with 14px/600 #1d1d1f pricing text and compact secondary copy. Keep the blue Pricing Blue pill inside the callout; do not use drop shadows.
- **Section Anchor Navigation** (In-page feature navigation): Render a horizontal list of SF Pro Text 17px/500 labels at 25px line height and -0.374px tracking in #1d1d1f. Use transparent backgrounds, 28px vertical padding, and no card or underline treatment.
- **Highlights Stage** (Feature-carousel section): Use #f5f5f7 as the full section background, with a large #1d1d1f section heading and an Apple Blue text link aligned opposite it. Feature slides are #ffffff 28px-radius cards with no shadow.
- **Feature Media Card** (Product-detail showcase): Use a #ffffff surface, 28px radius, no border, and no shadow. Center the device render with an SF Pro Display 24px/600 or 40px/600 feature statement above it; media may crop beyond the card edge.
- **Carousel Playback Control** (Highlights media control): Use a translucent control track based on rgba(210,210,215,0.64), 36px radius, and subdued rgba(0,0,0,0.56) glyphs. Keep slide dots and pause control grouped in a small pill rather than adding visible card chrome.
- **Editorial Feature Block** (Long-form product story): Place a small #1d1d1f SF Pro Display kicker above a large left-aligned display statement, followed by SF Pro Text 17px/400 body copy at approximately 21px line height and -0.374px tracking. The accompanying hardware image is oversized and allowed to enter from the opposite side.
- **Rounded Search Input** (Global navigation search): Use #ffffff fill, #1d1d1f 13px Arial text, 24px left padding, 45px right padding, a 1px #86868b outline, and a 980px radius. Keep the default field visually absent until expanded from navigation.
- **Launch Status Label** (New-product annotation): Use #b64400 SF Pro Text 12px/600 with 16px line height and -0.12px tracking. Leave it as plain text with no pill background or border.

## Layout
The page begins with a compact global store navigation above a product-local navigation bar, then opens into a centered white hero with stacked product label, oversized headline, preorder copy, a dominant foldable-phone render, and a floating pricing capsule. Storytelling proceeds through a light-gray #f5f5f7 highlights band with a horizontally advancing set of large white 28px-radius media cards, followed by wide white editorial sections that pair left-aligned text blocks with oversized product imagery entering from the right or below. Section headers introduce each chapter, while an in-page horizontal anchor navigation supports long-form scrolling; the page is spacious, image-led, and does not rely on visible grid lines or conventional card stacks.

## Do
- Use #ffffff as the default product-story canvas and reserve #f5f5f7 for full-width feature bands and footer regions.
- Set display hero statements in SF Pro Display 80px/600, 84px line height, and -1.2px tracking.
- Use SF Pro Text 17px/400 with -0.374px tracking for feature paragraphs and in-page navigation at 17px/500.
- Use 28px radius for feature cards and contained media; keep those cards shadowless.
- Use #0071e3 only for compact filled conversion pills with #ffffff 12px SF Pro Text.
- Use #0066cc for inline links and textual section links rather than turning every navigation item blue.
- Space major storytelling sections by 90px and use 20px gaps between related interface elements.

## Don't
- Do not add gradients; product imagery supplies the page’s color and visual depth.
- Do not use shadows on feature cards, editorial blocks, or floating pricing capsules.
- Do not replace the 28px feature-card radius with 8px, 12px, or square corners.
- Do not use #0071e3 as a large hero background or a universal filled button color.
- Do not set hero headlines in bold 700 or wider tracking than -1.2px at 80px.
- Do not introduce colored status pills for launch labels; use bare #b64400 12px text.
- Do not place dense boxed UI panels over the product renders; keep #ffffff space around hardware imagery.
