import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Search, 
  Filter, 
  Calendar, 
  Edit, 
  Trash2, 
  CheckCircle2,
  Circle,
  Clock,
  ArrowUpDown,
  ChevronDown,
  ListTodo,
  CalendarClock,
  AlertCircle,
  CheckCheck,
  Inbox,
  Tag
} from 'lucide-react';
import type { Task } from './types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { toast } from 'sonner@2.0.3';
import { motion, AnimatePresence } from 'motion/react';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';

interface TaskManagementProps {
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onUpdateTask: (task: Task) => void;
}

type FilterType = 'all' | 'today' | 'upcoming' | 'completed' | 'overdue';
type SortType = 'dueDate' | 'priority' | 'createdAt' | 'alphabetical';

export function TaskManagement({ tasks, onEditTask, onDeleteTask, onUpdateTask }: TaskManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [sortBy, setSortBy] = useState<SortType>('dueDate');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const today = new Date().toISOString().split('T')[0];

  // Get all unique tags
  const allTags = Array.from(new Set(tasks.flatMap(t => t.tags)));

  const getFilteredTasks = () => {
    let filtered = tasks;

    // Apply filter
    switch (filter) {
      case 'today':
        filtered = tasks.filter(t => t.dueDate === today);
        break;
      case 'upcoming':
        filtered = tasks.filter(t => t.dueDate > today && t.status !== 'done');
        break;
      case 'completed':
        filtered = tasks.filter(t => t.status === 'done');
        break;
      case 'overdue':
        filtered = tasks.filter(t => t.dueDate < today && t.status !== 'done');
        break;
    }

    // Apply tag filter
    if (selectedTag) {
      filtered = filtered.filter(t => t.tags.includes(selectedTag));
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sort
    return filtered.sort((a, b) => {
      if (sortBy === 'dueDate') return a.dueDate.localeCompare(b.dueDate);
      if (sortBy === 'priority') {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      if (sortBy === 'alphabetical') return a.title.localeCompare(b.title);
      return b.createdAt.localeCompare(a.createdAt);
    });
  };

  const filteredTasks = getFilteredTasks();

  const handleToggleStatus = (task: Task) => {
    const newStatus = task.status === 'done' ? 'todo' : 'done';
    onUpdateTask({ ...task, status: newStatus });
    toast.success(newStatus === 'done' ? '✓ Task completed!' : 'Task reopened', {
      duration: 2000,
    });
  };

  const handleDelete = (taskId: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      onDeleteTask(taskId);
      toast.success('Task deleted', { duration: 2000 });
    }
  };

  const filterConfig: { value: FilterType; label: string; icon: any; count: number }[] = [
    { 
      value: 'all', 
      label: 'All Tasks', 
      icon: Inbox,
      count: tasks.length 
    },
    { 
      value: 'today', 
      label: 'Today', 
      icon: CalendarClock,
      count: tasks.filter(t => t.dueDate === today).length 
    },
    { 
      value: 'upcoming', 
      label: 'Upcoming', 
      icon: Calendar,
      count: tasks.filter(t => t.dueDate > today && t.status !== 'done').length 
    },
    { 
      value: 'completed', 
      label: 'Completed', 
      icon: CheckCheck,
      count: tasks.filter(t => t.status === 'done').length 
    },
    { 
      value: 'overdue', 
      label: 'Overdue', 
      icon: AlertCircle,
      count: tasks.filter(t => t.dueDate < today && t.status !== 'done').length 
    },
  ];

  return (
    <div className="flex gap-6 h-full">
      {/* Side Filters Panel */}
      <motion.aside
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="hidden lg:block w-64 flex-shrink-0"
      >
        <div className="sticky top-6 space-y-6">
          {/* Filter Categories */}
          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm mb-3 text-gray-600 dark:text-gray-400">Filters</h3>
              <div className="space-y-1">
                {filterConfig.map((filterItem) => (
                  <motion.button
                    key={filterItem.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setFilter(filterItem.value);
                      setSelectedTag(null);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors ${
                      filter === filterItem.value
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <filterItem.icon className="w-4 h-4" />
                      <span>{filterItem.label}</span>
                    </div>
                    <Badge 
                      variant={filter === filterItem.value ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {filterItem.count}
                    </Badge>
                  </motion.button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tags Filter */}
          {allTags.length > 0 && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <h3 className="text-sm text-gray-600 dark:text-gray-400">Tags</h3>
                </div>
                <ScrollArea className="h-48">
                  <div className="space-y-1">
                    {allTags.map((tag) => (
                      <motion.button
                        key={tag}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                        className={`w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors ${
                          selectedTag === tag
                            ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                      >
                        <span className="truncate">{tag}</span>
                        <span className="text-xs text-gray-500">
                          {tasks.filter(t => t.tags.includes(tag)).length}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )}
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl mb-2">My Tasks</h1>
              <p className="text-gray-600 dark:text-gray-400">
                {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'} 
                {selectedTag && ` tagged with "${selectedTag}"`}
              </p>
            </div>
          </div>

          {/* Search and Sort Bar */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Search Bar */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Search tasks by title, description, tags, or category..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Sort Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2 min-w-[140px]">
                      <ArrowUpDown className="w-4 h-4" />
                      <span className="hidden sm:inline">Sort</span>
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => setSortBy('dueDate')}>
                      <Calendar className="w-4 h-4 mr-2" />
                      Due Date
                      {sortBy === 'dueDate' && <span className="ml-auto">✓</span>}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSortBy('priority')}>
                      <AlertCircle className="w-4 h-4 mr-2" />
                      Priority
                      {sortBy === 'priority' && <span className="ml-auto">✓</span>}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSortBy('createdAt')}>
                      <Clock className="w-4 h-4 mr-2" />
                      Created Date
                      {sortBy === 'createdAt' && <span className="ml-auto">✓</span>}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSortBy('alphabetical')}>
                      <ListTodo className="w-4 h-4 mr-2" />
                      Alphabetical
                      {sortBy === 'alphabetical' && <span className="ml-auto">✓</span>}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Mobile Filter Buttons */}
              <div className="flex lg:hidden gap-2 mt-3 flex-wrap">
                {filterConfig.map((btn) => (
                  <Button
                    key={btn.value}
                    variant={filter === btn.value ? 'default' : 'outline'}
                    onClick={() => setFilter(btn.value)}
                    size="sm"
                    className="text-xs gap-1"
                  >
                    <btn.icon className="w-3 h-3" />
                    {btn.label}
                    <Badge 
                      variant={filter === btn.value ? 'secondary' : 'outline'} 
                      className="ml-1 text-xs"
                    >
                      {btn.count}
                    </Badge>
                  </Button>
                ))}
              </div>

              {/* Active Filters Display */}
              {(filter !== 'all' || selectedTag) && (
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-xs text-gray-500">Active filters:</span>
                  {filter !== 'all' && (
                    <Badge 
                      variant="secondary" 
                      className="gap-1 cursor-pointer hover:bg-gray-300"
                      onClick={() => setFilter('all')}
                    >
                      {filterConfig.find(f => f.value === filter)?.label}
                      <span className="ml-1">×</span>
                    </Badge>
                  )}
                  {selectedTag && (
                    <Badge 
                      variant="secondary" 
                      className="gap-1 cursor-pointer hover:bg-gray-300"
                      onClick={() => setSelectedTag(null)}
                    >
                      {selectedTag}
                      <span className="ml-1">×</span>
                    </Badge>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Task List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-dashed">
                  <CardContent className="py-16 text-center">
                    <div className="mx-auto w-24 h-24 mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <CheckCircle2 className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-lg mb-2">
                      {searchQuery || selectedTag || filter !== 'all' 
                        ? 'No tasks found' 
                        : "You're all caught up!"}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {searchQuery || selectedTag || filter !== 'all'
                        ? 'Try adjusting your filters or search terms'
                        : 'Add a new task to get started'}
                    </p>
                    {(searchQuery || selectedTag || filter !== 'all') && (
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSearchQuery('');
                          setFilter('all');
                          setSelectedTag(null);
                        }}
                      >
                        Clear Filters
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              filteredTasks.map((task, index) => {
                const isOverdue = task.dueDate < today && task.status !== 'done';
                const dueDate = new Date(task.dueDate);
                const formattedDate = dueDate.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: dueDate.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
                });

                return (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ 
                      duration: 0.3,
                      delay: index * 0.03,
                      layout: { duration: 0.3 }
                    }}
                  >
                    <Card 
                      className={`group hover:shadow-lg transition-all duration-200 ${
                        task.status === 'done' ? 'bg-gray-50/50 dark:bg-gray-900/50' : ''
                      } ${isOverdue ? 'border-l-4 border-l-red-500' : ''}`}
                    >
                      <CardContent className="p-4 sm:p-5">
                        <div className="flex items-start gap-3 sm:gap-4">
                          {/* Checkbox */}
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleToggleStatus(task)}
                            className="mt-1 flex-shrink-0"
                          >
                            {task.status === 'done' ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600" />
                            ) : (
                              <Circle className="w-5 h-5 text-gray-400 hover:text-blue-600 transition-colors" />
                            )}
                          </motion.button>

                          {/* Priority Indicator */}
                          <div className={`hidden sm:block w-1 self-stretch rounded-full flex-shrink-0 ${
                            task.priority === 'high' ? 'bg-red-500' :
                            task.priority === 'medium' ? 'bg-orange-500' : 'bg-blue-500'
                          }`} />

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <h3 
                                className={`cursor-pointer hover:text-blue-600 transition-colors ${
                                  task.status === 'done' ? 'line-through text-gray-500' : ''
                                }`}
                                onClick={() => onEditTask(task)}
                              >
                                {task.title}
                              </h3>
                              
                              {/* Actions - Desktop */}
                              <div className="hidden sm:flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => onEditTask(task)}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                                  onClick={() => handleDelete(task.id, task.title)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>

                            {/* Description */}
                            {task.description && (
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                                {task.description}
                              </p>
                            )}
                            
                            {/* Metadata */}
                            <div className="flex flex-wrap items-center gap-2">
                              {/* Category */}
                              <Badge variant="outline" className="text-xs">
                                {task.category}
                              </Badge>
                              
                              {/* Priority Badge */}
                              <Badge
                                variant={
                                  task.priority === 'high' ? 'destructive' :
                                  task.priority === 'medium' ? 'default' : 'secondary'
                                }
                                className="text-xs"
                              >
                                {task.priority}
                              </Badge>

                              {/* Status */}
                              <Badge
                                variant="outline"
                                className={`text-xs ${
                                  task.status === 'done' ? 'bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400' :
                                  task.status === 'in-progress' ? 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400' :
                                  'bg-gray-50 dark:bg-gray-900'
                                }`}
                              >
                                {task.status === 'in-progress' ? 'In Progress' : task.status}
                              </Badge>
                              
                              {/* Due Date */}
                              <span className={`text-xs flex items-center gap-1 ${
                                isOverdue ? 'text-red-600 font-medium' : 'text-gray-500'
                              }`}>
                                <Calendar className="w-3 h-3" />
                                {formattedDate}
                                {isOverdue && <span className="ml-1">(Overdue)</span>}
                              </span>
                              
                              {/* Tags */}
                              {task.tags.map((tag) => (
                                <Badge 
                                  key={tag} 
                                  variant="secondary" 
                                  className="text-xs cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-600"
                                  onClick={() => setSelectedTag(tag)}
                                >
                                  {tag}
                                </Badge>
                              ))}
                              
                              {/* Subtasks Progress */}
                              {task.subtasks && task.subtasks.length > 0 && (
                                <span className="text-xs text-gray-500 flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" />
                                  {task.subtasks.filter(st => st.completed).length}/{task.subtasks.length}
                                </span>
                              )}
                            </div>

                            {/* Actions - Mobile */}
                            <div className="flex sm:hidden gap-2 mt-3">
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1"
                                onClick={() => onEditTask(task)}
                              >
                                <Edit className="w-3 h-3 mr-1" />
                                Edit
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1 text-red-600 hover:text-red-700"
                                onClick={() => handleDelete(task.id, task.title)}
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
