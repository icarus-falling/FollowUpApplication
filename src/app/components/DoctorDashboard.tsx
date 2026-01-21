import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { LogOut, Calendar, FileText, Activity } from 'lucide-react';
import { AppContextType } from '../App';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { TodaysFollowUps } from './TodaysFollowUps';
import { ChildProfileView } from './ChildProfileView';

type DoctorDashboardProps = {
  context: AppContextType;
  onNavigate: (view: 'admin' | 'staff-login' | 'staff-dashboard' | 'doctor-dashboard') => void;
};

export function DoctorDashboard({ context, onNavigate }: DoctorDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedNewbornId, setSelectedNewbornId] = useState<string | null>(null);
  const [filterCompletedToday, setFilterCompletedToday] = useState(false);

  const handleLogout = () => {
    context.setCurrentUser(null);
    onNavigate('staff-login');
  };

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  // Get babies assigned to current doctor
  const assignedBabyIds = new Set(
    context.followUps
      .filter(f => f.assignedDoctorId === context.currentUser?.id)
      .map(f => f.newbornId)
  );

  const myNewborns = context.newborns.filter(n => assignedBabyIds.has(n.id));

  // Calculate stats - only for this doctor's assigned patients
  const todaysFollowUps = context.followUps.filter(
    f => {
      const hasVisit = context.clinicalVisits.some(v => v.followUpId === f.id);
      return f.scheduledDate === today && 
             f.status === 'scheduled' && 
             f.assignedDoctorId === context.currentUser?.id &&
             !hasVisit; // Exclude completed visits
    }
  ).length;

  // Count clinical visits completed today by this doctor
  const completedToday = context.clinicalVisits.filter(
    v => {
      const completedDate = new Date(v.completedAt).toISOString().split('T')[0];
      return completedDate === today && v.doctorId === context.currentUser?.id;
    }
  ).length;

  const totalScheduled = context.followUps.filter(
    f => f.status === 'scheduled' && 
         f.assignedDoctorId === context.currentUser?.id
  ).length;

  const totalNewborns = myNewborns.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-semibold text-gray-900">Doctor Dashboard</h1>
              <p className="text-sm text-gray-500">
                Welcome, Dr. {context.currentUser?.name}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="capitalize bg-green-50">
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
          // Reset filter when navigating away from child-profile
          if (tab !== 'child-profile') {
            setFilterCompletedToday(false);
          }
        }} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">
              <Activity className="size-4 mr-2" />
              <span className="hidden sm:inline">Overview</span>
              <span className="sm:hidden">Home</span>
            </TabsTrigger>
            <TabsTrigger value="todays-followups">
              <Calendar className="size-4 mr-2" />
              <span className="hidden sm:inline">My Appointments</span>
              <span className="sm:hidden">Appts</span>
              {todaysFollowUps > 0 && (
                <Badge variant="default" className="ml-2 size-5 flex items-center justify-center p-0 text-xs">
                  {todaysFollowUps}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="child-profile">
              <FileText className="size-4 mr-2" />
              <span className="hidden sm:inline">Child Profiles</span>
              <span className="sm:hidden">Profiles</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card 
                className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => setActiveTab('todays-followups')}
              >
                <CardHeader className="pb-3">
                  <CardDescription className="text-blue-100">Today's Appointments</CardDescription>
                  <CardTitle className="text-4xl">{todaysFollowUps}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-blue-100">
                    <Calendar className="size-4" />
                    Scheduled for today
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => {
                  setFilterCompletedToday(true);
                  setSelectedNewbornId(null);
                  setActiveTab('child-profile');
                }}
              >
                <CardHeader className="pb-3">
                  <CardDescription className="text-green-100">Completed Today</CardDescription>
                  <CardTitle className="text-4xl">{completedToday}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-green-100">
                    <Activity className="size-4" />
                    Visits completed
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => setActiveTab('todays-followups')}
              >
                <CardHeader className="pb-3">
                  <CardDescription className="text-orange-100">Total Scheduled</CardDescription>
                  <CardTitle className="text-4xl">{totalScheduled}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-orange-100">
                    <Calendar className="size-4" />
                    All appointments
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => setActiveTab('child-profile')}
              >
                <CardHeader className="pb-3">
                  <CardDescription className="text-purple-100">My Patients</CardDescription>
                  <CardTitle className="text-4xl">{totalNewborns}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-purple-100">
                    <FileText className="size-4" />
                    Assigned to me
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Access common workflows</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <Button
                  variant="outline"
                  className="justify-start h-auto py-4"
                  onClick={() => setActiveTab('todays-followups')}
                >
                  <Calendar className="size-5 mr-3 text-blue-600" />
                  <div className="text-left">
                    <div>View Today's Visits</div>
                    <div className="text-xs text-gray-500">See scheduled appointments</div>
                  </div>
                </Button>
                <Button
                  variant="outline"
                  className="justify-start h-auto py-4"
                  onClick={() => setActiveTab('child-profile')}
                >
                  <FileText className="size-5 mr-3 text-green-600" />
                  <div className="text-left">
                    <div>View Child Profiles</div>
                    <div className="text-xs text-gray-500">Access complete records</div>
                  </div>
                </Button>
              </CardContent>
            </Card>

            {/* Today's Schedule Preview */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Today's Schedule</CardTitle>
                    <CardDescription>
                      {todaysFollowUps === 0 ? 'No appointments today' : `${todaysFollowUps} appointment(s) scheduled`}
                    </CardDescription>
                  </div>
                  {todaysFollowUps > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab('todays-followups')}
                    >
                      View All
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {todaysFollowUps === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Calendar className="size-12 mx-auto mb-3 text-gray-300" />
                    <p>No follow-ups scheduled for today</p>
                    <p className="text-sm">Enjoy your day!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {context.followUps
                      .filter(f => {
                        const hasVisit = context.clinicalVisits.some(v => v.followUpId === f.id);
                        return f.scheduledDate === today && 
                               f.status === 'scheduled' && 
                               f.assignedDoctorId === context.currentUser?.id &&
                               !hasVisit; // Exclude completed visits
                      })
                      .slice(0, 3)
                      .map((followUp) => {
                        const newborn = context.newborns.find(n => n.id === followUp.newbornId);
                        return (
                          <div key={followUp.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border border-green-200">
                            <div className="flex-1">
                              <p className="font-medium">{followUp.newbornName}</p>
                              <p className="text-sm text-gray-500">Parent: {newborn?.parentName}</p>
                              <p className="text-sm text-gray-500">Time: {followUp.scheduledTime}</p>
                            </div>
                            <Badge variant="outline" className="bg-white">
                              {followUp.type === 'first' ? 'First Visit' : 'Follow-Up'}
                            </Badge>
                          </div>
                        );
                      })}
                    {todaysFollowUps > 3 && (
                      <p className="text-center text-sm text-gray-500 pt-2">
                        +{todaysFollowUps - 3} more appointment(s)
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="todays-followups">
            <TodaysFollowUps
              context={context}
              onSelectChild={(newbornId) => {
                setSelectedNewbornId(newbornId);
                setActiveTab('child-profile');
              }}
            />
          </TabsContent>

          <TabsContent value="child-profile">
            <ChildProfileView
              context={context}
              selectedNewbornId={selectedNewbornId}
              onSelectNewborn={setSelectedNewbornId}
              filterCompletedToday={filterCompletedToday}
              onClearFilter={() => {
                setFilterCompletedToday(false);
                setSelectedNewbornId(null);
              }}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}