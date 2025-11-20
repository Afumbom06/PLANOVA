import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  User, Mail, Lock, Bell, Palette, Trash2, Camera, Check, 
  AlertCircle, Globe, Calendar, MessageSquare, Eye, EyeOff,
  Sun, Moon, Zap, TrendingUp, Award, Shield, Settings, CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { getCurrentUserId, getCurrentUser, updateUserData, syncCurrentUserData } from './utils/userSync';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { motion } from 'motion/react';

interface UserProfileProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function UserProfile({ theme, onToggleTheme }: UserProfileProps) {
  // Profile state
  const [userName, setUserName] = useState(localStorage.getItem('userName') || 'User');
  const [userEmail, setUserEmail] = useState(localStorage.getItem('userEmail') || '');
  const [bio, setBio] = useState(localStorage.getItem('userBio') || '');
  const [location, setLocation] = useState(localStorage.getItem('userLocation') || '');
  const [timezone, setTimezone] = useState(localStorage.getItem('userTimezone') || 'UTC');
  const [profilePicture, setProfilePicture] = useState(localStorage.getItem('profilePicture') || '');

  // Sync user data on component mount
  useEffect(() => {
    syncCurrentUserData();
    // Reload state from localStorage after sync
    setUserName(localStorage.getItem('userName') || 'User');
    setUserEmail(localStorage.getItem('userEmail') || '');
    setBio(localStorage.getItem('userBio') || '');
    setLocation(localStorage.getItem('userLocation') || '');
    setTimezone(localStorage.getItem('userTimezone') || 'UTC');
    setProfilePicture(localStorage.getItem('profilePicture') || '');
  }, []);
  
  // Notification preferences
  const [emailNotifications, setEmailNotifications] = useState(
    localStorage.getItem('emailNotifications') !== 'false'
  );
  const [pushNotifications, setPushNotifications] = useState(
    localStorage.getItem('pushNotifications') !== 'false'
  );
  const [taskReminders, setTaskReminders] = useState(
    localStorage.getItem('taskReminders') !== 'false'
  );
  const [dailySummary, setDailySummary] = useState(
    localStorage.getItem('dailySummary') !== 'false'
  );
  const [notificationMethod, setNotificationMethod] = useState(
    localStorage.getItem('notificationMethod') || 'email'
  );

  // Appearance preferences
  const [language, setLanguage] = useState(
    localStorage.getItem('language') || 'en'
  );

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Integration states
  const [googleCalendarConnected, setGoogleCalendarConnected] = useState(
    localStorage.getItem('googleCalendarConnected') === 'true'
  );
  const [slackConnected, setSlackConnected] = useState(
    localStorage.getItem('slackConnected') === 'true'
  );

  // Delete account dialog
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const userRole = localStorage.getItem('userRole') || 'user';
  const memberSince = localStorage.getItem('memberSince') || 'November 2025';
  
  // Get tasks count for activity summary
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  const completedTasks = tasks.filter((t: any) => t.status === 'done').length;

  // Calculate profile completion
  const profileCompletion = useMemo(() => {
    let completed = 0;
    const total = 6;
    
    if (userName && userName !== 'User') completed++;
    if (userEmail) completed++;
    if (bio) completed++;
    if (location) completed++;
    if (timezone && timezone !== 'UTC') completed++;
    if (language) completed++;
    
    return Math.round((completed / total) * 100);
  }, [userName, userEmail, bio, location, timezone, language]);

  const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase();

  const handleProfilePictureUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast.error('File size must be less than 2MB');
      return;
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    // Read file and convert to base64
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      setProfilePicture(base64);
      
      // Update using sync utility
      const userId = getCurrentUserId();
      if (userId) {
        updateUserData(userId, { avatar: base64 });
      }
      
