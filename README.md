# POC - Angular Shared Styles Architecture

## Architecture Overview

This project demonstrates a clean and scalable approach to sharing styled components across multiple Angular applications using SCSS.

### Structure

```
projects/
├── lib-common/          # Shared library with button component
│   ├── src/
│   │   ├── lib/
│   │   │   ├── button/              # Button component
│   │   │   │   ├── button.component.ts
│   │   │   │   └── button.component.scss
│   │   │   └── themes/              # SCSS theme files
│   │   │       ├── _pay.scss        # Green button theme
│   │   │       └── _order.scss      # Red button theme
│   │   └── public-api.ts            # Public exports
│   └── ng-package.json              # Library build config
├── app-pay/             # Payment application with green button
│   ├── src/
│   │   ├── app/
│   │   │   └── app.component.ts
│   │   ├── styles.scss              # Imports pay theme
│   │   ├── main.ts
│   │   └── index.html
│   └── tsconfig.app.json
└── app-order/           # Order application with red button
    ├── src/
    │   ├── app/
    │   │   └── app.component.ts
    │   ├── styles.scss              # Imports order theme
    │   ├── main.ts
    │   └── index.html
    └── tsconfig.app.json
```

## How It Works

### 1. Shared Component (@lib-common)

The `ButtonComponent` is a simple, reusable button component that:
- Has no hardcoded colors
- Uses CSS custom properties (variables) for styling
- Accepts content via `ng-content`

**Key SCSS** (button.component.scss):
```scss
background-color: var(--lib-button-bg-color, #ccc);
color: var(--lib-button-text-color, #000);
```

### 2. Theme Files

Each application gets its own SCSS theme file that defines the CSS variables:

**_pay.scss** (Green):
```scss
:root {
  --lib-button-bg-color: #4CAF50;
  --lib-button-text-color: #ffffff;
}
```

**_order.scss** (Red):
```scss
:root {
  --lib-button-bg-color: #f44336;
  --lib-button-text-color: #ffffff;
}
```

### 3. Application Usage

Each application simply:
1. Imports its theme file in `styles.scss`
2. Uses the button component

**app-pay/src/styles.scss**:
```scss
@import '@lib-common/themes/pay';
```

**app-pay/src/app/app.component.ts**:
```typescript
import { ButtonComponent } from '@lib-common';

@Component({
  imports: [ButtonComponent],
  template: `<lib-button>Pay Button</lib-button>`
})
export class AppComponent {}
```

## Installation & Running

### Install Dependencies
```bash
npm install
```

### Run Applications

**Pay Application (Green Button)**:
```bash
npm run start:pay
```
Navigate to `http://localhost:4200`

**Order Application (Red Button)**:
```bash
npm run start:order
```
Navigate to `http://localhost:4201`

### Build

**Build Pay**:
```bash
npm run build:pay
```

**Build Order**:
```bash
npm run build:order
```

## Benefits of This Architecture

✅ **DRY (Don't Repeat Yourself)** - Component is defined once  
✅ **Scalability** - Easy to add new applications with different themes  
✅ **Flexibility** - Themes are pure SCSS with CSS variables  
✅ **No App Code Pollution** - Applications don't have conditional logic  
✅ **Type-Safe** - Full TypeScript support  
✅ **Easy Theme Management** - Add new themes by creating new SCSS files  

## Adding a New Theme

To add a new theme (e.g., Dark theme):

1. Create `projects/lib-common/src/lib/themes/_dark.scss`:
```scss
:root {
  --lib-button-bg-color: #1a1a1a;
  --lib-button-text-color: #ffffff;
}
```

2. In any application, import it:
```scss
@import '@lib-common/themes/dark';
```

That's it! The button will automatically use the dark theme.
