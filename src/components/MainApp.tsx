import { useState, useEffect } from 'react';
import { Dashboard } from './Dashboard';
import { TaskManagement } from './TaskManagement';
import { KanbanBoard } from './KanbanBoard';
import { CalendarView } from './CalendarView';
import { Analytics } from './Analytics';
import { UserProfile } from './UserProfile';
import { ThemePersonalization } from './ThemePersonalization';
import { AdminDashboard } from './AdminDashboard';
import { TeamManagement } from './TeamManagement';
import { TeamBoard } from './TeamBoard';
import { Navigation } from './Navigation';
import { MobileBottomNav } from './MobileBottomNav';
import { PWAInstall } from './PWAInstall';
import { OfflineIndicator } from './OfflineIndicator';
import { TaskModal } from './TaskModal';
import { Toaster } from './ui/sonner';
import { Plus } from 'lucide-react';
import { Button } from './ui/button';
import type { Task, User } from './types';
import { getCurrentUser, syncCurrentUserData } from './utils/userSync';

interface MainAppProps {
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

type View = 'dashboard' | 'tasks' | 'kanban' | 'calendar' | 'analytics' | 'profile' | 'theme' | 'admin' | 'teams' | 'team-board';

export function MainApp({ onLogout, theme, onToggleTheme }: MainAppProps) {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [notifications, setNotifications] = useState<string[]>([]);
  const [currentUser, setCurrentUser] = useState<User>({
    id: '1',
    name: 'User',
    email: 'user@planova.com',
    role: 'user'
  });

  useEffect(() => {
    // Sync user data on mount
    syncCurrentUserData();
    
    // Load current user
    const user = getCurrentUser();
    if (user) {
      setCurrentUser(user);
    } else {
      // Create initial user if not found
      const userId = localStorage.getItem('currentUserId') || Date.now().toString();
      const defaultUser: User = {
        id: userId,
        name: localStorage.getItem('userName') || 'User',
        email: localStorage.getItem('userEmail') || 'user@planova.com',
        role: (localStorage.getItem('userRole') as any) || 'user',
        avatar: localStorage.getItem('profilePicture') || undefined
      };
      localStorage.setItem('currentUserId', defaultUser.id);
      
      const existingUsers = localStorage.getItem('users');
      const users = existingUsers ? JSON.parse(existingUsers) : [];
      users.push(defaultUser);
      localStorage.setItem('users', JSON.stringify(users));
      setCurrentUser(defaultUser);
    }

    // Listen for profile updates
    const handleProfileUpdate = () => {
      syncCurrentUserData();
      const updatedUser = getCurrentUser();
      if (updatedUser) {
        setCurrentUser(updatedUser);
      }
    };

    window.addEventListener('userProfileUpdated', handleProfileUpdate);
    return () => window.removeEventListener('userProfileUpdated', handleProfileUpdate);
  }, []);

  useEffect(() => {
    // Seed sample activity logs if not present (only if teams exist)
    const savedLogs = localStorage.getItem('activityLogs');
    const existingTeams = localStorage.getItem('teams');
    if (!savedLogs && existingTeams) {
      const sampleLogs = [
        {
          id: Date.now().toString() + '-1',
          action: 'created',
          taskId: '1',
          taskTitle: 'Complete project proposal',
          userId: 'demo-2',
          userName: 'Sarah Johnson',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          details: 'Created new task for team'
        },
        {
          id: Date.now().toString() + '-2',
          action: 'assigned',
          taskId: '1',
          taskTitle: 'Complete project proposal',
          userId: 'demo-2',
          userName: 'Sarah Johnson',
          timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
          details: 'Assigned to Emily Davis'
        },
        {
          id: Date.now().toString() + '-3',
          action: 'commented',
          taskId: '2',
          taskTitle: 'Team meeting preparation',
          userId: 'demo-3',
          userName: 'Mike Chen',
          timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
          details: 'Can we review the agenda before the meeting?'
        },
        {
          id: Date.now().toString() + '-4',
          action: 'moved',
          taskId: '4',
          taskTitle: 'Review code changes',
          userId: 'demo-2',
          userName: 'Sarah Johnson',
          timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          details: 'from todo to in-progress'
        },
        {
          id: Date.now().toString() + '-5',
          action: 'completed',
          taskId: '5',
          taskTitle: 'Update documentation',
          userId: 'demo-4',
          userName: 'Emily Davis',
          timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
          details: 'Marked as complete'
        },
        {
          id: Date.now().toString() + '-6',
          action: 'edited',
          taskId: '2',
          taskTitle: 'Team meeting preparation',
          userId: 'demo-2',
          userName: 'Sarah Johnson',
          timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          details: 'Updated priority to high'
        },
        {
          id: Date.now().toString() + '-7',
          action: 'commented',
          taskId: '1',
          taskTitle: 'Complete project proposal',
          userId: 'demo-3',
          userName: 'Mike Chen',
          timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
          details: 'Looking good! Just need final approval from stakeholders.'
        },
        {
          id: Date.now().toString() + '-8',
          action: 'created',
          taskId: '6',
          taskTitle: 'Fix critical bug in production',
          userId: 'demo-1',
          userName: 'John Smith',
          timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
          details: 'Created urgent task'
        },
        {
          id: Date.now().toString() + '-9',
          action: 'moved',
          taskId: '7',
          taskTitle: 'Design new landing page',
          userId: 'demo-3',
          userName: 'Mike Chen',
          timestamp: new Date(Date.now() - 60 * 1000).toISOString(),
          details: 'from todo to in-progress'
        }
      ];
      localStorage.setItem('activityLogs', JSON.stringify(sampleLogs));
    }

    // Load tasks from localStorage
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      // Initialize with mock data
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Complete project proposal',
          description: 'Write and submit the Q4 project proposal for review',
          dueDate: '2025-11-15',
          priority: 'high',
          status: 'in-progress',
          category: 'Work',
          tags: ['urgent', 'important'],
          createdAt: '2025-11-01',
          createdBy: currentUser.id,
          teamId: 'team-1',
          assignedTo: 'demo-4',
          comments: [
            {
              id: 'c1',
              text: 'Looking good! Just need final approval from stakeholders.',
              author: 'demo-3',
              timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString()
            }
          ],
          subtasks: [
            { id: '1-1', title: 'Research requirements', completed: true },
            { id: '1-2', title: 'Draft outline', completed: true },
            { id: '1-3', title: 'Write proposal', completed: false }
          ]
        },
        {
          id: '2',
          title: 'Team meeting preparation',
          description: 'Prepare slides for weekly team sync',
          dueDate: '2025-11-12',
          priority: 'high',
          status: 'todo',
          category: 'Work',
          tags: ['meeting'],
          createdAt: '2025-11-08',
          createdBy: currentUser.id,
          teamId: 'team-1',
          assignedTo: 'demo-2',
          comments: [
            {
              id: 'c2',
              text: 'Can we review the agenda before the meeting?',
              author: 'demo-3',
              timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString()
            }
          ]
        },
        {
          id: '3',
          title: 'Gym workout',
          description: 'Cardio and strength training session',
          dueDate: '2025-11-11',
          priority: 'low',
          status: 'todo',
          category: 'Personal',
          tags: ['health'],
          createdAt: '2025-11-10',
          createdBy: currentUser.id
        },
        {
          id: '4',
          title: 'Review code changes',
          description: 'Review pull requests from the development team',
          dueDate: '2025-11-11',
          priority: 'high',
          status: 'in-progress',
          category: 'Work',
          tags: ['development'],
          createdAt: '2025-11-10',
          createdBy: currentUser.id,
          teamId: 'team-1',
          assignedTo: 'demo-3',
          subtasks: [
            { id: '4-1', title: 'Review frontend changes', completed: true },
            { id: '4-2', title: 'Review backend changes', completed: false }
          ]
        },
        {
          id: '5',
          title: 'Update documentation',
          description: 'Update API documentation with new endpoints',
          dueDate: '2025-11-10',
          priority: 'medium',
          status: 'done',
          category: 'Work',
          tags: ['documentation'],
          createdAt: '2025-11-09',
          createdBy: currentUser.id,
          teamId: 'team-1',
          assignedTo: 'demo-4'
        },
        {
          id: '6',
          title: 'Fix critical bug in production',
          description: 'Users reporting login issues on mobile app',
          dueDate: '2025-11-11',
          priority: 'high',
          status: 'todo',
          category: 'Work',
          tags: ['bug', 'urgent'],
          createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString().split('T')[0],
          createdBy: currentUser.id,
          teamId: 'team-1',
          assignedTo: 'demo-2'
        },
        {
          id: '7',
          title: 'Design new landing page',
          description: 'Create mockups for the new product landing page',
          dueDate: '2025-11-14',
          priority: 'medium',
          status: 'in-progress',
          category: 'Work',
          tags: ['design', 'ui'],
          createdAt: '2025-11-08',
          createdBy: currentUser.id,
          teamId: 'team-1',
          assignedTo: 'demo-3',
          subtasks: [
            { id: '7-1', title: 'Create wireframes', completed: true },
            { id: '7-2', title: 'Design hero section', completed: true },
            { id: '7-3', title: 'Design features section', completed: false }
          ]
        }
      ];
      setTasks(mockTasks);
      localStorage.setItem('tasks', JSON.stringify(mockTasks));
    }
  }, [currentUser.id]);

  const saveTasks = (updatedTasks: Task[]) => {
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  const handleAddTask = (task: Omit<Task, 'id' | 'createdAt' | 'createdBy'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: currentUser.id
    };
    saveTasks([...tasks, newTask]);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    saveTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const handleDeleteTask = (taskId: string) => {
    saveTasks(tasks.filter(t => t.id !== taskId));
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setEditingTask(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Offline Indicator */}
      <OfflineIndicator />
      
      {/* Desktop Navigation */}
      <Navigation
        currentView={currentView}
        onViewChange={(view: any) => setCurrentView(view)}
        onLogout={onLogout}
        theme={theme}
        onToggleTheme={onToggleTheme}
        notifications={notifications}
        currentUser={currentUser}
      />

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        currentView={currentView}
        onViewChange={(view: any) => setCurrentView(view)}
        currentUser={currentUser}
      />

      <div className="lg:pl-64 pb-20 lg:pb-0">
        <div className="p-4 lg:p-8">
          {currentView === 'dashboard' && (
            <Dashboard 
              tasks={tasks}
              onTaskClick={handleEditTask}
              onViewChange={(view: any) => setCurrentView(view)}
            />
          )}
          {currentView === 'tasks' && (
            <TaskManagement
              tasks={tasks}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
              onUpdateTask={handleUpdateTask}
            />
          )}
          {currentView === 'kanban' && (
            <KanbanBoard
              tasks={tasks}
              onUpdateTask={handleUpdateTask}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
            />
          )}
          {currentView === 'calendar' && (
            <CalendarView
              tasks={tasks}
              onEditTask={handleEditTask}
              onAddTask={() => setIsTaskModalOpen(true)}
              onUpdateTask={handleUpdateTask}
            />
          )}
          {currentView === 'analytics' && (
            <Analytics tasks={tasks} />
          )}
          {currentView === 'profile' && (
            <UserProfile theme={theme} onToggleTheme={onToggleTheme} />
          )}
          {currentView === 'theme' && (
            <ThemePersonalization theme={theme} onToggleTheme={onToggleTheme} />
          )}
          {currentView === 'admin' && (
            <AdminDashboard currentUser={currentUser} tasks={tasks} />
          )}
          {currentView === 'teams' && (
            <TeamManagement currentUser={currentUser} tasks={tasks} />
          )}
          {currentView === 'team-board' && (
            <TeamBoard 
              currentUser={currentUser}
              tasks={tasks}
              onEditTask={handleEditTask}
              onUpdateTask={handleUpdateTask}
            />
          )}
        </div>
      </div>

      {/* Floating Action Button */}
      <Button
        onClick={() => setIsTaskModalOpen(true)}
        className="fixed bottom-20 lg:bottom-6 right-6 rounded-full w-14 h-14 shadow-lg z-40"
        size="icon"
      >
        <Plus className="w-6 h-6" />
      </Button>

      {/* PWA Install Banner */}
      <PWAInstall />

      {/* Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={handleCloseTaskModal}
        onSave={(task) => {
          if (editingTask) {
            handleUpdateTask({ ...task, id: editingTask.id, createdAt: editingTask.createdAt, createdBy: editingTask.createdBy });
          } else {
            handleAddTask(task);
          }
          handleCloseTaskModal();
        }}
        task={editingTask}
      />

      <Toaster />
    </div>
  );
}
