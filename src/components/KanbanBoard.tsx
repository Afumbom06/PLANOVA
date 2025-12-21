import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  Calendar, 
  Edit, 
  Trash2, 
  Plus, 
  X,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  GripVertical,
  Tag as TagIcon
} from 'lucide-react';
import type { Task } from './types';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ScrollArea } from './ui/scroll-area';

interface KanbanBoardProps {
  tasks: Task[];
  onUpdateTask: (task: Task) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask?: (taskId: string) => void;
}

type Column = {
  id: Task['status'];
  title: string;
  color: string;
  bgColor: string;
  borderColor: string;
};

const columns: Column[] = [
  { 
    id: 'todo', 
    title: '📝 To Do', 
    color: 'text-blue-700 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-950',
    borderColor: 'border-blue-200 dark:border-blue-800'
  },
  { 
    id: 'in-progress', 
    title: '🚧 In Progress', 
    color: 'text-orange-700 dark:text-orange-400',
    bgColor: 'bg-orange-50 dark:bg-orange-950',
    borderColor: 'border-orange-200 dark:border-orange-800'
  },
  { 
    id: 'done', 
    title: '✅ Done', 
    color: 'text-green-700 dark:text-green-400',
    bgColor: 'bg-green-50 dark:bg-green-950',
    borderColor: 'border-green-200 dark:border-green-800'
  },
];

const priorityColors = {
  high: { bg: 'bg-red-500', text: 'text-red-700', border: 'border-red-500' },
  medium: { bg: 'bg-orange-500', text: 'text-orange-700', border: 'border-orange-500' },
  low: { bg: 'bg-blue-500', text: 'text-blue-700', border: 'border-blue-500' }
};

const tagColors: Record<string, string> = {
  'work': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'personal': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'urgent': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  'research': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'important': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  'planning': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
};

interface InlineTaskForm {
  status: Task['status'];
}

