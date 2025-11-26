# Ariel Ventures Website - Design Changes Log

**Date**: November 25, 2025
**Version**: 1.0

---

## Summary of Changes

This document outlines the design decisions and changes made to the Ariel Ventures website for consistency across all pages.

---

## Header

### Final Design
- **Height**: `h-24` (96px)
- **Background**: `bg-white/98 backdrop-blur-md`
- **Border**: `border-b border-gray-100 shadow-sm`
- **Position**: Fixed at top (`fixed top-0 left-0 right-0 z-50`)

### Logo
- **Size**: `h-20 w-auto` (280x80px)
- **Priority loading**: Yes

### Navigation
- **Desktop**: Simple horizontal links with hover effects
- **Mobile**: Hamburger menu with collapsible panel
- **Link Style**: `text-[#1a365d] hover:text-[#d69e2e] font-semibold px-4 py-3 rounded-lg hover:bg-[#f8fafc]`
- **Mobile Link Style**: Gold bullet point indicator (`w-2 h-2 bg-[#d69e2e] rounded-full`)

### Removed Elements
- ~~Top bar with contact info~~
- ~~Phone icon~~
- ~~Contact Us button~~
- ~~Services dropdown/submenus~~
- ~~Get Started button~~

---

## Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Navy | `#1a365d` | Headers, buttons, text |
| Secondary Navy | `#2c5282` | Hover states, gradients |
| Accent Gold | `#d69e2e` | CTAs, highlights, badges |
| Light Gold | `#ecc94b` | Hover state for gold |
| Text Dark | `#475569` | Body text |
| Text Light | `#64748b` | Secondary text |
| Background | `#f8fafc` | Section backgrounds |
| Light Gray | `#f1f5f9` | Gradient backgrounds |

---

## Typography

### Headings
- **H1**: `text-4xl md:text-5xl lg:text-6xl font-bold`
- **H2**: `text-3xl md:text-4xl lg:text-5xl font-bold`
- **Section Label**: `text-[#d69e2e] font-semibold text-sm uppercase tracking-wider`

### Body Text
- **Large**: `text-xl md:text-2xl text-gray-200 leading-relaxed`
- **Regular**: `text-lg text-[#475569] leading-relaxed`
- **Small**: `text-sm text-[#64748b]`

---

## Section Padding

### Standard Sections
```css
py-12 lg:py-16
```

### Hero Sections (Inner Pages)
```css
pt-32 pb-20  /* Account for fixed header */
```

### Homepage Hero
```css
min-h-screen flex items-center pt-32
```

---

## Component Patterns

### Buttons

**Primary Gold CTA**
```html
bg-[#d69e2e] hover:bg-[#ecc94b] text-[#1a365d] font-semibold px-8 py-4 rounded-lg transition-all hover:-translate-y-1 shadow-lg
```

**Primary Navy CTA**
```html
bg-[#1a365d] hover:bg-[#2c5282] text-white font-semibold px-6 py-3 rounded-lg transition-all hover:-translate-y-1
```

**Ghost/Outline Button**
```html
bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1a365d] font-semibold px-8 py-4 rounded-lg transition-all
```

### Cards
```html
bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#d69e2e]/30 transition-all duration-300 hover:-translate-y-1
```

### Badge (Glass Effect)
```html
inline-flex items-center gap-3 bg-white/15 backdrop-blur-md border border-white/30 text-white px-5 py-2.5 rounded-full text-sm font-medium
```

### Section Label
```html
<span class="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-4">
  Section Title
</span>
```

---

## Hero Section Pattern (Inner Pages)

```tsx
<section className="relative pt-32 pb-20 overflow-hidden">
  <div className="absolute inset-0">
    <Image src="/hero-[page].jpg" alt="Description" fill className="object-cover" priority />
    <div className="absolute inset-0 bg-gradient-to-br from-[#1a365d]/90 to-[#2c5282]/85" />
  </div>
  <div className="container-custom relative z-10">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl"
    >
      <span className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-4">
        Page Label
      </span>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
        Page Title
      </h1>
      <p className="text-xl text-gray-200 leading-relaxed">
        Page description text here.
      </p>
    </motion.div>
  </div>
</section>
```

---

## Grid Layouts

### 2-Column (About style)
```html
grid lg:grid-cols-2 gap-8 lg:gap-16 items-center
```

### 3-Column (Services)
```html
grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8
```

### 4-Column (Stats)
```html
grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12
```

---

## Footer

### Current Design (Minimal)
- Simple copyright only
- Background: `bg-[#1a365d]`
- Padding: `py-6`
- Text: `text-gray-400 text-sm text-center`

```tsx
<footer className="bg-[#1a365d] text-white">
  <div className="container-custom py-6">
    <p className="text-gray-400 text-sm text-center">
      © 2025 Ariel Ventures, LLC. All rights reserved.
    </p>
  </div>
</footer>
```

---

## Animation Patterns (Framer Motion)

### Fade In Up
```tsx
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5 }}
```

### Staggered Children
```tsx
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, margin: "-50px" }}
transition={{ duration: 0.5, delay: index * 0.1 }}
```

### Slide In (Left/Right)
```tsx
// From Left
initial={{ opacity: 0, x: -30 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6 }}

// From Right
initial={{ opacity: 0, x: 30 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6 }}
```

---

## Responsive Breakpoints

| Breakpoint | Width | Usage |
|------------|-------|-------|
| Default | < 640px | Mobile (stacked layouts) |
| `sm:` | ≥ 640px | Small tablets |
| `md:` | ≥ 768px | Tablets (2-column grids) |
| `lg:` | ≥ 1024px | Desktop (full layouts) |
| `xl:` | ≥ 1280px | Large desktop |

---

## Icons (Lucide React)

Common icons used:
- `ArrowRight` - CTAs, links
- `Building2` - NMTC, buildings
- `Globe` - International
- `TrendingUp` - Growth, economics
- `Receipt` - Tax credits
- `Home` - Real estate
- `Monitor` - Software
- `Phone`, `Mail`, `MapPin` - Contact
- `Menu`, `X` - Mobile navigation
- `Target`, `Briefcase`, `Shield`, `Handshake` - Feature highlights

---

## Checklist for New Pages

- [ ] Use `pt-32` for hero to account for fixed header
- [ ] Include section label in gold (`text-[#d69e2e]`)
- [ ] Use consistent heading sizes
- [ ] Apply standard section padding (`py-12 lg:py-16`)
- [ ] Use responsive grid patterns
- [ ] Add Framer Motion animations
- [ ] Ensure mobile responsiveness
- [ ] Use `container-custom` for content width
- [ ] Follow color palette strictly
- [ ] Test at 320px mobile width

---

## Files Modified (Nov 25, 2025)

1. `src/components/layout/Header.tsx` - Simplified navigation
2. `src/components/layout/Footer.tsx` - Minimal copyright only
3. `src/components/sections/Hero.tsx` - Glass effect badge
4. `src/components/sections/Stats.tsx` - Reduced padding
5. `src/components/sections/About.tsx` - Project-type highlights
6. `src/components/sections/ServicesPreview.tsx` - Removed redundant text
7. `src/components/sections/CTA.tsx` - Reduced padding
8. `src/data/siteData.ts` - Removed Services submenus from navigation
