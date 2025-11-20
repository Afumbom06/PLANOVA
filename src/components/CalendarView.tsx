import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Calendar as CalendarIcon,
  Clock,
  Bell,
  Filter,
  X,
  CheckCircle2,
  AlertCircle,
  Circle
} from 'lucide-react';
import type { Task } from './types';
import { toast } from 'sonner@2.0.3';
import { motion, AnimatePresence } from 'motion/react';

interface CalendarViewProps {
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onAddTask: () => void;
  onUpdateTask?: (task: Task) => void;
}

type ViewMode = 'month' | 'week' | 'day';

const priorityColors = {
  high: { bg: 'bg-red-500', text: 'text-red-700', border: 'border-red-500', dot: 'bg-red-500' },
  medium: { bg: 'bg-orange-500', text: 'text-orange-700', border: 'border-orange-500', dot: 'bg-orange-500' },
  low: { bg: 'bg-blue-500', text: 'text-blue-700', border: 'border-blue-500', dot: 'bg-blue-500' }
};

export function CalendarView({ tasks, onEditTask, onAddTask, onUpdateTask }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<Task['priority']>('medium');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showReminders, setShowReminders] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startDate = new Date(firstDayOfMonth);
  startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay());

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const weeks: Date[][] = [];
  let currentWeek: Date[] = [];
  const endDate = new Date(lastDayOfMonth);
  endDate.setDate(endDate.getDate() + (6 - lastDayOfMonth.getDay()));

  for (let date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 1)) {
    currentWeek.push(new Date(date));
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  const getTasksForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    let filtered = tasks.filter(task => task.dueDate === dateStr);
    if (selectedCategory) {
      filtered = filtered.filter(t => t.category === selectedCategory);
    }
    return filtered;
  };

  const getUpcomingReminders = () => {
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    
    return tasks.filter(task => {
      const dueDate = new Date(task.dueDate);
      return dueDate >= today && dueDate <= nextWeek && task.status !== 'done';
    }).sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  };

  const handlePrevious = () => {
    if (viewMode === 'month') {
      setCurrentDate(new Date(year, month - 1));
    } else if (viewMode === 'week') {
      const newDate = new Date(currentDate);
      newDate.setDate(newDate.getDate() - 7);
      setCurrentDate(newDate);
    } else {
      const newDate = new Date(currentDate);
      newDate.setDate(newDate.getDate() - 1);
      setCurrentDate(newDate);
    }
  };

  const handleNext = () => {
    if (viewMode === 'month') {
      setCurrentDate(new Date(year, month + 1));
    } else if (viewMode === 'week') {
      const newDate = new Date(currentDate);
      newDate.setDate(newDate.getDate() + 7);
      setCurrentDate(newDate);
    } else {
      const newDate = new Date(currentDate);
      newDate.setDate(newDate.getDate() + 1);
      setCurrentDate(newDate);
    }
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === month;
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setIsAddingTask(true);
  };

  const handleAddTaskInline = () => {
    if (!newTaskTitle.trim() || !selectedDate) {
      toast.error('Please enter a task title');
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      description: newTaskDescription,
      dueDate: selectedDate.toISOString().split('T')[0],
      priority: newTaskPriority,
      status: 'todo',
      category: selectedCategory || 'General',
      tags: [],
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: localStorage.getItem('currentUserId') || '1'
    };

    if (onUpdateTask) {
      onUpdateTask(newTask);
      toast.success('Task added to calendar!', { duration: 2000 });
    }
    
    // Reset form
    setIsAddingTask(false);
    setSelectedDate(null);
    setNewTaskTitle('');
    setNewTaskDescription('');
    setNewTaskPriority('medium');
  };

  const getWeekDays = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    const days = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const timeSlots = Array.from({ length: 13 }, (_, i) => i + 8); // 8 AM to 8 PM

  const categories = Array.from(new Set(tasks.map(t => t.category)));

  const reminderCount = getUpcomingReminders().length;

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl mb-2">Calendar & Reminders</h1>
            <p className="text-gray-600 dark:text-gray-400">
              View and manage your tasks by date
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              {/* Left: View Toggle & Navigation */}
              <div className="flex items-center gap-3 flex-wrap">
                {/* View Toggle */}
                <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as ViewMode)}>
                  <TabsList>
                    <TabsTrigger value="month">Month</TabsTrigger>
                    <TabsTrigger value="week">Week</TabsTrigger>
                    <TabsTrigger value="day">Day</TabsTrigger>
                  </TabsList>
                </Tabs>

                {/* Navigation */}
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleToday}>
                    Today
                  </Button>
                  <Button variant="outline" size="icon" onClick={handlePrevious}>
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={handleNext}>
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>

                {/* Current Date Display */}
                <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <CalendarIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="font-medium">
                    {viewMode === 'month' && monthName}
                    {viewMode === 'week' && `Week of ${currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                    {viewMode === 'day' && currentDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </div>

              {/* Right: Filters & Reminders */}
              <div className="flex items-center gap-2">
                {/* Category Filter */}
                {categories.length > 0 && (
                  <Select value={selectedCategory || 'all'} onValueChange={(value) => setSelectedCategory(value === 'all' ? null : value)}>
                    <SelectTrigger className="w-40">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}

                {/* Reminders Button */}
                <Popover open={showReminders} onOpenChange={setShowReminders}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="relative">
                      <Bell className="w-4 h-4 mr-2" />
                      Reminders
                      {reminderCount > 0 && (
                        <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                          {reminderCount}
                        </Badge>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80" align="end">
                    <div className="space-y-3">
                      <h4 className="font-medium">Upcoming Reminders</h4>
                      <ScrollArea className="h-64">
                        {getUpcomingReminders().length === 0 ? (
                          <div className="text-center py-8 text-gray-500">
                            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">No upcoming reminders</p>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {getUpcomingReminders().map((task) => {
                              const dueDate = new Date(task.dueDate);
                              const daysUntil = Math.ceil((dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                              return (
                                <div
                                  key={task.id}
                                  className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                                  onClick={() => {
                                    onEditTask(task);
                                    setShowReminders(false);
                                  }}
                                >
                                  <div className="flex items-start gap-2">
                                    <div className={`w-2 h-2 rounded-full mt-2 ${priorityColors[task.priority].dot}`} />
                                    <div className="flex-1">
                                      <p className="text-sm font-medium">{task.title}</p>
                                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                        {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `In ${daysUntil} days`}
                                      </p>
                                      <Badge variant="outline" className="text-xs mt-1">
                                        {task.category}
                                      </Badge>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </ScrollArea>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Active Filter */}
            {selectedCategory && (
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                <span className="text-xs text-gray-500">Filtered by:</span>
                <Badge 
                  variant="secondary" 
                  className="gap-1 cursor-pointer hover:bg-gray-300"
                  onClick={() => setSelectedCategory(null)}
                >
                  {selectedCategory}
                  <X className="w-3 h-3" />
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Calendar Views */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="flex-1"
        >
          {/* MONTH VIEW */}
          {viewMode === 'month' && (
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-7 gap-2">
                  {/* Day Headers */}
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center text-sm text-gray-600 dark:text-gray-400 py-2">
                      {day}
                    </div>
                  ))}

                  {/* Calendar Days */}
                  {weeks.map((week, weekIndex) =>
                    week.map((date, dayIndex) => {
                      const dateTasks = getTasksForDate(date);
                      const isCurrentDay = isToday(date);
                      const inCurrentMonth = isCurrentMonth(date);

                      return (
                        <motion.div
                          key={`${weekIndex}-${dayIndex}`}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: (weekIndex * 7 + dayIndex) * 0.01 }}
                          className={`min-h-24 p-2 border rounded-lg transition-all cursor-pointer ${
                            isCurrentDay
                              ? 'border-2 border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md'
                              : 'border-gray-200 dark:border-gray-700'
                          } ${
                            !inCurrentMonth ? 'opacity-40' : ''
                          } hover:bg-gray-50 dark:hover:bg-gray-800 hover:shadow-lg`}
                          onClick={() => handleDateClick(date)}
                        >
                          <div className={`text-sm mb-2 flex items-center justify-between ${
                            isCurrentDay ? 'font-semibold text-blue-600' : ''
                          }`}>
                            <span>{date.getDate()}</span>
                            {dateTasks.length > 0 && (
                              <Badge variant="secondary" className="h-5 text-xs">
                                {dateTasks.length}
                              </Badge>
                            )}
                          </div>
                          
                          {/* Task Dots for Multiple Tasks */}
                          {dateTasks.length > 0 && (
                            <div className="space-y-1">
                              {dateTasks.slice(0, 2).map((task) => (
                                <div
                                  key={task.id}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onEditTask(task);
                                  }}
                                  className={`text-xs p-1 rounded truncate flex items-center gap-1 ${
                                    task.status === 'done' 
                                      ? 'opacity-50 line-through' 
                                      : ''
                                  } ${
                                    task.priority === 'high'
                                      ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
                                      : task.priority === 'medium'
                                      ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200'
                                      : 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200'
                                  } hover:opacity-80`}
                                >
                                  <div className={`w-1.5 h-1.5 rounded-full ${priorityColors[task.priority].dot}`} />
                                  {task.title}
                                </div>
                              ))}
                              {dateTasks.length > 2 && (
                                <div className="text-xs text-gray-500 pl-1">
                                  +{dateTasks.length - 2} more
                                </div>
                              )}
                            </div>
                          )}
                        </motion.div>
                      );
                    })
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* WEEK VIEW */}
          {viewMode === 'week' && (
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-8 gap-2">
                  {/* Time Column Header */}
                  <div className="text-center text-sm text-gray-600 dark:text-gray-400 py-2">
                    Time
                  </div>
                  
                  {/* Day Headers */}
                  {getWeekDays().map((date) => (
                    <div 
                      key={date.toDateString()} 
                      className={`text-center py-3 rounded-lg ${
                        isToday(date) 
                          ? 'bg-blue-500 text-white font-semibold' 
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      <div className="text-xs">{date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                      <div className="text-lg">{date.getDate()}</div>
                    </div>
                  ))}

                  {/* Time Slots */}
                  {timeSlots.map((hour) => (
                    <>
                      {/* Time Label */}
                      <div key={`time-${hour}`} className="text-xs text-gray-500 py-2 text-right pr-2">
                        {hour === 12 ? '12 PM' : hour > 12 ? `${hour - 12} PM` : `${hour} AM`}
                      </div>
                      
                      {/* Day Cells */}
                      {getWeekDays().map((date) => {
                        const dateTasks = getTasksForDate(date);
                        return (
                          <div
                            key={`${date.toDateString()}-${hour}`}
                            className="min-h-16 border border-gray-200 dark:border-gray-700 rounded p-1 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                            onClick={() => handleDateClick(date)}
                          >
                            {hour === 9 && dateTasks.slice(0, 2).map((task) => (
                              <div
                                key={task.id}
                                className={`text-xs p-1 mb-1 rounded cursor-pointer ${
                                  task.priority === 'high'
                                    ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
                                    : task.priority === 'medium'
                                    ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200'
                                    : 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200'
                                }`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onEditTask(task);
                                }}
                              >
                                {task.title}
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* DAY VIEW */}
          {viewMode === 'day' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Timeline */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Timeline</span>
                    <Button size="sm" onClick={() => handleDateClick(currentDate)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Task
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-96">
                    <div className="space-y-1">
                      {timeSlots.map((hour) => {
                        const dayTasks = getTasksForDate(currentDate);
                        return (
                          <div
                            key={hour}
                            className="flex items-start gap-4 min-h-16 border-b border-gray-200 dark:border-gray-700 py-2"
                          >
                            <div className="w-20 text-sm text-gray-500 flex-shrink-0">
                              {hour === 12 ? '12:00 PM' : hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 AM`}
                            </div>
                            <div className="flex-1 space-y-2">
                              {hour === 9 && dayTasks.map((task) => (
                                <motion.div
                                  key={task.id}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  className={`p-3 rounded-lg cursor-pointer border-l-4 ${
                                    task.priority === 'high'
                                      ? 'bg-red-50 dark:bg-red-900/20 border-red-500'
                                      : task.priority === 'medium'
                                      ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-500'
                                      : 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                                  } hover:shadow-md transition-shadow`}
                                  onClick={() => onEditTask(task)}
                                >
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                      <h4 className="font-medium">{task.title}</h4>
                                      {task.description && (
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                          {task.description}
                                        </p>
                                      )}
                                      <div className="flex items-center gap-2 mt-2">
                                        <Badge variant="outline" className="text-xs">
                                          {task.category}
                                        </Badge>
                                        {task.tags.slice(0, 2).map((tag) => (
                                          <Badge key={tag} variant="secondary" className="text-xs">
                                            {tag}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>
                                    {task.status === 'done' && (
                                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                                    )}
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Day Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Day Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(() => {
                      const dayTasks = getTasksForDate(currentDate);
                      const completedTasks = dayTasks.filter(t => t.status === 'done').length;
                      const highPriority = dayTasks.filter(t => t.priority === 'high').length;
                      
                      return (
                        <>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                              <span className="text-sm">Total Tasks</span>
                              <Badge>{dayTasks.length}</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                              <span className="text-sm">Completed</span>
                              <Badge variant="secondary">{completedTasks}</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                              <span className="text-sm">High Priority</span>
                              <Badge variant="destructive">{highPriority}</Badge>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                            <h4 className="text-sm font-medium mb-3">All Tasks</h4>
                            {dayTasks.length === 0 ? (
                              <div className="text-center py-8 text-gray-500">
                                <CalendarIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">No tasks for this day</p>
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  className="mt-3"
                                  onClick={() => handleDateClick(currentDate)}
                                >
                                  <Plus className="w-4 h-4 mr-2" />
                                  Add Task
                                </Button>
                              </div>
                            ) : (
                              <ScrollArea className="h-64">
                                <div className="space-y-2">
                                  {dayTasks.map((task) => (
                                    <div
                                      key={task.id}
                                      className="p-2 rounded border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                                      onClick={() => onEditTask(task)}
                                    >
                                      <div className="flex items-start gap-2">
                                        <div className={`w-2 h-2 rounded-full mt-2 ${priorityColors[task.priority].dot}`} />
                                        <div className="flex-1">
                                          <p className={`text-sm ${task.status === 'done' ? 'line-through opacity-60' : ''}`}>
                                            {task.title}
                                          </p>
                                          <Badge variant="outline" className="text-xs mt-1">
                                            {task.category}
                                          </Badge>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </ScrollArea>
                            )}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Add Task Inline Popup */}
      <AnimatePresence>
        {isAddingTask && selectedDate && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => {
                setIsAddingTask(false);
                setSelectedDate(null);
              }}
            />
            
            {/* Popup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <CalendarIcon className="w-5 h-5" />
                      Add Task for {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setIsAddingTask(false);
                        setSelectedDate(null);
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Task Title</label>
                    <Input
                      placeholder="Enter task title..."
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      autoFocus
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Description (optional)</label>
                    <Textarea
                      placeholder="Add a description..."
                      value={newTaskDescription}
                      onChange={(e) => setNewTaskDescription(e.target.value)}
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Priority</label>
                    <Select value={newTaskPriority} onValueChange={(value: any) => setNewTaskPriority(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">
                          <span className="flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 text-red-600" />
                            High Priority
                          </span>
                        </SelectItem>
                        <SelectItem value="medium">
                          <span className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-orange-600" />
                            Medium Priority
                          </span>
                        </SelectItem>
                        <SelectItem value="low">
                          <span className="flex items-center gap-2">
                            <Circle className="w-4 h-4 text-blue-600" />
                            Low Priority
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button className="flex-1" onClick={handleAddTaskInline}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Task
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => {
                        setIsAddingTask(false);
                        setSelectedDate(null);
                        setNewTaskTitle('');
                        setNewTaskDescription('');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
