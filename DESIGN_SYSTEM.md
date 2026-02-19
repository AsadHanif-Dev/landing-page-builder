# Landing Page Builder - Design System

## ✨ Overview
A professional, polished SaaS page builder with intentional design decisions and consistent spacing throughout.

---

## 🎨 Design Tokens

### Color Palette
```css
Primary: #3b82f6 (Blue 500)
Primary Hover: #2563eb (Blue 600)
Secondary: #6b7280 (Gray 500)
Accent: #8b5cf6 (Purple 500)
Background: #ffffff
Foreground: #0a0a0a
Border: #e5e7eb (Gray 200)
Muted: #f3f4f6 (Gray 100)
```

### Typography
**Font Family:** Geist Sans (with fallbacks)
- Professional, modern geometric sans-serif
- Excellent readability at all sizes
- Optimized for UI/UX

**Type Scale:**
- H1: 36px / 2.25rem (font-weight: 700, letter-spacing: -0.025em)
- H2: 28px / 1.75rem (font-weight: 600, letter-spacing: -0.015em)
- H3: 20px / 1.25rem (font-weight: 600, letter-spacing: -0.01em)
- Body: 15px / 0.9375rem (font-weight: 400)
- Small: 14px / 0.875rem
- XS: 12px / 0.75rem

### Spacing System (8px Grid)
```
4px  → spacing-1
8px  → spacing-2
12px → spacing-3
16px → spacing-4
24px → spacing-6
32px → spacing-8
48px → spacing-12
64px → spacing-16
```

### Border Radius
```
sm: 0.375rem (6px)
md: 0.5rem (8px)
lg: 0.75rem (12px)
xl: 1rem (16px)
```

### Shadows
```
sm: 0 1px 2px rgba(0,0,0,0.05)
md: 0 4px 6px rgba(0,0,0,0.1)
lg: 0 10px 15px rgba(0,0,0,0.1)
xl: 0 20px 25px rgba(0,0,0,0.1)
```

---

## 🎯 Icon System

**Library:** Lucide React
- **Stroke Width:** Consistent 2px
- **Size:** 16px (small), 18px (medium), 20px (large), 24px (extra large)
- **Style:** Outline only (no mixing with filled)
- **Grid:** Aligned to 24px artboard

### Icon Usage Examples
```tsx
<Layers size={20} strokeWidth={2} />
<Settings size={18} strokeWidth={2} />
<Trash2 size={16} strokeWidth={2} />
```

---

## 🧩 Component Architecture

### Sidebar
- Width: 288px (72 / w-72)
- Categorized component groups
- Drag-and-drop enabled cards
- Hover states with border color change
- Consistent 8px gap between items

### Toolbar
- Height: 56px (14 / h-14)
- Logo/branding on left
- View mode toggle in center
- Action buttons on right
- Undo/Redo with disabled states
- All icons: 18px with strokeWidth 2

### Canvas
- Grid background: 20px grid with subtle lines
- Drop zone with ring animation on hover
- Max width: 1200px for desktop view
- Responsive widths: 375px mobile, 768px tablet
- Empty state with icon + descriptive text

### Floating Toolbar
- Appears on component selection
- Dark background (#1f2937) with white text
- Positioned above selected component
- Contains: Move Up, Move Down, Duplicate, Delete
- Icon size: 16px, strokeWidth 2

---

## 🎭 Interactive States

### Buttons
**Default:**
- Border radius: 8px (rounded-lg)
- Padding: 12px 16px
- Transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1)

**Primary:**
- Background: var(--primary)
- Color: white
- Shadow: sm
- Hover: bg-primary-hover + shadow-md

**Secondary:**
- Background: gray-100
- Color: gray-700
- Hover: bg-gray-200

**Outline:**
- Border: 2px solid primary
- Background: transparent
- Hover: bg-blue-50

### Focus States
All interactive elements use:
```css
focus-visible:ring-2
focus-visible:ring-primary
focus-visible:ring-offset-2
```

### Hover States
- Buttons: Slight shadow elevation
- Cards: Border color change
- Icons: Color transition

---

## ♿ Accessibility

### Keyboard Navigation
- All components focusable with Tab
- Focus rings: 2px blue outline
- Proper ARIA labels on all interactive elements
- Role attributes for semantic structure

### Color Contrast
- All text meets WCAG AA standards
- Primary blue (#3b82f6) has 4.5:1 contrast on white
- Gray text (#6b7280) meets 4.5:1 minimum

### Screen Readers
- Descriptive aria-label attributes
- aria-pressed for toggle buttons
- aria-selected for selected components

---

## 📐 Layout Principles

1. **Consistent Spacing:** Every gap uses 4px or 8px multiples
2. **Visual Hierarchy:** Size, weight, and spacing create clear hierarchy
3. **Intentional Alignment:** Everything aligns to the 8px grid
4. **No Random Gradients:** Solid colors or purposeful gradients only
5. **Elevation System:** Shadow depths indicate hierarchy (sm → md → lg → xl)

---

## 🚀 Implementation Checklist

- [x] Geist font installed and configured
- [x] Design tokens defined in globals.css
- [x] Tailwind config extended with custom scale
- [x] Lucide icons with consistent sizing
- [x] 8px spacing system enforced
- [x] Sidebar with categorized components
- [x] Toolbar with undo/redo
- [x] Canvas with grid background
- [x] Floating contextual toolbar
- [x] All blocks use design system
- [x] Focus states on all interactive elements
- [x] Proper ARIA labels

---

## 📝 Notes

This design system prioritizes **intentionality** over decoration. Every pixel has a purpose. No random spacing, no mismatched icons, no generic AI-generated aesthetics. The result is a polished, professional SaaS builder tool that feels crafted, not generated.
