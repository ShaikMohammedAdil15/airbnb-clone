---
name: airbnb-clone
description: Skill configuration for building and maintaining the Airbnb clone listing page. Defines code quality standards, component patterns, and project conventions for AI-assisted development.
---

# Airbnb Clone Development Skill

## Project Overview
This is a pixel-perfect Airbnb listing page clone built with Next.js 15 (App Router), vanilla CSS Modules, and Figtree font. The project implements three views: Listing Page, Photo Tour, and Lightbox.

## Code Standards

### Component Pattern
- All interactive components must use `'use client'` directive
- CSS Modules for scoped styling (`.module.css`)
- Props destructuring in function parameters
- Use `useCallback` for event handlers passed as props
- Use `useEffect` cleanup for event listeners

### Accessibility Requirements
- All dialogs/modals: `role="dialog"`, `aria-modal="true"`, `aria-label`
- Focus trap in overlays
- Keyboard navigation: Escape to close, Arrow keys where applicable
- `focus-visible` styling on all interactive elements
- Descriptive `alt` text on all images
- Semantic HTML: `<main>`, `<section>`, `<header>`, `<footer>`, `<nav>`

### CSS Conventions
- Use design tokens (CSS custom properties) from `globals.css`
- 8px spacing grid
- Airbnb color palette: #ff385c (primary), #222222 (text), #6a6a6a (secondary)
- Border: 1px solid #dddddd
- Border-radius: 8px (buttons), 12px (cards)
- Transitions: 150ms ease (hover), 200ms ease (normal), 300ms ease-out (overlays)

### File Organization
```
src/
├── app/           # Pages and layouts
├── components/    # Feature components (PascalCase directories)
│   ├── ComponentName/
│   │   ├── ComponentName.js
│   │   └── ComponentName.module.css
│   └── shared/    # Shared utilities (Icons, etc.)
└── data/          # Static data files
```

### SVG Icons
- All icons in `components/shared/Icons.js`
- Named exports, configurable `size` and `className` props
- Thin-line style (strokeWidth 1.5-2) matching Airbnb aesthetic
- `currentColor` for color inheritance

## Quality Checklist
- [ ] No hardcoded colors — use CSS variables
- [ ] No inline styles except dynamic values (e.g., progress bar width)
- [ ] All buttons have aria-label if icon-only
- [ ] All sections use semantic headings (h1 > h2 > h3)
- [ ] Modal overlays lock body scroll
- [ ] Keyboard navigation works for all interactive elements
