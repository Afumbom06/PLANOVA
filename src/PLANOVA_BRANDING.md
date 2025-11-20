# 🎨 PLANOVA Branding Guide

## 📱 Application Overview

**PLANOVA** is an advanced task management and planning system with comprehensive features including team collaboration, analytics, mobile responsiveness, and PWA support.

---

## 🎨 Brand Identity

### Name
**PLANOVA** - A combination of "Plan" + "Nova" (new), representing innovative planning and task management.

### Tagline
"Advanced Task Management & Planning"

### Brand Essence
- **Professional**: Deep blue color scheme conveys trust and reliability
- **Modern**: Clean, minimal design with smooth animations
- **Powerful**: Comprehensive features for individuals and teams
- **Accessible**: Works seamlessly across all devices

---

## 🎨 Color Palette

### Primary Colors

#### Deep Blue (Primary Brand Color)
```css
--primary: #0A2463
--primary-rgb: rgb(10, 36, 99)
```
**Usage:** Logo, primary buttons, headers, key UI elements
**Represents:** Trust, professionalism, stability

#### Navy Blue (Secondary)
```css
--secondary: #1E3A8A
--secondary-rgb: rgb(30, 58, 138)
```
**Usage:** Secondary buttons, gradients, backgrounds
**Represents:** Depth, sophistication

#### Bright Blue (Accent)
```css
--accent: #3B82F6
--accent-rgb: rgb(59, 130, 246)
```
**Usage:** Links, interactive elements, highlights
**Represents:** Action, interactivity

#### Light Blue (Accent Secondary)
```css
--accent-light: #60A5FA
--accent-light-rgb: rgb(96, 165, 250)
```
**Usage:** Hover states, secondary highlights
**Represents:** Energy, engagement

### Status Colors

#### Green (Todo/Success)
```css
--success: #22C55E
--success-rgb: rgb(34, 197, 94)
```
**Usage:** Todo tasks, success messages, completion indicators
**Represents:** New, ready, fresh start

#### Red (In Progress/Alert)
```css
--alert: #EF4444
--alert-rgb: rgb(239, 68, 68)
```
**Usage:** In-progress tasks, urgent items, alerts
**Represents:** Action required, urgency, active work

#### Blue (Done/Info)
```css
--info: #3B82F6
--info-rgb: rgb(59, 130, 246)
```
**Usage:** Completed tasks, information, calm states
**Represents:** Completion, calm, accomplished

### Neutral Colors

#### Light Mode
```css
--background: #ffffff
--foreground: #0A2463
--muted: #F1F5F9
--muted-foreground: #475569
--border: rgba(10, 36, 99, 0.1)
```

#### Dark Mode
```css
--background: #0F172A
--foreground: #F1F5F9
--muted: #334155
--muted-foreground: #94A3B8
--border: rgba(148, 163, 184, 0.2)
```

---

## 🔤 Typography

### Font Stack
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 
             'Helvetica Neue', Arial, sans-serif;
```

### Font Sizes
- **Mobile:** 15px base (responsive scaling)
- **Tablet:** 15.5px base
- **Desktop:** 16px base

### Font Weights
- **Normal:** 400 (body text)
- **Medium:** 500 (headings, buttons, labels)
- **Bold:** Used sparingly for emphasis

### Heading Hierarchy
```css
h1: 2xl (32px equivalent)
h2: xl (24px equivalent)
h3: lg (20px equivalent)
h4: base (16px equivalent)
```

---

## 🎯 Logo Usage

### Logo Components

#### Full Logo
- **Icon + Text:** "PLANOVA"
- **Usage:** Headers, landing page, authentication screens
- **Sizes:** sm (24px), md (32px), lg (40px), xl (48px)

#### Icon Only
- **Usage:** Mobile navigation, favicon, small spaces
- **Minimum Size:** 24x24px

### Logo Colors

#### Primary Version (Default)
- Icon Background: Deep blue gradient (#0A2463 → #1E3A8A)
- Icon Content: White
- Checkmark: Light blue (#60A5FA)
- Text: Deep blue gradient

#### Dark Mode Version
- Same colors work well on dark backgrounds
- Maintains readability and brand consistency

### Logo Clear Space
- Minimum clear space: 50% of logo height on all sides
- Never place logo on busy backgrounds
- Ensure sufficient contrast

### Logo Don'ts
- ❌ Don't stretch or distort the logo
- ❌ Don't change the color scheme
- ❌ Don't add effects (shadows, glows, outlines)
- ❌ Don't rotate the logo
- ❌ Don't place on low-contrast backgrounds

---

## 📱 PWA Icons

### Icon Specifications
- **192x192px:** Standard PWA icon
- **512x512px:** High-resolution splash screen
- **Format:** SVG (scalable) or PNG (raster)
- **Background:** Deep blue gradient
- **Foreground:** White document with blue checkmark

### Icon Design
```
┌─────────────────────┐
│                     │
│    [Deep Blue       │
│     Gradient        │
│     Background]     │
│                     │
│   📄 ✓              │
│   Document +        │
│   Checkmark         │
│                     │
└─────────────────────┘
```

---

## 🎨 UI Components

### Buttons

#### Primary Button
```css
background: #0A2463
color: white
hover: #1E3A8A
```

#### Secondary Button
```css
background: transparent
border: 1px solid #0A2463
color: #0A2463
hover: background: #F1F5F9
```

#### Accent Button
```css
background: #3B82F6
color: white
hover: #60A5FA
```

### Cards

#### Default Card
```css
background: white (light) / #1E293B (dark)
border: 1px solid rgba(10, 36, 99, 0.1)
border-radius: 0.625rem
shadow: hover effect
```

#### Status-Colored Cards (Team Board)
- **Todo:** Green background (#22C55E)
- **In Progress:** Red background (#EF4444)
- **Done:** Blue background (#3B82F6)

### Badges

#### Status Badges
```css
Todo: bg-green-600, text-white
In Progress: bg-red-600, text-white
Done: bg-blue-600, text-white
```

#### Category Badges
```css
Outline variant with primary colors
```

---

## 📐 Spacing & Layout

### Container Widths
- **Mobile:** Full width with 16px padding
- **Tablet:** Max 90% width
- **Desktop:** Max 1280px container

### Grid System
```css
Mobile: 1 column
Tablet: 2 columns
Desktop: 3-4 columns
```

### Spacing Scale
```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
```

### Border Radius
```css
Default: 0.625rem (10px)
Cards: 0.625rem
Buttons: 0.625rem
Input: 0.625rem
```

---

## ✨ Animations

### Motion Design
- **Library:** Motion (Framer Motion)
- **Easing:** Spring physics for natural feel
- **Duration:** 200-400ms for most transitions
- **Purpose:** Enhance UX, not distract

### Animation Types
```javascript
// Fade In
initial: { opacity: 0, y: 20 }
animate: { opacity: 1, y: 0 }

