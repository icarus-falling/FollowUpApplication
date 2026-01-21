import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { UserCog, Shield, Stethoscope, Users, ArrowLeft } from 'lucide-react';
import { AppContextType } from '../App';

type StaffLoginProps = {
  context: AppContextType;
  onNavigate: (view: 'admin' | 'staff-login' | 'staff-dashboard' | 'doctor-dashboard') => void;
};

export function StaffLogin({ context, onNavigate }: StaffLoginProps) {
  const [selectedRole, setSelectedRole] = useState<'staff' | 'doctor' | null>(null);
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!credentials.username || !credentials.password) {
      toast.error('Please enter username and password');
      return;
    }

    // Debug: Log all users and their roles
    console.log('Total users in system:', context.users.length);
    console.log('Looking for role:', selectedRole);
    console.log('Entered username:', credentials.username);
    console.log('Available users:', context.users.map(u => ({ username: u.username, role: u.role })));

    const user = context.users.find(
      (u) => u.username === credentials.username && u.password === credentials.password && u.role === selectedRole
    );

    if (user) {
      context.setCurrentUser(user);
      toast.success(`Welcome back, ${user.name}!`);
      onNavigate(selectedRole === 'staff' ? 'staff-dashboard' : 'doctor-dashboard');
    } else {
      // Check if username exists but password is wrong
      const userExists = context.users.find(u => u.username === credentials.username);
      
      if (userExists) {
        if (userExists.role !== selectedRole) {
          toast.error('Invalid credentials', {
            description: `This account is registered as a ${userExists.role}, not ${selectedRole}`,
          });
        } else {
          toast.error('Invalid credentials', {
            description: 'Incorrect password',
          });
        }
      } else {
        toast.error('Invalid credentials', {
          description: 'Username not found. Please check your username or contact admin.',
        });
      }
    }
  };

  const handleBackToRoleSelection = () => {
    setSelectedRole(null);
    setCredentials({ username: '', password: '' });
  };

  // Role Selection View
  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100 flex items-center justify-center p-4">
        <div className="w-full max-w-lg space-y-6">
          {/* Logo/Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center size-16 bg-teal-600 text-white rounded-full mb-4">
              <UserCog className="size-8" />
            </div>
            <h1 className="text-gray-900 mb-2">Newborn Follow-Up System</h1>
            <p className="text-gray-600">Select your role to continue</p>
          </div>

          {/* Role Selection Card */}
          <Card>
            <CardHeader>
              <CardTitle>Choose Your Role</CardTitle>
              <CardDescription>Select the role you want to login as</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full h-auto py-6 justify-start"
                onClick={() => setSelectedRole('staff')}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center size-12 bg-blue-100 text-blue-600 rounded-lg">
                    <Users className="size-6" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Staff Login</div>
                    <div className="text-sm text-gray-500">For hospital staff members</div>
                  </div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="w-full h-auto py-6 justify-start"
                onClick={() => setSelectedRole('doctor')}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center size-12 bg-green-100 text-green-600 rounded-lg">
                    <Stethoscope className="size-6" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Doctor Login</div>
                    <div className="text-sm text-gray-500">For medical doctors</div>
                  </div>
                </div>
              </Button>
            </CardContent>
          </Card>

          {/* Admin Access */}
          <Card className="bg-gray-50 border-dashed">
            <CardContent className="pt-6">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => onNavigate('admin')}
              >
                <Shield className="size-4 mr-2" />
                Admin Panel (Internal Access)
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Login Form View
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo/Header */}
        <div className="text-center">
          <div className={`inline-flex items-center justify-center size-16 ${
            selectedRole === 'staff' ? 'bg-blue-600' : 'bg-green-600'
          } text-white rounded-full mb-4`}>
            {selectedRole === 'staff' ? <Users className="size-8" /> : <Stethoscope className="size-8" />}
          </div>
          <h1 className="text-gray-900 mb-2">
            {selectedRole === 'staff' ? 'Staff' : 'Doctor'} Login
          </h1>
          <p className="text-gray-600">Enter your credentials to access the system</p>
        </div>

        {/* Login Card */}
        <Card>
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>
              Login as {selectedRole === 'staff' ? 'a staff member' : 'a doctor'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="Enter username"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  autoComplete="username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  autoComplete="current-password"
                />
              </div>

              <Button type="submit" className="w-full">
                Sign In
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleBackToRoleSelection}
              >
                <ArrowLeft className="size-4 mr-2" />
                Back to Role Selection
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Helper Text */}
        <p className="text-center text-sm text-gray-500">
          Don't have credentials? Contact your administrator
        </p>
      </div>
    </div>
  );
}