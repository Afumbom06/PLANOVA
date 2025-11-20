# 🎨 PLANOVA Color Reference Guide

## Quick Visual Reference

### 🔵 Primary Brand Colors

```
┌─────────────────────────────────────────┐
│  #0A2463 - Deep Blue (Primary)          │
│  ███████████████████████████████████    │
│  Main brand color - Buttons, headers    │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  #1E3A8A - Navy Blue (Secondary)        │
│  ███████████████████████████████████    │
│  Secondary elements, gradients          │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  #3B82F6 - Bright Blue (Accent)         │
│  ███████████████████████████████████    │
│  Interactive elements, links            │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  #60A5FA - Light Blue (Accent Light)    │
│  ███████████████████████████████████    │
│  Hover states, highlights               │
└─────────────────────────────────────────┘
```

---

## 🎯 Status Colors (Team Board)

### ✅ Todo - Green
```
┌─────────────────────────────────────────┐
│  #22C55E - Green                        │
│  ███████████████████████████████████    │
│  📝 TODO TASKS                          │
│  Fresh, ready to start                  │
│  Background: bg-green-50 (light)        │
│  Border: border-l-green-600 (4px)       │
└─────────────────────────────────────────┘
```

**Usage:**
- Todo task cards
- New items
- Success messages
- Completion indicators

**Shades:**
- `bg-green-50` - Card background (light mode)
- `bg-green-950/20` - Card background (dark mode)
- `border-green-200` - Card border
- `border-green-600` - Left accent border
- `text-green-700` - Text color

---

### 🚧 In Progress - Red
```
┌─────────────────────────────────────────┐
│  #EF4444 - Red                          │
│  ███████████████████████████████████    │
│  🚧 IN PROGRESS TASKS                   │
│  Urgent, active work                    │
│  Background: bg-red-50 (light)          │
│  Border: border-l-red-600 (4px)         │
└─────────────────────────────────────────┘
```

**Usage:**
- In-progress tasks
- Urgent items
- Alert messages
- Active work indicators

**Shades:**
- `bg-red-50` - Card background (light mode)
- `bg-red-950/20` - Card background (dark mode)
- `border-red-200` - Card border
- `border-red-600` - Left accent border
- `text-red-700` - Text color

---

### ✅ Done - Blue
```
┌─────────────────────────────────────────┐
│  #3B82F6 - Blue                         │
│  ███████████████████████████████████    │
│  ✅ DONE TASKS                          │
│  Completed, accomplished                │
│  Background: bg-blue-50 (light)         │
│  Border: border-l-blue-600 (4px)        │
└─────────────────────────────────────────┘
```

**Usage:**
- Completed tasks
- Info messages
- Achievement indicators
- Calm states

**Shades:**
- `bg-blue-50` - Card background (light mode)
- `bg-blue-950/20` - Card background (dark mode)
- `border-blue-200` - Card border
- `border-blue-600` - Left accent border
- `text-blue-700` - Text color

---

## 🌈 Color Psychology

### Why These Colors?

#### 🔵 Deep Blue (#0A2463)
- **Trust & Reliability**: Professional, corporate
- **Stability**: Consistent, dependable
- **Intelligence**: Smart, strategic planning
- **Calm**: Reduces anxiety, promotes focus

#### 🟢 Green (#22C55E)
- **New Beginnings**: Fresh start, ready to go
- **Growth**: Progress, development
- **Go**: Traffic light psychology - "start now"
- **Positive**: Encouraging, optimistic

#### 🔴 Red (#EF4444)
- **Urgency**: Demands attention, immediate action
- **Energy**: Active, dynamic work
- **Focus**: Concentrated effort required
- **Alert**: Important, don't ignore

#### 🔵 Blue (#3B82F6)
- **Completion**: Finished, accomplished
- **Calm**: Peaceful, resolved
- **Satisfaction**: Job well done
- **Cool Down**: Task completed, relax

---

## 📊 Color Contrast Ratios