      toast.success('✅ Profile picture updated', {
        description: 'Your photo has been saved.'
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveProfilePicture = () => {
    setProfilePicture('');
    
    // Update using sync utility
    const userId = getCurrentUserId();
    if (userId) {
      updateUserData(userId, { avatar: undefined });
    }
    
    toast.success('Profile picture removed');
  };

  const handleSaveProfile = () => {
    // Save to individual keys (for backward compatibility)
    localStorage.setItem('userName', userName);
    localStorage.setItem('userEmail', userEmail);
    localStorage.setItem('userBio', bio);
    localStorage.setItem('userLocation', location);
    localStorage.setItem('userTimezone', timezone);
    
    // Update user in users array using sync utility
    const userId = getCurrentUserId();
    if (userId) {
      updateUserData(userId, {
        name: userName,
        email: userEmail
      });
    }
    
    toast.success('✅ Profile updated successfully', {
      description: 'Your changes have been saved.'
    });
    
    // Trigger a custom event to notify other components
    window.dispatchEvent(new CustomEvent('userProfileUpdated'));
  };

  const handleSavePreferences = () => {
    localStorage.setItem('emailNotifications', emailNotifications.toString());
    localStorage.setItem('pushNotifications', pushNotifications.toString());
    localStorage.setItem('taskReminders', taskReminders.toString());
    localStorage.setItem('dailySummary', dailySummary.toString());
    localStorage.setItem('notificationMethod', notificationMethod);
    localStorage.setItem('language', language);
    
    toast.success('✅ Preferences saved successfully', {
      description: 'Your settings have been updated.'
    });
  };

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill in all password fields');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    
    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    
    // Simulate password change
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    
    toast.success('✅ Password updated successfully', {
      description: 'Your password has been changed.'
    });
  };

  const handleDeleteAccount = () => {
    localStorage.clear();
    toast.success('Account deleted', {
      description: 'Redirecting...'
    });
    setTimeout(() => window.location.reload(), 2000);
  };

  const handleToggleGoogleCalendar = () => {
    const newState = !googleCalendarConnected;
    setGoogleCalendarConnected(newState);
    localStorage.setItem('googleCalendarConnected', newState.toString());
    
    if (newState) {
      toast.success('🗓️ Google Calendar connected', {
        description: 'Your tasks will now sync with Google Calendar.'
      });
    } else {
      toast.info('Google Calendar disconnected');
    }
  };

  const handleToggleSlack = () => {
    const newState = !slackConnected;
    setSlackConnected(newState);
    localStorage.setItem('slackConnected', newState.toString());
    
    if (newState) {
      toast.success('💬 Slack connected', {
        description: 'You will receive task notifications in Slack.'
      });
    } else {
      toast.info('Slack disconnected');
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-500';
      case 'team_lead': return 'bg-blue-500';
      case 'team_member': return 'bg-green-500';
      case 'viewer': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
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
              <Settings className="w-8 h-8" />
              Profile & Settings
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your account, preferences, and connected services
            </p>
          </div>
          
          {/* Profile Completion Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
          >
            <Card className="w-48">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl mb-2">{profileCompletion}%</div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                    Profile Complete
                  </p>
                  <Progress value={profileCompletion} className="h-2" />
                  {profileCompletion === 100 && (
                    <div className="flex items-center justify-center gap-1 mt-2 text-green-600">
                      <Check className="w-4 h-4" />
                      <span className="text-xs">Complete! 🎯</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile" className="gap-2">
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="preferences" className="gap-2">
            <Palette className="w-4 h-4" />
            Preferences
          </TabsTrigger>
          <TabsTrigger value="account" className="gap-2">
            <Shield className="w-4 h-4" />
            Account
          </TabsTrigger>
          <TabsTrigger value="integrations" className="gap-2">
            <Zap className="w-4 h-4" />
            Integrations
          </TabsTrigger>
        </TabsList>

        {/* PROFILE TAB */}
        <TabsContent value="profile" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  Update your profile details and how others see you
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar Section */}
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <Avatar className="w-24 h-24">
                      {profilePicture ? (
                        <img 
                          src={profilePicture} 
                          alt="Profile" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <AvatarFallback className="text-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                          {userInitials}
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <label htmlFor="profile-picture-upload">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="absolute bottom-0 right-0 rounded-full w-8 h-8 cursor-pointer"
                        asChild
                      >
                        <span>
                          <Camera className="w-4 h-4" />
                        </span>
                      </Button>
                    </label>
                    <input
                      id="profile-picture-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleProfilePictureUpload}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="mb-2">Profile Picture</p>
                    <div className="flex gap-2">
                      <label htmlFor="profile-picture-upload">
                        <Button variant="outline" asChild>
                          <span>
                            <Camera className="w-4 h-4 mr-2" />
                            Change Photo
                          </span>
                        </Button>
                      </label>
                      {profilePicture && (
                        <Button 
                          variant="outline" 
                          onClick={handleRemoveProfilePicture}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Remove
                        </Button>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      JPG, PNG or GIF (max. 2MB)
                    </p>
                  </div>
                </div>

                <Separator />

                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="name"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="pl-10"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="pl-10"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Bio */}
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell us about yourself..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                  <p className="text-xs text-gray-500">
                    {bio.length}/200 characters
                  </p>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="pl-10"
                      placeholder="San Francisco, CA"
                    />
                  </div>
                </div>

                {/* Timezone */}
                <div className="space-y-2">
                  <Label htmlFor="timezone">Time Zone</Label>
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC">UTC (GMT+0)</SelectItem>
                      <SelectItem value="EST">Eastern Time (GMT-5)</SelectItem>
                      <SelectItem value="CST">Central Time (GMT-6)</SelectItem>
                      <SelectItem value="MST">Mountain Time (GMT-7)</SelectItem>
                      <SelectItem value="PST">Pacific Time (GMT-8)</SelectItem>
                      <SelectItem value="IST">India (GMT+5:30)</SelectItem>
                      <SelectItem value="GMT">London (GMT+0)</SelectItem>
                      <SelectItem value="CET">Central Europe (GMT+1)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Current Role (Read-only) */}
                <div className="space-y-2">
                  <Label>Account Role</Label>
                  <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${getRoleBadgeColor(userRole)}`} />
                        <span className="capitalize">
                          {userRole.replace('_', ' ')}
                        </span>
                        <Badge variant="secondary" className="text-xs">
                          Assigned by admin
                        </Badge>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">
                      Your role determines your access level and permissions. Contact an administrator to request role changes.
                    </p>
                  </div>
                </div>

                <Button onClick={handleSaveProfile} className="w-full sm:w-auto">
                  <Check className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>

            {/* Activity Summary Card */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Activity Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                    <Calendar className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                    <div className="text-2xl mb-1">{memberSince}</div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Member Since</p>
                  </div>
                  
                  <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                    <Award className="w-6 h-6 mx-auto mb-2 text-green-600" />
                    <div className="text-2xl mb-1">{completedTasks}</div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Tasks Completed</p>
                  </div>
                  
                  <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                    <Zap className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                    <div className="text-2xl mb-1">{tasks.length}</div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Total Tasks</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* PREFERENCES TAB */}
        <TabsContent value="preferences" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Appearance Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Appearance
                </CardTitle>
                <CardDescription>
                  Customize how the app looks and feels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Theme Toggle */}
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {theme === 'dark' ? (
                        <Moon className="w-5 h-5 text-blue-600" />
                      ) : (
                        <Sun className="w-5 h-5 text-orange-600" />
                      )}
                      <Label>Dark Mode</Label>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {theme === 'dark' ? '🌙 Dark theme enabled' : '🌞 Light theme enabled'}
                    </p>
                  </div>
                  <Switch 
                    checked={theme === 'dark'} 
                    onCheckedChange={onToggleTheme}
                  />
                </div>

                {/* Language Selection */}
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">🇬🇧 English</SelectItem>
                      <SelectItem value="fr">🇫🇷 Français</SelectItem>
                      <SelectItem value="es">🇪🇸 Español</SelectItem>
                      <SelectItem value="de">🇩🇪 Deutsch</SelectItem>
                      <SelectItem value="ja">🇯🇵 日本語</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-500">
                    Choose your preferred language (demo only - not yet implemented)
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Notifications Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notifications
                </CardTitle>
                <CardDescription>
                  Manage how you receive notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Notification Method */}
                <div className="space-y-2">
                  <Label>Notify me via</Label>
                  <Select value={notificationMethod} onValueChange={setNotificationMethod}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">📧 Email</SelectItem>
                      <SelectItem value="in-app">🔔 In-App</SelectItem>
                      <SelectItem value="sms">📱 SMS</SelectItem>
                      <SelectItem value="all">📬 All Methods</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Task Reminders */}
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="space-y-1">
                    <Label>Task Reminders</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Remind me about upcoming deadlines
                    </p>
                  </div>
                  <Switch 
                    checked={taskReminders} 
                    onCheckedChange={setTaskReminders} 
                  />
                </div>

                {/* Daily Summary */}
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="space-y-1">
                    <Label>Daily Summaries</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Receive a daily digest of your tasks
                    </p>
                  </div>
                  <Switch 
                    checked={dailySummary} 
                    onCheckedChange={setDailySummary} 
                  />
                </div>

                {/* Email Notifications */}
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="space-y-1">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Receive email updates about your tasks
                    </p>
                  </div>
                  <Switch 
                    checked={emailNotifications} 
                    onCheckedChange={setEmailNotifications} 
                  />
                </div>

                {/* Push Notifications */}
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="space-y-1">
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Get push notifications for important updates
                    </p>
                  </div>
                  <Switch 
                    checked={pushNotifications} 
                    onCheckedChange={setPushNotifications} 
                  />
                </div>
              </CardContent>
            </Card>

            <Button onClick={handleSavePreferences} className="w-full sm:w-auto">
              <Check className="w-4 h-4 mr-2" />
              Save Preferences
            </Button>
          </motion.div>
        </TabsContent>

        {/* ACCOUNT TAB */}
        <TabsContent value="account" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Security Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Security
                </CardTitle>
                <CardDescription>
                  Keep your account secure
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Current Password */}
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="current-password"
                      type={showCurrentPassword ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="pl-10 pr-10"
                      placeholder="Enter current password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showCurrentPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* New Password */}
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="new-password"
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="pl-10 pr-10"
                      placeholder="Enter new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showNewPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">
                    Must be at least 8 characters
                  </p>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 pr-10"
                      placeholder="Confirm new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                <Button onClick={handleChangePassword} variant="outline" className="w-full sm:w-auto">
                  <Lock className="w-4 h-4 mr-2" />
                  Update Password
                </Button>

                <div className="pt-4">
                  <p className="text-xs text-gray-500">
                    💡 Last password update: Never
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Danger Zone Card */}
            <Card className="border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-900/10">
              <CardHeader>
                <CardTitle className="text-red-600 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Danger Zone
                </CardTitle>
                <CardDescription>
                  Irreversible actions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                    Once you delete your account, there is no going back. All your data, tasks, and settings will be permanently removed. Please be certain.
                  </p>
                  <Button 
                    variant="destructive" 
                    onClick={() => setShowDeleteDialog(true)}
                    className="gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Account
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* INTEGRATIONS TAB */}
        <TabsContent value="integrations" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Connected Services
                </CardTitle>
                <CardDescription>
                  Connect external services to enhance your productivity
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Google Calendar Integration */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`flex items-center justify-between p-4 rounded-lg border-2 transition-colors ${
                    googleCalendarConnected 
                      ? 'border-green-200 bg-green-50 dark:border-green-900/50 dark:bg-green-900/10' 
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white dark:bg-gray-800 flex items-center justify-center border shadow-sm">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p>Google Calendar</p>
                        {googleCalendarConnected && (
                          <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                            <Check className="w-3 h-3 mr-1" />
                            Connected
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        Sync your tasks with Google Calendar
                      </p>
                    </div>
                  </div>
                  <Button 
                    variant={googleCalendarConnected ? "outline" : "default"}
                    onClick={handleToggleGoogleCalendar}
                  >
                    {googleCalendarConnected ? 'Disconnect' : 'Connect'}
                  </Button>
                </motion.div>

                {/* Slack Integration */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`flex items-center justify-between p-4 rounded-lg border-2 transition-colors ${
                    slackConnected 
                      ? 'border-purple-200 bg-purple-50 dark:border-purple-900/50 dark:bg-purple-900/10' 
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white dark:bg-gray-800 flex items-center justify-center border shadow-sm">
                      <MessageSquare className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p>Slack</p>
                        {slackConnected && (
                          <Badge variant="secondary" className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                            <Check className="w-3 h-3 mr-1" />
                            Connected
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        Get task notifications in Slack
                      </p>
                    </div>
                  </div>
                  <Button 
                    variant={slackConnected ? "outline" : "default"}
                    onClick={handleToggleSlack}
                  >
                    {slackConnected ? 'Disconnect' : 'Connect'}
                  </Button>
                </motion.div>

                {/* Microsoft To-Do (Coming Soon) */}
                <div className="flex items-center justify-between p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700 opacity-60">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white dark:bg-gray-800 flex items-center justify-center border shadow-sm">
                      <CheckCircle2 className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p>Microsoft To-Do</p>
                        <Badge variant="secondary" className="text-xs">
                          Coming Soon
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500">
                        Sync with Microsoft To-Do
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" disabled>
                    Connect
                  </Button>
                </div>

                {/* Trello (Coming Soon) */}
                <div className="flex items-center justify-between p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700 opacity-60">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white dark:bg-gray-800 flex items-center justify-center border shadow-sm">
                      <div className="w-6 h-6 bg-blue-600 rounded" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p>Trello</p>
                        <Badge variant="secondary" className="text-xs">
                          Coming Soon
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500">
                        Import boards from Trello
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" disabled>
                    Connect
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>

      {/* Delete Account Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-red-600">
              <AlertCircle className="w-5 h-5" />
              Are you absolutely sure?
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              <p>
                This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
              </p>
              <p className="text-sm">
                All your tasks, settings, and personal information will be lost forever.
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteAccount}
              className="bg-red-600 hover:bg-red-700"
            >
              Yes, delete my account
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
