# Project Structure & File Guide

Complete guide to the Hero Scroll Animation project files and their purposes.

## Directory Tree

```
hero_animation/
├── .vscode/
│   ├── extensions.json          # Recommended VS Code extensions
│   └── settings.json            # VS Code workspace settings
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout (HTML wrapper)
│   │   ├── page.tsx             # Home page component
│   │   └── globals.css          # Global Tailwind & CSS
│   ├── components/
│   │   └── HeroSection.tsx      # Main hero animation component
│   └── utils/                   # (Optional) Utility functions
├── public/                      # (Optional) Static assets
├── .env.example                 # Environment variables template
├── .eslintrc.json              # ESLint configuration
├── .gitignore                  # Git ignore rules
├── .prettierrc.json            # Code formatter config
├── ANIMATIONS.md               # Animation customization guide
├── DEPLOYMENT.md               # Deployment instructions
├── QUICKSTART.md               # Quick start guide
├── README.md                   # Main documentation
├── STRUCTURE.md                # This file
├── next.config.js              # Next.js configuration
├── package.json                # Dependencies & scripts
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── vercel.json                 # Vercel deployment config
```

---

## Key Files Explained

### React/Next.js Components

#### [src/app/layout.tsx](src/app/layout.tsx)
**Purpose**: Root layout wrapper for entire application
- Imports global CSS
- Sets metadata (title, description)
- Provides HTML structure
- Loads Google Fonts (Inter)

**When to edit**: 
- Add global fonts
- Change page title/description
- Modify meta tags
- Add global providers

#### [src/app/page.tsx](src/app/page.tsx)
**Purpose**: Home page
- Renders HeroSection component
- Acts as main entry point

**When to edit**:
- Add additional sections
- Change page layout
- Add multiple components

#### [src/components/HeroSection.tsx](src/components/HeroSection.tsx)
**Purpose**: Main hero animation component
- Contains all scroll animations
- Initial load effects
- Statistics display
- GSAP integration

**Key sections**:
- Lines 23-26: Stats data
- Lines 30-80: Initial load animations
- Lines 82-110: Scroll-based animations
- Lines 120-230: JSX/UI

**When to edit**:
- Change headline text
- Adjust animation speeds
- Modify statistics
- Add/remove visual elements
- Change colors

### Configuration Files

#### [package.json](package.json)
**Purpose**: Project metadata & dependencies
- Lists all npm packages
- Defines npm scripts (dev, build, start)
- Project version and description

