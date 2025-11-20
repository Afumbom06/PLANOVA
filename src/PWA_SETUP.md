# 📱 PWA Setup Guide - TaskFlow

This document explains how to set up and deploy TaskFlow as a Progressive Web App (PWA).

## 🎯 What's Included

TaskFlow now supports full PWA capabilities:

### ✅ **Installability**
- Users can install the app on their devices
- Works on mobile (Android/iOS) and desktop (Chrome/Edge/Safari)
- App icon appears on home screen
- Launches in standalone mode (fullscreen, no browser UI)

### 🔄 **Offline Support**
- Service Worker caches static assets
- App works without internet connection
- Recent tasks available offline
- Automatic sync when connection restored

### 📱 **Mobile Optimized**
- Bottom navigation bar on mobile
- Touch-friendly tap targets (44x44px minimum)
- Safe area support for iOS notches
- Responsive layouts for all screen sizes
- Pull-to-refresh functionality

### 🔔 **Push Notifications** (Future)
- Task reminders
- Daily summaries
- Team notifications

## 📋 Required Files

### 1. **manifest.json** (`/public/manifest.json`)
Defines app metadata, icons, and behavior:
```json
{
  "name": "TaskFlow - Task Management System",
  "short_name": "TaskFlow",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#3b82f6",
  "background_color": "#ffffff"
}
```

### 2. **Service Worker** (`/public/sw.js`)
Handles offline caching and background sync:
- Caches static assets on install
- Serves cached content when offline
- Updates cache in background
- Handles push notifications

### 3. **App Icons** (Required)
Place in `/public/` directory:
- `icon-192.png` (192x192px)
- `icon-512.png` (512x512px)

**Quick Icon Generation:**
You can use free tools to generate PWA icons:
- [RealFaviconGenerator](https://realfavicongenerator.net/)
- [PWA Asset Generator](https://github.com/elegantapp/pwa-asset-generator)

## 🚀 Deployment Setup

### Step 1: Add to index.html
In your `index.html` `<head>` section, add:

```html
<!-- PWA Manifest -->
<link rel="manifest" href="/manifest.json">

<!-- Meta tags for mobile -->
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="TaskFlow">
<meta name="theme-color" content="#3b82f6">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes">

<!-- iOS splash screens (optional) -->
<link rel="apple-touch-icon" href="/icon-192.png">
<link rel="apple-touch-startup-image" href="/splash-640x1136.png">
```

### Step 2: HTTPS Required
PWA requires HTTPS (except localhost). Deploy to:
- Vercel (automatic HTTPS)
- Netlify (automatic HTTPS)
- GitHub Pages (automatic HTTPS)
- Any hosting with SSL certificate

### Step 3: Test Installation

**Desktop (Chrome/Edge):**
1. Open app in browser
2. Click install icon in address bar (⊕)
3. Or use "Install TaskFlow" banner

**Android:**
1. Open app in Chrome
2. Tap three dots menu → "Add to Home screen"
3. Or use in-app install banner

**iOS (Safari):**
1. Open app in Safari
2. Tap Share button
3. Select "Add to Home Screen"

## 🧪 Testing PWA Features

### Lighthouse Audit
1. Open Chrome DevTools
2. Go to "Lighthouse" tab
3. Check "Progressive Web App"
4. Run audit
5. Aim for 100/100 score

### Service Worker Testing
1. Open DevTools → Application → Service Workers
2. Check if registered and activated
3. Test "Offline" mode
4. Verify cache storage

### Install Banner Testing
1. Clear site data
2. Refresh page
3. Wait 3 seconds
4. Install banner should appear

## 🎨 Customization

### Change Theme Color
Edit `manifest.json`:
```json
{
  "theme_color": "#your-color",
  "background_color": "#your-bg-color"
}
```

### Update App Name
Edit `manifest.json`:
```json
{
  "name": "Your App Name",
  "short_name": "ShortName"
}
```

### Add Shortcuts
Edit `manifest.json` shortcuts array:
```json
{
  "shortcuts": [
    {
      "name": "Quick Action",
      "url": "/action",
      "icons": [...]
    }
  ]
}
```

## 📊 Browser Support

| Feature | Chrome | Edge | Safari | Firefox |
|---------|--------|------|--------|---------|
| Install | ✅ | ✅ | ✅ | ✅ |
| Offline | ✅ | ✅ | ✅ | ✅ |
| Notifications | ✅ | ✅ | ⚠️ Limited | ✅ |
| Background Sync | ✅ | ✅ | ❌ | ⚠️ Limited |

## 🔧 Troubleshooting

### Install Button Not Showing
- Ensure HTTPS enabled
- Check manifest.json is valid
- Verify service worker registered
- Must visit site at least once
- Not already installed

### Offline Mode Not Working
- Check service worker is active
- Verify cache is populated
- Check browser console for errors
- Test in incognito mode

### Icons Not Displaying
- Ensure icons are in `/public/`
- Check file names match manifest.json
- Verify icon sizes (192x192, 512x512)
- Clear cache and reinstall

## 🎯 Performance Tips

1. **Lazy Loading**: Images and components load on demand
2. **Code Splitting**: Bundle size optimized
3. **Cache Strategy**: Network-first for dynamic content
4. **Compression**: Gzip/Brotli enabled
5. **CDN**: Static assets served from CDN

## 📱 Mobile Responsiveness

### Breakpoints Used
- Mobile: ≤ 767px
- Tablet: 768px - 1023px
- Desktop: ≥ 1024px

### Touch Gestures
- Swipe navigation (optional)
- Pull-to-refresh
- Touch-friendly controls
- Bottom navigation on mobile

### Safe Areas
iOS notch support via CSS:
```css
.safe-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}
```

## 🔔 Push Notifications Setup (Future)

To enable push notifications:

1. Generate VAPID keys
2. Update service worker
3. Request notification permission
4. Subscribe to push service
5. Send from backend

## 📚 Resources

- [MDN PWA Guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [web.dev PWA](https://web.dev/progressive-web-apps/)
- [PWA Builder](https://www.pwabuilder.com/)
- [Workbox (Google)](https://developers.google.com/web/tools/workbox)

## ✅ Checklist

Before deployment:

- [ ] manifest.json configured
- [ ] Service worker registered
- [ ] Icons added (192x192, 512x512)
- [ ] HTTPS enabled
- [ ] Meta tags in index.html
- [ ] Lighthouse audit passed
- [ ] Tested on mobile device
- [ ] Tested offline mode
- [ ] Install banner works
- [ ] Theme colors match brand

## 🎉 Success!

Your TaskFlow app is now a fully functional PWA! Users can:
- Install on any device
- Use offline
- Get app-like experience
- Receive notifications
- Access from home screen

---

**Need Help?** Check browser console for errors or review the Lighthouse audit for specific recommendations.
