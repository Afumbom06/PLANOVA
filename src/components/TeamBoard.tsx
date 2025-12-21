import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Calendar, 
  Edit, 
  User as UserIcon,
  Users,
  Activity,
  MessageSquare,
  Send,
  CheckCircle2,
  Clock,
  UserPlus,
  Trash2,
  Filter,
  Plus,
  X,
  GripVertical,
  AlertCircle,
  FileText,
  LayoutGrid
} from 'lucide-react';
import type { Task, User, Team, Comment, ActivityLog, Project } from './types';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Separator } from './ui/separator';

interface TeamBoardProps {
  currentUser: User;
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onUpdateTask: (task: Task) => void;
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

export function TeamBoard({ currentUser, tasks, onEditTask, onUpdateTask }: TeamBoardProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<Task['status'] | null>(null);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [filterAssignee, setFilterAssignee] = useState<string | null>(null);
  const [selectedTaskForComments, setSelectedTaskForComments] = useState<Task | null>(null);
  const [newComment, setNewComment] = useState('');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }

    const savedTeams = localStorage.getItem('teams');
    if (savedTeams) {
      const teamsData: Team[] = JSON.parse(savedTeams);
      setTeams(teamsData);
      
      // Auto-select user's team
      const userTeam = teamsData.find(t => 
        t.leaderId === currentUser.id || t.memberIds.includes(currentUser.id)
      );
      if (userTeam) {
        setSelectedTeam(userTeam);
      }
    }

    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }

    const savedLogs = localStorage.getItem('activityLogs');
    if (savedLogs) {
      setActivityLogs(JSON.parse(savedLogs));
    }
  }, [currentUser.id]);

  const addActivityLog = (action: ActivityLog['action'], task: Task, details?: string) => {
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      action,
      taskId: task.id,
      taskTitle: task.title,
      userId: currentUser.id,
      userName: currentUser.name,
      timestamp: new Date().toISOString(),
      details
    };
    const updatedLogs = [newLog, ...activityLogs];
    setActivityLogs(updatedLogs);
    localStorage.setItem('activityLogs', JSON.stringify(updatedLogs));
  };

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
      const updatedTask = { ...draggedTask, status };
      onUpdateTask(updatedTask);
      addActivityLog('moved', updatedTask, `from ${draggedTask.status} to ${status}`);
      toast.success(`Task moved to ${columns.find(c => c.id === status)?.title}`, {
        duration: 2000,
      });
    }
    setDraggedTask(null);
    setDragOverColumn(null);
  };

  const handleAddComment = (task: Task) => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      text: newComment,
      author: currentUser.id,
      timestamp: new Date().toISOString()
    };

    const updatedTask = {
      ...task,
      comments: [...(task.comments || []), comment]
    };

    onUpdateTask(updatedTask);
    addActivityLog('commented', task, newComment.slice(0, 50));
    setNewComment('');
    toast.success('Comment added', { duration: 2000 });
  };

  const getUserById = (userId: string) => users.find(u => u.id === userId);

  const getTasksByStatus = (status: Task['status']) => {
    if (!selectedTeam) return [];
    let filtered = tasks.filter(task => 
      task.status === status && 
      task.teamId === selectedTeam.id
    );

    if (filterAssignee === 'me') {
      filtered = filtered.filter(t => t.assignedTo === currentUser.id);
    } else if (filterAssignee && filterAssignee !== 'all') {
      filtered = filtered.filter(t => t.assignedTo === filterAssignee);
    }

    return filtered;
  };

  const getTeamActivityLogs = () => {
    if (!selectedTeam) return [];
    const teamTaskIds = tasks
      .filter(t => t.teamId === selectedTeam.id)
      .map(t => t.id);
    return activityLogs.filter(log => teamTaskIds.includes(log.taskId));
  };

  const seedDemoActivityLogs = () => {
    const demoActivityLogs = [
      {
        id: Date.now().toString() + '-1',
        action: 'created' as const,
        taskId: 'task-1',
        taskTitle: 'Design new landing page',
        userId: 'demo-2',
        userName: 'Sarah Johnson',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        details: 'Created new task for team'
      },
      {
        id: Date.now().toString() + '-2',
        action: 'assigned' as const,
        taskId: 'task-1',
        taskTitle: 'Design new landing page',
        userId: 'demo-2',
        userName: 'Sarah Johnson',
        timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
        details: 'Assigned to Mike Chen'
      },
      {
        id: Date.now().toString() + '-3',
        action: 'commented' as const,
        taskId: 'task-3',
        taskTitle: 'Team sync meeting',
        userId: 'demo-3',
        userName: 'Mike Chen',
        timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
        details: 'Can we review the agenda before the meeting?'
      },
      {
        id: Date.now().toString() + '-4',
        action: 'moved' as const,
        taskId: 'task-1',
        taskTitle: 'Design new landing page',
        userId: 'demo-3',
        userName: 'Mike Chen',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        details: 'from todo to in-progress'
      },
      {
        id: Date.now().toString() + '-5',
        action: 'completed' as const,
        taskId: 'task-5',
        taskTitle: 'Personal: Gym workout',
        userId: 'demo-4',
        userName: 'Emily Davis',
        timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
        details: 'Marked as complete'
      },
      {
        id: Date.now().toString() + '-6',
        action: 'edited' as const,
        taskId: 'task-2',
        taskTitle: 'Update documentation',
        userId: 'demo-2',
        userName: 'Sarah Johnson',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        details: 'Updated priority to medium'
      },
      {
        id: Date.now().toString() + '-7',
        action: 'commented' as const,
        taskId: 'task-1',
        taskTitle: 'Design new landing page',
        userId: 'demo-3',
        userName: 'Mike Chen',
        timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        details: 'Working on the wireframes now!'
      },
      {
        id: Date.now().toString() + '-8',
        action: 'created' as const,
        taskId: 'task-4',
        taskTitle: 'Q4 Social media campaign',
        userId: 'demo-1',
        userName: 'John Smith',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        details: 'Created marketing task'
      },
      {
        id: Date.now().toString() + '-9',
        action: 'moved' as const,
        taskId: 'task-4',
        taskTitle: 'Q4 Social media campaign',
        userId: 'demo-4',
        userName: 'Emily Davis',
        timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
        details: 'from todo to in-progress'
      }
    ];
    
    localStorage.setItem('activityLogs', JSON.stringify(demoActivityLogs));
    setActivityLogs(demoActivityLogs);
    toast.success('Activity logs loaded! Refresh to see them.', { duration: 2000 });
  };

  const canEditTasks = currentUser.role === 'admin' || 
                       currentUser.role === 'team_lead' || 
                       selectedTeam?.leaderId === currentUser.id;

  const teamMembers = selectedTeam ? [
    getUserById(selectedTeam.leaderId),
    ...selectedTeam.memberIds.map(id => getUserById(id))
  ].filter(Boolean) as User[] : [];

  if (!selectedTeam) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl mb-2">Team Board</h1>
          <p className="text-gray-600 dark:text-gray-400">Collaborate with your team</p>
        </motion.div>
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            <UserIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg">You're not part of any team yet</p>
            <p className="text-sm">Contact your admin to be added to a team</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const teamLeader = getUserById(selectedTeam.leaderId);
  const teamTasks = tasks.filter(t => t.teamId === selectedTeam.id);
  const completedTasks = teamTasks.filter(t => t.status === 'done').length;
  const inProgressTasks = teamTasks.filter(t => t.status === 'in-progress').length;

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
            <h1 className="text-3xl mb-2">{selectedTeam.name}</h1>
            <p className="text-gray-600 dark:text-gray-400">{selectedTeam.description}</p>
          </div>
        </div>

        {/* Team Stats & Info */}
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Team Leader */}
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Team Leader</p>
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="text-xs bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                      {teamLeader?.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{teamLeader?.name}</p>
                    <Badge variant="outline" className="text-xs">Leader</Badge>
                  </div>
                </div>
              </div>

              {/* Team Members */}
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Team Members ({selectedTeam.memberIds.length})
                </p>
                <div className="flex -space-x-2">
                  {selectedTeam.memberIds.slice(0, 6).map((memberId) => {
                    const member = getUserById(memberId);
                    return (
                      <Avatar key={memberId} className="w-8 h-8 border-2 border-white dark:border-gray-800" title={member?.name}>
                        <AvatarFallback className="text-xs bg-gradient-to-br from-green-400 to-blue-500 text-white">
                          {member?.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    );
                  })}
                  {selectedTeam.memberIds.length > 6 && (
                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center">
                      <span className="text-xs">+{selectedTeam.memberIds.length - 6}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Statistics */}
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Progress</p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-sm">{completedTasks} Completed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span className="text-sm">{inProgressTasks} In Progress</span>
                  </div>
                </div>
              </div>

              {/* Filter */}
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Filter Tasks</p>
                <Select value={filterAssignee || 'all'} onValueChange={(value: string) => setFilterAssignee(value === 'all' ? null : value)}>
                  <SelectTrigger>
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="All Tasks" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tasks</SelectItem>
                    <SelectItem value="me">Assigned to Me</SelectItem>
                    {teamMembers.map((member) => (
                      <SelectItem key={member.id} value={member.id}>
                        {member.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Content with Tabs */}
      <Tabs defaultValue="board" className="flex-1 flex flex-col">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="board">
            <LayoutGrid className="w-4 h-4 mr-2" />
            Task Board
          </TabsTrigger>
          <TabsTrigger value="activity">
            <Activity className="w-4 h-4 mr-2" />
            Activity
          </TabsTrigger>
          <TabsTrigger value="members">
            <Users className="w-4 h-4 mr-2" />
            Members
          </TabsTrigger>
        </TabsList>

        {/* TASK BOARD TAB */}
        <TabsContent value="board" className="flex-1 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {columns.map((column, columnIndex) => {
              const columnTasks = getTasksByStatus(column.id);
              const isDropTarget = dragOverColumn === column.id && draggedTask?.status !== column.id;
              
              return (
                <motion.div
                  key={column.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: columnIndex * 0.1 }}
                  className="flex flex-col"
                >
                  {/* Column Header */}
                  <div className={`rounded-t-lg p-4 border-t-4 ${column.borderColor} ${column.bgColor}`}>
                    <div className="flex items-center justify-between">
                      <h3 className={`flex items-center gap-2 ${column.color}`}>
                        <span>{column.title}</span>
                      </h3>
                      <Badge variant="secondary" className="text-sm">
                        {columnTasks.length}
                      </Badge>
                    </div>
                  </div>

                  {/* Column Content */}
                  <ScrollArea 
                    className={`flex-1 min-h-[600px] p-4 border border-t-0 rounded-b-lg transition-all ${
                      isDropTarget 
                        ? `${column.bgColor} ${column.borderColor} border-2 border-dashed` 
                        : 'bg-gray-50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-800'
                    }`}
                    onDragOver={(e: React.DragEvent<HTMLDivElement>) => handleDragOver(e, column.id)}
                    onDragLeave={handleDragLeave}
                    onDrop={() => handleDrop(column.id)}
                  >
                    <div className="space-y-3">
                      <AnimatePresence mode="popLayout">
                        {columnTasks.map((task, index) => {
                          const isOverdue = task.dueDate < new Date().toISOString().split('T')[0] && task.status !== 'done';
                          const assignedUser = task.assignedTo ? getUserById(task.assignedTo) : null;
                          const isDragging = draggedTask?.id === task.id;
                          const isHovered = hoveredCard === task.id;
                          const commentCount = task.comments?.length || 0;
                          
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
                                draggable={canEditTasks}
                                onDragStart={() => handleDragStart(task)}
                                className={`cursor-move group transition-all border-l-4 ${
                                  isOverdue ? 'border-l-red-500' : 
                                  task.status === 'todo' ? 'border-l-green-600' :
                                  task.status === 'in-progress' ? 'border-l-red-600' :
                                  task.status === 'done' ? 'border-l-blue-600' : 'border-l-gray-300'
                                } ${isDragging ? 'shadow-2xl rotate-2' : 'hover:shadow-xl'} ${
                                  task.status === 'todo' ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800' :
                                  task.status === 'in-progress' ? 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800' :
                                  task.status === 'done' ? 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800' : ''
                                }`}
                              >
                                <CardContent className="p-4">
                                  <div className="space-y-3">
                                    {/* Drag Handle & Status Indicator */}
                                    <div className="flex items-start gap-2">
                                      <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                                      <div className={`h-1.5 flex-1 rounded-full ${
                                        task.status === 'todo' ? 'bg-green-600' :
                                        task.status === 'in-progress' ? 'bg-red-600' : 
                                        task.status === 'done' ? 'bg-blue-600' : 'bg-gray-400'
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
                                      <Badge 
                                        className={`text-xs ${
                                          task.status === 'todo' ? 'bg-green-600 text-white hover:bg-green-700' :
                                          task.status === 'in-progress' ? 'bg-red-600 text-white hover:bg-red-700' :
                                          task.status === 'done' ? 'bg-blue-600 text-white hover:bg-blue-700' : ''
                                        }`}
                                      >
                                        {task.status === 'todo' ? '📝 To Do' :
                                         task.status === 'in-progress' ? '🚧 In Progress' :
                                         task.status === 'done' ? '✅ Done' : task.status}
                                      </Badge>
                                      <Badge variant="outline" className="text-xs">
                                        {task.category}
                                      </Badge>
                                      {task.tags.slice(0, 1).map((tag) => (
                                        <Badge key={tag} variant="secondary" className="text-xs">
                                          {tag}
                                        </Badge>
                                      ))}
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

                                        {/* Assigned User */}
                                        {assignedUser && (
                                          <Avatar className="w-5 h-5" title={assignedUser.name}>
                                            <AvatarFallback className="text-xs bg-gradient-to-br from-purple-400 to-pink-500 text-white">
                                              {assignedUser.name.charAt(0).toUpperCase()}
                                            </AvatarFallback>
                                          </Avatar>
                                        )}

                                        {/* Comments Count */}
                                        {commentCount > 0 && (
                                          <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-6 px-2 text-xs"
                                            onClick={() => setSelectedTaskForComments(task)}
                                          >
                                            <MessageSquare className="w-3 h-3 mr-1" />
                                            {commentCount}
                                          </Button>
                                        )}
                                      </div>

                                      {/* Actions */}
                                      <div className={`flex gap-1 transition-opacity ${
                                        isHovered ? 'opacity-100' : 'opacity-0'
                                      }`}>
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          className="h-7 w-7"
                                          onClick={() => setSelectedTaskForComments(task)}
                                          title="Add comment"
                                        >
                                          <MessageSquare className="w-3.5 h-3.5" />
                                        </Button>
                                        {canEditTasks && (
                                          <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-7 w-7"
                                            onClick={() => onEditTask(task)}
                                          >
                                            <Edit className="w-3.5 h-3.5" />
                                          </Button>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>

                      {/* Empty State */}
                      {columnTasks.length === 0 && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center"
                        >
                          <div className="mx-auto w-12 h-12 mb-3 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                            <CheckCircle2 className="w-6 h-6 text-gray-400" />
                          </div>
                          <p className="text-sm text-gray-500">
                            {filterAssignee ? 'No matching tasks' : 'No tasks here'}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </ScrollArea>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        {/* ACTIVITY LOG TAB */}
        <TabsContent value="activity" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Team Activity
                </CardTitle>
                {getTeamActivityLogs().length === 0 && (
                  <Button onClick={seedDemoActivityLogs} variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Load Demo Activity
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                {getTeamActivityLogs().length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p className="mb-2">No activity yet</p>
                    <p className="text-sm mb-4">Click "Load Demo Activity" above to see sample team activity</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {getTeamActivityLogs().map((log, index) => {
                      const user = getUserById(log.userId);
                      const actionIcons = {
                        created: <Plus className="w-4 h-4 text-blue-600" />,
                        edited: <Edit className="w-4 h-4 text-orange-600" />,
                        completed: <CheckCircle2 className="w-4 h-4 text-green-600" />,
                        assigned: <UserPlus className="w-4 h-4 text-purple-600" />,
                        commented: <MessageSquare className="w-4 h-4 text-blue-600" />,
                        moved: <Activity className="w-4 h-4 text-orange-600" />,
                        deleted: <Trash2 className="w-4 h-4 text-red-600" />
                      };

                      return (
                        <motion.div
                          key={log.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <Avatar className="w-8 h-8 flex-shrink-0">
                            <AvatarFallback className="text-xs">
                              {user?.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              {actionIcons[log.action]}
                              <span className="text-sm font-medium">{log.userName}</span>
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {log.action} task
                              </span>
                            </div>
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                              "{log.taskTitle}"
                            </p>
                            {log.details && (
                              <p className="text-xs text-gray-500 mt-1">{log.details}</p>
                            )}
                            <p className="text-xs text-gray-400 mt-1">
                              {new Date(log.timestamp).toLocaleString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: 'numeric',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* MEMBERS TAB */}
        <TabsContent value="members" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Team Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {/* Team Leader */}
                <div className="p-4 rounded-lg border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                        {teamLeader?.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{teamLeader?.name}</p>
                        <Badge className="bg-blue-600">Team Leader</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{teamLeader?.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Tasks Assigned</p>
                      <p className="text-xl font-bold text-blue-600">
                        {tasks.filter(t => t.assignedTo === teamLeader?.id && t.teamId === selectedTeam.id).length}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Team Members */}
                <div className="space-y-2">
                  {teamMembers.filter(m => m.id !== teamLeader?.id).map((member) => (
                    <motion.div
                      key={member.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-gradient-to-br from-green-400 to-blue-500 text-white">
                            {member.name.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{member.name}</p>
                            {member.id === currentUser.id && (
                              <Badge variant="outline">You</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{member.email}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600 dark:text-gray-400">Tasks</p>
                          <p className="text-lg font-bold">
                            {tasks.filter(t => t.assignedTo === member.id && t.teamId === selectedTeam.id).length}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Comments Popup */}
      <AnimatePresence>
        {selectedTaskForComments && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setSelectedTaskForComments(null)}
            />
            
            {/* Comments Panel */}
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 z-50 shadow-2xl"
            >
              <Card className="h-full rounded-none border-0">
                <CardHeader className="border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <MessageSquare className="w-5 h-5" />
                        Comments
                      </CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {selectedTaskForComments.title}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedTaskForComments(null)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0 flex flex-col h-[calc(100%-80px)]">
                  {/* Comments List */}
                  <ScrollArea className="flex-1 p-4">
                    {(!selectedTaskForComments.comments || selectedTaskForComments.comments.length === 0) ? (
                      <div className="text-center py-12 text-gray-500">
                        <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>No comments yet</p>
                        <p className="text-sm">Start the conversation!</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {selectedTaskForComments.comments.map((comment, index) => {
                          const author = getUserById(comment.author);
                          return (
                            <motion.div
                              key={comment.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="flex gap-3"
                            >
                              <Avatar className="w-8 h-8 flex-shrink-0">
                                <AvatarFallback className="text-xs">
                                  {author?.name.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-sm font-medium">{author?.name}</span>
                                  <span className="text-xs text-gray-400">
                                    {new Date(comment.timestamp).toLocaleString('en-US', {
                                      month: 'short',
                                      day: 'numeric',
                                      hour: 'numeric',
                                      minute: '2-digit'
                                    })}
                                  </span>
                                </div>
                                <p className="text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
                                  {comment.text}
                                </p>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </ScrollArea>

                  {/* Add Comment Form */}
                  <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex gap-2">
                      <Textarea
                        placeholder="Write a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        rows={3}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleAddComment(selectedTaskForComments);
                          }
                        }}
                      />
                    </div>
                    <Button 
                      className="w-full mt-2"
                      onClick={() => handleAddComment(selectedTaskForComments)}
                      disabled={!newComment.trim()}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Comment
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
