---
name: "Kathleen Celmins"
description: "A personal commonplace book with navy endpapers, Urbanist headings, and doodles in the margins."
colors:
  bg: "#F6F1EF"
  bg-deep: "#ECE5E2"
  endpaper: "#171F37"
  ink: "#171F37"
  ink-secondary: "#394058"
  ink-muted: "#4A5062"
  rule: "#CCC8C7"
  accent: "#004AAC"
  accent-deep: "#003983"
  on-accent: "#FFFFFF"
  pop: "#004AAC"
  gold: "#171F37"
  wave-ink: "#C4C6D1"
  highlight: "#DAE6FC"
  bg-dark: "#171F37"
  bg-deep-dark: "#202A45"
  endpaper-dark: "#10172A"
  ink-dark: "#F6F1EF"
  ink-secondary-dark: "#D7D9E1"
  ink-muted-dark: "#B4BED4"
  rule-dark: "#46516C"
  accent-dark: "#A8C8FF"
  accent-deep-dark: "#CDDFFF"
  on-accent-dark: "#171F37"
  pop-dark: "#A8C8FF"
  gold-dark: "#F6F1EF"
  wave-ink-dark: "#4C5877"
  highlight-dark: "#34476D"
typography:
  display:
    fontFamily: "Urbanist, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 750
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Urbanist, sans-serif"
    fontSize: "clamp(2.125rem, 4vw, 3rem)"
    fontWeight: 750
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Urbanist, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.7
  excerpt:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  ui-small:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.6
  code:
    fontFamily: "JetBrains Mono, SFMono-Regular, monospace"
    fontSize: "0.85em"
rounded:
  ui: "3px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "3rem"
  3xl: "4rem"
  4xl: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.ui}"
    padding: "0.6rem 1.1rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.on-accent}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.ui}"
    padding: "0.6rem 1.1rem"
  email-field:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ui}"
    padding: "0.6rem 0.8rem"
  navigation:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.ui-small}"
  post-row:
    textColor: "{colors.ink}"
    padding: "2rem 0"
  subscribe:
    padding: "2rem 0 0"
  theme-toggle:
    textColor: "{colors.ink-secondary}"
    width: "2.75rem"
    height: "2.75rem"
---

# Design System: Kathleen Celmins

## Overview

**Creative North Star: "A personal commonplace book"**

Chalk is the page background. Glow Navy is the main text color. Ocean Blue marks actions and the Boomp squiggle before Kathleen’s name. The home introduction sits on navy with light text. Dark mode uses navy surfaces and a lighter blue accent.

## Colors

The frontmatter lists the light and dark colors used by the site.

### Primary

`accent` colors links, primary controls, focus outlines, and selection. `accent-deep` is its hover state. `on-accent` colors text on the accent ground.

### Neutral

`bg` is the reading ground. `bg-deep` supports code. `endpaper` fills the home introduction. `ink`, `ink-secondary`, and `ink-muted` serve main text, support text, and dates. `rule` makes fine dividers.

The unsuffixed tokens are light values. Each `-dark` token replaces the same CSS role in dark mode. A saved light or dark choice takes priority over the system preference.

**The Theme Pair Rule.** Use the matching theme value for each color role. Keep the reading structure the same in both themes.

## Typography

Urbanist sets the site name, page and essay headings, and buttons. Source Serif 4 sets the reading text. Inter sets the navigation, forms and dates. JetBrains Mono sets code.

## Layout

The shared page has a maximum width of (1180px). Reading containers have a maximum width of (760px), including their padding. The normal horizontal inset is (2rem). The spacing scale runs from a small quarter-rem gap to a six-rem section gap.

The desktop home has two unequal columns. The endpaper column uses `minmax(19rem, calc((100vw - 1116px)/2 + 280px))`. Its introduction has a maximum width of (240px) and stays at (3rem) from the top while scrolling. The reading side has a maximum width of (816px) with (4rem) side padding.

