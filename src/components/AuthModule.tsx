import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Mail, Lock, User as UserIcon, ArrowLeft, Shield, Info } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { PlanovaLogo } from './PlanovaLogo';
import type { User, UserRole } from './types';

interface AuthModuleProps {
  onAuthSuccess: () => void;
  onBackToHome: () => void;
}

type AuthView = 'login' | 'signup' | 'reset';

// Demo accounts with pre-assigned roles
const DEMO_ACCOUNTS = [
  {
    email: 'admin@planova.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin' as UserRole,
    description: 'Full system access with user management'
  },
  {
    email: 'lead@planova.com',
    password: 'lead123',
    name: 'Sarah Johnson',
    role: 'team_lead' as UserRole,
    description: 'Create and manage teams, assign tasks'
  },
  {
    email: 'member@planova.com',
    password: 'member123',
    name: 'Mike Chen',
    role: 'team_member' as UserRole,
    description: 'Access team boards and shared tasks'
  },
  {
    email: 'user@planova.com',
    password: 'user123',
    name: 'John Smith',
    role: 'user' as UserRole,
    description: 'Personal task management'
  },
  {
    email: 'viewer@planova.com',
    password: 'viewer123',
    name: 'Guest Viewer',
    role: 'viewer' as UserRole,
    description: 'Read-only access to tasks and boards'
  }
];

