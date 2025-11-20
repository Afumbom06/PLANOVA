# 🪝 Responsive Hooks Usage Guide

## Available Hooks

### 1. `useResponsive()`
Detects current breakpoint and provides responsive information.

**Returns:**
```typescript
{
  isMobile: boolean;    // ≤ 767px
  isTablet: boolean;    // 768px - 1023px
  isDesktop: boolean;   // ≥ 1024px
  breakpoint: 'mobile' | 'tablet' | 'desktop';
  width: number;        // Current window width
  height: number;       // Current window height
}
```

**Example Usage:**
```tsx
import { useResponsive } from './hooks/useResponsive';

function MyComponent() {
  const { isMobile, isDesktop, breakpoint } = useResponsive();

  return (
    <div>
      {isMobile && <MobileLayout />}
      {isDesktop && <DesktopLayout />}
      
      {/* Or conditional rendering */}
      <div className={breakpoint === 'mobile' ? 'p-2' : 'p-8'}>
        Content
      </div>
    </div>
  );
}
```

**Real-World Example:**
```tsx
function TaskList() {
  const { isMobile } = useResponsive();
  
  return (
    <div className={`grid gap-4 ${
      isMobile ? 'grid-cols-1' : 'grid-cols-3'
    }`}>
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} compact={isMobile} />
      ))}
    </div>
  );
}
```

---

### 2. `useOrientation()`
Detects if device is in portrait or landscape mode.

**Returns:**
```typescript
'portrait' | 'landscape'
```

**Example Usage:**
```tsx
import { useOrientation } from './hooks/useResponsive';

function VideoPlayer() {
  const orientation = useOrientation();

  return (
    <div className={orientation === 'landscape' ? 'h-screen' : 'h-64'}>
      <video controls />
      {orientation === 'portrait' && (
        <p>Rotate to landscape for better experience</p>
      )}
    </div>
  );
}
```

---

### 3. `usePrefersReducedMotion()`
Detects if user prefers reduced motion (accessibility).

**Returns:**
```typescript
boolean
```

**Example Usage:**
```tsx
import { usePrefersReducedMotion } from './hooks/useResponsive';
import { motion } from 'motion/react';

function AnimatedCard() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.3
      }}
    >
      Content
    </motion.div>
  );
}
```

**Best Practice:**
```tsx
function Button() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <button
      className={`transform transition-transform ${
        !prefersReducedMotion && 'hover:scale-105'
      }`}
    >
      Click me
    </button>
  );
}
```

---

### 4. `useTouchDevice()`
Detects if device has touch capability.

**Returns:**
```typescript
boolean
```

**Example Usage:**
```tsx
import { useTouchDevice } from './hooks/useResponsive';

function InteractiveMap() {
  const isTouch = useTouchDevice();

  return (
    <div>
      {isTouch ? (
        <p>Tap and drag to navigate</p>
      ) : (
        <p>Click and drag to navigate</p>
      )}
      
      <Map
        enablePinchZoom={isTouch}
        enableMouseWheel={!isTouch}
      />
    </div>
  );
}
```

**Conditional Interactions:**
```tsx
function TaskCard() {
  const isTouch = useTouchDevice();

  return (
    <div
      className={isTouch ? 'active:scale-95' : 'hover:shadow-lg'}
      {...(isTouch 
        ? { onTouchStart: handleTouch }
        : { onClick: handleClick }
      )}
    >
      Task content
    </div>
  );
}
```

---

### 5. `useOnlineStatus()`
Detects if user is online or offline.

**Returns:**
```typescript
boolean
```

**Example Usage:**
```tsx
import { useOnlineStatus } from './hooks/useResponsive';

function SyncButton() {
  const isOnline = useOnlineStatus();

  return (
    <button disabled={!isOnline}>
      {isOnline ? 'Sync Now' : 'Offline - Sync Pending'}
    </button>
  );
}
```

**With Notifications:**
```tsx
function App() {
  const isOnline = useOnlineStatus();

  useEffect(() => {
    if (!isOnline) {
      toast.warning('You are offline. Changes will sync when reconnected.');
    } else {
      toast.success('Back online! Syncing...');
    }
  }, [isOnline]);

  return <AppContent />;
}
```

---

## Combined Usage Examples

### Example 1: Adaptive Navigation
```tsx
function Navigation() {
  const { isMobile } = useResponsive();
  const isTouch = useTouchDevice();

  if (isMobile) {
    return <MobileBottomNav />;
  }

  return (
    <Sidebar 
      collapsible={isTouch}
      defaultOpen={!isTouch}
    />
  );
}
```