**Scripts available**:
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Run production build
npm run lint     # Check code quality
```

#### [tsconfig.json](tsconfig.json)
**Purpose**: TypeScript configuration
- Type checking rules
- Module resolution
- Path aliases (@/components, etc)

**Path aliases defined**:
```
@/*          → ./src/*
@/components → ./src/components/*
@/utils      → ./src/utils/*
```

#### [tailwind.config.ts](tailwind.config.ts)
**Purpose**: Tailwind CSS configuration
- Custom theme extensions
- Font configuration
- Letter spacing (widest)
- Plugin setup

#### [next.config.js](next.config.js)
**Purpose**: Next.js build configuration
- Strict mode settings
- Build optimization
- custom webpack config (if needed)

#### [postcss.config.js](postcss.config.js)
**Purpose**: PostCSS plugins
- Connects Tailwind to CSS
- Auto-prefixing for browser support

### Styling Files

#### [src/app/globals.css](src/app/globals.css)
**Contains**:
- @tailwind directives
- Global CSS reset
- Body & HTML styles
- Scroll behavior

---

## Configuration Files

### [.prettierrc.json](.prettierrc.json)
Code formatting rules - ensures consistent style across team.

**Key settings**:
- `semi: true` - Add semicolons
- `singleQuote: true` - Use single quotes
- `printWidth: 100` - Line length limit
- `tabWidth: 2` - Indent width

### [.eslintrc.json](.eslintrc.json)
Code quality & linting rules.

**Extends**: Next.js recommended ESLint config
**Custom rules**: Disabled some strict rules for flexibility

### [.gitignore](.gitignore)
Files Git should ignore (don't commit):
- `node_modules/` - Dependencies
- `.next/` - Build output
- `.env.local` - Environment secrets
- IDE files (`.vscode/`, `.idea/`)

### [.env.example](.env.example)
Template for environment variables.

**Usage**:
1. Copy to `.env.local`
2. Fill in actual values
3. Never commit `.env.local`

---

## Documentation Files

### [README.md](README.md)
**Main documentation**
- Features overview
- Tech stack explanation
- Installation guide
- Project structure
- Customization instructions
- Troubleshooting

**Read first for**:
- Understanding the project
- General reference
- Feature explanations

### [QUICKSTART.md](QUICKSTART.md)
**Fast setup guide**
- 2-minute setup
- Common edits
- Quick solutions

**Read for**:
- Getting started immediately
- Quick changes
- Basic troubleshooting

### [DEPLOYMENT.md](DEPLOYMENT.md)
**Deployment instructions**
- Vercel deployment
- GitHub Pages
- Netlify
- Self-hosted VPS
- Custom domains
- SSL setup

**Read for**:
- Publishing the project
- Hosting options
- Domain configuration

### [ANIMATIONS.md](ANIMATIONS.md)
**Animation customization**
- Different animation effects
- Easing functions
- GSAP techniques
- Performance tips
- Common patterns

**Read for**:
- Modifying animations
- Learning GSAP
- Performance optimization

---

## VS Code Configuration

### [.vscode/settings.json](.vscode/settings.json)
**Workspace settings**:
- Default formatter (Prettier)
- Auto-format on save
- TypeScript settings
- Tailwind CSS integration
- File exclusions

### [.vscode/extensions.json](.vscode/extensions.json)
**Recommended extensions**:
- Prettier - Code formatter
- ESLint - Code quality
- Tailwind CSS IntelliSense - CSS hints
- TypeScript Vue Plugin

**Auto-suggested** when opening workspace.

---

## Deployment Configuration

### [vercel.json](vercel.json)
**Vercel deployment config**:
- Build command
- Dev command
- Output directory
- Framework detection

**Alternative**: Can skip this file (Vercel auto-detects Next.js)

---

## File Purposes by Concern

### **I want to change the design**
1. [src/components/HeroSection.tsx](src/components/HeroSection.tsx) - Colors, layout, elements
2. [src/app/globals.css](src/app/globals.css) - Global styles
3. [tailwind.config.ts](tailwind.config.ts) - Theme colors/fonts

### **I want to change animations**
1. [src/components/HeroSection.tsx](src/components/HeroSection.tsx) - Animation code
2. [ANIMATIONS.md](ANIMATIONS.md) - Reference guide
3. Browser DevTools - Debug animations

### **I want to deploy**
1. [DEPLOYMENT.md](DEPLOYMENT.md) - Detailed instructions
2. [package.json](package.json) - Build scripts
3. [vercel.json](vercel.json) - Deployment config

### **I want to add content**
1. [src/app/page.tsx](src/app/page.tsx) - Add components
2. [src/components/](src/components/) - Create new components
3. [src/app/globals.css](src/app/globals.css) - Add styles

### **I have setup issues**
1. [QUICKSTART.md](QUICKSTART.md) - Common issues
2. [README.md](README.md) - Detailed guide
3. [package.json](package.json) - Dependencies
4. [tsconfig.json](tsconfig.json) - TypeScript config

---

## Development Workflow

### File Editing Checklist

**For any component change**:
1. Edit file in `src/`
2. Save (format auto-applies)
3. Browser auto-reloads
4. Check DevTools for errors

**For styling changes**:
1. Edit `.tsx` className or `globals.css`
2. Save
3. Tailwind classes apply automatically
4. CSS changes appear instantly

**For animation changes**:
1. Edit GSAP code in HeroSection.tsx
2. Save
3. Dev server reloads
4. Test scroll behavior
5. Check browser Performance tab

---

## Important Notes

### DO NOT EDIT
- `tsconfig.json` - Unless adding path aliases
- `postcss.config.js` - Unless changing CSS tooling
- `package.json` - Only for adding dependencies

### SAFE TO EDIT
- Any file in `src/`
- `.prettierrc.json` - Formatting preferences
- `.eslintrc.json` - Code quality rules
- `.env.example` - Template

### NEVER COMMIT
- `.env.local` - Contains secrets
- `node_modules/` - Installed locally
- `.next/` - Build output
- IDE files not in `.vscode/`

---

## Dependencies Overview

See [package.json](package.json) for complete list.

**Key packages**:
- `next` - React framework
- `react` - UI library
- `react-dom` - DOM rendering
- `gsap` - Animation library
- `tailwindcss` - CSS utility framework
- `typescript` - Type checking

---

## Quick Commands

```bash
# Development
npm run dev              # Start dev server (localhost:3000)
npm run dev -- -p 3001  # Use different port

# Building
npm run build            # Build for production
npm run start            # Run production build

# Code quality
npm run lint             # Check code quality

# Dependencies
npm install             # Install dependencies
npm install <package>   # Add dependency
npm update             # Update packages
```

---

For detailed information on any topic, see the corresponding documentation file or the main [README.md](README.md).
