# 📚 Documentation Index

Welcome to the lib-styles POC! Here's a guide to navigate all documentation.

## Quick Links

### 🚀 [GETTING_STARTED.md](./GETTING_STARTED.md) - START HERE!
**For**: First-time users who want to run the project immediately

What you'll learn:
- How to install dependencies
- How to run both applications
- How to verify everything works
- Quick troubleshooting

**Time to read**: 5 minutes  
**Next step**: [QUICK_START.md](./QUICK_START.md)

---

### ⚡ [QUICK_START.md](./QUICK_START.md)
**For**: Developers who want the essential commands

What it contains:
- Quick installation steps
- Command reference
- Basic project structure
- Where to find what

**Time to read**: 2 minutes  
**Next step**: [ARCHITECTURE.md](./ARCHITECTURE.md)

---

### 🏛️ [ARCHITECTURE.md](./ARCHITECTURE.md)
**For**: Understanding the system design

What you'll learn:
- How the theme system works
- Why we use CSS custom properties
- Data flow from theme import to rendered component
- Why this architecture is optimal

**Time to read**: 10 minutes  
**Next step**: [SCSS_SYSTEM.md](./SCSS_SYSTEM.md)

---

### 🎨 [SCSS_SYSTEM.md](./SCSS_SYSTEM.md)
**For**: Deep understanding of SCSS & CSS Variables

What you'll learn:
- The 3-layer architecture (Component → Theme → App)
- How SCSS imports work
- Relative path resolution
- CSS variable cascade
- Common pitfalls & debugging

**Time to read**: 15 minutes  
**Prerequisite**: Read [ARCHITECTURE.md](./ARCHITECTURE.md) first

---

### 🔧 [EXTENDING.md](./EXTENDING.md)
**For**: Adding new components or themes

What you'll learn:
- How to create new components
- How to add theme variables
- How to create new themes
- Best practices for naming
- Testing considerations

**Time to read**: 10 minutes  
**When to use**: After running the project successfully

---

### 📋 [README.md](./README.md)
**For**: Complete project overview

What it contains:
- Full architecture breakdown
- Installation instructions
- Running applications guide
- Build instructions
- Benefits of this architecture

**Time to read**: 15 minutes  
**Use as**: Reference document

---

### ✅ [VERIFICATION.md](./VERIFICATION.md)
**For**: Checking that everything was created correctly

What it contains:
- Project structure checklist
- All files that should exist
- Runtime verification steps
- Final validation checklist

**Time to read**: 5 minutes  
**Use when**: You want to verify setup is complete

---

### 📊 [SUMMARY.md](./SUMMARY.md)
**For**: High-level project overview

What it contains:
- What has been created
- Key features
- How to use everything
- Learning value
- Next steps

**Time to read**: 10 minutes  
**Use as**: Executive summary

---

## Reading Paths by Role

### 👤 For First-Time Users
1. Start with [GETTING_STARTED.md](./GETTING_STARTED.md)
2. Run `npm install` and `npm run start:pay`
3. See the green button in action
4. Read [QUICK_START.md](./QUICK_START.md) for reference

### 👨‍💻 For Developers
1. Read [ARCHITECTURE.md](./ARCHITECTURE.md) to understand design
2. Read [SCSS_SYSTEM.md](./SCSS_SYSTEM.md) to understand implementation
3. Run `npm run start:order` to see the red button
4. Open browser DevTools and inspect the styles
5. Read [EXTENDING.md](./EXTENDING.md) to add features

### 🏗️ For Architects
1. Start with [ARCHITECTURE.md](./ARCHITECTURE.md)
2. Review [SCSS_SYSTEM.md](./SCSS_SYSTEM.md)
3. Check [EXTENDING.md](./EXTENDING.md)
4. Review project structure: `projects/lib-common/`
5. Consider how to scale with your use case

### 📚 For Documentation
1. Read [README.md](./README.md) for complete overview
2. Use [SUMMARY.md](./SUMMARY.md) for bullet points
3. Reference [VERIFICATION.md](./VERIFICATION.md) for setup details

## Key Concepts Reference

### The Theme System

