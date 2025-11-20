import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Users, Plus, Edit, Trash2, UserPlus, UserMinus } from 'lucide-react';
import type { User, Team, Task } from './types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Avatar, AvatarFallback } from './ui/avatar';
import { toast } from 'sonner@2.0.3';

interface TeamManagementProps {
  currentUser: User;
  tasks: Task[];
}

export function TeamManagement({ currentUser, tasks }: TeamManagementProps) {
  const [teams, setTeams] = useState<Team[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [teamName, setTeamName] = useState('');
  const [teamDescription, setTeamDescription] = useState('');
  const [selectedLeaderId, setSelectedLeaderId] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  useEffect(() => {
    // Load teams
    const savedTeams = localStorage.getItem('teams');
    if (savedTeams) {
      setTeams(JSON.parse(savedTeams));
    }

    // Load users
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
  }, []);

  const saveTeams = (updatedTeams: Team[]) => {
    setTeams(updatedTeams);
    localStorage.setItem('teams', JSON.stringify(updatedTeams));
  };

  const handleOpenTeamModal = (team?: Team) => {
    if (team) {
      setEditingTeam(team);
      setTeamName(team.name);
      setTeamDescription(team.description);
      setSelectedLeaderId(team.leaderId);
      setSelectedMembers(team.memberIds);
    } else {
      setEditingTeam(null);
      setTeamName('');
      setTeamDescription('');
      setSelectedLeaderId('');
      setSelectedMembers([]);
    }
    setIsTeamModalOpen(true);
  };

  const handleSaveTeam = () => {
    if (!teamName.trim()) {
      toast.error('Please enter a team name');
      return;
    }

    if (!selectedLeaderId) {
      toast.error('Please select a team leader');
      return;
    }

    if (editingTeam) {
      // Update existing team
      saveTeams(teams.map(t =>
        t.id === editingTeam.id
          ? {
              ...t,
              name: teamName,
              description: teamDescription,
              leaderId: selectedLeaderId,
              memberIds: selectedMembers
            }
          : t
      ));
      toast.success('Team updated successfully');
    } else {
      // Create new team
      const newTeam: Team = {
        id: Date.now().toString(),
        name: teamName,
        description: teamDescription,
        leaderId: selectedLeaderId,
        memberIds: selectedMembers,
        createdAt: new Date().toISOString()
      };
      saveTeams([...teams, newTeam]);
      toast.success('Team created successfully');
    }

    setIsTeamModalOpen(false);
  };

  const handleDeleteTeam = (teamId: string) => {
    if (confirm('Are you sure you want to delete this team?')) {
      saveTeams(teams.filter(t => t.id !== teamId));
      toast.success('Team deleted successfully');
    }
  };

  const handleToggleMember = (userId: string) => {
    if (selectedMembers.includes(userId)) {
      setSelectedMembers(selectedMembers.filter(id => id !== userId));
    } else {
      setSelectedMembers([...selectedMembers, userId]);
    }
  };

  const canManageTeams = currentUser.role === 'admin' || currentUser.role === 'team_lead';

  const getUserById = (userId: string) => users.find(u => u.id === userId);

  const getTeamTasks = (teamId: string) => tasks.filter(t => t.teamId === teamId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Team Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage teams and members</p>
        </div>
        {canManageTeams && (
          <Button onClick={() => handleOpenTeamModal()}>
            <Plus className="w-4 h-4 mr-2" />
            Create Team
          </Button>
        )}
      </div>

      {/* Teams Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="py-12 text-center text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No teams yet</p>
              <p className="text-sm">Create a team to get started</p>
            </CardContent>
          </Card>
        ) : (
          teams.map((team) => {
            const leader = getUserById(team.leaderId);
            const teamTasks = getTeamTasks(team.id);
            const completedTasks = teamTasks.filter(t => t.status === 'done').length;

            return (
              <Card key={team.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="mb-2">{team.name}</CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {team.description}
                      </p>
                    </div>
                    {canManageTeams && (
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenTeamModal(team)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteTeam(team.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Team Leader */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Team Leader</p>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="text-xs bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                          {leader?.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm">{leader?.name}</p>
                        <p className="text-xs text-gray-500">{leader?.email}</p>
                      </div>
                    </div>
                  </div>

                  {/* Members */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Members ({team.memberIds.length})
                    </p>
                    <div className="flex -space-x-2">
                      {team.memberIds.slice(0, 5).map((memberId) => {
                        const member = getUserById(memberId);
                        return (
                          <Avatar key={memberId} className="w-8 h-8 border-2 border-white dark:border-gray-800">
                            <AvatarFallback className="text-xs bg-gradient-to-br from-green-400 to-blue-500 text-white">
                              {member?.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                        );
                      })}
                      {team.memberIds.length > 5 && (
                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center">
                          <span className="text-xs">+{team.memberIds.length - 5}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Tasks</span>
                      <span>{teamTasks.length}</span>
                    </div>
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-gray-600 dark:text-gray-400">Completed</span>
                      <span className="text-green-600">{completedTasks}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Team Modal */}
      <Dialog open={isTeamModalOpen} onOpenChange={setIsTeamModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingTeam ? 'Edit Team' : 'Create New Team'}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* Team Name */}
            <div className="space-y-2">
              <Label htmlFor="teamName">Team Name *</Label>
              <Input
                id="teamName"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="e.g., Development Team"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={teamDescription}
                onChange={(e) => setTeamDescription(e.target.value)}
                placeholder="Brief description of the team"
                rows={3}
              />
            </div>

            {/* Team Leader */}
            <div className="space-y-2">
              <Label>Team Leader *</Label>
              <Select value={selectedLeaderId} onValueChange={setSelectedLeaderId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select team leader" />
                </SelectTrigger>
                <SelectContent>
                  {users
                    .filter(u => u.role === 'team_lead' || u.role === 'admin')
                    .map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.name} ({user.email})
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>

            {/* Team Members */}
            <div className="space-y-2">
              <Label>Team Members</Label>
              <div className="border rounded-lg p-4 max-h-64 overflow-y-auto space-y-2">
                {users
                  .filter(u => u.id !== selectedLeaderId)
                  .map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <div className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="text-xs">
                            {user.name.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant={selectedMembers.includes(user.id) ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleToggleMember(user.id)}
                      >
                        {selectedMembers.includes(user.id) ? (
                          <>
                            <UserMinus className="w-3 h-3 mr-1" />
                            Remove
                          </>
                        ) : (
                          <>
                            <UserPlus className="w-3 h-3 mr-1" />
                            Add
                          </>
                        )}
                      </Button>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsTeamModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveTeam}>
              {editingTeam ? 'Update Team' : 'Create Team'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
