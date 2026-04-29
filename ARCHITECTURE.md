# Architecture Guide

## Theme System Explanation

### What Makes This Architecture Special?

The theme system works through **CSS Custom Properties** (CSS Variables) combined with SCSS imports. Here's how:

#### 1. Component Layer (@lib-common)

The `ButtonComponent` defines a reusable button with NO hardcoded colors:

```typescript
// button.component.ts
@Component({
  selector: 'lib-button',
  template: `<button class="lib-button"><ng-content></ng-content></button>`,
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {}
```

The component's styles use CSS variables:

```scss
// button.component.scss
.lib-button {
  padding: 12px 24px;
  background-color: var(--lib-button-bg-color, #ccc);
  color: var(--lib-button-text-color, #000);
  // ... other styles
}
```

#### 2. Theme Files

Each theme defines the CSS variable values:

**projects/lib-common/src/lib/themes/_pay.scss** (Green):
```scss
:root {
  --lib-button-bg-color: #4CAF50;
  --lib-button-text-color: #ffffff;
}
```

**projects/lib-common/src/lib/themes/_order.scss** (Red):
```scss
:root {
  --lib-button-bg-color: #f44336;
  --lib-button-text-color: #ffffff;
}
```

#### 3. Application Integration

Applications import the appropriate theme:

**projects/app-pay/src/styles.scss**:
```scss
@import '../../lib-common/src/lib/themes/pay';
```

**projects/app-order/src/styles.scss**:
```scss
@import '../../lib-common/src/lib/themes/order';
```

### Why This Works

1. **Global Variables**: When the app's `styles.scss` imports a theme file, it sets `:root` CSS variables
2. **Component Uses Variables**: The button component's styles use these variables
3. **No Application Complexity**: Apps only need to import the right theme - no conditional logic needed

### Data Flow

```
App starts
    ↓
app/styles.scss loaded
    ↓
Theme file imported (e.g., _pay.scss)
    ↓
CSS variables set in :root
    ↓
ButtonComponent rendered
    ↓
Button styles reference CSS variables
    ↓
CSS engine applies the theme values
    ↓
Green or Red button appears ✨
```

## Adding a New Application

To add a new app with a custom theme:

### Step 1: Create Theme File
`projects/lib-common/src/lib/themes/_my-theme.scss`:
```scss
:root {
  --lib-button-bg-color: #your-color;
  --lib-button-text-color: #text-color;
}
```

### Step 2: Create Application
```bash
ng new projects/app-my-app
```

### Step 3: Import Theme
Update `projects/app-my-app/src/styles.scss`:
```scss
@import '../../lib-common/src/lib/themes/my-theme';
```

### Step 4: Use Component
```typescript
import { ButtonComponent } from '@lib-common';

@Component({
  selector: 'app-root',
  imports: [ButtonComponent],
  template: `<lib-button>My Button</lib-button>`
})
export class AppComponent {}
```

Done! No additional code needed.

## SCSS Path Resolution

The SCSS imports use **relative paths** from the importing file:

- From `projects/app-pay/src/styles.scss` → `@import '../../lib-common/src/lib/themes/pay'`
  - Go up 2 levels: to `projects/`
  - Down to lib-common and the themes folder
  
This works consistently because the paths are relative to the file location, not dependent on build configuration.

## Scaling This Architecture

This pattern can easily scale:

- **5 themes**: Add 5 `_theme-name.scss` files
- **10 apps**: Each imports its corresponding theme  
- **Multiple components**: Each app has the CSS variables available globally

The key insight: **Separate presentation (components) from styling (themes)** using CSS variables as the bridge.