```
Theme Files (_pay.scss, _order.scss)
    ↓
Define CSS Variables (--lib-button-bg-color)
    ↓
Global Scope via :root
    ↓
Component Uses Variables (var(--lib-button-bg-color))
    ↓
Apps Import Theme via SCSS
    ↓
✨ Automatic Styling Based on Theme ✨
```

### Project Structure

```
lib-common/          → Shared components library
├── button/          → ButtonComponent
└── themes/          → _pay.scss (green), _order.scss (red)

app-pay/             → Uses pay theme (green button)
app-order/           → Uses order theme (red button)
```

### Key Files to Remember

| File | Purpose |
|------|---------|
| `projects/lib-common/src/lib/button/button.component.scss` | Button defined with CSS variables |
| `projects/lib-common/src/lib/themes/_pay.scss` | Green color definition |
| `projects/lib-common/src/lib/themes/_order.scss` | Red color definition |
| `projects/app-pay/src/styles.scss` | Imports pay theme |
| `projects/app-order/src/styles.scss` | Imports order theme |

## Navigation Tips

### If you want to...

- **Get started quickly** → [GETTING_STARTED.md](./GETTING_STARTED.md)
- **Understand how it works** → [ARCHITECTURE.md](./ARCHITECTURE.md)
- **Learn about SCSS** → [SCSS_SYSTEM.md](./SCSS_SYSTEM.md)
- **Add new components** → [EXTENDING.md](./EXTENDING.md)
- **Check what was created** → [VERIFICATION.md](./VERIFICATION.md)
- **Get full overview** → [README.md](./README.md)
- **Find commands** → [QUICK_START.md](./QUICK_START.md)
- **See what's possible** → [SUMMARY.md](./SUMMARY.md)

## File Organization

```
lib-styles/
├── 📖 Documentation Files (this is you!)
│   ├── INDEX.md                    ← You are here
│   ├── GETTING_STARTED.md          ← Start here
│   ├── QUICK_START.md
│   ├── README.md
│   ├── ARCHITECTURE.md
│   ├── SCSS_SYSTEM.md
│   ├── EXTENDING.md
│   ├── SUMMARY.md
│   └── VERIFICATION.md
│
├── ⚙️ Configuration Files
│   ├── angular.json
│   ├── tsconfig.json
│   ├── package.json
│   ├── .editorconfig
│   └── .gitignore
│
└── 📦 Source Code
    ├── projects/lib-common/        ← Shared library
    ├── projects/app-pay/           ← Green button app
    └── projects/app-order/         ← Red button app
```

## Recommended Reading Order (1st Time)

1. ⏱️ **2 minutes**: Read [GETTING_STARTED.md](./GETTING_STARTED.md)
2. ⏱️ **5 minutes**: Run `npm install`
3. ⏱️ **2 minutes**: Run `npm run start:pay`
4. ⏱️ **1 minute**: See the green button
5. ⏱️ **2 minutes**: Run `npm run start:order`
6. ⏱️ **1 minute**: See the red button
7. ⏱️ **10 minutes**: Read [ARCHITECTURE.md](./ARCHITECTURE.md)
8. ⏱️ **15 minutes**: Read [SCSS_SYSTEM.md](./SCSS_SYSTEM.md)

**Total Time**: ~40 minutes to full understanding

## Quick Command Reference

```bash
# Installation
npm install

# Running
npm run start:pay                  # Green button
npm run start:order                # Red button

# Building
npm run build:pay                  # Build pay app
npm run build:order                # Build order app

# Angular CLI
npm run ng -- version              # Check version
npm run ng -- serve app-pay --port 4202
```

## Getting Help

If you have questions about:

- **How to run it** → See [GETTING_STARTED.md](./GETTING_STARTED.md)
- **What it does** → See [ARCHITECTURE.md](./ARCHITECTURE.md)
- **How SCSS works** → See [SCSS_SYSTEM.md](./SCSS_SYSTEM.md)
- **How to extend it** → See [EXTENDING.md](./EXTENDING.md)
- **Project structure** → See [README.md](./README.md)

## Key Takeaways

✅ **One component**, multiple themes  
✅ **No app-specific code**, just theme import  
✅ **CSS variables** for dynamic styling  
✅ **SCSS imports** for theme management  
✅ **Production-ready architecture**  

---

**Start with [GETTING_STARTED.md](./GETTING_STARTED.md) →**

Or jump to any specific topic using the links above!