export function KanbanBoard({ tasks, onUpdateTask, onEditTask, onDeleteTask }: KanbanBoardProps) {
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<Task['status'] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedPriority, setSelectedPriority] = useState<string | null>(null);
  const [inlineForm, setInlineForm] = useState<InlineTaskForm | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<Task['priority']>('medium');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Get unique tags
  const allTags = Array.from(new Set(tasks.flatMap(t => t.tags)));

  const handleDragStart = (task: Task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e: React.DragEvent, status: Task['status']) => {
    e.preventDefault();
    setDragOverColumn(status);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (status: Task['status']) => {
    if (draggedTask && draggedTask.status !== status) {
      onUpdateTask({ ...draggedTask, status });
      toast.success(`Task moved to ${columns.find(c => c.id === status)?.title}`, {
        duration: 2000,
      });
    }
    setDraggedTask(null);
    setDragOverColumn(null);
  };

  const handleDeleteTask = (task: Task) => {
    if (confirm(`Delete "${task.title}"?`)) {
      if (onDeleteTask) {
        onDeleteTask(task.id);
        toast.success('Task deleted', { duration: 2000 });
      }
    }
  };

  const handleAddInlineTask = (status: Task['status']) => {
    if (!newTaskTitle.trim()) {
      toast.error('Please enter a task title');
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      description: newTaskDescription,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      priority: newTaskPriority,
      status: status,
      category: 'General',
      tags: [],
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: localStorage.getItem('currentUserId') || '1'
    };

    onUpdateTask(newTask);
    toast.success('Task created!', { duration: 2000 });
    
    // Reset form
    setInlineForm(null);
    setNewTaskTitle('');
    setNewTaskDescription('');
    setNewTaskPriority('medium');
  };

  const getFilteredTasks = (status: Task['status']) => {
    let filtered = tasks.filter(task => task.status === status);

    if (searchQuery) {
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedTag) {
      filtered = filtered.filter(t => t.tags.includes(selectedTag));
    }

    if (selectedPriority) {
      filtered = filtered.filter(t => t.priority === selectedPriority);
    }

    return filtered;
  };

  const getTagColor = (tag: string): string => {
    const lowerTag = tag.toLowerCase();
    return tagColors[lowerTag] || 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
  };

  const hasActiveFilters = searchQuery || selectedTag || selectedPriority;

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
            <h1 className="text-3xl mb-2">Kanban Board</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Drag and drop tasks between columns to update their status
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Tag Filter */}
              {allTags.length > 0 && (
                <Select value={selectedTag || 'all'} onValueChange={(value: string) => setSelectedTag(value === 'all' ? null : value)}>
                  <SelectTrigger className="w-full lg:w-48">
                    <SelectValue placeholder="Filter by tag" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tags</SelectItem>
                    {allTags.map((tag) => (
                      <SelectItem key={tag} value={tag}>
                        {tag}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}

              {/* Priority Filter */}
              <Select value={selectedPriority || 'all'} onValueChange={(value: string) => setSelectedPriority(value === 'all' ? null : value)}>
                <SelectTrigger className="w-full lg:w-48">
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="low">Low Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                <span className="text-xs text-gray-500">Active filters:</span>
                {selectedTag && (
                  <Badge 
                    variant="secondary" 
                    className="gap-1 cursor-pointer hover:bg-gray-300"
                    onClick={() => setSelectedTag(null)}
                  >
                    Tag: {selectedTag}
                    <X className="w-3 h-3" />
                  </Badge>
                )}
                {selectedPriority && (
                  <Badge 
                    variant="secondary" 
                    className="gap-1 cursor-pointer hover:bg-gray-300"
                    onClick={() => setSelectedPriority(null)}
                  >
                    {selectedPriority} priority
                    <X className="w-3 h-3" />
                  </Badge>
                )}
                {searchQuery && (
                  <Badge 
                    variant="secondary" 
                    className="gap-1 cursor-pointer hover:bg-gray-300"
                    onClick={() => setSearchQuery('')}
                  >
                    Search: "{searchQuery}"
                    <X className="w-3 h-3" />
                  </Badge>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Kanban Columns */}
      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-4 min-w-max lg:grid lg:grid-cols-3 lg:min-w-0">
          {columns.map((column, columnIndex) => {
            const columnTasks = getFilteredTasks(column.id);
            const isDropTarget = dragOverColumn === column.id && draggedTask?.status !== column.id;
            
            return (
              <motion.div
                key={column.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: columnIndex * 0.1 }}
                className="flex flex-col w-80 lg:w-auto"
              >
                {/* Column Header */}
                <div className={`rounded-t-lg p-4 border-t-4 ${column.borderColor} ${column.bgColor}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`flex items-center gap-2 ${column.color}`}>
                      <span>{column.title}</span>
                    </h3>
                    <Badge variant="secondary" className="text-sm">
                      {columnTasks.length}
                    </Badge>
                  </div>
                  
                  {/* Add Task Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-sm h-8"
                    onClick={() => setInlineForm({ status: column.id })}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Task
                  </Button>
                </div>

                {/* Column Content */}
                <ScrollArea 
                  className={`flex-1 min-h-[600px] p-4 border border-t-0 rounded-b-lg transition-all ${
                    isDropTarget 
                      ? `${column.bgColor} ${column.borderColor} border-2 border-dashed` 
                      : 'bg-gray-50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-800'
                  }`}
                  onDragOver={(e: React.DragEvent) => handleDragOver(e, column.id)}
                  onDragLeave={handleDragLeave}
                  onDrop={() => handleDrop(column.id)}
                >
                  <div className="space-y-3">
                    {/* Inline Add Form */}
                    <AnimatePresence>
                      {inlineForm?.status === column.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Card className="border-2 border-blue-500">
                            <CardContent className="p-4 space-y-3">
                              <Input
                                placeholder="Task title..."
                                value={newTaskTitle}
                                onChange={(e) => setNewTaskTitle(e.target.value)}
                                autoFocus
                              />
                              <Textarea
                                placeholder="Description (optional)"
                                value={newTaskDescription}
                                onChange={(e) => setNewTaskDescription(e.target.value)}
                                rows={2}
                              />
                              <Select value={newTaskPriority} onValueChange={(value: any) => setNewTaskPriority(value)}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="high">High Priority</SelectItem>
                                  <SelectItem value="medium">Medium Priority</SelectItem>
                                  <SelectItem value="low">Low Priority</SelectItem>
                                </SelectContent>
                              </Select>
                              <div className="flex gap-2">
                                <Button 
                                  size="sm" 
                                  className="flex-1"
                                  onClick={() => handleAddInlineTask(column.id)}
                                >
                                  Save
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => {
                                    setInlineForm(null);
                                    setNewTaskTitle('');
                                    setNewTaskDescription('');
                                    setNewTaskPriority('medium');
                                  }}
                                >
                                  Cancel
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Task Cards */}
                    <AnimatePresence mode="popLayout">
                      {columnTasks.map((task, index) => {
                        const isOverdue = task.dueDate < new Date().toISOString().split('T')[0] && task.status !== 'done';
                        const isDragging = draggedTask?.id === task.id;
                        const isHovered = hoveredCard === task.id;
                        
                        return (
                          <motion.div
                            key={task.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ 
                              opacity: isDragging ? 0.5 : 1, 
                              scale: isDragging ? 0.95 : 1,
                              y: 0 
                            }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ 
                              duration: 0.2,
                              delay: index * 0.03,
                              layout: { duration: 0.3 }
                            }}
                            whileHover={{ scale: 1.02 }}
                            onMouseEnter={() => setHoveredCard(task.id)}
                            onMouseLeave={() => setHoveredCard(null)}
                          >
                            <Card
                              draggable
                              onDragStart={() => handleDragStart(task)}
                              className={`cursor-move group transition-all ${
                                isOverdue ? 'border-l-4 border-l-red-500' : ''
                              } ${isDragging ? 'shadow-2xl rotate-2' : 'hover:shadow-xl'}`}
                            >
                              <CardContent className="p-4">
                                <div className="space-y-3">
                                  {/* Drag Handle & Priority Indicator */}
                                  <div className="flex items-start gap-2">
                                    <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                                    <div className={`h-1 flex-1 rounded-full ${
                                      column.id === 'todo' ? 'bg-green-500' : priorityColors[task.priority].bg
                                    }`} />
                                  </div>

                                  {/* Title */}
                                  <h4 
                                    className="cursor-pointer hover:text-blue-600 transition-colors"
                                    onClick={() => onEditTask(task)}
                                  >
                                    {task.title}
                                  </h4>

                                  {/* Description */}
                                  {task.description && (
                                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                                      {task.description}
                                    </p>
                                  )}

                                  {/* Tags */}
                                  <div className="flex flex-wrap gap-1.5">
                                    <Badge variant="outline" className="text-xs">
                                      {task.category}
                                    </Badge>
                                    {task.tags.slice(0, 3).map((tag) => (
                                      <Badge 
                                        key={tag} 
                                        className={`text-xs ${getTagColor(tag)}`}
                                      >
                                        {tag}
                                      </Badge>
                                    ))}
                                    {task.tags.length > 3 && (
                                      <Badge variant="secondary" className="text-xs">
                                        +{task.tags.length - 3}
                                      </Badge>
                                    )}
                                  </div>

                                  {/* Subtasks Progress */}
                                  {task.subtasks && task.subtasks.length > 0 && (
                                    <div className="flex items-center gap-2">
                                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                                        <div 
                                          className="bg-blue-600 h-1.5 rounded-full transition-all"
                                          style={{ 
                                            width: `${(task.subtasks.filter(st => st.completed).length / task.subtasks.length) * 100}%` 
                                          }}
                                        />
                                      </div>
                                      <span className="text-xs text-gray-500 flex items-center gap-1">
                                        <CheckCircle2 className="w-3 h-3" />
                                        {task.subtasks.filter(st => st.completed).length}/{task.subtasks.length}
                                      </span>
                                    </div>
                                  )}

                                  {/* Footer */}
                                  <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-2">
                                      {/* Due Date */}
                                      <span className={`text-xs flex items-center gap-1 ${
                                        isOverdue ? 'text-red-600 font-medium' : 'text-gray-500'
                                      }`}>
                                        <Calendar className="w-3 h-3" />
                                        {new Date(task.dueDate).toLocaleDateString('en-US', { 
                                          month: 'short', 
                                          day: 'numeric' 
                                        })}
                                      </span>

                                      {/* Priority Badge */}
                                      <Badge 
                                        variant="outline" 
                                        className={`text-xs ${priorityColors[task.priority].text}`}
                                      >
                                        {task.priority}
                                      </Badge>
                                    </div>

                                    {/* Actions */}
                                    <div className={`flex gap-1 transition-opacity ${
                                      isHovered ? 'opacity-100' : 'opacity-0'
                                    }`}>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-7 w-7"
                                        onClick={(e: any) => {
                                          e.stopPropagation();
                                          onEditTask(task);
                                        }}
                                      >
                                        <Edit className="w-3.5 h-3.5" />
                                      </Button>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-7 w-7 text-red-600 hover:text-red-700 hover:bg-red-50"
                                        onClick={(e: any) => {
                                          e.stopPropagation();
                                          handleDeleteTask(task);
                                        }}
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </Button>
                                    </div>
                                  </div>

                                  {/* Assigned User (if exists) */}
                                  {task.assignedTo && (
                                    <div className="flex items-center gap-2 pt-2">
                                      <Avatar className="w-6 h-6">
                                        <AvatarFallback className="text-xs">
                                          {task.assignedTo.slice(0, 2).toUpperCase()}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="text-xs text-gray-500">Assigned</span>
                                    </div>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>

                    {/* Empty State */}
                    {columnTasks.length === 0 && !inlineForm && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center"
                      >
                        <div className="mx-auto w-12 h-12 mb-3 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                          <CheckCircle2 className="w-6 h-6 text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-500 mb-2">
                          {hasActiveFilters ? 'No tasks match filters' : 'No tasks here'}
                        </p>
                        <p className="text-xs text-gray-400 mb-3">
                          {hasActiveFilters ? 'Try adjusting your filters' : 'Add one to get started!'}
                        </p>
                        {!hasActiveFilters && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setInlineForm({ status: column.id })}
                          >
                            <Plus className="w-4 h-4 mr-2" />
                            Add Task
                          </Button>
                        )}
                      </motion.div>
                    )}
                  </div>
                </ScrollArea>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
