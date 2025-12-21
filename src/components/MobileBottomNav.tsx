import { Home, ListTodo, Calendar, Settings, BarChart3, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import type { User } from './types';

interface MobileBottomNavProps {
  currentView: string;
  onViewChange: (view: string) => void;
  currentUser: User;
}

export function MobileBottomNav({ currentView, onViewChange, currentUser }: MobileBottomNavProps) {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home, roles: ['user', 'team_member', 'team_lead', 'admin', 'viewer'] },
    { id: 'tasks', label: 'Tasks', icon: ListTodo, roles: ['user', 'team_member', 'team_lead', 'admin'] },
    { id: 'calendar', label: 'Calendar', icon: Calendar, roles: ['user', 'team_member', 'team_lead', 'admin'] },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, roles: ['user', 'team_member', 'team_lead', 'admin'] },
    { id: 'profile', label: 'Settings', icon: Settings, roles: ['user', 'team_member', 'team_lead', 'admin', 'viewer'] },
  ];

  // Filter nav items based on user role
  const visibleItems = navItems.filter(item => item.roles.includes(currentUser.role));

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-50 safe-bottom">
      <div className="grid grid-cols-5 h-16">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className="relative flex flex-col items-center justify-center gap-1 transition-colors"
            >
              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-blue-600 rounded-b-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              
              <Icon 
                className={`w-6 h-6 transition-colors ${
                  isActive 
                    ? 'text-blue-600' 
                    : 'text-gray-500 dark:text-gray-400'
                }`} 
              />
              <span 
                className={`text-xs transition-colors ${
                  isActive 
                    ? 'text-blue-600 font-medium' 
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
