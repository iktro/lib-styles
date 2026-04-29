# 🌍 Multi-Language Theme System

## What Changed

Your project now supports multiple languages with theme variations per language!

### New Features

1. **AppConfigService** - Manages application language
2. **Multi-language Themes** - Different colors per language
3. **Dynamic Theme Switching** - Change language in real-time
4. **Attribute-based Selectors** - SCSS targets `lang` and `data-app` attributes

---

## Architecture

### New Flow

```
User selects language
    ↓
AppConfigService.setLanguage('en')
    ↓
Sets lang attribute on <html>
    ↓
SCSS [lang="en"][data-app="pay"] selector matches
    ↓
CSS variables change
    ↓
Button color updates automatically! ✨
```

### Color Mapping

| App | Language | Color | Hex |
|-----|----------|-------|-----|
| **app-pay** | FR | 🟢 Green | #4CAF50 |
| **app-pay** | EN | 🔵 Blue | #2196F3 |
| **app-order** | FR | 🔴 Red | #f44336 |
| **app-order** | EN | 🟠 Orange | #FF9800 |

---

## How It Works

### 1. Service (lib-common)

```typescript
// projects/lib-common/src/lib/config/app-config.service.ts

@Injectable({ providedIn: 'root' })
export class AppConfigService {
  setLanguage(lang: 'fr' | 'en'): void {
    // Sets the lang attribute on <html>
    document.documentElement.setAttribute('lang', lang);
  }
}
```

**Usage in Components:**
```typescript
constructor(private appConfig: AppConfigService) {}

ngOnInit() {
  // Set initial language
  this.appConfig.setLanguage('fr');
}

changeLanguage(lang: 'fr' | 'en') {
  this.appConfig.setLanguage(lang);
  // Styles update automatically!
}
```

### 2. Themes with Attribute Selectors

```scss
// projects/lib-common/src/lib/themes/_pay.scss

// Green for French
:root[lang="fr"][data-app="pay"] {
  --lib-button-bg-color: #4CAF50;
}

// Blue for English
:root[lang="en"][data-app="pay"] {
  --lib-button-bg-color: #2196F3;
}

// Fallback (if no lang attribute)
:root[data-app="pay"] {
  --lib-button-bg-color: #4CAF50;
}
```

### 3. HTML Setup

```html
<!-- projects/app-pay/src/index.html -->
<html lang="en" data-app="pay">
  <body>
    <app-root></app-root>
  </body>
</html>
```

The `data-app="pay"` attribute never changes.  
The `lang` attribute changes when user switches language.

---

## Using In Your Application

### Basic Setup

```typescript
import { AppConfigService } from '@lib-common';

@Component({...})
export class AppComponent implements OnInit {
  constructor(private appConfig: AppConfigService) {}

  ngOnInit() {
    // Set initial language
    this.appConfig.setLanguage('fr');
  }
}
```

### Change Language

```typescript
changeLanguage(lang: 'fr' | 'en') {
  this.appConfig.setLanguage(lang);
  // All styles update automatically!
  // No need to reimport themes or anything!
}
```

### Watch Language Changes (Optional)

```typescript
constructor(private appConfig: AppConfigService) {}

ngOnInit() {
  this.appConfig.language$.subscribe(lang => {
    console.log('Language changed to:', lang);
  });
}
```

---

## File Changes Summary

### Created
- ✅ `projects/lib-common/src/lib/config/app-config.service.ts`

### Modified
- ✅ `projects/lib-common/src/public-api.ts` - Export service
- ✅ `projects/lib-common/src/lib/themes/_pay.scss` - Multi-language version
- ✅ `projects/lib-common/src/lib/themes/_order.scss` - Multi-language version
- ✅ `projects/app-pay/src/index.html` - Added data-app attribute
- ✅ `projects/app-pay/src/styles.scss` - Imports both themes
- ✅ `projects/app-pay/src/app/app.component.ts` - Added language selector
- ✅ `projects/app-order/src/index.html` - Added data-app attribute
- ✅ `projects/app-order/src/styles.scss` - Imports both themes
- ✅ `projects/app-order/src/app/app.component.ts` - Added language selector

