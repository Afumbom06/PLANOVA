import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import {
  Sun, Moon, Palette, Type, Image as ImageIcon, Check,
  RotateCcw, Sparkles, Zap, Eye, Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface ThemePersonalizationProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

type AccentColor = 'blue' | 'purple' | 'green' | 'orange' | 'pink' | 'teal';
type BackgroundStyle = 'minimal' | 'illustrated' | 'gradient';

const ACCENT_COLORS = [
  { name: 'blue', color: '#3b82f6', label: 'Ocean Blue' },
  { name: 'purple', color: '#8b5cf6', label: 'Royal Purple' },
  { name: 'green', color: '#10b981', label: 'Fresh Green' },
  { name: 'orange', color: '#f97316', label: 'Sunset Orange' },
  { name: 'pink', color: '#ec4899', label: 'Pink Rose' },
  { name: 'teal', color: '#14b8a6', label: 'Ocean Teal' },
];

export function ThemePersonalization({ theme, onToggleTheme }: ThemePersonalizationProps) {
  // Load saved preferences
  const [accentColor, setAccentColor] = useState<AccentColor>(
    (localStorage.getItem('accentColor') as AccentColor) || 'blue'
  );
  const [fontSize, setFontSize] = useState<number>(
    parseInt(localStorage.getItem('fontSize') || '100')
  );
  const [backgroundStyle, setBackgroundStyle] = useState<BackgroundStyle>(
    (localStorage.getItem('backgroundStyle') as BackgroundStyle) || 'minimal'
  );
  const [autoTheme, setAutoTheme] = useState(
    localStorage.getItem('autoTheme') === 'true'
  );

  // Track if settings have changed
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setHasChanges(true);
  }, [accentColor, fontSize, backgroundStyle, autoTheme]);

  const getFontSizeLabel = (size: number) => {
    if (size < 90) return 'Small';
    if (size < 110) return 'Medium';
    if (size < 130) return 'Large';
    return 'Extra Large';
  };

  const handleSaveChanges = () => {
    localStorage.setItem('accentColor', accentColor);
    localStorage.setItem('fontSize', fontSize.toString());
    localStorage.setItem('backgroundStyle', backgroundStyle);
    localStorage.setItem('autoTheme', autoTheme.toString());
    
    // Apply accent color to CSS variables
    const root = document.documentElement;
    const selectedColor = ACCENT_COLORS.find(c => c.name === accentColor);
    if (selectedColor) {
      root.style.setProperty('--accent-color', selectedColor.color);
    }
    
    setHasChanges(false);
    toast.success('✅ Personalization saved', {
      description: 'Your theme preferences have been applied.'
    });
  };

  const handleReset = () => {
    setAccentColor('blue');
    setFontSize(100);
    setBackgroundStyle('minimal');
    setAutoTheme(false);
    
    localStorage.removeItem('accentColor');
    localStorage.removeItem('fontSize');
    localStorage.removeItem('backgroundStyle');
    localStorage.removeItem('autoTheme');
    
    const root = document.documentElement;
    root.style.setProperty('--accent-color', '#3b82f6');
    
    setHasChanges(false);
    toast.success('Reset to defaults', {
      description: 'Theme preferences restored to default.'
    });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl mb-2 flex items-center gap-2">
              <Palette className="w-8 h-8" />
              Theme & Personalization
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Customize the look and feel of your workspace
            </p>
          </div>
          
          <Badge variant="secondary" className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            Live Preview
          </Badge>
        </div>
      </motion.div>

      {/* Dark/Light Mode Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-blue-600" />
              ) : (
                <Sun className="w-5 h-5 text-orange-600" />
              )}
              Theme Mode
            </CardTitle>
            <CardDescription>
              Choose between light and dark mode for comfortable viewing
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Light Mode Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => theme === 'dark' && onToggleTheme()}
                className={`relative cursor-pointer rounded-lg border-2 overflow-hidden transition-all ${
                  theme === 'light'
                    ? 'border-blue-500 shadow-lg'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="bg-white p-6 text-center">
                  <Sun className="w-12 h-12 mx-auto mb-3 text-orange-500" />
                  <p className="font-medium text-gray-900">Light Mode</p>
                  <p className="text-sm text-gray-500 mt-1">Bright and clean</p>
                  
                  {/* Mini Preview */}
                  <div className="mt-4 space-y-2">
                    <div className="h-2 bg-gray-200 rounded" />
                    <div className="h-2 bg-gray-100 rounded w-3/4" />
                  </div>
                </div>
                
                <AnimatePresence>
                  {theme === 'light' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1"
                    >
                      <Check className="w-4 h-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Dark Mode Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => theme === 'light' && onToggleTheme()}
                className={`relative cursor-pointer rounded-lg border-2 overflow-hidden transition-all ${
                  theme === 'dark'
                    ? 'border-blue-500 shadow-lg'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="bg-gray-900 p-6 text-center">
                  <Moon className="w-12 h-12 mx-auto mb-3 text-blue-400" />
                  <p className="font-medium text-white">Dark Mode</p>
                  <p className="text-sm text-gray-400 mt-1">Easy on the eyes</p>
                  
                  {/* Mini Preview */}
                  <div className="mt-4 space-y-2">
                    <div className="h-2 bg-gray-700 rounded" />
                    <div className="h-2 bg-gray-800 rounded w-3/4" />
                  </div>
                </div>
                
                <AnimatePresence>
                  {theme === 'dark' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1"
                    >
                      <Check className="w-4 h-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Auto Theme Toggle */}
            <div className="flex items-center justify-between p-4 rounded-lg border bg-gray-50 dark:bg-gray-800/50">
              <div className="space-y-1">
                <Label className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-purple-600" />
                  Auto Theme
                </Label>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Automatically switch based on system preference
                </p>
              </div>
              <Switch checked={autoTheme} onCheckedChange={setAutoTheme} />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Accent Color Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-purple-600" />
              Accent Color
            </CardTitle>
            <CardDescription>
              Choose a color that highlights buttons, links, and important elements
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Color Swatches */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
              {ACCENT_COLORS.map((color) => (
                <motion.button
                  key={color.name}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setAccentColor(color.name as AccentColor)}
                  className="relative flex flex-col items-center gap-2 group"
                >
                  <div
                    className={`w-16 h-16 rounded-full transition-all ${
                      accentColor === color.name
                        ? 'ring-4 ring-offset-2 ring-gray-400 dark:ring-gray-500'
                        : 'ring-2 ring-gray-200 dark:ring-gray-700 group-hover:ring-gray-300'
                    }`}
                    style={{ backgroundColor: color.color }}
                  >
                    <AnimatePresence>
                      {accentColor === color.name && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <div className="bg-white dark:bg-gray-900 rounded-full p-1">
                            <Check className="w-6 h-6" style={{ color: color.color }} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <span className="text-xs text-center">{color.label}</span>
                </motion.button>
              ))}
            </div>

            <Separator />

            {/* Live Preview */}
            <div className="p-4 rounded-lg border bg-gray-50 dark:bg-gray-800/50">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Preview of accent color:
              </p>
              <div className="space-y-3">
                <Button
                  style={{
                    backgroundColor: ACCENT_COLORS.find(c => c.name === accentColor)?.color,
                  }}
                  className="text-white"
                >
                  Sample Button
                </Button>
                
                <div className="flex items-center gap-2">
                  <div
                    className="h-2 flex-1 rounded-full"
                    style={{
                      backgroundColor: ACCENT_COLORS.find(c => c.name === accentColor)?.color,
                      opacity: 0.3
                    }}
                  >
                    <div
                      className="h-full w-2/3 rounded-full"
                      style={{
                        backgroundColor: ACCENT_COLORS.find(c => c.name === accentColor)?.color,
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-500">Progress bar</span>
                </div>
                
                <p className="text-sm">
                  This is a{' '}
                  <span
                    style={{
                      color: ACCENT_COLORS.find(c => c.name === accentColor)?.color,
                      fontWeight: 600
                    }}
                  >
                    highlighted link
                  </span>
                  {' '}in your content.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Font Size Scaling */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Type className="w-5 h-5 text-green-600" />
              Font Size
            </CardTitle>
            <CardDescription>
              Adjust text size for better readability
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Size: {getFontSizeLabel(fontSize)}</Label>
                <Badge variant="secondary">{fontSize}%</Badge>
              </div>
              
              <div className="flex items-center gap-4">
                <Type className="w-4 h-4 text-gray-400" />
                <Slider
                  value={[fontSize]}
                  onValueChange={(value) => setFontSize(value[0])}
                  min={75}
                  max={150}
                  step={5}
                  className="flex-1"
                />
                <Type className="w-6 h-6 text-gray-400" />
              </div>
            </div>

            <Separator />

            {/* Live Text Preview */}
            <div className="p-6 rounded-lg border bg-gray-50 dark:bg-gray-800/50">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Preview:
              </p>
              <div className="space-y-3">
                <h3
                  style={{ fontSize: `${fontSize * 0.024}rem` }}
                  className="transition-all duration-300"
                >
                  Heading Text Sample
                </h3>
                <p
                  style={{ fontSize: `${fontSize * 0.016}rem` }}
                  className="transition-all duration-300 text-gray-600 dark:text-gray-400"
                >
                  This is how your regular body text will appear throughout the application.
                  Adjust the slider to find your perfect reading size.
                </p>
                <p
                  style={{ fontSize: `${fontSize * 0.014}rem` }}
                  className="transition-all duration-300 text-gray-500"
                >
                  Small text like timestamps and metadata will scale proportionally.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Background Style Options */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-pink-600" />
              Background Style
            </CardTitle>
            <CardDescription>
              Choose your workspace visual style
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Minimal Style */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setBackgroundStyle('minimal')}
                className={`relative cursor-pointer rounded-lg border-2 overflow-hidden transition-all ${
                  backgroundStyle === 'minimal'
                    ? 'border-blue-500 shadow-lg'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="bg-white dark:bg-gray-900 p-6">
                  <div className="text-center mb-4">
                    <Sparkles className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="font-medium">Minimal</p>
                    <p className="text-xs text-gray-500 mt-1">Clean workspace</p>
                  </div>
                  
                  {/* Preview */}
                  <div className="space-y-2 bg-gray-50 dark:bg-gray-800 p-4 rounded">
                    <div className="h-2 bg-gray-300 dark:bg-gray-600 rounded w-full" />
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                  </div>
                </div>
                
                <AnimatePresence>
                  {backgroundStyle === 'minimal' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1"
                    >
                      <Check className="w-4 h-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Illustrated Style */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setBackgroundStyle('illustrated')}
                className={`relative cursor-pointer rounded-lg border-2 overflow-hidden transition-all ${
                  backgroundStyle === 'illustrated'
                    ? 'border-blue-500 shadow-lg'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-6">
                  <div className="text-center mb-4">
                    <ImageIcon className="w-8 h-8 mx-auto mb-2 text-purple-500" />
                    <p className="font-medium">Illustrated</p>
                    <p className="text-xs text-gray-500 mt-1">Visual & colorful</p>
                  </div>
                  
                  {/* Preview */}
                  <div className="space-y-2 bg-white/50 dark:bg-gray-800/50 p-4 rounded backdrop-blur-sm">
                    <div className="h-2 bg-purple-300 dark:bg-purple-600 rounded w-full" />
                    <div className="h-2 bg-blue-200 dark:bg-blue-700 rounded w-3/4" />
                    <div className="h-2 bg-pink-200 dark:bg-pink-700 rounded w-1/2" />
                  </div>
                </div>
                
                <AnimatePresence>
                  {backgroundStyle === 'illustrated' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1"
                    >
                      <Check className="w-4 h-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Gradient Style */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setBackgroundStyle('gradient')}
                className={`relative cursor-pointer rounded-lg border-2 overflow-hidden transition-all ${
                  backgroundStyle === 'gradient'
                    ? 'border-blue-500 shadow-lg'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100 dark:from-orange-900/20 dark:via-pink-900/20 dark:to-purple-900/20 p-6">
                  <div className="text-center mb-4">
                    <Zap className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                    <p className="font-medium">Gradient</p>
                    <p className="text-xs text-gray-500 mt-1">Modern & vibrant</p>
                  </div>
                  
                  {/* Preview */}
                  <div className="space-y-2 bg-white/50 dark:bg-gray-800/50 p-4 rounded backdrop-blur-sm">
                    <div className="h-2 bg-gradient-to-r from-orange-400 to-pink-400 rounded w-full" />
                    <div className="h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded w-3/4" />
                    <div className="h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded w-1/2" />
                  </div>
                </div>
                
                <AnimatePresence>
                  {backgroundStyle === 'gradient' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1"
                    >
                      <Check className="w-4 h-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className="flex flex-col sm:flex-row gap-3 justify-between items-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border"
      >
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Settings className="w-4 h-4" />
          {hasChanges ? (
            <span className="text-orange-600 dark:text-orange-400">
              You have unsaved changes
            </span>
          ) : (
            <span>All changes saved</span>
          )}
        </div>
        
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleReset}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset to Defaults
          </Button>
          
          <Button onClick={handleSaveChanges} disabled={!hasChanges}>
            <Check className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </motion.div>

      {/* Tips Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.6 }}
      >
        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              Personalization Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5 text-green-600 flex-shrink-0" />
                <span>Dark mode reduces eye strain during extended use</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5 text-green-600 flex-shrink-0" />
                <span>Increase font size for better readability on larger screens</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5 text-green-600 flex-shrink-0" />
                <span>Choose accent colors that match your workflow preferences</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5 text-green-600 flex-shrink-0" />
                <span>All settings are saved automatically to your browser</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