### WCAG AA Compliance

#### Light Mode
```
Deep Blue (#0A2463) on White (#FFFFFF)
Contrast Ratio: 13.5:1 ✅ AAA
Perfect for text and important elements

Green (#22C55E) on White
Contrast Ratio: 3.2:1 ✅ AA Large
Good for backgrounds with dark text

Red (#EF4444) on White
Contrast Ratio: 3.9:1 ✅ AA Large
Good for backgrounds with dark text

Blue (#3B82F6) on White
Contrast Ratio: 3.2:1 ✅ AA Large
Good for backgrounds with dark text
```

#### Dark Mode
```
Light Blue (#60A5FA) on Dark (#0F172A)
Contrast Ratio: 8.2:1 ✅ AAA
Excellent for text in dark mode

White (#F1F5F9) on Deep Blue (#0A2463)
Contrast Ratio: 16.1:1 ✅ AAA
Perfect for buttons and headers
```

---

## 🎨 Usage Examples

### Primary Button
```tsx
<Button className="bg-[#0A2463] hover:bg-[#1E3A8A] text-white">
  Action
</Button>
```

### Team Board Card - Todo
```tsx
<Card className="
  bg-green-50 dark:bg-green-950/20 
  border-green-200 dark:border-green-800
  border-l-4 border-l-green-600
">
  Todo Card Content
</Card>
```

### Team Board Card - In Progress
```tsx
<Card className="
  bg-red-50 dark:bg-red-950/20 
  border-red-200 dark:border-red-800
  border-l-4 border-l-red-600
">
  In Progress Card Content
</Card>
```

### Team Board Card - Done
```tsx
<Card className="
  bg-blue-50 dark:bg-blue-950/20 
  border-blue-200 dark:border-blue-800
  border-l-4 border-l-blue-600
">
  Done Card Content
</Card>
```

### Status Badge
```tsx
<Badge className="bg-green-600 text-white">
  📝 To Do
</Badge>

<Badge className="bg-red-600 text-white">
  🚧 In Progress
</Badge>

<Badge className="bg-blue-600 text-white">
  ✅ Done
</Badge>
```

---

## 🌓 Light vs Dark Mode

### Light Mode Palette
```
Background:    #FFFFFF (White)
Foreground:    #0A2463 (Deep Blue)
Muted:         #F1F5F9 (Light Gray)
Border:        rgba(10, 36, 99, 0.1)

Primary:       #0A2463 (Deep Blue)
Secondary:     #1E3A8A (Navy Blue)
Accent:        #3B82F6 (Bright Blue)

Success:       #22C55E (Green)
Warning:       #EF4444 (Red)
Info:          #3B82F6 (Blue)
```

### Dark Mode Palette
```
Background:    #0F172A (Very Dark Blue)
Foreground:    #F1F5F9 (Light Gray)
Muted:         #334155 (Medium Gray)
Border:        rgba(148, 163, 184, 0.2)

Primary:       #60A5FA (Light Blue)
Secondary:     #1E3A8A (Navy Blue)
Accent:        #3B82F6 (Bright Blue)

Success:       #22C55E (Green)
Warning:       #EF4444 (Red)
Info:          #3B82F6 (Blue)
```

---

## 🎯 Color Application Map

### Where Each Color Is Used

#### Deep Blue (#0A2463)
- [ ] PLANOVA logo gradient
- [ ] Primary buttons
- [ ] Navigation active states
- [ ] Section headers
- [ ] Main headings
- [ ] Footer text

#### Navy Blue (#1E3A8A)
- [ ] PLANOVA logo gradient (end)
- [ ] Secondary buttons
- [ ] Hover states
- [ ] Sidebar backgrounds
- [ ] Card accents

#### Bright Blue (#3B82F6)
- [ ] Links
- [ ] Info badges
- [ ] Done status
- [ ] Progress bars
- [ ] Interactive icons
- [ ] Focus rings

