# DESIGN.md — apple-iphone-18-pro-dark

Source: https://styles.refero.design/style/40be36d7-7fe6-4451-9f2d-7ceccfd43be8

**North star:** Midnight hardware gallery. Treat each section as a dark, museum-like plinth for one precisely lit product detail, with typography and blue controls operating as restrained labels around it.

**Theme:** dark

## Colors
- `#000000` **Obsidian** — Hero canvas, full-bleed media stages, feature-tile backgrounds, and dark product controls
- `#0e0e0e` **Graphite** — Raised navigation and near-black control surfaces
- `#1d1d1f` **Carbon** — Charcoal content bands, comparison panels, and dark text on white sections
- `#333336` **Steel** — Hairline card borders, translucent control fills, and dark chrome
- `#6e6e73` **Slate** — Input outlines, secondary dividers, and subdued interface text
- `#86868b` **Ash** — Muted explanatory copy, inactive labels, and subdued metadata
- `#f5f5f7` **Porcelain** — Primary text on dark surfaces and pale alternate section backgrounds
- `#ffffff` **White** — High-contrast dark-surface text, bright comparison cards, and icon details
- `#0071e3` **Apple Blue** — Filled Buy and Learn More controls — a concentrated blue punctuates the otherwise monochrome purchase path
- `#2997ff` **Electric Link** — Links on black and charcoal surfaces, including inline learning paths and section navigation
- `#0066cc` **Cobalt Link** — Links on pale surfaces and footer-like utility contexts
- `#b64400` **Copper New** — Small New labels and release-status annotations
- `#ffd500` **Optical Yellow** — Technical camera-spec emphasis within product storytelling

## Type scale
- utility-nav: SF Pro Text 12px / 400, line-height 1.33, tracking -0.12px
- body: SF Pro Text 14px / 400, line-height 1.29, tracking -0.224px
- body-strong: SF Pro Text 14px / 600, line-height 1.29, tracking -0.224px
- section-nav: SF Pro Text 17px / 500, line-height 1.47, tracking -0.374px
- product-label: SF Pro Display 19px / 600, line-height 1.21, tracking 0.228px
- feature-stat: SF Pro Display 28px / 600, line-height 1, tracking 0.196px
- hero-product-name: SF Pro Display 32px / 600, line-height 1.13, tracking 0.128px
- display: SF Pro Display 80px / 600, line-height 1.05, tracking -1.2px
- display-xl: SF Pro Display 96px / 600, line-height 1.04, tracking -1.44px

## Spacing & radius
```json
{
  "radius": {
    "cards": "28px",
    "links": "10px",
    "pills": "9999px",
    "images": "28px",
    "inputs": "980px",
    "buttons": "170px",
    "navigation": "20px",
    "compactButtons": "36px"
  },
  "elementGap": "4px",
  "sectionGap": "24px",
  "cardPadding": "16px",
  "pageMaxWidth": null
}
```

