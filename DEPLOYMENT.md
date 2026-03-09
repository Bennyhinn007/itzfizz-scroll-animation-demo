# Deployment Guide

This guide covers deploying the Hero Scroll Animation project to various platforms.

## Quick Deploy

### Option 1: Vercel (Recommended ⭐)

The easiest and fastest way to deploy.

1. **Prerequisites**
   - GitHub account
   - Vercel account (free)

2. **Steps**
   ```bash
   # Push your code to GitHub
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your site is live!

**Live URL Format**: `https://your-project-name.vercel.app`

---

### Option 2: GitHub Pages

Free hosting directly from GitHub.

#### Prerequisites
- GitHub repository

#### Steps

1. **Update next.config.js** for static export:
   ```javascript
   const nextConfig = {
     reactStrictMode: true,
     output: 'export',
     basePath: '/repo-name', // Replace with your repo name
     assetPrefix: '/repo-name', // Replace with your repo name
   };
   module.exports = nextConfig;
   ```

2. **Create GitHub Actions workflow**
   Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: '18'
         - run: npm install
         - run: npm run build
         - name: Deploy
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./out
   ```

3. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: GitHub Actions
   - Publish directory: `/` (root)

**Live URL Format**: `https://username.github.io/repo-name`

---

### Option 3: Netlify

Easy deployment with automatic builds.

1. **Connect Repository**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose GitHub
   - Select your repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

3. **Deploy**
   - Netlify automatically deploys on push
   - Custom domain available in settings

**Live URL Format**: `https://your-site-name.netlify.app`

---

### Option 4: Self-Hosted (VPS/Server)

For full control and custom domain.

1. **Prerequisites**
   - Node.js 18+ installed on server
   - SSH access to server
   - Domain name (optional)

2. **Deploy**
   ```bash
   # SSH into your server
   ssh user@your-server.com

   # Clone repository
   git clone https://github.com/username/your-repo.git
   cd your-repo

   # Install dependencies
   npm install

   # Build
   npm run build

   # Start with PM2 (recommended for production)
   npm install -g pm2
   pm2 start npm --name "hero-animation" -- start
   pm2 startup
   pm2 save
   ```

3. **Reverse Proxy (Nginx)**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

4. **SSL (Let's Encrypt)**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## Deployment Checklist

- [ ] Update `package.json` version number
- [ ] Test locally: `npm run dev`
- [ ] Build test: `npm run build`
- [ ] Check for console errors
- [ ] Test on mobile device
- [ ] Update README with live URL
- [ ] Commit and push changes
- [ ] Configure deployment platform
- [ ] Test live site on all browsers

---

## Environment Variables

For production, add these to your deployment platform's environment settings:

```
NEXT_PUBLIC_APP_NAME=Hero Scroll Animation
```

### Vercel
Settings → Environment Variables

### Netlify
Site Settings → Build & Deploy → Environment

### GitHub Pages
Settings → Secrets and Variables → Repository secrets

---

## Performance Checks

After deployment, verify:

1. **Page Load Speed**
   - Use [PageSpeed Insights](https://pagespeed.web.dev/)
   - Target: >90 on mobile & desktop

2. **Animations**
   - Test on slow network (Chrome DevTools → Network → Slow 4G)
   - Verify smooth scroll at 60 FPS
   - Use DevTools Performance tab

3. **Responsiveness**
   - Test on iPhone (Safari)
   - Test on Android (Chrome)
   - Check headline and stats layout

---

## Troubleshooting

### Build Failures

**Error: Environment Variable Issues**
```
SyntaxError: Cannot find module
```
Solution: Ensure all env vars are prefixed with `NEXT_PUBLIC_`

**Error: Port Already in Use**
```
Error: listen EADDRINUSE :::3000
```
Solution: Kill process on port 3000 or use different port

### Animations Not Working

- Check browser console for GSAP errors
- Verify JavaScript is enabled
- Clear browser cache
- Test on different browser

### Slow Performance

- Reduce animation scrub value
- Compress images
- Enable gzip compression on server
- Use CDN for static assets

---

## Custom Domain Setup

### Vercel
1. Settings → Domains
2. Add your domain
3. Update DNS records (shown in Vercel)

### Netlify
1. Site Settings → Domain management
2. Add custom domain
3. Update DNS to point to Netlify

### Self-Hosted
1. Update DNS A record to server IP
2. Configure SSL certificate
3. Update nginx server block

---

## Continuous Deployment

Most platforms (Vercel, Netlify) auto-deploy on push to main branch.

To disable auto-deploy:
- Repository Settings → Webhooks
- Disable or remove webhook URL

---

## Monitoring & Analytics

### Add Google Analytics

```tsx
// In src/app/layout.tsx
import Script from 'next/script';

export default function RootLayout() {
  return (
    <html>
      <head>
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=GA_ID"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_ID');
            `,
          }}
        />
      </Script>
    </html>
  );
}
```

---

For issues or support, check the main [README.md](README.md) or open an issue on GitHub.
