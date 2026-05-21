# Dark Glassmorphism Redesign — הד טכנאי תקשורת

**Date:** 2026-05-21  
**Status:** Approved  
**Scope:** Full visual redesign of `app/page.tsx`, `app/globals.css`, `app/layout.tsx`

---

## Goal

Redesign the existing landing page from a loud orange/navy palette to a premium Dark Glassmorphism aesthetic — deep dark background, translucent glass cards, indigo/violet accent, floating CSS 3D-like decorative elements.

---

## Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-deep` | `#050508` | Page background base |
| `--bg-base` | `#0a0a0f` | Gradient end |
| `--bg-elevated` | `rgba(255,255,255,0.05)` | Glass card background |
| `--glass-border` | `rgba(255,255,255,0.08)` | Card borders |
| `--accent` | `#818CF8` (indigo-400) | Links, badges, highlights |
| `--accent-gradient` | `#6366F1 → #8B5CF6` | CTA buttons |
| `--blob-purple` | `#7C3AED` @ 8–12% opacity | Background decorations |
| `--blob-blue` | `#2563EB` @ 8–12% opacity | Background decorations |
| `--foreground` | `#EDEDEF` | Primary text |
| `--foreground-muted` | `#94A3B8` | Body text, descriptions |
| `--foreground-subtle` | `#8A8F98` | Labels, captions |

### Glass Card Spec
```css
background: rgba(255, 255, 255, 0.05);
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.08);
border-radius: 20px;
```

### CTA Button Spec
```css
background: linear-gradient(135deg, #6366F1, #8B5CF6);
box-shadow: 0 0 24px rgba(99, 102, 241, 0.35);
border-radius: 14px;
```

### Typography
- Font: **Noto Sans Hebrew** (existing, unchanged)
- H1: `font-black`, `#EDEDEF`, large scale
- Body: `#94A3B8`, `text-lg leading-relaxed`
- Labels/captions: `#8A8F98`

---

## Layout & Sections

All sections share the same deep dark background (`#050508 → #0a0a0f`). Separation between sections via subtle `border-t border-white/5` or blob position shift — no alternating background colors.

### 1. Navbar
- `bg-black/60 backdrop-blur-lg border-b border-white/8`
- Logo white, nav links subtle
- CTA: gradient button (indigo→violet)
- WhatsApp: `#25D366` (unchanged)

### 2. Hero
- Full-screen, centered content (mobile) / two-column (desktop)
- **Background blobs:** 2–3 large `position: absolute` circles:
  - Top-right: `#7C3AED`, `w-[600px] h-[600px]`, `blur-[120px]`, `opacity-10`
  - Bottom-left: `#2563EB`, `w-[400px] h-[400px]`, `blur-[100px]`, `opacity-8`
- **Floating 3D elements (CSS only):** 4–5 small shapes with subtle `animate-float` keyframe (translateY ±10px, 4–6s ease-in-out infinite):
  - Rotated glass squares (border + backdrop-blur)
  - Gradient spheres (radial-gradient)
  - Thin glass rings (border-radius 50% with border)
- Badge: `bg-indigo-500/15 border border-indigo-400/30 text-indigo-300`
- H1: white, size `5xl→7xl`
- CTA primary: gradient indigo→violet with glow shadow
- CTA secondary: `border border-white/20 text-white`
- **Photo:** real image `had-photo.jpg` in rounded-2xl with glass border overlay

### 3. Problem
- Max-width prose, centered
- Body text `text-slate-300`
- Callout box: glass card with `border-s-4 border-indigo-500`

### 4. Stats
- Glass card row (3 stats)
- Numbers: `text-white font-black`
- Labels: `text-indigo-300`
- Background: subtle indigo blob behind this section

### 5. Credibility
- Two columns: text left + glass credentials card right
- Credential bullets: indigo check icons

### 6. Mechanism (3 steps)
- 3 glass cards in a row
- Step numbers: `text-6xl font-black text-indigo-500/20`
- Hover: `border-indigo-500/30 bg-white/8`

### 7. Availability (Comparison Table)
- Table in glass card
- Header row: `bg-white/8`
- "הד" column: `bg-indigo-600/20 border-indigo-500/30`

### 8. Services (6 cards)
- Glass cards grid
- Icon container: `bg-indigo-500/15 text-indigo-400`
- Hover: subtle glow `shadow-indigo-500/10`

### 9. Who Is It For (5 personas)
- Glass cards
- Icon container: `bg-white/8 text-slate-300`

### 10. FAQ (Accordion)
- Glass cards for each item
- Open state: `bg-white/8 border-indigo-500/40`
- Plus icon: indigo when open

### 11. Testimonials
- Glass cards with star rating in indigo
- Quote text: `text-slate-300`

### 12. CTA + Contact Form
- Glass form card
- Input fields: `bg-white/8 border border-white/10`
- Focus: `border-indigo-500/50 ring-indigo-500/20`
- Submit button: gradient indigo→violet

### 13. Footer
- `bg-black border-t border-white/5`
- Text `text-slate-600`

---

## Decorative 3D Elements — Implementation

Pure CSS, no external libraries.

```css
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-12px) rotate(3deg); }
}
@keyframes float-slow {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-18px) rotate(-3deg); }
}
```

**Element types:**
1. **Glass square** — `w-12 h-12 rounded-xl border border-white/20 backdrop-blur-sm bg-white/5 rotate-12`
2. **Gradient sphere** — `w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 opacity-80 shadow-lg`
3. **Glass ring** — `w-10 h-10 rounded-full border-2 border-indigo-400/40 bg-transparent`
4. **Small prism** — `w-6 h-6 rounded-md bg-gradient-to-br from-violet-500/30 to-indigo-500/30 border border-white/10 rotate-45`

All positioned `absolute`, scattered in hero quadrants, with `animate-float` or `animate-float-slow`, `pointer-events-none`.

---

## Files to Change

| File | Change |
|------|--------|
| `app/globals.css` | Add `@keyframes float`, `animate-float` utilities, base bg color |
| `app/layout.tsx` | No changes needed |
| `app/page.tsx` | Full visual overhaul — all Tailwind classes |
| `app/components/FAQ.tsx` | Glass open/close states |
| `app/components/ContactForm.tsx` | Dark glass inputs |

---

## Accessibility Notes
- All text on dark bg must pass 4.5:1 contrast — `#EDEDEF` on `#050508` = 17:1 ✓
- `#94A3B8` (muted body) on `#050508` = 7.8:1 ✓
- `#818CF8` (accent) on `#050508` = 5.2:1 ✓
- `backdrop-filter` degrades gracefully (unsupported browsers see semi-opaque bg)
- `prefers-reduced-motion`: float animations disabled

---

## Out of Scope
- No font change (keep Noto Sans Hebrew)
- No structural/content changes
- No new sections
- Photo integration: replace placeholder with `had-photo.jpg` (already in `/public` after user adds it)
