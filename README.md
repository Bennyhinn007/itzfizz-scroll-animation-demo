# Hero Scroll Animation

A premium scroll-driven hero section animation built with Next.js, GSAP, and Tailwind CSS.

## Features

✨ **Smooth Scroll-Driven Animation**
- Hero visual elements respond fluidly to scroll position
- GSAP ScrollTrigger for precise scroll-linked animations
- Parallax effects for headline and decorative elements

🎬 **Premium Initial Load Animation**
- Staggered letter reveal for headline
- Sequential animation of statistics
- Smooth fade-in and entrance effects

⚡ **Performance Optimized**
- CSS Transform-based animations (translate, scale)
- No layout reflows during scroll
- 60 FPS smooth motion on all devices
- GSAP for efficient animation handling

🎨 **Modern Design**
- Dark gradient background with animated accents
- Letter-spaced typography for impact
- Statistics dashboard with visual hierarchy
- Responsive design for all screen sizes

## Tech Stack

- **Next.js 15** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **GSAP 3.12** - Professional animation library
- **Tailwind CSS 3.4** - Utility-first CSS
- **ScrollTrigger** - Scroll-based animations (GSAP plugin)

## Installation

1. **Clone or extract the project**
   ```bash
   cd hero_animation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
hero_animation/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   └── HeroSection.tsx     # Main hero component
│   └── utils/                  # Utility functions (optional)
├── public/                     # Static assets
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
└── postcss.config.js
```

## Key Components

### HeroSection.tsx

The main hero component featuring:

- **Initial Load Animations**: Letters fade and slide in with stagger
- **Statistics**: Performance metrics with sequential entrance
- **Scroll Animation**: 
  - Visual element (circles) moves with scroll position
  - Headline parallax effect during scroll
  - Opacity changes for depth perception
- **Decorative Elements**: Gradient blobs for visual appeal

#### Animation Parameters (Adjustable)

In `HeroSection.tsx`:

- `stagger: 0.05` - Delay between letter animations (seconds)
- `scrub: 1.2` - Scroll lag effect (1.2 = smooth, responsive to scroll)
- `duration: 0.6` - Letter animation duration
- `y: 100` - Scroll-based vertical movement (pixels)

## Scroll Animation Details

### ScrollTrigger Configuration

```javascript
scrollTrigger: {
  trigger: heroRef.current,     // Element that triggers animation
  start: 'top top',             // When animation starts
  end: 'bottom top',            // When animation ends
  scrub: 1.2,                   // Smooth scrubbing (best for scroll)
}
```

### Transform Properties Used

- `translate (y)` - Vertical movement based on scroll
- `opacity` - Fade effect during scroll
- No layout-affecting properties (width, height, etc.)

## Customization

### Change Headline Text

In `HeroSection.tsx`, line ~150:
```tsx
{'WELCOME'.split('').map((letter, i) => (
```
Change `'WELCOME'` to your desired text.

### Adjust Animation Speed

1. **Stagger speed** (intro): `stagger: 0.05` (lower = faster)
2. **Scroll responsiveness**: `scrub: 1.2` (lower = more responsive)
3. **Initial animation duration**: `duration: 0.6` (seconds)

### Customize Statistics

In `HeroSection.tsx`, around line ~50:
```tsx
const stats: Stat[] = [
  { value: '98%', label: 'Performance' },
  { value: '100%', label: 'Smooth Scrolling' },
  { value: '60fps', label: 'Animation Speed' },
];
```

### Change Colors

All colors use Tailwind classes:
- Primary blue: Change `text-blue-400`, `bg-blue-500` classes
- Gradients: Modify `from-slate-900`, `via-slate-800`, `to-black`
- Accents: Update `border-blue-500/30`, etc.

## Performance Tips

1. **GSAP Best Practices**:
   - Uses `gsap.context()` for cleanup
   - Properly kills ScrollTrigger instances
   - Minimal DOM queries

2. **Optimization Techniques**:
   - Transform-only animations (no property changes)
   - CSS for hover effects (not JS)
   - Debounced initialization

3. **Browser Support**:
   - Modern browsers (Chrome, Firefox, Safari, Edge)
   - iOS Safari 12+
   - Android Chrome enabled

## Building for Production

```bash
npm run build
npm run start
```

Output optimized files are in `.next/` directory.

## Deploying to GitHub Pages

1. **Build the project**:
   ```bash
   npm run build
   npm run export
   ```

2. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **Enable GitHub Pages** in repository settings (select `gh-pages` branch)

## Troubleshooting

### Animations Not Playing
- Check browser console for errors
- Ensure GSAP is properly imported
- Verify ScrollTrigger plugin is registered

### Scroll Lag
- Reduce `scrub` value (e.g., 0.8 instead of 1.2)
- Check for heavy CSS or unoptimized images

### Mobile Performance Issues
- Reduce animation complexity
- Use hardware acceleration (will-change)
- Test on actual devices

## Browser DevTools Tips

1. **Disable animations for testing**: Chrome DevTools → Rendering → Disable GPU acceleration
2. **Check animation performance**: Chrome DevTools → Performance tab
3. **Debug scroll events**: Add `markers: true` to ScrollTrigger config

## Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [ScrollTrigger Guide](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## License

MIT License - Feel free to use this project for personal or commercial use.

## Credits

Inspired by modern web animation practices and scroll-driven UI patterns.

---

**Happy Animating!** ✨