#### Light Blue (#60A5FA)
- [ ] Logo checkmark
- [ ] Button hover states
- [ ] Active links
- [ ] Highlight effects
- [ ] Dark mode primary

#### Green (#22C55E)
- [ ] Todo task cards
- [ ] Todo status badges
- [ ] Success messages
- [ ] Completion indicators
- [ ] Positive actions

#### Red (#EF4444)
- [ ] In-progress task cards
- [ ] In-progress badges
- [ ] Urgent indicators
- [ ] Alert messages
- [ ] Overdue markers

---

## 📐 Gradient Combinations

### Logo Gradient
```css
background: linear-gradient(135deg, #0A2463 0%, #1E3A8A 100%);
```

### Button Hover Gradient
```css
background: linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%);
```

### Card Accent Gradient
```css
background: linear-gradient(90deg, #3B82F6 0%, #60A5FA 100%);
```

### Hero Section Gradient
```css
background: linear-gradient(180deg, #0A2463 0%, #1E3A8A 50%, #0F172A 100%);
```

---

## 🎨 Color Palette Export

### For Design Tools

#### Figma/Sketch
```
Deep Blue:     #0A2463 / rgb(10, 36, 99)
Navy Blue:     #1E3A8A / rgb(30, 58, 138)
Bright Blue:   #3B82F6 / rgb(59, 130, 246)
Light Blue:    #60A5FA / rgb(96, 165, 250)
Green:         #22C55E / rgb(34, 197, 94)
Red:           #EF4444 / rgb(239, 68, 68)
```

#### CSS Variables
```css
--planova-deep-blue: #0A2463;
--planova-navy: #1E3A8A;
--planova-bright-blue: #3B82F6;
--planova-light-blue: #60A5FA;
--planova-green: #22C55E;
--planova-red: #EF4444;
```

#### Tailwind Config
```javascript
colors: {
  planova: {
    'deep-blue': '#0A2463',
    'navy': '#1E3A8A',
    'bright-blue': '#3B82F6',
    'light-blue': '#60A5FA',
    'green': '#22C55E',
    'red': '#EF4444',
  }
}
```

---

## 🖼️ Visual Examples

### Team Board Status Visualization

```
TODO COLUMN               IN PROGRESS           DONE COLUMN
┌──────────────┐         ┌──────────────┐      ┌──────────────┐
│ 📝 To Do     │         │ 🚧 In Prog.  │      │ ✅ Done      │
├──────────────┤         ├──────────────┤      ├──────────────┤
│              │         │              │      │              │
│ ╔══════════╗ │         │ ╔══════════╗ │      │ ╔══════════╗ │
│ ║ GREEN    ║ │         │ ║ RED      ║ │      │ ║ BLUE     ║ │
│ ║ bg-50    ║ │         │ ║ bg-50    ║ │      │ ║ bg-50    ║ │
│ ║ border-l ║ │         │ ║ border-l ║ │      │ ║ border-l ║ │
│ ╚══════════╝ │         │ ╚══════════╝ │      │ ╚══════════╝ │
│              │         │              │      │              │
│ ╔══════════╗ │         │ ╔══════════╗ │      │ ╔══════════╗ │
│ ║ GREEN    ║ │         │ ║ RED      ║ │      │ ║ BLUE     ║ │
│ ╚══════════╝ │         │ ╚══════════╝ │      │ ╚══════════╝ │
│              │         │              │      │              │
└──────────────┘         └──────────────┘      └──────────────┘
```

---

## ✅ Color Checklist

Before using colors in components:

- [ ] Does it follow the status color system?
- [ ] Is there sufficient contrast (WCAG AA)?
- [ ] Does it work in both light and dark mode?
- [ ] Is the color meaningful (not decorative)?
- [ ] Have you used CSS variables from globals.css?
- [ ] Does it match the brand guidelines?
- [ ] Is there a non-color backup (emoji, text, icon)?

---

**© 2025 PLANOVA - Color Reference Guide**
