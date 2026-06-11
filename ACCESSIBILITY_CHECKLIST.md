# 20 — Accessibility Checklist

> Use this checklist during design reviews and before finalizing any screen. Target: WCAG 2.1 AA compliance throughout.

---

## Global Checklist (Apply to Every Screen)

### Color & Contrast

- [ ] All body text has a minimum contrast ratio of **4.5:1** against its background
- [ ] All large text (18px+ regular or 14px+ bold) has a minimum contrast ratio of **3:1**
- [ ] Interactive elements (buttons, links) have a minimum contrast ratio of **3:1** against adjacent colors
- [ ] Color is **never the only** way to communicate information (e.g., error states must also use an icon or text, not just red color)
- [ ] Focus indicators are visible and have a minimum contrast ratio of **3:1**
- [ ] Legitimacy badges (green/amber/red) all include an icon AND text label — color alone is not sufficient

### Typography

- [ ] Minimum font size of **16px** for all body text
- [ ] Minimum font size of **12px** for any text (never smaller)
- [ ] Line height minimum **1.5** for body text
- [ ] Letter spacing not so tight it reduces legibility
- [ ] Text can be resized up to 200% without loss of content or functionality
- [ ] No text is rendered as an image (all text is selectable HTML)

### Touch Targets (Mobile)

- [ ] All interactive elements have a minimum touch target of **44×44px**
- [ ] Sufficient spacing between adjacent touch targets (minimum 8px gap)
- [ ] Bookmark icons and small action buttons meet the 44×44px minimum
- [ ] Filter chips have adequate height for comfortable tapping

### Focus & Keyboard Navigation

- [ ] All interactive elements are reachable by **Tab** key
- [ ] Focus order follows the visual reading order (left to right, top to bottom)
- [ ] Custom components (accordion, dropdown) are fully keyboard accessible
- [ ] Modal dialogs trap focus within the modal until closed
- [ ] Skip navigation link available (allows keyboard users to skip to main content)
- [ ] Dropdown menus can be opened, navigated, and closed with keyboard
- [ ] Pressing **Escape** closes modals, dropdowns, and overlays

### Images & Media

- [ ] All informational images have descriptive **alt text**
- [ ] Decorative images have `alt=""` (empty alt attribute)
- [ ] Country flags have alt text: `alt="Nigeria flag"` not `alt="flag"`
- [ ] Score ring charts have a text alternative (the percentage number)
- [ ] Icons that convey meaning have an accessible label or aria-label
- [ ] Icons used purely for decoration have `aria-hidden="true"`

### Forms

- [ ] Every input field has a **visible label** (not just placeholder text)
- [ ] Labels are programmatically associated with their inputs (using `for` + `id`)
- [ ] Error messages are **specific** and associated with the relevant field
- [ ] Error messages are announced to screen readers (use `aria-live` or `role="alert"`)
- [ ] Required fields are marked clearly (asterisk + "Required" in legend)
- [ ] Placeholder text does not substitute for labels
- [ ] Form validation errors appear before the form is submitted where possible (inline validation)
- [ ] Multi-step forms communicate the current step to screen readers

### Motion & Animation

- [ ] All animations respect `prefers-reduced-motion` media query
- [ ] Score ring animation is disabled when reduced motion is preferred
- [ ] Page transitions are disabled or simplified when reduced motion is preferred
- [ ] No content flashes more than 3 times per second (seizure risk)
- [ ] Auto-playing animations can be paused

### Content Structure

- [ ] Pages have a single, descriptive `<h1>` tag
- [ ] Heading hierarchy is logical: h1 → h2 → h3 (no skipping levels)
- [ ] Lists are marked up as `<ul>` or `<ol>` not just styled paragraphs
- [ ] Tables have proper `<th>` header cells with scope attributes
- [ ] Landmark regions are used: `<nav>`, `<main>`, `<footer>`, `<aside>`
- [ ] Page language is declared: `<html lang="en">`

---

## Per-Screen Accessibility Review

### S-01 — Landing Page

- [ ] Hero headline is `<h1>`
- [ ] Section headings use `<h2>` (not styled `<div>`)
- [ ] FAQ accordion: each question is a `<button>`, expanded state uses `aria-expanded`
- [ ] Social proof numbers have text alternatives (not just large styled numbers)
- [ ] CTA buttons have descriptive labels (not just "Click here")
- [ ] All navigation links have clear, descriptive text
- [ ] Logo links back to homepage and is labeled "ScholarPath AI — Home"

### S-02 — Profile Step 1

- [ ] Step indicator communicates progress to screen readers: `aria-label="Step 1 of 3"`
- [ ] Nationality dropdown is fully keyboard-navigable
- [ ] Degree level option cards use `<fieldset>` + `<legend>` + `<input type="radio">`
- [ ] Continue button is disabled and communicates `aria-disabled="true"` when fields are empty
- [ ] Form error messages use `role="alert"` to announce to screen readers

### S-03 — Profile Step 2

- [ ] Field of study searchable dropdown uses `role="combobox"` pattern
- [ ] GPA scale selector is labeled and associated with the GPA input
- [ ] Language scores accordion uses `aria-expanded` toggle
- [ ] "Optional" fields are labeled with "(optional)" text, not just visual styling

### S-04 — Profile Step 3