export function AuthModule({ onAuthSuccess, onBackToHome }: AuthModuleProps) {
  const [view, setView] = useState<AuthView>('login');
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const initializeDemoData = () => {
    // Only initialize users, teams, and tasks if not already done
    const isInitialized = localStorage.getItem('demoDataInitialized');

    if (!isInitialized) {
      // Create all demo users
      const allDemoUsers: User[] = DEMO_ACCOUNTS.map((acc, idx) => ({
        id: `demo-${idx + 1}`,
        name: acc.name,
        email: acc.email,
        role: acc.role
      }));

      localStorage.setItem('users', JSON.stringify(allDemoUsers));

      // Create demo teams
      const demoTeams = [
      {
        id: 'team-1',
        name: 'Development Team',
        description: 'Building amazing products',
        leaderId: 'demo-2', // Sarah Johnson (Team Lead)
        memberIds: ['demo-3'], // Mike Chen (Team Member)
        createdAt: new Date().toISOString()
      },
      {
        id: 'team-2',
        name: 'Marketing Team',
        description: 'Spreading the word',
        leaderId: 'demo-1', // Admin
        memberIds: ['demo-4'], // John Smith
        createdAt: new Date().toISOString()
      }
    ];

    localStorage.setItem('teams', JSON.stringify(demoTeams));

    // Create sample tasks
    const demoTasks = [
      {
        id: 'task-1',
        title: 'Design new landing page',
        description: 'Create mockups for the new landing page design',
        dueDate: '2025-11-20',
        priority: 'high',
        status: 'in-progress',
        category: 'Work',
        tags: ['design', 'urgent'],
        createdAt: '2025-11-10',
        createdBy: 'demo-2',
        teamId: 'team-1',
        assignedTo: 'demo-3',
        comments: [
          {
            id: 'c1',
            text: 'I\'ve started working on the wireframes. Should be ready by tomorrow!',
            author: 'demo-3',
            timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString()
          },
          {
            id: 'c2',
            text: 'Great! Make sure to focus on mobile responsiveness.',
            author: 'demo-2',
            timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString()
          }
        ],
        subtasks: [
          { id: '1-1', title: 'Create wireframes', completed: true },
          { id: '1-2', title: 'Design hero section', completed: false },
          { id: '1-3', title: 'Design features section', completed: false }
        ]
      },
      {
        id: 'task-2',
        title: 'Update documentation',
        description: 'Update API documentation with new endpoints',
        dueDate: '2025-11-18',
        priority: 'medium',
        status: 'todo',
        category: 'Work',
        tags: ['documentation'],
        createdAt: '2025-11-11',
        createdBy: 'demo-2',
        teamId: 'team-1',
        assignedTo: 'demo-3'
      },
      {
        id: 'task-3',
        title: 'Team sync meeting',
        description: 'Weekly development team sync',
        dueDate: '2025-11-15',
        priority: 'medium',
        status: 'todo',
        category: 'Work',
        tags: ['meeting'],
        createdAt: '2025-11-11',
        createdBy: 'demo-2',
        teamId: 'team-1',
        comments: [
          {
            id: 'c3',
            text: 'Can we review the agenda before the meeting?',
            author: 'demo-3',
            timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString()
          }
        ]
      },
      {
        id: 'task-4',
        title: 'Q4 Social media campaign',
        description: 'Plan and execute Q4 social media strategy',
        dueDate: '2025-11-25',
        priority: 'high',
        status: 'in-progress',
        category: 'Work',
        tags: ['marketing', 'social'],
        createdAt: '2025-11-09',
        createdBy: 'demo-1',
        teamId: 'team-2',
        assignedTo: 'demo-4'
      },
      {
        id: 'task-5',
        title: 'Personal: Gym workout',
        description: 'Complete cardio and strength training',
        dueDate: '2025-11-13',
        priority: 'low',
        status: 'done',
        category: 'Personal',
        tags: ['health'],
        createdAt: '2025-11-09',
        createdBy: 'demo-4'
      }
    ];

      localStorage.setItem('tasks', JSON.stringify(demoTasks));
      localStorage.setItem('demoDataInitialized', 'true');
    }

    // Always create/update demo activity logs (even if already initialized)
    // This ensures activity logs are present for the team board
    const demoActivityLogs = [
      {
        id: Date.now().toString() + '-1',
        action: 'created',
        taskId: 'task-1',
        taskTitle: 'Design new landing page',
        userId: 'demo-2',
        userName: 'Sarah Johnson',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        details: 'Created new task for team'
      },
      {
        id: Date.now().toString() + '-2',
        action: 'assigned',
        taskId: 'task-1',
        taskTitle: 'Design new landing page',
        userId: 'demo-2',
        userName: 'Sarah Johnson',
        timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
        details: 'Assigned to Mike Chen'
      },
      {
        id: Date.now().toString() + '-3',
        action: 'commented',
        taskId: 'task-3',
        taskTitle: 'Team sync meeting',
        userId: 'demo-3',
        userName: 'Mike Chen',
        timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
        details: 'Can we review the agenda before the meeting?'
      },
      {
        id: Date.now().toString() + '-4',
        action: 'moved',
        taskId: 'task-1',
        taskTitle: 'Design new landing page',
        userId: 'demo-3',
        userName: 'Mike Chen',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        details: 'from todo to in-progress'
      },
      {
        id: Date.now().toString() + '-5',
        action: 'completed',
        taskId: 'task-5',
        taskTitle: 'Personal: Gym workout',
        userId: 'demo-4',
        userName: 'Emily Davis',
        timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
        details: 'Marked as complete'
      },
      {
        id: Date.now().toString() + '-6',
        action: 'edited',
        taskId: 'task-2',
        taskTitle: 'Update documentation',
        userId: 'demo-2',
        userName: 'Sarah Johnson',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        details: 'Updated priority to medium'
      },
      {
        id: Date.now().toString() + '-7',
        action: 'commented',
        taskId: 'task-1',
        taskTitle: 'Design new landing page',
        userId: 'demo-3',
        userName: 'Mike Chen',
        timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        details: 'Working on the wireframes now!'
      },
      {
        id: Date.now().toString() + '-8',
        action: 'created',
        taskId: 'task-4',
        taskTitle: 'Q4 Social media campaign',
        userId: 'demo-1',
        userName: 'John Smith',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        details: 'Created marketing task'
      },
      {
        id: Date.now().toString() + '-9',
        action: 'moved',
        taskId: 'task-4',
        taskTitle: 'Q4 Social media campaign',
        userId: 'demo-4',
        userName: 'Emily Davis',
        timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
        details: 'from todo to in-progress'
      }
    ];

    localStorage.setItem('activityLogs', JSON.stringify(demoActivityLogs));
  };

  const handleDemoLogin = (account: typeof DEMO_ACCOUNTS[0]) => {
    // Initialize demo data on first demo login
    initializeDemoData();

    // Find the demo user
    const existingUsers = localStorage.getItem('users');
    const users: User[] = existingUsers ? JSON.parse(existingUsers) : [];
    let user = users.find(u => u.email === account.email);

    if (!user) {
      // Create user if doesn't exist
      const userId = `demo-${users.length + 1}`;
      user = {
        id: userId,
        name: account.name,
        email: account.email,
        role: account.role
      };
      users.push(user);
      localStorage.setItem('users', JSON.stringify(users));
    }

    // Save current user data
    localStorage.setItem('userName', user.name);
    localStorage.setItem('userEmail', user.email);
    localStorage.setItem('userRole', user.role);
    localStorage.setItem('currentUserId', user.id);

    toast.success(`Logged in as ${account.role.replace('_', ' ')}`);
    onAuthSuccess();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (view === 'signup') {
      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }
      if (formData.password.length < 6) {
        toast.error('Password must be at least 6 characters');
        return;
      }

      // Check if email matches a demo account
      const demoAccount = DEMO_ACCOUNTS.find(acc => acc.email === formData.email);
      if (demoAccount) {
        toast.error('This email is reserved for demo accounts. Please use a different email or login with demo credentials.');
        return;
      }

      // Assign role based on email domain or default to 'user'
      let assignedRole: UserRole = 'user';
      
      // Store user data
      const userId = Date.now().toString();
      const newUser: User = {
        id: userId,
        name: formData.name,
        email: formData.email,
        role: assignedRole
      };
      
      localStorage.setItem('userName', newUser.name);
      localStorage.setItem('userEmail', newUser.email);
      localStorage.setItem('userRole', newUser.role);
      localStorage.setItem('currentUserId', userId);
      
      const existingUsers = localStorage.getItem('users');
      const users = existingUsers ? JSON.parse(existingUsers) : [];
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      toast.success('Account created successfully!');
      onAuthSuccess();
      
    } else if (view === 'login') {
      if (!formData.email || !formData.password) {
        toast.error('Please fill in all fields');
        return;
      }

      // Check demo accounts first
      const demoAccount = DEMO_ACCOUNTS.find(
        acc => acc.email === formData.email && acc.password === formData.password
      );

      if (demoAccount) {
        handleDemoLogin(demoAccount);
        return;
      }

      // Check registered users
      const existingUsers = localStorage.getItem('users');
      const users: User[] = existingUsers ? JSON.parse(existingUsers) : [];
      const user = users.find(u => u.email === formData.email);

      if (user) {
        localStorage.setItem('userName', user.name);
        localStorage.setItem('userEmail', user.email);
        localStorage.setItem('userRole', user.role);
        localStorage.setItem('currentUserId', user.id);
        toast.success('Welcome back!');
        onAuthSuccess();
      } else {
        toast.error('Invalid credentials. Try demo accounts or sign up.');
      }
      
    } else if (view === 'reset') {
      if (!formData.email) {
        toast.error('Please enter your email');
        return;
      }
      toast.success('Password reset link sent to your email');
      setView('login');
      return;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Back to Home Button */}
        <Button
          variant="ghost"
          onClick={onBackToHome}
          className="mb-4 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Auth Form */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <PlanovaLogo size="lg" />
            </div>

            {/* Title */}
            <div className="text-center mb-8">
              <h2 className="text-2xl mb-2">
                {view === 'login' && 'Welcome back'}
                {view === 'signup' && 'Create your account'}
                {view === 'reset' && 'Reset password'}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {view === 'login' && 'Enter your credentials to continue'}
                {view === 'signup' && 'Start your productivity journey'}
                {view === 'reset' && 'Enter your email to receive a reset link'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 mb-6">
              {view === 'signup' && (
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              {view !== 'reset' && (
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              )}

              {view === 'signup' && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              )}

              {view === 'login' && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setView('reset')}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <Button type="submit" className="w-full">
                {view === 'login' && 'Sign In'}
                {view === 'signup' && 'Create Account'}
                {view === 'reset' && 'Send Reset Link'}
              </Button>
            </form>

            {/* Toggle View */}
            <div className="text-center text-sm text-gray-600 dark:text-gray-400">
              {view === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <button
                    onClick={() => setView('signup')}
                    className="text-blue-600 hover:underline"
                  >
                    Sign up
                  </button>
                </>
              ) : view === 'signup' ? (
                <>
                  Already have an account?{' '}
                  <button
                    onClick={() => setView('login')}
                    className="text-blue-600 hover:underline"
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setView('login')}
                  className="text-blue-600 hover:underline"
                >
                  Back to login
                </button>
              )}
            </div>
          </div>

          {/* Demo Accounts Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl">Demo Accounts</h3>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-6 flex gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900 dark:text-blue-100">
                <p className="font-medium mb-1">Test Different Roles</p>
                <p className="text-blue-700 dark:text-blue-300">
                  Click any account below to instantly login and explore role-specific features.
                </p>
              </div>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {DEMO_ACCOUNTS.map((account) => (
                <Card
                  key={account.email}
                  className="hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-blue-300"
                  onClick={() => handleDemoLogin(account)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-2 h-2 rounded-full ${
                            account.role === 'admin' ? 'bg-red-500' :
                            account.role === 'team_lead' ? 'bg-purple-500' :
                            account.role === 'team_member' ? 'bg-blue-500' :
                            account.role === 'user' ? 'bg-green-500' :
                            'bg-gray-500'
                          }`} />
                          <p className="font-medium capitalize">
                            {account.role.replace('_', ' ')}
                          </p>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {account.description}
                        </p>
                        <div className="space-y-1 text-xs text-gray-500 dark:text-gray-500">
                          <div className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            <code className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">
                              {account.email}
                            </code>
                          </div>
                          <div className="flex items-center gap-1">
                            <Lock className="w-3 h-3" />
                            <code className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">
                              {account.password}
                            </code>
                          </div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDemoLogin(account)}
                        className="flex-shrink-0"
                      >
                        Login
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <strong>Note:</strong> Roles are pre-assigned based on email addresses. Regular signups are assigned the "User" role by default.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
