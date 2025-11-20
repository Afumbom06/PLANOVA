import { LayoutDashboard, ListTodo, Columns, Calendar, BarChart3, Settings, LogOut, Bell, Moon, Sun, Menu, X, Shield, Users, Briefcase, Palette } from 'lucide-react';
import { PlanovaLogo } from './PlanovaLogo';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { useState, useEffect } from 'react';
import type { User } from './types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { getCurrentUser, syncCurrentUserData } from './utils/userSync';

interface NavigationProps {
  currentView: string;
  onViewChange: (view: any) => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  notifications: string[];
  currentUser: User;
}

export function Navigation({ currentView, onViewChange, onLogout, theme, onToggleTheme, notifications, currentUser }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userAvatar, setUserAvatar] = useState<string>('');
  const [displayName, setDisplayName] = useState(currentUser.name);
  const [displayEmail, setDisplayEmail] = useState(currentUser.email);

  // Load user data on mount
  useEffect(() => {
    syncCurrentUserData();
    loadUserData();

    // Listen for profile updates
    const handleProfileUpdate = () => {
      syncCurrentUserData();
      loadUserData();
    };

    window.addEventListener('userProfileUpdated', handleProfileUpdate);
    return () => window.removeEventListener('userProfileUpdated', handleProfileUpdate);
  }, []);

  const loadUserData = () => {
    const user = getCurrentUser();
    if (user) {
      setDisplayName(user.name);
      setDisplayEmail(user.email);
      setUserAvatar(user.avatar || '');
    }
  };

  // Base menu items for all users
  const baseMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['user', 'team_member', 'team_lead', 'admin', 'viewer'] },
    { id: 'tasks', label: 'Tasks', icon: ListTodo, roles: ['user', 'team_member', 'team_lead', 'admin'] },
    { id: 'kanban', label: 'Kanban', icon: Columns, roles: ['user', 'team_member', 'team_lead', 'admin'] },
    { id: 'calendar', label: 'Calendar', icon: Calendar, roles: ['user', 'team_member', 'team_lead', 'admin'] },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, roles: ['user', 'team_member', 'team_lead', 'admin'] },
  ];

  // Role-specific menu items
  const roleMenuItems = [
    { id: 'team-board', label: 'Team Board', icon: Briefcase, roles: ['team_member', 'team_lead', 'admin'] },
    { id: 'teams', label: 'Team Management', icon: Users, roles: ['team_lead', 'admin'] },
    { id: 'admin', label: 'Admin Dashboard', icon: Shield, roles: ['admin'] },
  ];

  const menuItems = [
    ...baseMenuItems.filter(item => item.roles.includes(currentUser.role)),
    ...roleMenuItems.filter(item => item.roles.includes(currentUser.role)),
    { id: 'theme', label: 'Theme', icon: Palette, roles: ['user', 'team_member', 'team_lead', 'admin', 'viewer'] },
    { id: 'profile', label: 'Profile', icon: Settings, roles: ['user', 'team_member', 'team_lead', 'admin', 'viewer'] },
  ];

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-50">
        <div className="flex items-center justify-between p-4">
          <PlanovaLogo size="sm" />
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={onToggleTheme}>
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-40 top-[57px]" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="bg-white dark:bg-gray-800 w-64 h-full p-4" onClick={(e) => e.stopPropagation()}>
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onViewChange(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      currentView === item.id
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-40">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-2 p-6 border-b border-gray-200 dark:border-gray-700">
            <PlanovaLogo size="md" />
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                {userAvatar ? (
                  <img 
                    src={userAvatar} 
                    alt={displayName} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                    {displayName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="truncate">{displayName}</p>
                <p className="text-sm text-gray-500 truncate">{displayEmail}</p>
                <Badge variant="outline" className="text-xs mt-1 capitalize">
                  {currentUser.role.replace('_', ' ')}
                </Badge>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    currentView === item.id
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5" />
                    {notifications.length > 0 && (
                      <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs">
                        {notifications.length}
                      </Badge>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-sm text-gray-500">No new notifications</div>
                  ) : (
                    notifications.map((notif, i) => (
                      <DropdownMenuItem key={i}>{notif}</DropdownMenuItem>
                    ))
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="ghost" size="icon" onClick={onToggleTheme}>
                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </Button>

              <Button variant="ghost" size="icon" onClick={onLogout} className="text-red-600">
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer for mobile */}
      <div className="lg:hidden h-[57px]" />
    </>
  );
}
