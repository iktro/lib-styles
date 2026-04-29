## Quick Start

### 1. Installation

```bash
npm install
```

### 2. Development

**Start app-pay (Green Button):**
```bash
npm run start:pay
```
Server will run on `http://localhost:4200`

**Start app-order (Red Button):**
```bash
npm run start:order
```
Server will run on `http://localhost:4201`

### 3. Build for Production

**Build both apps:**
```bash
npm run build
```

**Build individual apps:**
```bash
npm run build:pay
npm run build:order
```

## Project Structure

```
lib-styles/
├── projects/
│   ├── lib-common/          # Shared library
│   │   └── src/
│   │       ├── lib/
│   │       │   ├── button/          # Button component
│   │       │   └── themes/          # Theme files
│   │       └── public-api.ts
│   ├── app-pay/             # Payment app (Green)
│   │   └── src/
│   │       ├── app/app.component.ts
│   │       └── styles.scss  (imports pay theme)
│   └── app-order/           # Order app (Red)
│       └── src/
│           ├── app/app.component.ts
│           └── styles.scss  (imports order theme)
├── angular.json
├── tsconfig.json
├── package.json
└── README.md et ARCHITECTURE.md
```

## Architecture Highlights

✅ **Shared Button Component**: Defined once in @lib-common  
✅ **Theme System**: CSS custom properties for flexible styling  
✅ **No Platform Code**: Apps only import styles, no theme management code  
✅ **SCSS Imports**: Each app imports its theme file in styles.scss  
✅ **Scalable**: Easy to add new themes and applications  

## How It Works

1. **Component defines variables**: `button.component.scss` uses `var(--lib-button-bg-color)`
2. **Theme provides values**: `_pay.scss` sets `--lib-button-bg-color: #4CAF50`
3. **App imports theme**: `styles.scss` imports `../../lib-common/src/lib/themes/pay`
4. **CSS variables applied**: Button gets green color automatically

No additional code needed in the apps!