- At (960px) and below, the endpaper column becomes (16rem). The reading side uses (2rem) side padding.
- At (768px) and below, the home stacks. The introduction stops sticking. It has a maximum width of (34rem). The reading side has a maximum width of (38rem) and (1.5rem) side padding. Post titles become (1.625rem). Home titles become (2.25rem). General reading containers use (1rem) side padding. The footer, archive grid, article navigation, and About header each become one column.
- At (520px) and below, the site name sits above the full navigation. Home titles become (2rem). The navigation links keep their (0.625rem) vertical padding.
- At (480px) and below, the email field and button stack.
- A (380px) header rule exists, but the later (520px) rule takes priority for its name size and horizontal padding.

## Elevation & Depth

The design has no shadows. Paper color fields, open space, and hand-drawn wavy lines separate the page parts. Color transitions take (180ms) with `cubic-bezier(0.16, 1, 0.3, 1)`. The legacy entrance animation classes are inert.

## Brand mark and doodles

The shared header pairs the Boomp squiggle with Kathleen’s name in Urbanist. Essay doodles and wavy dividers use the site palette. Each post keeps its assigned doodle. Motion follows the reader’s reduced-motion preference.

## Blog illustration character

Kathleen chose the golden lion from "Where does confidence come from?" as the recurring character for blog images on 2026-10-27.
Use him for new post images and for images added to older posts.
His face, oversized curly mane, golden coat, cream muzzle, and painted paper texture stay consistent.
His mood, pose, props, and setting change with each post.
Use the [character guide and approved reference](assets/characters/blog-lion/README.md) for every image.

## Share cards and icons

The site and essay share cards use Urbanist, the Boomp mark and the site palette. The site card includes Kathleen’s portrait. Essay cards keep their titles and doodles. The tab and home-screen icons use the Boomp mark in Ocean Blue on Chalk.

## Shapes

Controls, portraits, article images, and code blocks use small corners from the UI radius token. Inline code uses a (4px) radius. Post rows have no enclosing box or corner treatment. Rules remain thin and quiet.

## Components

### Gift guides

A post with `layout: gift-guide` uses a 1120px page and a 176px section navigation beside the reading column. Open rows group each gift's photo, title, prose, and named shop link. Photos fit inside a white 148px square; phones use 104px squares. At 850px and below, section links wrap above the list. The full introduction stays available in a native disclosure. This layout keeps the site's type, palette, themes, and plain Markdown source.

### Buttons

Primary buttons use the accent ground and on-accent text. Hover uses the deeper accent. Secondary buttons use clear grounds, ink text, and a rule border that changes to ink on hover. Both use Urbanist at weight 750. Small buttons use the label size and padding (0.4rem 0.8rem).

### Email field

The email field uses the reading ground, ink text, a rule border, and muted placeholder text. Focus changes the border to accent and adds a (2px) outline with a (2px) offset. The button has the same small corners. Disabled submission uses opacity (0.55). The form label remains available to screen readers.

### Navigation

The name and navigation share a slim bar with a bottom rule. Links use support ink and change to main ink on hover. The theme control is a (2.75rem) square with a line SVG icon. The footer uses the same page width and fine rule. Business links stay in its small link group.

### Post rows

Each complete entry is one link. The Urbanist title sits above the excerpt and small date. Hover changes the title to accent. Hover and keyboard focus underline it. The row uses a bottom rule and no shadow.

**The Open Page Rule.** Separate post entries with space and a fine bottom rule. Keep each entry on the reading ground.

### Archive pages

The archive index, each blog's page and each recovered post sit in the same reading column as the essays.
On a blog's page, each post's number hangs in the left margin in Ocean Blue Urbanist from 961px up, and sits above the date below that.

### Subscription

A top rule and space mark the form after the home feed. The heading is Urbanist at (1.5rem) with line height (1.35). Fine print uses the label role. The hidden subscription kicker is not a visible design element.

### Focus and skip link

Keyboard focus uses an accent outline (2px) with an offset (3px). The skip link appears at the top when focused. Post-title focus uses the same underline as hover.

## Do's and Don'ts

### Do:
- Do use the theme color roles for text, grounds, rules, and controls.
- Use Urbanist for titles and Source Serif 4 for reading.
- Do preserve visible keyboard focus and the full mobile navigation.

### Don't:
- Don't box the post feed into raised cards.
- Don't add motion outside the doodles, and keep every doodle animation inside the reduced-motion guard.
- Use the same Urbanist name and Boomp mark on every page.
- Don't place the subscription form before the writing on the home page.
