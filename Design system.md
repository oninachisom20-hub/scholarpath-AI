# 08 — Design System

---

## Design System Overview

The ScholarPath AI design system ensures consistency, accessibility, and a trustworthy visual identity across all 16 screens.

**Design Principle:** Every design decision must communicate: *"This platform is credible, intelligent, and built for you."*

---

## Brand Identity

### Brand Personality
- **Trustworthy** — like a reliable advisor, not a flashy tool
- **Intelligent** — demonstrates understanding of each student's unique situation
- **Encouraging** — honest but always constructive
- **Accessible** — designed for a 19-year-old with a mid-range Android phone

### Brand Voice
- Direct, not salesy
- Warm, not patronizing
- Specific, not vague
- Honest, not harsh

---

## Color Palette

### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| Blue 600 | `#2563EB` | Primary CTA, links, active states, fit score |
| Blue 700 | `#1D4ED8` | Hover states, pressed buttons |
| Blue 50 | `#EFF6FF` | Light backgrounds, info callouts |
| Blue 200 | `#BFDBFE` | Borders on info elements |

### Semantic Colors

| Name | Hex | Usage |
|------|-----|-------|
| Green 600 | `#16A34A` | Verified badge, success states, completed items |
| Green 50 | `#F0FDF4` | Success backgrounds |
| Amber 600 | `#D97706` | Needs review badge, warnings, approaching deadlines |
| Amber 50 | `#FFFBEB` | Warning backgrounds |
| Red 600 | `#DC2626` | Scam flag, error states, urgent deadlines |
| Red 50 | `#FEF2F2` | Error backgrounds |
| Grey 400 | `#9CA3AF` | Expired, inactive, disabled states |

### Neutral Colors

| Name | Hex | Usage |
|------|-----|-------|
| Slate 900 | `#0F172A` | Primary headings |
| Slate 700 | `#334155` | Body text |
| Slate 500 | `#64748B` | Secondary text, labels |
| Slate 300 | `#CBD5E1` | Borders, dividers |
| Slate 100 | `#F1F5F9` | Page backgrounds, alternate rows |
| Slate 50 | `#F8FAFC` | Card backgrounds |
| White | `#FFFFFF` | Card surfaces, inputs |

### Color Usage Rules

- **Never** use red for anything that is not an error, scam flag, or urgent warning
- **Always** pair semantic colors with a light background variant (e.g., green text on green-50 background)
- **Ensure** 4.5:1 minimum contrast ratio for all text against its background
- **Avoid** using more than 3 colors on a single screen

---

## Typography

### Font Stack

| Role | Font | Weight | Size |
|------|------|--------|------|
| Display / Headings | DM Sans | 700 (Bold) | Variable |
| Body Text | DM Sans | 400 (Regular) | 16px |
| Labels / Captions | DM Sans | 500 (Medium) | 12–14px |
| Score Numbers | Fraunces | 700 (Bold) | Variable |
| Code / Technical | JetBrains Mono | 400 | 14px |

### Type Scale

| Name | Size | Line Height | Weight | Use |
|------|------|-------------|--------|-----|
| Display XL | 48px | 1.1 | 700 | Hero headline |
| Display L | 36px | 1.2 | 700 | Page titles |
| Heading 1 | 28px | 1.3 | 700 | Section headers |
| Heading 2 | 22px | 1.35 | 700 | Sub-section headers |
| Heading 3 | 18px | 1.4 | 600 | Card titles |
| Body L | 18px | 1.6 | 400 | Long-form content |
| Body M | 16px | 1.6 | 400 | Default body text |
| Body S | 14px | 1.5 | 400 | Secondary text |
| Caption | 12px | 1.4 | 500 | Labels, timestamps |
| Score | 56px | 1 | 700 | Fit score, readiness score |

### Typography Rules

- Maximum 2 font families on any screen
- Minimum 16px for all body text (accessibility)
- Line height minimum 1.5 for body text
- Maximum 70 characters per line for readability
- Never use all caps for anything longer than 3 words

---

## Spacing System

Base unit: **8px**

| Token | Value | Use |
|-------|-------|-----|
| space-1 | 4px | Micro gaps (icon to label) |
| space-2 | 8px | Tight spacing within components |
| space-3 | 12px | Between related elements |
| space-4 | 16px | Standard component padding |
| space-5 | 24px | Section padding, card padding |
| space-6 | 32px | Between sections on mobile |
| space-8 | 40px | Large section gaps |
| space-10 | 48px | Page-level spacing |
| space-12 | 64px | Hero sections |

---

## Border Radius

| Token | Value | Use |
|-------|-------|-----|
| radius-sm | 4px | Tags, badges |
| radius-md | 8px | Inputs, small cards |
| radius-lg | 12px | Cards, panels |
| radius-xl | 16px | Large cards, modals |
| radius-2xl | 24px | Bottom sheets |
| radius-full | 9999px | Buttons, pills, avatars |

---

## Shadow System

| Token | Value | Use |
|-------|-------|-----|
| shadow-sm | `0 1px 2px rgba(0,0,0,0.05)` | Subtle card lift |
| shadow-md | `0 2px 8px rgba(0,0,0,0.06)` | Standard cards |
| shadow-lg | `0 4px 16px rgba(0,0,0,0.08)` | Elevated cards, modals |
| shadow-score | `0 8px 32px rgba(37,99,235,0.15)` | Score rings, CTA buttons |

---

## Component Library

### Button

#### Primary Button
```
Background: Blue 600 (#2563EB)
Text: White, DM Sans, 16px, weight 600
Padding: 14px 24px
Border radius: radius-full (pill shape)
Min width: 120px
Hover: Blue 700 (#1D4ED8)
Active: scale(0.98)
Disabled: Grey 300, cursor not-allowed
```