- [ ] Destination multi-select uses `role="listbox"` with `aria-multiselectable="true"`
- [ ] "Open to any" option is semantically separate from country list
- [ ] Financial need uses `<fieldset>` + `<legend>` + `<input type="radio">`
- [ ] File upload inputs have visible labels
- [ ] Upload progress is announced to screen readers
- [ ] "Find My Scholarships" is the most prominent focus element on this step

### S-05 — Scholarship Match Feed

- [ ] Results count ("7 scholarships match your profile") is an `<h1>` or announced via `aria-live`
- [ ] Scholarship cards are navigable by keyboard (Tab through cards)
- [ ] Fit score badge has a text alternative: "87% match" not just a colored badge
- [ ] Legitimacy badge includes both icon and text label
- [ ] Bookmark button label changes state: `aria-label="Save scholarship"` / `aria-label="Scholarship saved — remove"`
- [ ] Filter chips use `aria-pressed` to indicate active state
- [ ] Load more button is clearly labeled

### S-06 — Scholarship Detail

- [ ] Scholarship name is `<h1>`
- [ ] Legitimacy badge is tappable and labeled: `aria-label="Legitimacy: Verified — tap for details"`
- [ ] Requirements checklist uses `<ul>` with `<li>` items
- [ ] Check/cross icons have text alternatives within the list item
- [ ] Readiness and Reality Check sections are labeled as `<section>` with `aria-labelledby`
- [ ] External link (official website) is labeled: includes "opens in new tab" in accessible text
- [ ] Share button has descriptive `aria-label`

### S-07 — Legitimacy Breakdown

- [ ] Overall badge announces the result immediately (first focus target)
- [ ] 8 checks displayed as a list (`<ul>`) with pass/fail states communicated in text (not only color/icon)
- [ ] "Report an issue" link is clearly labeled

### S-08 — Readiness Score

- [ ] Score ring has `role="img"` with `aria-label="Readiness score: 65%"`
- [ ] Checklist items use `<ul>` with clear pass/fail text (not only icons)
- [ ] "What to do next" callout is an `<aside>` or visually distinct section

### S-09 — Reality Check

- [ ] Probability label announced first
- [ ] Comparison table has proper `<th>` header cells
- [ ] "Better fits" section is labeled as a distinct region

### S-10 — Deadline Tracker

- [ ] Page heading is `<h1>`: "Deadline Tracker" or personalized greeting
- [ ] Each scholarship row is a list item within `<ul>`
- [ ] Countdown badge communicates both value and urgency in text: "47 days left" not just "47"
- [ ] Color urgency (green/amber/red) is also communicated in text
- [ ] Status dropdown is keyboard accessible with `aria-label`
- [ ] "Action plan" expanded section uses `aria-expanded` toggle

### S-12 — Sign Up

- [ ] "Continue with Google" button has full context for screen readers
- [ ] Password field has `type="password"` with show/hide toggle labeled correctly
- [ ] Terms checkbox is labeled correctly and required state communicated
- [ ] All form errors announced via `role="alert"`
- [ ] After successful signup: focus moves to main content (Dashboard) not nav

### S-16 — Empty State

- [ ] Illustration has meaningful `alt` text: "No scholarships found yet"
- [ ] Suggested adjustments are presented as a list
- [ ] Primary CTA receives focus when page loads

---

## Contrast Ratio Reference

Quick reference for key color combinations:

| Text Color | Background | Contrast Ratio | Pass/Fail |
|------------|-----------|----------------|-----------|
| Slate 900 (#0F172A) | White (#FFFFFF) | 19.1:1 | ✓ AAA |
| Slate 700 (#334155) | White (#FFFFFF) | 10.1:1 | ✓ AA |
| Slate 500 (#64748B) | White (#FFFFFF) | 4.6:1 | ✓ AA |
| White (#FFFFFF) | Blue 600 (#2563EB) | 5.9:1 | ✓ AA |
| White (#FFFFFF) | Green 600 (#16A34A) | 4.6:1 | ✓ AA |
| White (#FFFFFF) | Amber 600 (#D97706) | 2.9:1 | ✗ Fail for small text |
| Amber 800 (#92400E) | Amber 50 (#FFFBEB) | 7.2:1 | ✓ AA |
| Green 800 (#166534) | Green 50 (#F0FDF4) | 9.4:1 | ✓ AA |
| Red 700 (#B91C1C) | Red 50 (#FEF2F2) | 7.1:1 | ✓ AA |
| Blue 700 (#1D4ED8) | Blue 50 (#EFF6FF) | 8.0:1 | ✓ AA |

**Note:** Amber text on white fails — always use Amber 800 on Amber 50 background for the "Needs Review" badge text, not Amber 600 on white.

---

## Accessibility Testing Tools

| Tool | What it tests | How to use |
|------|--------------|------------|
| Figma A11y Plugin (Able or Contrast) | Contrast ratios in Figma | Install plugin, select elements |
| WAVE (wave.webaim.org) | Page-level accessibility issues | Enter URL or use browser extension |
| axe DevTools | Code-level WCAG violations | Chrome extension |
| VoiceOver (Mac / iOS) | Screen reader experience | Cmd+F5 on Mac |
| TalkBack (Android) | Screen reader for Android users | Settings → Accessibility |
| Keyboard-only test | Keyboard navigation | Unplug mouse and navigate with Tab |
| Chrome DevTools Lighthouse | Overall accessibility score | DevTools → Lighthouse → Accessibility |