import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import { Shield, UserPlus, Users, LogOut, Play, Pause, Ban } from 'lucide-react';
import { AppContextType, User } from '../App';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';

type AdminPanelProps = {
  context: AppContextType;
  onNavigate: (view: 'admin' | 'staff-login' | 'staff-dashboard' | 'doctor-dashboard') => void;
};

export function AdminPanel({ context, onNavigate }: AdminPanelProps) {
  const [formData, setFormData] = useState({
    name: '',
    role: '' as 'staff' | 'doctor' | 'admin' | '',
    contact: '',
  });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.role || !formData.contact) {
      toast.error('Please fill in all fields');
      return;
    }

    // Generate credentials
    const username = formData.name.toLowerCase().replace(/\s+/g, '.') + Math.floor(Math.random() * 1000);
    const password = 'temp' + Math.random().toString(36).substring(2, 10);

    const newUser: User = {
      id: Date.now().toString(),
      name: formData.name,
      role: formData.role,
      contact: formData.contact,
      username,
      password,
      status: 'active',
    };

    context.addUser(newUser);
    
    const roleLabel = formData.role === 'staff' ? 'Staff' : formData.role === 'doctor' ? 'Doctor' : 'Admin';
    toast.success(`${roleLabel} created successfully`, {
      description: `Username: ${username} | Password: ${password}`,
      duration: 10000,
    });

    setFormData({ name: '', role: '', contact: '' });
  };

  const handleUserStatusChange = (userId: string, newStatus: 'active' | 'paused' | 'deactivated') => {
    context.updateUser(userId, { status: newStatus });
    toast.success(`User status updated to ${newStatus}`);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`${label} copied to clipboard`);
    }).catch(() => {
      toast.error('Failed to copy to clipboard');
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="size-8 text-indigo-600" />
              <div>
                <h1 className="font-semibold text-gray-900">Admin Panel</h1>
                <p className="text-sm text-gray-500">Internal Access</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('staff-login')}
            >
              <LogOut className="size-4 mr-2" />
              Exit Admin
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="create" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="create">
              <UserPlus className="size-4 mr-2" />
              Create User
            </TabsTrigger>
            <TabsTrigger value="users">
              <Users className="size-4 mr-2" />
              All Users
            </TabsTrigger>
          </TabsList>

          <TabsContent value="create" className="space-y-6">
            <Card className="max-w-2xl">
              <CardHeader>
                <CardTitle>Create New User</CardTitle>
                <CardDescription>Add staff or doctor accounts to the system</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateUser} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">ID</Label>
                    <Input
                      id="name"
                      placeholder="Enter ID / Employee Code"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Select
                      value={formData.role}
                      onValueChange={(value: 'staff' | 'doctor' | 'admin') => setFormData({ ...formData, role: value })}
                    >
                      <SelectTrigger id="role">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="staff">Staff</SelectItem>
                        <SelectItem value="doctor">Doctor</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact">Contact Number</Label>
                    <Input
                      id="contact"
                      type="tel"
                      placeholder="Enter contact number"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    <UserPlus className="size-4 mr-2" />
                    Create User & Generate Credentials
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="max-w-2xl bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-sm">How It Works</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-600 space-y-2">
                <p>1. Enter user details and select their role</p>
                <p>2. System automatically generates login credentials</p>
                <p>3. Credentials are displayed in a notification (screenshot/copy them)</p>
                <p>4. Share credentials securely with the user</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>All Users</CardTitle>
                <CardDescription>
                  {context.users.length} user(s) in the system
                </CardDescription>
              </CardHeader>
              <CardContent>
                {context.users.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Users className="size-12 mx-auto mb-3 text-gray-300" />
                    <p>No users created yet</p>
                    <p className="text-sm">Create your first user to get started</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Username</TableHead>
                          <TableHead>Password</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {context.users.map((user) => (
                          <TableRow key={user.id}>
                            <TableCell>{user.name}</TableCell>
                            <TableCell>
                              <Badge variant={user.role === 'staff' ? 'default' : 'secondary'}>
                                {user.role}
                              </Badge>
                            </TableCell>
                            <TableCell>{user.contact}</TableCell>
                            <TableCell className="font-mono text-sm">{user.username}</TableCell>
                            <TableCell className="font-mono text-sm">{user.password}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  user.status === 'active'
                                    ? 'default'
                                    : user.status === 'paused'
                                    ? 'secondary'
                                    : 'destructive'
                                }
                              >
                                {user.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUserStatusChange(user.id, 'active')}
                                  disabled={user.status === 'active'}
                                  title="Activate"
                                >
                                  <Play className="size-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUserStatusChange(user.id, 'paused')}
                                  disabled={user.status === 'paused'}
                                  title="Pause"
                                >
                                  <Pause className="size-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUserStatusChange(user.id, 'deactivated')}
                                  disabled={user.status === 'deactivated'}
                                  title="Deactivate"
                                >
                                  <Ban className="size-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}