#### Secondary Button
```
Background: White
Border: 2px solid Blue 600
Text: Blue 600, 16px, weight 600
Padding: 14px 24px
Border radius: radius-full
Hover: Blue 50 background
```

#### Ghost Button
```
Background: Transparent
Border: 1px solid Slate 300
Text: Slate 700, 16px, weight 500
Padding: 12px 20px
Border radius: radius-md
```

#### Danger Button
```
Background: Red 600
Text: White
Use only for destructive actions (delete, withdraw)
```

### Input Field

```
Border: 2px solid Slate 300
Border radius: radius-md (8px)
Padding: 14px 16px
Font: DM Sans, 16px
Focus: Border Blue 600, shadow-score
Error: Border Red 600, Red 50 background
Disabled: Slate 100 background, Slate 400 text
```

### Scholarship Card

```
Background: White
Border: 1px solid Slate 200
Border radius: radius-lg (12px)
Padding: space-5 (24px)
Shadow: shadow-md
Hover: shadow-lg, border Blue 200
Cursor: pointer

Contains:
- Institution name (Caption, Slate 500)
- Scholarship name (Heading 3, Slate 900)
- Country flag + name (Body S)
- Fit score badge (color-coded)
- Legitimacy badge (icon + label)
- Coverage type (Body S, Slate 600)
- Deadline (Body S, color-coded by urgency)
- Bookmark icon (right-aligned)
```

### Legitimacy Badge

```
Verified:     Green background (#DCFCE7), Green text (#16A34A), ✓ icon
Needs Review: Amber background (#FEF9C3), Amber text (#D97706), ⚠ icon
Likely Scam:  Red background (#FEE2E2), Red text (#DC2626), ✗ icon
Expired:      Grey background (#F3F4F6), Grey text (#6B7280), 🔒 icon

Size: 12px text, 24px height, 8px horizontal padding, radius-sm
```

### Score Ring

```
Size options: 64px (small), 96px (medium), 128px (large)
Track color: Slate 200
Fill color: Green (71-100%), Amber (41-70%), Red (0-40%)
Animation: Draws from 0 to value on mount (0.6s ease-out)
Center text: Score value in Fraunces Bold
Below ring: Score label in Caption
```

### Progress Bar (Onboarding)

```
Height: 4px
Track: Slate 200
Fill: Blue 600
Border radius: full
Animated fill transition: 0.3s ease
Step indicator: dots or numbered circles above bar
```

### Filter Pill

```
Background: Slate 100 (inactive), Blue 600 (active)
Text: Slate 600 (inactive), White (active)
Border: 1px solid Slate 300 (inactive), none (active)
Padding: 8px 16px
Border radius: radius-full
Font: 14px, weight 500
```

### Alert / Callout Box

```
Structure: Colored left border (4px) + light background
Border color matches semantic color (green/amber/red/blue)
Background: 50-variant of semantic color
Padding: space-4 (16px) space-5 (24px)
Icon: Left-aligned, matches semantic color
Title: Heading 3, Slate 900
Body: Body S, Slate 700
```

---

## Icon System

**Library:** Phosphor Icons (regular weight, 24px default)

| Icon | Use |
|------|-----|
| `CheckCircle` | Verified, complete |
| `Warning` | Needs review, caution |
| `XCircle` | Scam, error, failed |
| `Clock` | Deadline, time |
| `BookmarkSimple` | Save scholarship |
| `BookmarkFill` | Saved scholarship |
| `MagnifyingGlass` | Search |
| `Student` | Profile, user |
| `Trophy` | Scholarship won |
| `ArrowRight` | Navigate forward |
| `CaretDown` | Expand, dropdown |
| `Globe` | International, country |
| `Envelope` | Email |
| `Bell` | Notification |
| `Star` | Fit score, rating |

**Rules:**
- Always use consistent icon weight (regular or bold — never mixed)
- Always pair icons with text labels (no icon-only interactive elements)
- Minimum 44px tap target for all interactive icons on mobile

---

## Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile S | 320px | Single column, full-width cards |
| Mobile M | 390px | **Primary design target** |
| Mobile L | 430px | Single column, slightly more padding |
| Tablet | 768px | 2-column for card grids |
| Desktop | 1280px | 3-column for card grids, side panel visible |
| Desktop L | 1440px | **Primary desktop design target** |

**Rule:** Design mobile (390px) first. Then adapt to desktop (1440px). Never design desktop only.

---

## Animation & Motion

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Page transitions | Fade + slide up | 300ms | ease-out |
| Score ring draw | Draw from 0 | 600ms | ease-out |
| Card hover | shadow shift | 200ms | ease |
| Button press | scale(0.98) | 100ms | ease |
| Skeleton loading | shimmer | 1200ms | linear, infinite |
| Bookmark save | bounce + color | 300ms | spring |
| Toast notification | slide in from top | 250ms | ease-out |
| Progress bar fill | width transition | 300ms | ease |

**Rules:**
- Respect `prefers-reduced-motion` — disable all animations if set
- No animations purely for decoration — every animation must communicate meaning
- Keep animations under 500ms to avoid feeling sluggish

---

## Accessibility Requirements

| Requirement | Standard |
|-------------|---------|
| Color contrast (text) | Minimum 4.5:1 (WCAG AA) |
| Color contrast (large text) | Minimum 3:1 |
| Interactive target size | Minimum 44x44px on mobile |
| Focus states | Visible, 2px Blue 600 outline |
| Image alt text | Required for all images |
| Form labels | All inputs must have visible labels |
| Error messages | Must not rely on color alone |
| Screen reader | Semantic HTML, ARIA labels where needed |
| Keyboard navigation | All interactive elements reachable by tab |
