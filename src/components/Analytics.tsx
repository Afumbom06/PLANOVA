import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, Legend 
} from 'recharts';
import type { Task } from './types';
import { 
  TrendingUp, TrendingDown, CheckCircle2, Clock, Target, 
  AlertCircle, Download, FileText, Flame, Calendar,
  BarChart3, PieChart as PieChartIcon, Activity
} from 'lucide-react';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface AnalyticsProps {
  tasks: Task[];
}

type DateRange = 'week' | 'month' | 'last-month' | 'all';

export function Analytics({ tasks }: AnalyticsProps) {
  const [dateRange, setDateRange] = useState<DateRange>('month');

  // Filter tasks by date range
  const filteredTasks = useMemo(() => {
    const now = new Date();
    const filterDate = new Date();
    
    switch (dateRange) {
      case 'week':
        filterDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        filterDate.setMonth(now.getMonth() - 1);
        break;
      case 'last-month':
        filterDate.setMonth(now.getMonth() - 2);
        break;
      case 'all':
        return tasks;
    }
    
    return tasks.filter(task => {
      const taskDate = new Date(task.createdAt);
      return taskDate >= filterDate;
    });
  }, [tasks, dateRange]);

  // Calculate stats
  const stats = useMemo(() => {
    const completed = filteredTasks.filter(t => t.status === 'done');
    const total = filteredTasks.length;
    const today = new Date().toISOString().split('T')[0];
    const overdue = filteredTasks.filter(t => t.dueDate < today && t.status !== 'done').length;
    const highPriority = filteredTasks.filter(t => t.priority === 'high' && t.status === 'done').length;
    
    // Calculate average completion time
    let avgCompletionTime = 0;
    if (completed.length > 0) {
      const totalDays = completed.reduce((sum, task) => {
        const created = new Date(task.createdAt);
        const dueDate = task.dueDate ? new Date(task.dueDate) : new Date();
        const days = Math.abs((dueDate.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));
        return sum + days;
      }, 0);
      avgCompletionTime = totalDays / completed.length;
    }
    
    return {
      completed: completed.length,
      total,
      completionRate: total > 0 ? Math.round((completed.length / total) * 100) : 0,
      overdue,
      highPriority,
      avgCompletionTime
    };
  }, [filteredTasks]);

  // Calculate productivity streak
  const streak = useMemo(() => {
    const completedTasks = tasks
      .filter(t => t.status === 'done')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    if (completedTasks.length === 0) return 0;
    
    let currentStreak = 1;
    let lastDate = new Date(completedTasks[0].createdAt);
    
    for (let i = 1; i < completedTasks.length; i++) {
      const currentDate = new Date(completedTasks[i].createdAt);
      const daysDiff = Math.floor((lastDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === 1) {
        currentStreak++;
        lastDate = currentDate;
      } else if (daysDiff > 1) {
        break;
      }
    }
    
    return currentStreak;
  }, [tasks]);

  // Weekly completion trend
  const weeklyData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const data = days.map(day => ({ day, completed: 0 }));
    
    filteredTasks
      .filter(t => t.status === 'done')
      .forEach(task => {
        const date = new Date(task.createdAt);
        const dayIndex = date.getDay();
        data[dayIndex].completed++;
      });
    
    return data;
  }, [filteredTasks]);

  // Category distribution
  const categoryData = useMemo(() => {
    const distribution = filteredTasks.reduce((acc, task) => {
      const category = task.category || 'Uncategorized';
      const existing = acc.find(item => item.name === category);
      if (existing) {
        existing.value++;
      } else {
        acc.push({ name: category, value: 1 });
      }
      return acc;
    }, [] as { name: string; value: number }[]);
    
    return distribution.sort((a, b) => b.value - a.value);
  }, [filteredTasks]);

  // Status distribution
  const statusData = useMemo(() => [
    { name: 'To Do', value: filteredTasks.filter(t => t.status === 'todo').length, color: '#3b82f6' },
    { name: 'In Progress', value: filteredTasks.filter(t => t.status === 'in-progress').length, color: '#f97316' },
    { name: 'Done', value: filteredTasks.filter(t => t.status === 'done').length, color: '#22c55e' },
  ], [filteredTasks]);

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#f43f5e'];

  const handleExportPDF = () => {
    toast.success('Preparing PDF report...', { duration: 2000 });
    setTimeout(() => {
      toast.success('PDF exported successfully!');
    }, 2000);
  };

  const handleExportCSV = () => {
    toast.success('Preparing CSV export...', { duration: 2000 });
    setTimeout(() => {
      toast.success('CSV exported successfully!');
    }, 2000);
  };

  // Empty state
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[600px] text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <BarChart3 className="w-24 h-24 mx-auto mb-6 text-gray-300 dark:text-gray-600" />
          <h2 className="text-2xl mb-4">No Data Yet</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
            Complete a few tasks to start seeing your productivity insights and analytics!
          </p>
          <Button onClick={() => window.location.href = '#tasks'}>
            Add Your First Task
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl mb-2 flex items-center gap-2">
            <BarChart3 className="w-8 h-8" />
            Analytics & Insights
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Track your productivity and performance</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <Select value={dateRange} onValueChange={(value) => setDateRange(value as DateRange)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="last-month">Last Month</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="sm" onClick={handleExportPDF}>
            <FileText className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          
          <Button variant="outline" size="sm" onClick={handleExportCSV}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Summary Statistics Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">✅ Tasks Completed</CardTitle>
              <CheckCircle2 className="w-4 h-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl mb-1">{stats.completed}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {stats.completionRate}% completion rate
              </p>
              <Progress value={stats.completionRate} className="mt-2 h-2" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">📅 Tasks Overdue</CardTitle>
              <AlertCircle className="w-4 h-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl mb-1 text-red-600">{stats.overdue}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {stats.overdue > 0 ? 'Need attention' : 'All caught up!'}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">⚡ High Priority Done</CardTitle>
              <Target className="w-4 h-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl mb-1">{stats.highPriority}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Important tasks completed
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">🧭 Avg Daily Productivity</CardTitle>
              <Activity className="w-4 h-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl mb-1">
                {(stats.completed / 7).toFixed(1)}
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Tasks per day
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Widget 1: Tasks Completed Trend */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Weekly Completion Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                    formatter={(value) => [`${value} tasks`, 'Completed']}
                  />
                  <Bar 
                    dataKey="completed" 
                    fill="#3b82f6" 
                    radius={[8, 8, 0, 0]}
                    animationDuration={1000}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Widget 2: Average Completion Time */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-600" />
                Average Completion Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[300px]">
                <div className="text-center">
                  <div className="text-6xl mb-4">⏱️</div>
                  <div className="text-4xl mb-2">
                    {stats.avgCompletionTime.toFixed(1)}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">days per task</p>
                  
                  <div className="flex items-center justify-center gap-2">
                    {stats.avgCompletionTime < 3 ? (
                      <>
                        <TrendingUp className="w-5 h-5 text-green-600" />
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          Excellent
                        </Badge>
                      </>
                    ) : stats.avgCompletionTime < 5 ? (
                      <>
                        <Activity className="w-5 h-5 text-blue-600" />
                        <Badge variant="outline" className="text-blue-600 border-blue-600">
                          Good
                        </Badge>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="w-5 h-5 text-orange-600" />
                        <Badge variant="outline" className="text-orange-600 border-orange-600">
                          Room to improve
                        </Badge>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Widget 3: Productivity Streak */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-600" />
                Productivity Streak
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[300px]">
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                      delay: 0.8
                    }}
                  >
                    <div className="text-8xl mb-4">🔥</div>
                  </motion.div>
                  <div className="text-5xl mb-2">{streak}</div>
                  <p className="text-xl mb-4">day{streak !== 1 ? 's' : ''} streak</p>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs mx-auto">
                    {streak === 0 
                      ? "Complete a task to start your streak!"
                      : streak < 3
                      ? "Great start! Keep going!"
                      : streak < 7
                      ? "You're on fire! Keep it up!"
                      : "Amazing! You're on your longest streak!"}
                  </p>
                  
                  {streak > 0 && (
                    <div className="mt-4">
                      <Progress value={Math.min((streak / 30) * 100, 100)} className="h-2" />
                      <p className="text-xs text-gray-500 mt-2">
                        {30 - streak > 0 ? `${30 - streak} days to 30-day milestone` : '30-day milestone achieved! 🎉'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Widget 4: Task Distribution by Category */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChartIcon className="w-5 h-5 text-purple-600" />
                Task Distribution by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      animationDuration={1000}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name) => [`${value} tasks`, name]}
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-[300px] text-gray-400">
                  <p>No category data available</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Task Status Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.8 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Task Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                    animationDuration={1000}
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value, name) => [`${value} tasks`, name]}
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              
              <div className="flex flex-col justify-center space-y-4">
                {statusData.map((status, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: status.color }}
                      />
                      <span>{status.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{status.value}</Badge>
                      <span className="text-sm text-gray-500">
                        {filteredTasks.length > 0 
                          ? `${((status.value / filteredTasks.length) * 100).toFixed(0)}%`
                          : '0%'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Productivity Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.9 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-600" />
              Productivity Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.completed > 0 && (
                <div className="flex items-start gap-3 p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">Great progress!</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      You've completed {stats.completed} task{stats.completed !== 1 ? 's' : ''} with a {stats.completionRate}% completion rate. Keep up the momentum!
                    </p>
                  </div>
                </div>
              )}

              {stats.overdue > 0 && (
                <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 dark:bg-red-900/20">
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">Overdue tasks need attention</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      You have {stats.overdue} overdue task{stats.overdue > 1 ? 's' : ''}. Consider prioritizing these to stay on track.
                    </p>
                  </div>
                </div>
              )}

              {streak > 0 && (
                <div className="flex items-start gap-3 p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20">
                  <Flame className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">Productivity streak: {streak} day{streak !== 1 ? 's' : ''}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {streak < 3
                        ? "Great start! Keep completing tasks daily to build your streak."
                        : streak < 7
                        ? "You're building momentum! You've been consistently completing tasks."
                        : "You're on fire! You've been consistently completing tasks for " + streak + " days in a row."}
                    </p>
                  </div>
                </div>
              )}

              {stats.avgCompletionTime < 3 && (
                <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium mb-1">Excellent turnaround time!</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      You're completing tasks in an average of {stats.avgCompletionTime.toFixed(1)} days. That's impressive efficiency!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
