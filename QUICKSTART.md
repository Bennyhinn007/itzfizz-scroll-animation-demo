# Quick Start Guide

Get the hero scroll animation running in 2 minutes!

## Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- npm or yarn (comes with Node.js)

## Installation & Setup

### Step 1: Open Terminal
```bash
cd c:\hero_animation
```

### Step 2: Install Dependencies
```bash
npm install
```
This takes about 2-3 minutes on first run.

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open in Browser
```
http://localhost:3000
```

**Done!** You should see the animated hero section. Try scrolling to see the scroll-driven animations in action.

---

## What You'll See

1. **Hero Section** - Full-screen animated intro with:
   - Letter-by-letter headline reveal
   - Statistics appearing with delay
   - Animated circular elements

2. **Scroll Interaction**
   - As you scroll, the circular elements move and fade
   - Headlines have parallax effect
   - Smooth GSAP-powered animations

3. **Content Sections**
   - Additional sections to enable scrolling
   - Decorative gradient backgrounds

---

## Common Tasks

### Change the Headline

Edit [src/components/HeroSection.tsx](src/components/HeroSection.tsx#L150):

Find this line:
```tsx
{'WELCOME'.split('').map((letter, i) => (
```

Replace `'WELCOME'` with your text:
```tsx
{'YOUR TEXT'.split('').map((letter, i) => (
```

**Note:** Works best with short words (5-12 letters)

### Adjust Animation Speed

In [src/components/HeroSection.tsx](src/components/HeroSection.tsx):

**Letter stagger (smaller = faster):**
```javascript
stagger: 0.05  // Change to 0.03 (faster) or 0.08 (slower)
```

**Scroll responsiveness (larger = smoother):**
```javascript
scrub: 1.2  // Change to 0.8 (more responsive) or 1.5 (more smooth)
```

### Change Colors

Open [src/components/HeroSection.tsx](src/components/HeroSection.tsx) and find these sections:

**Hero gradient:**
```tsx
className="... bg-gradient-to-br from-slate-900 via-slate-800 to-black ..."
```

**Statistics color:**
```tsx
<div className="... text-blue-400 ...">  {/* Change blue-400 */}
```

**Accent circles:**
```tsx
<div className="... bg-blue-500 ... border-blue-500/30">  {/* Change blue-500 */}
```

### Save and See Changes

All changes automatically reload in the browser (Hot Module Reloading).

---

## Project Structure

```
hero_animation/
├── src/
│   ├── app/
│   │   ├── layout.tsx       ← HTML structure & metadata
│   │   ├── page.tsx         ← Main page
│   │   └── globals.css      ← Global styles
│   ├── components/
│   │   └── HeroSection.tsx  ← Hero component (MAIN FILE)
│   └── utils/               ← Utility functions
├── public/                  ← Static files (images, etc)
├── package.json             ← Dependencies
└── tailwind.config.ts       ← Tailwind configuration
```

**Main file to edit:** [src/components/HeroSection.tsx](src/components/HeroSection.tsx)

---

## Building for Production

When you're ready to deploy:

```bash
npm run build
npm run start
```

This creates an optimized version ready for hosting.

---

## Deploying Online (Free Options)

### Option 1: Vercel (Easiest ⭐)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import GitHub Project"
4. Click "Deploy"
5. Your site is live!

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

### Option 2: GitHub Pages

1. Enable in repository Settings → Pages
2. GitHub automatically deploys on push
3. Your site is at `github.com/your-username/your-repo`

See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step guide.

---

## Troubleshooting

### Port 3000 Already in Use

```bash
npm run dev -- -p 3001
```
Runs on port 3001 instead.

### Animations Not Working

1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Hard refresh (Ctrl+Shift+R)
4. Check that GSAP is loading

### Changes Not Showing

1. Save file (Ctrl+S)
2. Check browser console for errors
3. Hard refresh browser (Ctrl+Shift+R)

### Build Errors

```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
npm run dev
```

---

## Learning Resources

- [GSAP Docs](https://greensock.com/docs/) - Animation library
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Next.js Docs](https://nextjs.org/docs) - Framework

---

## Animation Customization

See [ANIMATIONS.md](ANIMATIONS.md) for:
- Different animation effects
- Easing functions
- Advanced GSAP techniques
- Performance optimization

---

## File Editing Tips

### Using VS Code

1. Open folder in VS Code
2. Use recommended extensions (shown in popup)
3. Edit and save (auto-reload)
4. Press F5 to debug

### Recommended Extensions

- Prettier (code formatting)
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin

Auto-suggested in the VS Code workspace.

---

## Next Steps

1. ✅ Run locally: `npm run dev`
2. ✅ Customize headline and stats
3. ✅ Adjust animation speeds
4. ✅ Add your own content sections
5. ✅ Deploy to Vercel or GitHub Pages

---

## Need Help?

1. Check [README.md](README.md) for full documentation
2. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting guides
3. Review [ANIMATIONS.md](ANIMATIONS.md) for animation examples
4. Check browser console (F12) for error messages

---

**Happy animating!** 🚀

For detailed documentation, see [README.md](README.md).
