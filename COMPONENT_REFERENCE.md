# Component Quick Reference

## 🎨 Visual Consistency Rules

### All Components Must Follow:

1. **Padding:** `py-4 px-6` or `py-6 px-6` for vertical spacing
2. **Property Editors:** Appear below component with `mt-6 pt-6 border-t border-gray-200`
3. **Input Fields:** `rounded-lg` with `focus:ring-2 focus:ring-primary`
4. **Buttons:** Consistent icon sizes (16px for controls, 18px for toolbar)
5. **Spacing Between Controls:** `space-y-4` for property groups

---

## 📦 Component Breakdown

### TextBlock
- **Content:** Editable paragraph when selected
- **Properties:**
  - Font size input
  - Alignment toggle (4 buttons with icons)
  - Color picker + hex input
- **Spacing:** `py-4 px-6`

### HeaderBlock  
- **Content:** H1-H6 heading, editable when selected
- **Properties:**
  - Level selector (6 button grid)
  - Alignment toggle (3 buttons with icons)
  - Color picker + hex input
- **Spacing:** `py-4 px-6`

### ButtonBlock
- **Content:** Styled link/button
- **Properties:**
  - Text input
  - URL input (monospace font)
  - Style selector (3 button grid: Primary, Secondary, Outline)
  - Size toggle (3 buttons: Small, Medium, Large)
  - Alignment toggle (3 buttons with icons)
- **Spacing:** `py-6 px-6`

### ImageBlock
- **Content:** Image or placeholder state
- **Properties:**
  - Image URL input (monospace)
  - Alt text input
  - Width/Height grid (2 columns)
  - Alignment toggle (3 buttons with icons)
- **Spacing:** `py-4 px-6`
- **Empty State:** Gray box with ImageIcon, centered

### FormBlock
- **Content:** Full form with title, fields, and submit button
- **Properties:**
  - Form title input
  - Submit button text input
  - Submit action URL (monospace)
- **Styling:** 
  - Form container: `bg-gray-50 rounded-xl border shadow-sm`
  - Submit button: Primary style with Send icon
- **Spacing:** `py-6 px-6`

---

## 🎯 Toggle Button Patterns

### Alignment Toggles (3 buttons)
```tsx
<div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
  <button className={isActive ? 'bg-white text-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'}>
    <AlignLeft size={16} strokeWidth={2} />
  </button>
  {/* Repeat for center, right */}
</div>
```

### Size/Level Toggles (Multiple buttons)
```tsx
<div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
  <button className={isActive ? 'bg-white text-primary shadow-sm' : 'text-gray-600'}>
    Label
  </button>
  {/* Repeat for each option */}
</div>
```

---

## 🔧 Input Field Patterns

### Standard Text Input
```tsx
<input
  type="text"
  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg 
    focus:ring-2 focus:ring-primary focus:border-transparent"
/>
```

### URL/Code Input (Monospace)
```tsx
<input
  type="text"
  className="w-full px-3 py-2 text-sm font-mono border border-gray-300 rounded-lg 
    focus:ring-2 focus:ring-primary focus:border-transparent"
/>
```

### Color Picker Combo
```tsx
<div className="flex items-center gap-3">
  <input type="color" className="w-12 h-12 border border-gray-300 rounded-lg" />
  <input type="text" className="flex-1 px-3 py-2 text-sm font-mono ..." />
</div>
```

---

## 🎭 Selection States

### Component Selection
- **CSS Class:** `component-selected` (defined in globals.css)
- **Effect:** 2px primary outline with 2px offset
- **Hover:** Gray outline on non-selected components

### Dragging States
- **CSS Class:** `dragging` (opacity: 0.5)
- **Canvas Drop Zone:** `ring-2 ring-primary ring-offset-4` when over

---

## 📱 Responsive Canvas Widths

```typescript
desktop: '1200px'  // Default, centered
tablet:  '768px'   // iPad size
mobile:  '375px'   // iPhone size
```

All views are centered with shadow and rounded corners.

---

## ⚡ Performance Notes

- All transitions: `150ms cubic-bezier(0.4, 0, 0.2, 1)`
- Icon rendering: Lucide components with strokeWidth={2}
- No heavy animations or gradients
- Grid background: CSS-only (no canvas)
