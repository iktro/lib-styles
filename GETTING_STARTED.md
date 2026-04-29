# 🚀 Getting Started - Step by Step

A complete guide to get your POC running in 5 minutes.

## Prerequisites

Make sure you have installed:
- Node.js (v18 or higher) - Download from https://nodejs.org/
- npm (comes with Node.js)

Verify installation:
```bash
node --version    # Should be v18+ 
npm --version     # Should be v9+
```

## Step-by-Step Instructions

### Step 1: Navigate to Project Directory

Open PowerShell in Windows and navigate to the project:

```bash
cd C:\Users\lecom\Documents\lib-styles
```

### Step 2: Install Dependencies

Install all required packages (this may take 2-3 minutes):

```bash
npm install
```

You should see messages like:
```
npm WARN deprecated ...
added XXX packages in Xm
```

If there are errors, try:
```bash
npm install --force
```

### Step 3: Verify Angular CLI

```bash
npm run ng -- version
```

Should output Angular version 20 information.

### Step 4: Run the Green Button App (Pay)

```bash
npm run start:pay
```

You should see:
```
✔ Compiled successfully.
Application bundle generated successfully.
Watch mode enabled. For production builds use --prod
Local: http://localhost:4200/
```

Open your browser to: **http://localhost:4200**

You should see:
- Title: "App Pay"
- A **GREEN button** with text "Pay Button"
- The button has hover effects

### Step 5: Stop the Server

Press `Ctrl + C` in the terminal to stop the server.

### Step 6: Run the Red Button App (Order)

```bash
npm run start:order
```

You should see:
```
✔ Compiled successfully.
Application bundle generated successfully.
Local: http://localhost:4201/
```

Open your browser to: **http://localhost:4201**

You should see:
- Title: "App Order"
- A **RED button** with text "Order Button"
- The button has hover effects

### Step 7: Stop the Server

Press `Ctrl + C` to stop.

## Testing the Architecture

### What You're Actually Seeing

The magic happens through SCSS imports:

1. **app-pay** imports the green theme:
   ```scss
   @import '../../lib-common/src/lib/themes/pay';
   ```
   
2. **app-order** imports the red theme:
   ```scss
   @import '../../lib-common/src/lib/themes/order';
   ```

3. Both use the **same ButtonComponent** from `@lib-common`

4. But the button gets different colors because of the theme variables!

### Verify the Theme

While the app is running:

1. Open browser DevTools (F12 or Right-click → Inspect)
2. Right-click on the button → Inspect Element
3. Look at the styles panel
4. Scroll to `.lib-button`
5. You should see CSS variables like:
   - `background-color: var(--lib-button-bg-color, #ccc)`

6. Go to Computed styles
7. Should see the actual color:
   - app-pay: `rgb(76, 175, 80)` (green #4CAF50)
   - app-order: `rgb(244, 67, 54)` (red #f44336)

## Available Commands

```bash
# Start development servers
npm run start        # Alias for start:pay
npm run start:pay    # Green button app on http://localhost:4200
npm run start:order  # Red button app on http://localhost:4201

# Build for production
npm run build        # Build all apps
npm run build:pay    # Build only pay app -> dist/app-pay/
npm run build:order  # Build only order app -> dist/app-order/

# Angular CLI (for advanced usage)
npm run ng -- serve app-pay  # Same as npm run start:pay
npm run ng -- build app-pay  # Build single app
```

## Project Structure Reference

```
lib-styles/
├── projects/
│   ├── lib-common/               ← Shared components library
│   │   ├── src/
│   │   │   ├── lib/button/       ← Button component
│   │   │   └── lib/themes/       ← Green (_pay.scss) & Red (_order.scss)
│   │   └── public-api.ts         ← Exports the button
│   │
│   ├── app-pay/                  ← Green button application
│   │   ├── src/styles.scss       ← Imports pay theme
│   │   └── src/app/app.component.ts ← Uses ButtonComponent
│   │
│   └── app-order/                ← Red button application
│       ├── src/styles.scss       ← Imports order theme
│       └── src/app/app.component.ts ← Uses ButtonComponent
│
├── README.md                     ← Full documentation
├── ARCHITECTURE.md               ← How it works
├── SCSS_SYSTEM.md                ← SCSS deep dive
├── EXTENDING.md                  ← Add new components
└── package.json                  ← Dependencies
```

## Troubleshooting

### Problem: Port Already in Use

If you get an error like "Port 4200 already in use":

```bash
# Kill the process using port 4200
npx kill-port 4200

# Try again
npm run start:pay
```

Or use a different port:
```bash
npm run ng -- serve app-pay --port 4202
```

### Problem: node_modules Not Installing

Try clearing npm cache and reinstalling:

```bash
npm cache clean --force
rm -r node_modules
rm package-lock.json
npm install
```

### Problem: SCSS Compilation Errors

Clear Angular cache:
```bash
rm -r .angular
npm run start:pay
```

### Problem: TypeScript Errors

Make sure tsconfig.json has correct paths. Check:
```bash
npm run ng -- version
```

Should show TypeScript version 5.6+

## Next Steps

1. ✅ Run both applications and see the magic!
2. 📖 Read `ARCHITECTURE.md` to understand how it works
3. 🎨 Look at `projects/lib-common/src/lib/button/button.component.scss` to see how CSS variables work
4. 📝 Check `projects/app-pay/src/styles.scss` to see the theme import
5. 🚀 Read `EXTENDING.md` to add new components

## Building for Production

When you're ready to deploy:

```bash
# Build pay app
npm run build:pay

# Output goes to: dist/app-pay/

# Build order app  
npm run build:order

# Output goes to: dist/app-order/
```

The built files can be deployed to any static hosting service like:
- Netlify
- Vercel  
- AWS S3
- GitHub Pages
- Your own server

## Support Files

If you need help:
- `README.md` - Complete project overview
- `QUICK_START.md` - Quick reference
- `ARCHITECTURE.md` - Technical deep dive
- `SCSS_SYSTEM.md` - SCSS & CSS variables explained
- `EXTENDING.md` - How to add features
- `VERIFICATION.md` - Checklist to verify everything

## ✅ Quick Verification

After running the apps, confirm:

- [x] app-pay shows green button
- [x] app-order shows red button
- [x] Both buttons have hover effects
- [x] No errors in console (F12)
- [x] Buttons use same component from library

**You're all set! 🎉**

---

**Need help?** Check the documentation files or create an issue in your repository.
