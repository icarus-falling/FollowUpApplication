import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { LogOut, Baby, Bell, Users, ChartPie, Database, CalendarDays, Calendar } from 'lucide-react';
import { AppContextType } from '../App';
import { RegisterNewborn } from './RegisterNewborn';
import { NotificationManager } from './NotificationManager';
import { Analytics } from './Analytics';
import { RegisteredBabies } from './RegisteredBabies';
import { FollowUpCalendar } from './FollowUpCalendar';
import { BabyDetails } from './BabyDetails';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

type StaffDashboardProps = {
  context: AppContextType;
  onNavigate: (view: 'admin' | 'staff-login' | 'staff-dashboard' | 'doctor-dashboard') => void;
};

export function StaffDashboard({ context, onNavigate }: StaffDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedBabyId, setSelectedBabyId] = useState<string | null>(null);
  const [previousTab, setPreviousTab] = useState<string>('followupcalendar');
  const [followUpFilter, setFollowUpFilter] = useState<'all' | 'scheduled' | 'upcoming' | 'pending-notifications'>('all');

  const handleLogout = () => {
    context.setCurrentUser(null);
    onNavigate('staff-login');
  };

  const handleViewBabyProfile = (babyId: string) => {
    setPreviousTab(activeTab); // Remember where we came from
    setSelectedBabyId(babyId);
    setActiveTab('babyProfile');
  };

  const handleBackFromBabyProfile = () => {
    setSelectedBabyId(null);
    setActiveTab(previousTab); // Return to the previous tab
  };

  // Calculate stats
  const totalNewborns = context.newborns.length;
  const scheduledFollowUps = context.followUps.filter(f => 
    f.status === 'scheduled' || f.status === 'rescheduled'
  ).length;
  const upcomingFollowUps = context.followUps.filter(f => {
    if (f.status !== 'scheduled' && f.status !== 'rescheduled') return false;
    const followUpDate = new Date(f.scheduledDate);
    followUpDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const twoDaysFromNow = new Date();
    twoDaysFromNow.setHours(0, 0, 0, 0);
    twoDaysFromNow.setDate(today.getDate() + 2);
    return followUpDate <= twoDaysFromNow && followUpDate >= today;
  }).length;
  const pendingNotifications = context.followUps.filter(f => {
    if ((f.status !== 'scheduled' && f.status !== 'rescheduled') || f.parentNotified) return false;
    const followUpDate = new Date(f.scheduledDate);
    followUpDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const twoDaysFromNow = new Date();
    twoDaysFromNow.setHours(0, 0, 0, 0);
    twoDaysFromNow.setDate(today.getDate() + 2);
    return followUpDate <= twoDaysFromNow;
  }).length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-semibold text-gray-900">Staff Dashboard</h1>
              <p className="text-sm text-gray-500">
                Welcome back, {context.currentUser?.name}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="capitalize">
                {context.currentUser?.role}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
              >
                <LogOut className="size-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <Tabs value={activeTab} onValueChange={(tab) => {
          setActiveTab(tab);
          // Reset filter when navigating away from follow-up calendar
          if (tab !== 'followupcalendar') {
            setFollowUpFilter('all');
          }
        }} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
            <TabsTrigger value="overview">
              <Users className="size-4 mr-2" />
              <span className="hidden sm:inline">Overview</span>
              <span className="sm:hidden">Home</span>
            </TabsTrigger>
            <TabsTrigger value="register">
              <Baby className="size-4 mr-2" />
              <span className="hidden sm:inline">Register</span>
              <span className="sm:hidden">Add</span>
            </TabsTrigger>
            <TabsTrigger value="registered">
              <Database className="size-4 mr-2" />
              <span className="hidden sm:inline">All Babies</span>
              <span className="sm:hidden">List</span>
            </TabsTrigger>
            <TabsTrigger value="followupcalendar">
              <CalendarDays className="size-4 mr-2" />
              <span className="hidden sm:inline">Follow-Ups</span>
              <span className="sm:hidden">F-Up</span>
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="size-4 mr-2" />
              <span className="hidden sm:inline">Alerts</span>
              <span className="sm:hidden">Notif</span>
              {pendingNotifications > 0 && (
                <Badge variant="destructive" className="ml-2 size-5 flex items-center justify-center p-0 text-xs">
                  {pendingNotifications}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <ChartPie className="size-4 mr-2" />
              <span className="hidden sm:inline">Analytics</span>
              <span className="sm:hidden">Data</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setActiveTab('registered')}
              >
                <CardHeader className="pb-3">
                  <CardDescription>Total Newborns</CardDescription>
                  <CardTitle className="text-3xl">{totalNewborns}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Baby className="size-4" />
                    Registered
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => {
                  setFollowUpFilter('scheduled');
                  setActiveTab('followupcalendar');
                }}
              >
                <CardHeader className="pb-3">
                  <CardDescription>Scheduled Follow-Ups</CardDescription>
                  <CardTitle className="text-3xl">{scheduledFollowUps}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="size-4" />
                    Active appointments
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => {
                  setFollowUpFilter('upcoming');
                  setActiveTab('followupcalendar');
                }}
              >
                <CardHeader className="pb-3">
                  <CardDescription>Upcoming (2 Days)</CardDescription>
                  <CardTitle className="text-3xl">{upcomingFollowUps}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-orange-600">
                    <Calendar className="size-4" />
                    Requires attention
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => {
                  setFollowUpFilter('pending-notifications');
                  setActiveTab('followupcalendar');
                }}
              >
                <CardHeader className="pb-3">
                  <CardDescription>Pending Notifications</CardDescription>
                  <CardTitle className="text-3xl">{pendingNotifications}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-red-600">
                    <Bell className="size-4" />
                    Action required
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and workflows</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="justify-start h-auto py-4"
                  onClick={() => setActiveTab('register')}
                >
                  <Baby className="size-5 mr-3" />
                  <div className="text-left">
                    <div>Register Newborn</div>
                    <div className="text-xs text-gray-500">Add new child to system</div>
                  </div>
                </Button>
                <Button
                  variant="outline"
                  className="justify-start h-auto py-4"
                  onClick={() => setActiveTab('notifications')}
                >
                  <Bell className="size-5 mr-3" />
                  <div className="text-left">
                    <div>Send Notifications</div>
                    <div className="text-xs text-gray-500">Notify parents/guardians</div>
                  </div>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register">
            <RegisterNewborn context={context} />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationManager context={context} onViewBabyProfile={handleViewBabyProfile} />
          </TabsContent>

          <TabsContent value="analytics">
            <Analytics context={context} />
          </TabsContent>

          <TabsContent value="registered">
            <RegisteredBabies context={context} />
          </TabsContent>

          <TabsContent value="followupcalendar">
            <FollowUpCalendar 
              context={context} 
              onViewBabyProfile={handleViewBabyProfile} 
              initialFilter={followUpFilter}
              onClearFilter={() => setFollowUpFilter('all')}
            />
          </TabsContent>

          <TabsContent value="babyProfile">
            {selectedBabyId && (() => {
              const baby = context.newborns.find(b => b.id === selectedBabyId);
              return baby ? (
                <BabyDetails 
                  context={context} 
                  baby={baby} 
                  onBack={handleBackFromBabyProfile} 
                  allowReschedule={true}
                />
              ) : null;
            })()}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}