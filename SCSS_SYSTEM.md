# SCSS Import System - Deep Dive

## How the Theme System Works

### The Problem We're Solving

We need **one button component** that looks different in different applications:
- Green button in app-pay ✅
- Red button in app-order ✅
- No conditional code in components or apps ✅

### The Solution: CSS Custom Properties + SCSS

## 3-Layer Architecture

### Layer 1: Component Definition

**File**: `projects/lib-common/src/lib/button/button.component.scss`

```scss
.lib-button {
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  
  // Colors come from CSS variables
  background-color: var(--lib-button-bg-color, #ccc);
  color: var(--lib-button-text-color, #000);
}
```

**Key Concept**: The component uses `var()` function with **default values**
- If variable exists → use it
- If variable doesn't exist → use default (#ccc or #000)

### Layer 2: Theme Definition

**File**: `projects/lib-common/src/lib/themes/_pay.scss`

```scss
:root {
  --lib-button-bg-color: #4CAF50;
  --lib-button-text-color: #ffffff;
}
```

**File**: `projects/lib-common/src/lib/themes/_order.scss`

```scss
:root {
  --lib-button-bg-color: #f44336;
  --lib-button-text-color: #ffffff;
}
```

**Key Concept**: Theme files set CSS variables at `:root` level
- Variables apply globally to all components
- Each file is independent
- Can be mixed and matched

### Layer 3: Application Import

**File**: `projects/app-pay/src/styles.scss`

```scss
// Import the green theme variables
@import '../../lib-common/src/lib/themes/pay';

// Rest of global styles...
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
```

**Key Concept**: 
- Path is relative to the importing file
- When this file is processed, CSS variables are set
- All components in this app can now use those variables

## Runtime Behavior

### When app-pay Runs:

```
1. app-pay/src/styles.scss is processed
   ↓
2. Imports ../../lib-common/src/lib/themes/pay
   ↓
3. 'pay' theme sets:
   --lib-button-bg-color: #4CAF50
   --lib-button-text-color: #ffffff
   ↓
4. User clicks <lib-button>
   ↓
5. Button component's SCSS is applied:
   background-color: var(--lib-button-bg-color, #ccc)
   ↓
6. Browser evaluates var():
   var(--lib-button-bg-color) = #4CAF50 ✅
   ↓
7. Button renders with GREEN background
```

### When app-order Runs:

```
Same process, but:
   2. Imports ../../lib-common/src/lib/themes/order
      ↓
   3. Sets --lib-button-bg-color: #f44336
      ↓
   7. Button renders with RED background ✅
```

## Why This Works

### CSS Cascade & Specificity

```
Global Scope (set by theme)
    ↓
  --lib-button-bg-color: #4CAF50  ← Highest level
    ↓
Component Scope (uses the variable)
    ↓
  background-color: var(--lib-button-bg-color)  ← Evaluates to #4CAF50
```

### CSS Variables Lookup

When browser encounters `var(--lib-button-bg-color, #ccc)`:

1. Check if `--lib-button-bg-color` is defined → YES (from theme)
2. Use the value: `#4CAF50`
3. Default `#ccc` is never used

## Relative Paths Explained

### App-Pay's Import

```
File: projects/app-pay/src/styles.scss
Import: @import '../../lib-common/src/lib/themes/pay'

Resolved to:
projects/app-pay/                    (current location)
  ↑ go up
../../                               (go to lib-styles root)
lib-common/src/lib/themes/pay        (relative path from there)
```

### Visual Tree

```
lib-styles/                          ← Root
├── projects/
│   ├── app-pay/src/styles.scss      ← Current file
│   │   └── @import '../../...'      ← Go up 2 levels
│   │
│   └── lib-common/src/lib/themes/   ← Destination
│       ├── _pay.scss                ✅ Found it!
│       └── _order.scss
```

## File Extension & SCSS Processing

### _pay.scss vs pay.scss

The leading underscore `_pay.scss` is a SCSS convention:
- Signals it's a "partial" file
- Won't generate its own CSS file during compilation
- Used only for `@import`ing

