# Extending the Architecture

## Adding New Components to @lib-common

The library currently has a `ButtonComponent`. Here's how to add more components using the same pattern.

### Example: Adding an Input Component with Theme Support

#### Step 1: Create Component Files

**projects/lib-common/src/lib/input/input.component.ts:**
```typescript
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-input',
  standalone: true,
  imports: [CommonModule],
  template: `<input 
    type="text" 
    class="lib-input"
    [placeholder]="placeholder"
  >`,
  styleUrls: ['./input.component.scss']
})
export class InputComponent {
  @Input() placeholder = 'Enter text...';
}
```

**projects/lib-common/src/lib/input/input.component.scss:**
```scss
.lib-input {
  padding: 10px 12px;
  border: 2px solid var(--lib-input-border-color, #ccc);
  border-radius: 4px;
  font-size: 14px;
  color: var(--lib-input-text-color, #000);
  background-color: var(--lib-input-bg-color, #fff);

  &:focus {
    outline: none;
    border-color: var(--lib-input-focus-color, #4CAF50);
  }
}
```

#### Step 2: Update Theme Files

**projects/lib-common/src/lib/themes/_pay.scss:**
```scss
:root {
  --lib-button-bg-color: #4CAF50;
  --lib-button-text-color: #ffffff;
  
  // Add input theme
  --lib-input-border-color: #4CAF50;
  --lib-input-focus-color: #45a049;
  --lib-input-bg-color: #ffffff;
  --lib-input-text-color: #333;
}
```

**projects/lib-common/src/lib/themes/_order.scss:**
```scss
:root {
  --lib-button-bg-color: #f44336;
  --lib-button-text-color: #ffffff;
  
  // Add input theme
  --lib-input-border-color: #f44336;
  --lib-input-focus-color: #da190b;
  --lib-input-bg-color: #ffffff;
  --lib-input-text-color: #333;
}
```

#### Step 3: Export Component

**projects/lib-common/src/public-api.ts:**
```typescript
export * from './lib/button/button.component';
export * from './lib/input/input.component';  // Add this line
```

#### Step 4: Use in Applications

**projects/app-pay/src/app/app.component.ts:**
```typescript
import { Component } from '@angular/core';
import { ButtonComponent, InputComponent } from '@lib-common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, InputComponent],
  template: `
    <div class="container">
      <h1>App Pay</h1>
      <lib-input placeholder="Enter amount"></lib-input>
      <lib-button>Pay</lib-button>
    </div>
  `,
  styles: [...]
})
export class AppComponent {}
```

Done! The input component automatically gets the theme colors from the imported theme file.

## Theme Variables Best Practices

### Naming Convention

Use explicit naming for theme variables:

```scss
--lib-component-property-state: value;
```

Examples:
- `--lib-button-bg-color`
- `--lib-button-text-color`
- `--lib-button-hover-bg-color`
- `--lib-input-border-color`
- `--lib-input-focus-color`

### Component SCSS Pattern

Always use CSS variables with sensible defaults:

```scss
.lib-component {
  background: var(--lib-component-bg-color, #ffffff);
  color: var(--lib-component-text-color, #000000);
  border: 2px solid var(--lib-component-border-color, #cccccc);
}
```

## Adding New Themes

To add a new theme for a new application:

### 1. Create Theme File
**projects/lib-common/src/lib/themes/_dark.scss:**
```scss
:root {
  --lib-button-bg-color: #1a1a1a;
  --lib-button-text-color: #ffffff;
  --lib-input-border-color: #1a1a1a;
  --lib-input-focus-color: #4CAF50;
  --lib-input-bg-color: #2a2a2a;
  --lib-input-text-color: #ffffff;
}
```

### 2. Create New Application
Follow the same pattern as app-pay and app-order.

### 3. Import Theme
In the new app's `styles.scss`:
```scss
@import '../../lib-common/src/lib/themes/dark';
```

## Testing Considerations

For each new component added to the library, consider:

1. **Component Tests**: `*.component.spec.ts` for unit tests
2. **CSS Variables**: Ensure all required variables have defaults
3. **Accessibility**: WCAG compliance for new components
4. **Documentation**: Update public-api.ts, component comments

## Performance Tips

✅ **CSS Variables are performant**: They're native browser features, not post-processing  
✅ **Tree-shaking**: Unused components won't be included in the build  
✅ **Lazy loading**: Apps can be lazy-loaded independently  

## Common Issues

### Issue: Component doesn't get theme colors

**Solution**: Ensure the theme file is imported in the app's `styles.scss` BEFORE any other styles that might override the variables.

```scss
// ✅ Correct: Theme first
@import '../../lib-common/src/lib/themes/pay';
// Other imports...
```

### Issue: CSS variables not working

**Solution**: Verify that:
1. Theme file defines `:root` variables
2. Component uses `var(--variable-name, default-value)`
3. App imports theme file in main styles.scss

## Documentation Template

For each new component, add a comment in the component file:

```typescript
/**
 * LibComponent
 * 
 * A reusable component that uses theme CSS variables.
 * 
 * Required CSS Variables:
 * - --lib-component-bg-color
 * - --lib-component-text-color
 * 
 * @example
 * ```
 * <lib-component>Content</lib-component>
 * ```
 */
@Component({...})
export class ComponentComponent {}
```
