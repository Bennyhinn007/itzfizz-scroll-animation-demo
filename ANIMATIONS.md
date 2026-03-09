# Animation Customization Guide

This guide shows how to customize animations in the Hero Scroll Animation project.

## Table of Contents

1. [Initial Load Animations](#initial-load-animations)
2. [Scroll-Based Animations](#scroll-based-animations)
3. [Easing Functions](#easing-functions)
4. [Advanced GSAP Techniques](#advanced-gsap-techniques)
5. [Performance Optimization](#performance-optimization)

---

## Initial Load Animations

### Headline Animation (Letter Reveal)

Current implementation uses a staggered letter reveal:

```typescript
gsap.fromTo(
  letters,
  {
    opacity: 0,
    y: 20,
  },
  {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.05,
    ease: 'power2.out',
  }
);
```

### Customize Letter Animation

Replace the animation with these alternatives:

#### Option 1: Rotate Reveal
```javascript
gsap.fromTo(
  letters,
  { opacity: 0, rotationX: 90 },
  {
    opacity: 1,
    rotationX: 0,
    duration: 0.8,
    stagger: 0.05,
    ease: 'back.out',
  }
);
```

#### Option 2: Scale Pop Effect
```javascript
gsap.fromTo(
  letters,
  { opacity: 0, scale: 0 },
  {
    opacity: 1,
    scale: 1,
    duration: 0.6,
    stagger: 0.05,
    ease: 'elastic.out(1, 0.5)',
  }
);
```

#### Option 3: Slide from Left
```javascript
gsap.fromTo(
  letters,
  { opacity: 0, x: -50 },
  {
    opacity: 1,
    x: 0,
    duration: 0.6,
    stagger: 0.05,
    ease: 'power3.out',
  }
);
```

### Statistics Animation

Current implementation:
```javascript
gsap.fromTo(
  statItems,
  { opacity: 0, x: -20 },
  {
    opacity: 1,
    x: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power2.out',
    delay: 0.3,
  }
);
```

#### Alternative: Bottom-Up Entrance
```javascript
gsap.fromTo(
  statItems,
  { opacity: 0, y: 30 },
  {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power2.out',
    delay: 0.3,
  }
);
```

#### Alternative: Fade with Zoom
```javascript
gsap.fromTo(
  statItems,
  { opacity: 0, scale: 0.8 },
  {
    opacity: 1,
    scale: 1,
    duration: 0.8,
    stagger: 0.1,
    ease: 'back.out',
    delay: 0.3,
  }
);
```

---

## Scroll-Based Animations

### Current Scroll Configuration

```typescript
gsap.to(scrollElementRef.current, {
  scrollTrigger: {
    trigger: heroRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: 1.2,
    markers: false,
  },
  y: 100,
  opacity: 0.3,
  ease: 'none',
});
```

### Parameter Explanations

| Parameter | Effect | Range |
|-----------|--------|-------|
| `scrub` | Scroll lag/smoothness | 0.5-2 (lower = more responsive) |
| `y` | Vertical movement | -200 to 200 (pixels) |
| `opacity` | Fade effect | 0 to 1 |
| `start` | Animation begin | 'top top', 'center center', etc. |
| `end` | Animation end | 'bottom top', 'bottom bottom', etc. |

### Variation 1: Zoom Out on Scroll

```javascript
gsap.to(scrollElementRef.current, {
  scrollTrigger: {
    trigger: heroRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: 1.2,
  },
  scale: 0.8,
  opacity: 0.2,
  ease: 'none',
});
```

### Variation 2: Rotate on Scroll

```javascript
gsap.to(scrollElementRef.current, {
  scrollTrigger: {
    trigger: heroRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: 1.2,
  },
  rotation: 360,
  y: 100,
  opacity: 0.2,
  ease: 'none',
});
```

### Variation 3: Blur Effect (CSS Filter)

```javascript
gsap.to(scrollElementRef.current, {
  scrollTrigger: {
    trigger: heroRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: 1.2,
  },
  filter: 'blur(10px)',
  opacity: 0.1,
  ease: 'none',
});
```

### Variation 4: Complex Multi-Property

```javascript
gsap.to(scrollElementRef.current, {
  scrollTrigger: {
    trigger: heroRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: 1.2,
  },
  y: 150,
  x: 50,
  scale: 0.7,
  rotation: 180,
  opacity: 0.1,
  ease: 'none',
});
```

---

## Easing Functions

GSAP includes many easing functions. Here are the most useful:

### Simple Easing

```
'power1.out'    // Subtle ease out
'power2.out'    // Medium ease out
'power3.out'    // Strong ease out
'power4.out'    // Very strong ease out

'power1.in'     // Subtle ease in (slow start)
'power2.in'     // Medium ease in
'power3.in'     // Strong ease in

'power1.inOut'  // Ease in and out
'power2.inOut'  // Balanced ease
'power3.inOut'  // Dramatic ease in and out
```

### Bounce & Elastic

```
'bounce.out'      // Bouncy exit
'elastic.out(1, 0.5)'  // Elastic overshoot
'back.out'        // Pull back and release
'back.in'         // Push back start
```

### Linear (None)

```
'none'            // No easing (constant speed)
'linear'          // Same as 'none'
```

### Usage Example

```javascript
// Gentle ease
gsap.to(element, {
  duration: 1,
  x: 100,
  ease: 'power1.out',
});

// Bouncy entrance
gsap.to(element, {
  duration: 0.8,
  y: 0,
  ease: 'bounce.out',
});

// Elastic effect
gsap.to(element, {
  duration: 0.6,
  scale: 1,
  ease: 'elastic.out(1, 0.3)',
});
```

---

## Advanced GSAP Techniques

### Timeline Animations

Chain multiple animations together:

```javascript
const timeline = gsap.timeline();

timeline
  .from(headline, {
    opacity: 0,
    y: 20,
    duration: 0.6,
  })
  .from(stats, {
    opacity: 0,
    y: 20,
    duration: 0.6,
    stagger: 0.1,
  }, '<0.2') // Start 0.2s before previous animation ends
  .from(button, {
    opacity: 0,
    scale: 0.8,
    duration: 0.4,
  });
```

### Conditional Animations

```javascript
const isMobile = window.innerWidth < 768;

if (isMobile) {
  gsap.to(element, {
    duration: 1,
    y: 50,
    ease: 'power2.out',
  });
} else {
  gsap.to(element, {
    duration: 1,
    y: 100,
    ease: 'power2.out',
  });
}
```

### Animation with Callback

```javascript
gsap.to(element, {
  duration: 1,
  x: 100,
  ease: 'power2.out',
  onComplete: () => {
    console.log('Animation complete!');
    // Do something after animation
  },
  onStart: () => {
    console.log('Animation started!');
  },
  onUpdate: () => {
    // Called every frame
    console.log(gsap.getProperty(element, 'x'));
  },
});
```

### Scrubbed Timeline with ScrollTrigger

```javascript
const timeline = gsap.timeline({
  scrollTrigger: {
    trigger: container,
    start: 'top center',
    end: 'bottom center',
    scrub: 1.2,
    markers: true, // Debug
  },
});

timeline
  .to(element1, { y: 100 })
  .to(element2, { opacity: 0 }, '<') // Same time as element1
  .to(element3, { scale: 1.5 });
```

---

## Performance Optimization

### Best Practices

1. **Use transform properties only**
   ```javascript
   // ✅ Good (uses GPU acceleration)
   gsap.to(element, { x: 100, y: 50 });
   
   // ❌ Avoid (causes layout reflow)
   gsap.to(element, { left: 100, top: 50 });
   ```

2. **Avoid animating too many elements**
   ```javascript
   // ✅ Good - 5-10 elements
   gsap.to('.stat-item', {
     opacity: 1,
     stagger: 0.1,
     duration: 1,
   });
   
   // ❌ Avoid - hundreds of elements
   gsap.to('.particle', {
     opacity: 1,
     stagger: 0.01, // May cause jank
     duration: 1,
   });
   ```

3. **Use hardware acceleration**
   ```css
   /* In your CSS */
   .animated-element {
     will-change: transform, opacity;
     backface-visibility: hidden;
     perspective: 1000px;
   }
   ```

4. **Cleanup listeners properly**
   ```javascript
   useEffect(() => {
     const ctx = gsap.context(() => {
       // Animations here
     });
     
     return () => ctx.revert(); // Always cleanup
   }, []);
   ```

### Performance Monitoring

```javascript
// Log animation performance
gsap.to(element, {
  duration: 1,
  x: 100,
  onUpdate: function () {
    console.log(`Progress: ${this.progress() * 100}%`);
  },
});

// Using Performance API
performance.mark('animation-start');
gsap.to(element, {
  duration: 1,
  x: 100,
  onComplete: () => {
    performance.mark('animation-end');
    performance.measure('animation', 'animation-start', 'animation-end');
  },
});
```

---

## Common Patterns

### Fade In on Scroll
```javascript
gsap.to(element, {
  scrollTrigger: {
    trigger: element,
    start: 'top 80%',
    end: 'top 50%',
    scrub: false,
  },
  opacity: 1,
  duration: 1,
});
```

### Pin Element During Scroll
```javascript
gsap.to(element, {
  scrollTrigger: {
    trigger: container,
    start: 'top top',
    end: 'bottom top',
    pin: true, // Pin the element
    scrub: 1,
  },
  y: 100,
});
```

### Parallax Effect
```javascript
gsap.to(background, {
  y: () => window.innerHeight * 0.1,
  scrollTrigger: {
    trigger: section,
    scrub: false,
  },
  ease: 'none',
});
```

---

## Testing Animations

### Chrome DevTools

1. **Disable animations**: Settings → Rendering → "Disable GPU acceleration"
2. **Check performance**: Performance tab → Record → Scroll
3. **Debug ScrollTrigger**: Add `markers: true` to ScrollTrigger config

### Firefox DevTools

1. Inspector → Sidebar → Animations tab
2. Watch animations play in slow motion
3. Adjust playback speed

### Performance Target

- **Target**: 60 FPS during animations
- **CPU Usage**: <30% on mid-range device
- **Memory**: No leak growth after 5 min scrolling

---

For more GSAP features, see [greensock.com/docs](https://greensock.com/docs/)