```scss
// ✅ Correct - imports the partial
@import '../../lib-common/src/lib/themes/pay';
// Compiler looks for: _pay.scss

// ❌ Wrong - would import standalone file
@import '../../lib-common/src/lib/themes/_pay.scss';
// SCSS automatically handles the _ prefix and .scss extension
```

## Adding More Variables

### Scenario: Add a hover effect

#### Step 1: Update Component SCSS

**button.component.scss**:
```scss
.lib-button {
  background-color: var(--lib-button-bg-color, #ccc);
  
  &:hover {
    background-color: var(--lib-button-hover-bg-color, darken(#ccc, 10%));
  }
}
```

#### Step 2: Update Theme Files

**_pay.scss**:
```scss
:root {
  --lib-button-bg-color: #4CAF50;
  --lib-button-hover-bg-color: #45a049;  ← Darker green
}
```

**_order.scss**:
```scss
:root {
  --lib-button-bg-color: #f44336;
  --lib-button-hover-bg-color: #da190b;  ← Darker red
}
```

#### Step 3: No Changes Needed in Apps!

The app still imports the theme:
```scss
@import '../../lib-common/src/lib/themes/pay';
```

New variables automatically available. ✅

## Common Pitfalls & Solutions

### ❌ Pitfall 1: Wrong Import Path

```scss
// ❌ Wrong - file doesn't exist there
@import '@lib-common/themes/pay';

// ✅ Correct - relative path from root
@import '../../lib-common/src/lib/themes/pay';
```

### ❌ Pitfall 2: Theme Not Imported First

```scss
// ❌ Wrong order
body { color: var(--my-color); }
@import '../../lib-common/src/lib/themes/pay';

// ✅ Correct order
@import '../../lib-common/src/lib/themes/pay';
body { color: var(--my-color); }
```

### ❌ Pitfall 3: Forgetting Underscore in Partials

```scss
// ❌ Trying to import header file
@import 'pay.scss';  // SCSS might not find it correctly

// ✅ Use partial naming convention
// File: _pay.scss
@import 'pay';  // Or @import './pay'
```

### ❌ Pitfall 4: Duplicate Variable Definitions

```scss
// ❌ App defines variables too (defeats the purpose)
@import '../../lib-common/src/lib/themes/pay';
:root {
  --lib-button-bg-color: #999;  // Overrides theme!
}
```

```scss
// ✅ Let theme define variables
@import '../../lib-common/src/lib/themes/pay';
// Just import, don't override
```

## Debugging CSS Variables

### Check What Variables Are Defined

**In Browser DevTools:**

1. Inspect the button element
2. Go to "Styles" tab
3. Look for `:root` section
4. Should see your CSS variables

```css
:root {
  --lib-button-bg-color: #4CAF50;
  --lib-button-text-color: #ffffff;
}
```

### Check Computed Values

1. Inspect button element
2. Go to "Computed" tab
3. Search for "lib-button"
4. See resolved values

```css
background-color: rgb(76, 175, 80);  /* #4CAF50 */
```

## Performance Implications

### CSS Variables vs Other Approaches

| Approach | Performance | Flexibility |
|----------|-------------|------------|
| CSS Variables (Our Solution) | ⚡ Native, no overhead | ✅ Runtime change possible |
| SCSS Mixins | ✅ No runtime cost | ❌ Must rebuild |
| CSS-in-JS | ⚠️ Runtime overhead | ✅ Full flexibility |
| CSS Classes | ⚡ Native | ⚠️ Complex logic |

Our approach wins: **Native performance + Flexibility**

## Production-Ready Checklist

- [x] Theme files use `:root` for global scope
- [x] Component variables have sensible defaults
- [x] Relative paths tested and working
- [x] No circular imports
- [x] Partial files use `_` prefix
- [x] App imports theme first in styles.scss
- [x] CSS variables named consistently
- [x] Documented variable requirements

---

**This system is efficient, maintainable, and production-ready!**