// Scale Hover
whileHover: { scale: 1.02 }

// Drag Feedback
isDragging: { scale: 0.95, opacity: 0.5 }
```

### Reduced Motion
- Respect user preferences
- Disable animations for accessibility
- Maintain functionality without motion

---

## 🌓 Dark Mode

### Implementation
- Toggle available in all views
- Smooth transition between modes
- Persistent via localStorage
- System preference detection

### Color Adjustments
- Darker backgrounds (#0F172A)
- Lighter text (#F1F5F9)
- Adjusted border opacity
- Maintained brand colors with tweaked saturation

---

## 📱 Responsive Design

### Breakpoints
```css
Mobile: ≤ 767px
Tablet: 768px - 1023px
Desktop: ≥ 1024px
```

### Mobile-Specific Features
- Bottom navigation bar
- Larger touch targets (44x44px minimum)
- Optimized font sizes
- Simplified layouts
- Gesture support ready

### PWA Features
- Installable on all platforms
- Offline functionality
- Push notifications ready
- App-like experience

---

## 🎯 Brand Voice

### Tone
- **Professional** but approachable
- **Clear** and concise
- **Helpful** and supportive
- **Modern** and tech-savvy

### Messaging Examples
```
✅ "Get the app experience"
✅ "Advanced Task Management"
✅ "Plan smarter, achieve more"
✅ "Your productivity, organized"

❌ "Ultimate super mega tool"
❌ "Revolutionary game-changer"
❌ Overly casual or jokey
```

---

## 📧 Contact & Support

### Demo Accounts
```
Admin: admin@planova.com / admin123
Team Lead: lead@planova.com / lead123
Member: member@planova.com / member123
User: user@planova.com / user123
Viewer: viewer@planova.com / viewer123
```

---

## 🚀 Usage Examples

### Landing Page
```
Hero: Deep blue background with white text
CTA: Bright blue (#3B82F6) buttons
Features: Card-based layout with icons
```

### Dashboard
```
Header: PLANOVA logo (md size)
Stats: Cards with status color accents
Actions: Primary blue buttons
```

### Team Board
```
Todo Cards: Green backgrounds
In Progress: Red backgrounds
Done: Blue backgrounds
```

---

## ✅ Brand Checklist

Before deploying or updating:

- [ ] Logo appears correctly on all pages
- [ ] Deep blue (#0A2463) used consistently
- [ ] Status colors follow guide (green/red/blue)
- [ ] Dark mode implemented properly
- [ ] Typography scales responsively
- [ ] PWA icons use brand colors
- [ ] Animations are smooth and purposeful
- [ ] Mobile navigation shows on small screens
- [ ] All demo emails use @planova.com
- [ ] Install banner shows "PLANOVA"

---

## 📚 Resources

### Design Tools
- Figma (for design mockups)
- RealFaviconGenerator (for icon generation)
- Coolors.co (for color palette testing)

### Development
- Tailwind CSS (utility framework)
- Motion/React (animations)
- Lucide React (icons)
- Shadcn/UI (components)

---

## 📝 Version History

**v1.0** - December 2024
- Initial branding established
- Deep blue color scheme implemented
- PLANOVA name and logo created
- Status color coding added
- PWA branding updated

---

**Maintained by the PLANOVA Team**  
Last Updated: December 2024

**© 2025 PLANOVA. All rights reserved.**