---

## Testing It Out

### Run app-pay

```bash
npm run start:pay
```

1. Open http://localhost:4200
2. Select "Français (FR)" - Button is **GREEN** 🟢
3. Select "English (EN)" - Button is **BLUE** 🔵
4. Change back and forth - Colors update instantly!

### Run app-order

```bash
npm run start:order
```

1. Open http://localhost:4201
2. Select "Français (FR)" - Button is **RED** 🔴
3. Select "English (EN)" - Button is **ORANGE** 🟠
4. Change back and forth - Colors update instantly!

---

## Why This Architecture?

### ✨ Benefits

1. **No Code Duplication** - One component, any language
2. **Dynamic** - Change language at runtime
3. **Scalable** - Easy to add more languages
4. **Type-Safe** - TypeScript types for languages
5. **Observable** - Watch language changes with RxJS
6. **CSS-Based** - Native CSS variables, no JavaScript overhead

### 🏗️ Architecture Advantages

```
Traditional Approach (❌ Avoid):
  - Multiple component versions per language
  - Duplicate styling code
  - Complex logic in components

Our Approach (✅ Recommended):
  - One component
  - Service manages state
  - SCSS handles variations
  - Clean separation of concerns
```

---

## Adding a New Language

### Step 1: Update Service Type

```typescript
// app-config.service.ts
export type SupportedLanguage = 'fr' | 'en' | 'de'; // Add 'de'
```

### Step 2: Add Theme Variables

```scss
// _pay.scss

// German (DE)
:root[lang="de"][data-app="pay"] {
  --lib-button-bg-color: #FFC400;      // Gold
  --lib-button-text-color: #000000;
  --lib-button-hover-bg-color: #FFB300;
}
```

### Step 3: Update Component UI

```html
<select [(ngModel)]="currentLanguage" (change)="changeLanguage($event)">
  <option value="fr">Français</option>
  <option value="en">English</option>
  <option value="de">Deutsch</option>  <!-- Add this -->
</select>
```

Done! ✅

---

## Advanced: Adding More Theme Variables

You can add any CSS variable per language:

```scss
:root[lang="fr"][data-app="pay"] {
  --button-bg-color: #4CAF50;
  --button-text-color: #ffffff;
  --button-border-color: #388E3C;
  --button-shadow-color: rgba(0, 0, 0, 0.2);
}

:root[lang="en"][data-app="pay"] {
  --button-bg-color: #2196F3;
  --button-text-color: #ffffff;
  --button-border-color: #1976D2;
  --button-shadow-color: rgba(0, 0, 0, 0.15);
}
```

Then use in component:

```scss
.lib-button {
  background-color: var(--button-bg-color);
  border: 2px solid var(--button-border-color);
  box-shadow: 0 2px 4px var(--button-shadow-color);
}
```

---

## Troubleshooting

### Colors Not Changing?

**Check 1:** Is `data-app` attribute set in HTML?
```html
<html lang="fr" data-app="pay">  <!-- Must have both -->
```

**Check 2:** Are the selectors correct in SCSS?
```scss
:root[lang="en"][data-app="pay"] {  /* Both attributes */
  --lib-button-bg-color: #2196F3;
}
```

**Check 3:** Did you import both theme files in styles.scss?
```scss
@import '../../lib-common/src/lib/themes/pay';
@import '../../lib-common/src/lib/themes/order';
```

### Service Not Updating?

Make sure you're calling it:
```typescript
constructor(private appConfig: AppConfigService) {}

ngOnInit() {
  this.appConfig.setLanguage('en');  // Don't forget this!
}
```

---

## Summary

You now have:

✅ Service-based language management  
✅ Multi-language theme support  
✅ Dynamic theme switching  
✅ Type-safe language selection  
✅ No component code changes needed  
✅ Scalable to any number of languages  

Happy multi-language theming! 🌍