### Example 2: Smart Form
```tsx
function TaskForm() {
  const { isMobile } = useResponsive();
  const isOnline = useOnlineStatus();

  return (
    <form className={isMobile ? 'p-4' : 'p-8'}>
      <Input placeholder="Task name" />
      <Textarea placeholder="Description" />
      
      {!isOnline && (
        <Alert>
          You're offline. Task will be saved locally and synced later.
        </Alert>
      )}
      
      <Button 
        type="submit"
        className={isMobile ? 'w-full' : 'w-auto'}
      >
        {isOnline ? 'Save Task' : 'Save Locally'}
      </Button>
    </form>
  );
}
```

### Example 3: Responsive Dashboard
```tsx
function Dashboard() {
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const prefersReducedMotion = usePrefersReducedMotion();

  const cardVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0 }
  };

  const columns = isMobile ? 1 : isTablet ? 2 : 4;

  return (
    <div className={`grid gap-4 grid-cols-${columns}`}>
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: i * 0.1 }}
        >
          <StatCard {...stat} />
        </motion.div>
      ))}
    </div>
  );
}
```

### Example 4: Adaptive Chart
```tsx
function AnalyticsChart() {
  const { width, isMobile } = useResponsive();

  return (
    <ResponsiveContainer width="100%" height={isMobile ? 250 : 400}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="name"
          angle={isMobile ? -45 : 0}
          textAnchor={isMobile ? 'end' : 'middle'}
        />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#3b82f6" />
      </BarChart>
    </ResponsiveContainer>
  );
}
```

---

## Performance Tips

### 1. Memoize Expensive Calculations
```tsx
function HeavyComponent() {
  const { isMobile } = useResponsive();
  
  const processedData = useMemo(() => {
    return processData(data, isMobile);
  }, [data, isMobile]);

  return <Chart data={processedData} />;
}
```

### 2. Debounce Resize Events
The hooks already optimize resize events, but for additional performance:

```tsx
import { useDebouncedValue } from './useDebouncedValue';

function Component() {
  const responsive = useResponsive();
  const debouncedWidth = useDebouncedValue(responsive.width, 300);

  // Use debouncedWidth for expensive operations
}
```

### 3. Conditional Rendering
```tsx
function App() {
  const { isMobile } = useResponsive();

  // Don't render heavy components on mobile
  return (
    <>
      <Header />
      <MainContent />
      {!isMobile && <Sidebar />}
      {!isMobile && <AdvancedAnalytics />}
    </>
  );
}
```

---

## Best Practices

### ✅ Do's
- Use hooks at component level (not in loops)
- Combine with CSS responsive classes
- Provide fallback for server-side rendering
- Test across different devices
- Respect user preferences (reduced motion)

### ❌ Don'ts
- Don't use for every minor UI change
- Don't replace CSS media queries entirely
- Don't cause layout shifts on resize
- Don't ignore accessibility
- Don't over-complicate responsive logic

---

## Troubleshooting

### Hook returns undefined on server
**Solution:** Add fallback values
```tsx
const { isMobile = false } = useResponsive();
```

### Too many re-renders
**Solution:** Use useMemo/useCallback
```tsx
const config = useMemo(() => ({
  mobile: isMobile,
  settings: getSettings()
}), [isMobile]);
```

### Breakpoint doesn't match CSS
**Solution:** Ensure breakpoints match globals.css
```css
/* globals.css */
@media (max-width: 767px) { /* mobile */ }
@media (min-width: 768px) and (max-width: 1023px) { /* tablet */ }
@media (min-width: 1024px) { /* desktop */ }
```

---

## Testing Responsive Hooks

### Chrome DevTools
1. Open DevTools (F12)
2. Click device toggle (Ctrl+Shift+M)
3. Select device or custom size
4. Test hook behavior

### Manual Testing
```tsx
function DebugResponsive() {
  const responsive = useResponsive();
  const orientation = useOrientation();
  const isOnline = useOnlineStatus();
  const isTouch = useTouchDevice();
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="fixed bottom-0 left-0 bg-black text-white p-4 text-xs">
      <pre>{JSON.stringify({
        ...responsive,
        orientation,
        isOnline,
        isTouch,
        prefersReducedMotion
      }, null, 2)}</pre>
    </div>
  );
}
```

---

**These hooks make it easy to create responsive, accessible, and performant components that adapt to any device!** 🎯