## Components
- **Global Utility Navigation** (44px-tall global product navigation): Use a #000000 bar with compact SF Pro Text at 12px/400, -0.12px tracking, and rgba(255,255,255,0.8) labels. Keep logo and utility glyphs #cccccc; opened dark navigation uses #161617 with a 20px radius where it becomes contained.
- **Upgrade Announcement Strip** (Global promotional message): Set the strip on #1d1d1f with 14px/400 SF Pro Text in #f5f5f7, 20px line-height, and -0.224px tracking. Render embedded links in Electric Link #2997ff.
- **Product Section Navigation** (Sticky local product header): Use a #0e0e0e contained bar with a 20px radius and a 1px #282828 keyline. Product name is SF Pro Display 19px/600, #f5f5f7; section links use SF Pro Text 17px/500, 25px line-height, and -0.374px tracking.
- **Blue Purchase Pill** (Filled purchase control): Fill with Apple Blue #0071e3, set white SF Pro Text at 12px/400 with 16px line-height and -0.12px tracking, and use a 170px radius. Compact instances use 7px vertical and 14px horizontal padding.
- **Dark Pricing Capsule** (Hero price and financing disclosure): Use rgba(66,66,69,0.72) fill with rgba(255,255,255,0.8) text and a 36px radius. Pair it directly with the Blue Purchase Pill rather than turning every hero action into a blue block.
- **Outlined Explore Pill** (Secondary local-navigation control): Use transparent fill, #f5f5f7 text, a 1px #6e6e73 outline, and a 9999px radius. Keep the label in SF Pro Text at 12px/400, 16px line-height, with -0.12px tracking.
- **Hero Product Stage** (Full-bleed product reveal): Place photorealistic hardware on an uninterrupted #000000 stage. Use #f5f5f7 SF Pro Display product name at 32px/600, 36px line-height, and a 80px/600, 84px-line-height display statement with -1.2px tracking; position pricing controls along the lower edge.
- **Highlights Media Frame** (Large feature-film or camera demonstration): Use a contained cinematic image or video with a 28px radius and no drop shadow. Overlay #f5f5f7 SF Pro Display messaging directly over dark imagery; playback pagination lives in a translucent #333336 pill.
- **Feature Metric Tile** (Product capability module): Use #000000 fill and a 28px radius with no shadow. Center product crop or technical iconography with #f5f5f7 SF Pro Display at 28px/600, 28px line-height, 0.196px tracking, plus supporting #86868b SF Pro Text.
- **Upgrade Comparison Panel** (Device comparison workspace): Set the parent panel on #1d1d1f with a 28px radius and no shadow. Use #f5f5f7 SF Pro Display at 40px or larger for the comparison statement, #86868b for support text, and arrange black 28px feature tiles in a multi-column grid.
- **Device Selector Input** (Comparison device picker): Use rgba(255,255,255,0.04) fill, a 1px #6e6e73 border, #f5f5f7 input text, 980px radius, and 24px left / 45px right padding. Apply a 1px Apple Blue #0071e3 focus outline with a 1px offset.
- **New Release Marker** (Small status label): Render as text-only Copper New #b64400 in SF Pro Text 12px/600, 16px line-height, and -0.12px tracking. Do not place it in a colored badge container.
- **Pale Comparison Card** (Light-mode product comparison surface): Use #ffffff fill, #1d1d1f text, a 28px radius, and no shadow. Preserve the same 16px internal spacing rhythm as dark tiles; use Cobalt Link #0066cc for links.

## Layout
The page is a long, full-bleed dark product narrative under a compact global utility bar, a 72px announcement strip, and a contained local product-navigation bar. The opening screen is an Obsidian hardware stage: a centered phone render dominates the upper field while product name, oversized slogan, pricing capsule, and Buy pill anchor the lower edge. Subsequent sections switch to Carbon bands with contained headers and wide 28px media frames, then move into a large rounded comparison panel with a multi-column grid of black feature tiles. Content remains spacious at the page level but tightly composed inside media overlays and feature modules; white comparison surfaces appear later as deliberate visual resets rather than alternating page bands.

## Do
- Use Obsidian #000000 for full-bleed product reveals and Feature Metric Tile backgrounds.
- Set dark-surface headlines in Porcelain #f5f5f7; use Ash #86868b for supporting copy.
- Use SF Pro Display 80px/600 with 84px line-height and -1.2px tracking for hero-scale statements.
- Use 28px corners for media frames, comparison panels, and feature tiles.
- Reserve Apple Blue #0071e3 filled pills for Buy and Learn More controls.
- Use Electric Link #2997ff for links on Carbon #1d1d1f or Obsidian #000000 surfaces and Cobalt Link #0066cc on White #ffffff surfaces.
- Keep local product navigation at 20px radius and global utility navigation at 44px height.

## Don't
- Do not use shadows on product media, cards, or comparison tiles; retain 28px shape separation instead.
- Do not use Apple Blue #0071e3 as a general section background or feature-card fill.
- Do not round feature tiles below 28px or replace purchase pills with rectangular buttons.
- Do not use White #ffffff as the default dark-surface headline color when Porcelain #f5f5f7 is available.
- Do not set hero display text in SF Pro Text or above the measured 96px/600 display treatment.
- Do not use Copper New #b64400 for error messages, purchase controls, or large headings.
- Do not introduce gradients beyond the Carbon #1d1d1f-to-Obsidian #000000 section fade.
