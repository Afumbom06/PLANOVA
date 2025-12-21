import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { CheckCircle2, Clock, ListTodo, AlertCircle, Calendar as CalendarIcon, TrendingUp, Columns, List, LayoutGrid } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import type { Task } from './types';
import { Badge } from './ui/badge';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';

interface DashboardProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onViewChange: (view: string) => void;
}

export function Dashboard({ tasks, onTaskClick, onViewChange }: DashboardProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  
  const userName = localStorage.getItem('userName') || 'User';
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  const today = new Date().toISOString().split('T')[0];
  const tasksToday = tasks.filter(t => t.dueDate === today);
  const completedTasks = tasks.filter(t => t.status === 'done');
  const pendingTasks = tasks.filter(t => t.status !== 'done');
  const overdueTasks = tasks.filter(t => t.status !== 'done' && t.dueDate < today);
  
  const completionRate = tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

  const upcomingTasks = tasks
    .filter(t => t.status !== 'done' && t.dueDate >= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const priorityStats = {
    high: tasks.filter(t => t.priority === 'high' && t.status !== 'done').length,
    medium: tasks.filter(t => t.priority === 'medium' && t.status !== 'done').length,
    low: tasks.filter(t => t.priority === 'low' && t.status !== 'done').length,
  };

  // Weekly completion data for chart
  const getWeeklyData = () => {
    const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const data = [];
    const now = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayName = weekDays[date.getDay() === 0 ? 6 : date.getDay() - 1];
      
      const completedOnDay = tasks.filter(t => 
        t.status === 'done' && t.createdAt <= dateStr && dateStr <= today
      ).length;
      
      const totalOnDay = tasks.filter(t => t.createdAt <= dateStr).length;
      
      data.push({
        day: dayName,
        completed: completedOnDay,
        total: totalOnDay,
        date: dateStr
      });
    }
    
    return data;
  };

  const weeklyData = getWeeklyData();

  // Mini Calendar logic
  const getCurrentMonth = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return {
      year,
      month,
      daysInMonth,
      startingDayOfWeek,
      monthName: now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    };
  };

  const monthInfo = getCurrentMonth();
  
  const getTasksForDate = (day: number) => {
    const date = new Date(monthInfo.year, monthInfo.month, day);
    const dateStr = date.toISOString().split('T')[0];
    return tasks.filter(t => t.dueDate === dateStr);
  };

  const renderCalendar = () => {
    const days = [];
    const totalSlots = Math.ceil((monthInfo.daysInMonth + monthInfo.startingDayOfWeek) / 7) * 7;
    
    for (let i = 0; i < totalSlots; i++) {
      const day = i - monthInfo.startingDayOfWeek + 1;
      const isValidDay = day > 0 && day <= monthInfo.daysInMonth;
      const date = isValidDay ? new Date(monthInfo.year, monthInfo.month, day) : null;
      const dateStr = date?.toISOString().split('T')[0];
      const dayTasks = isValidDay ? getTasksForDate(day) : [];
      const isToday = dateStr === today;
      const isSelected = dateStr === selectedDate;
      
      days.push(
        <motion.button
          key={i}
          whileHover={isValidDay ? { scale: 1.05 } : {}}
          whileTap={isValidDay ? { scale: 0.95 } : {}}
          onClick={() => isValidDay && setSelectedDate(dateStr || null)}
          disabled={!isValidDay}
          className={`
            aspect-square p-1 rounded-lg text-sm relative transition-all
            ${!isValidDay ? 'invisible' : ''}
            ${isToday ? 'bg-blue-100 dark:bg-blue-900 border-2 border-blue-500' : ''}
            ${isSelected && !isToday ? 'bg-blue-50 dark:bg-blue-950 border border-blue-400' : ''}
            ${!isToday && !isSelected ? 'hover:bg-gray-100 dark:hover:bg-gray-800' : ''}
            ${dayTasks.length > 0 ? '' : ''}
          `}
        >
          {isValidDay && (
            <>
              <div className={isToday ? 'text-blue-600 dark:text-blue-400' : ''}>{day}</div>
              {dayTasks.length > 0 && (
                <div className="flex justify-center gap-0.5 mt-0.5 flex-wrap">
                  {dayTasks.slice(0, 3).map((task, idx) => (
                    <div
                      key={idx}
                      className={`w-1 h-1 rounded-full ${
                        task.priority === 'high' ? 'bg-red-500' :
                        task.priority === 'medium' ? 'bg-orange-500' : 'bg-blue-500'
                      }`}
                      title={task.title}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </motion.button>
      );
    }
    
    return days;
  };

  const selectedDateTasks = selectedDate 
    ? tasks.filter(t => t.dueDate === selectedDate)
    : [];

  return (
    <div className="space-y-6">
      {/* Greeting Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-start"
      >
        <div>
          <h1 className="text-3xl">{greeting}, {userName} 👋</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Here's what's happening with your tasks today</p>
        </div>
        
        {/* View Toggle Buttons */}
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewChange('tasks')}
            className="gap-2"
          >
            <List className="w-4 h-4" />
            <span className="hidden sm:inline">List</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewChange('kanban')}
            className="gap-2"
          >
            <Columns className="w-4 h-4" />
            <span className="hidden sm:inline">Board</span>
          </Button>
        </div>
      </motion.div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Today's Tasks", value: tasksToday.length, icon: CalendarIcon, color: 'blue', subtitle: `${tasksToday.filter(t => t.status === 'done').length} completed` },
          { title: "Completed", value: completedTasks.length, icon: CheckCircle2, color: 'green', subtitle: `${completionRate}% completion rate` },
          { title: "Pending", value: pendingTasks.length, icon: ListTodo, color: 'orange', subtitle: `${priorityStats.high} high priority` },
          { title: "Overdue", value: overdueTasks.length, icon: AlertCircle, color: 'red', subtitle: 'Need attention' }
        ].map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-all cursor-pointer group" onClick={() => onViewChange('tasks')}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm">{card.title}</CardTitle>
                <card.icon className={`w-4 h-4 text-${card.color}-600 group-hover:scale-110 transition-transform`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl">{card.value}</div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {card.subtitle}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Upcoming Tasks & Weekly Chart */}
        <div className="lg:col-span-2 space-y-6">
          {/* Weekly Progress Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle>Weekly Completion Progress</CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant={chartType === 'bar' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setChartType('bar')}
                  >
                    Bar
                  </Button>
                  <Button
                    variant={chartType === 'line' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setChartType('line')}
                  >
                    Line
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Overall Completion</span>
                    <span className="text-2xl">{completionRate}%</span>
                  </div>
                  <Progress value={completionRate} className="h-2" />
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  {chartType === 'bar' ? (
                    <BarChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                      <XAxis 
                        dataKey="day" 
                        className="text-xs"
                        tick={{ fill: 'currentColor' }}
                      />
                      <YAxis 
                        className="text-xs"
                        tick={{ fill: 'currentColor' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--background))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar dataKey="completed" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  ) : (
                    <LineChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                      <XAxis 
                        dataKey="day" 
                        className="text-xs"
                        tick={{ fill: 'currentColor' }}
                      />
                      <YAxis 
                        className="text-xs"
                        tick={{ fill: 'currentColor' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--background))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="completed" 
                        stroke="#3b82f6" 
                        strokeWidth={2}
                        dot={{ fill: '#3b82f6', r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  )}
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upcoming Tasks */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Tasks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingTasks.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <CheckCircle2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No upcoming tasks. You're all caught up!</p>
                  </div>
                ) : (
                  upcomingTasks.map((task, idx) => (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-all hover:shadow-md"
                      onClick={() => onTaskClick(task)}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className={`w-1 h-full rounded-full ${
                        task.priority === 'high' ? 'bg-red-500' :
                        task.priority === 'medium' ? 'bg-orange-500' : 'bg-blue-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="truncate">{task.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {task.category}
                          </Badge>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                        </div>
                      </div>
                      <Badge variant={
                        task.priority === 'high' ? 'destructive' :
                        task.priority === 'medium' ? 'default' : 'secondary'
                      }>
                        {task.priority}
                      </Badge>
                    </motion.div>
                  ))
                )}
                {upcomingTasks.length > 0 && (
                  <Button variant="ghost" className="w-full" onClick={() => onViewChange('tasks')}>
                    View All Tasks
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column - Mini Calendar & Quick Stats */}
        <div className="space-y-6">
          {/* Mini Calendar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4" />
                  {monthInfo.monthName}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                    <div key={idx} className="text-center text-xs text-gray-500 p-1">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {renderCalendar()}
                </div>
                {selectedDate && selectedDateTasks.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm mb-2">
                      Tasks on {new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}:
                    </p>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {selectedDateTasks.map((task) => (
                        <div
                          key={task.id}
                          className="text-xs p-2 bg-gray-50 dark:bg-gray-800 rounded cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
                          onClick={() => onTaskClick(task)}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${
                              task.priority === 'high' ? 'bg-red-500' :
                              task.priority === 'medium' ? 'bg-orange-500' : 'bg-blue-500'
                            }`} />
                            <span className="truncate">{task.title}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Progress & Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Task Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</span>
                    </div>
                    <span>{tasks.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Completed</span>
                    </div>
                    <span className="text-green-600">{completedTasks.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">In Progress</span>
                    </div>
                    <span className="text-blue-600">{tasks.filter(t => t.status === 'in-progress').length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-orange-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">To Do</span>
                    </div>
                    <span className="text-orange-600">{tasks.filter(t => t.status === 'todo').length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Overdue</span>
                    </div>
                    <span className="text-red-600">{overdueTasks.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" variant="outline" onClick={() => onViewChange('kanban')}>
                  <Columns className="w-4 h-4 mr-2" />
                  View Kanban Board
                </Button>
                <Button className="w-full justify-start" variant="outline" onClick={() => onViewChange('calendar')}>
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  Open Calendar
                </Button>
                <Button className="w-full justify-start" variant="outline" onClick={() => onViewChange('analytics')}>
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
