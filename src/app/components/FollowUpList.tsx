import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, Clock, CircleCheck, CircleX, CircleAlert, RefreshCw } from 'lucide-react';
import { AppContextType, FollowUp } from '../App';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useState } from 'react';
import { toast } from 'sonner';

type FollowUpListProps = {
  context: AppContextType;
};

export function FollowUpList({ context }: FollowUpListProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Clock className="size-4" />;
      case 'completed':
        return <CircleCheck className="size-4" />;
      case 'missed':
        return <CircleX className="size-4" />;
      case 'rescheduled':
        return <RefreshCw className="size-4" />;
      default:
        return <CircleAlert className="size-4" />;
    }
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'scheduled':
        return 'default';
      case 'completed':
        return 'secondary';
      case 'missed':
        return 'destructive';
      case 'rescheduled':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const upcomingFollowUps = context.followUps.filter(f => {
    if (f.status !== 'scheduled' && f.status !== 'rescheduled') return false;
    const followUpDate = new Date(f.scheduledDate);
    return followUpDate >= new Date();
  }).sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime());

  const pastFollowUps = context.followUps.filter(f => {
    const followUpDate = new Date(f.scheduledDate);
    return followUpDate < new Date() || f.status === 'completed' || f.status === 'missed';
  }).sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime());

  const [rescheduleDialogOpen, setRescheduleDialogOpen] = useState(false);
  const [selectedFollowUp, setSelectedFollowUp] = useState<FollowUp | null>(null);
  const [rescheduleReason, setRescheduleReason] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');

  const handleReschedule = (followUp: FollowUp) => {
    setSelectedFollowUp(followUp);
    setNewDate(followUp.scheduledDate);
    setNewTime(followUp.scheduledTime);
    setRescheduleDialogOpen(true);
  };

  const handleRescheduleConfirm = () => {
    if (selectedFollowUp && newDate && newTime) {
      context.updateFollowUp(selectedFollowUp.id, {
        scheduledDate: newDate,
        scheduledTime: newTime,
        status: 'rescheduled' as const,
        rescheduleReason: rescheduleReason,
        parentNotified: false, // Reset notification status when rescheduled
      });
      setRescheduleDialogOpen(false);
      setRescheduleReason('');
      setNewDate('');
      setNewTime('');
      setSelectedFollowUp(null);
      toast.success('Follow-up rescheduled successfully!');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Follow-Up Schedule (View Only)</CardTitle>
          <CardDescription>
            View all follow-ups scheduled by doctors. Use the Notifications tab to remind parents about upcoming appointments.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
            <p className="font-medium text-blue-900 mb-1">Note for Staff:</p>
            <ul className="text-blue-800 space-y-1 list-disc list-inside">
              <li>You can schedule the <strong>first follow-up</strong> when registering a newborn</li>
              <li><strong>Subsequent follow-ups</strong> are scheduled by doctors during clinical visits</li>
              <li>Use the <strong>Notifications</strong> tab to send reminders to parents</li>
              <li>Contact doctors if a follow-up needs to be rescheduled</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="upcoming">
            Upcoming ({upcomingFollowUps.length})
          </TabsTrigger>
          <TabsTrigger value="past">
            Past ({pastFollowUps.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingFollowUps.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Calendar className="size-12 text-gray-300 mb-3" />
                <p className="text-gray-500">No upcoming follow-ups scheduled</p>
              </CardContent>
            </Card>
          ) : (
            upcomingFollowUps.map((followUp) => {
              const newborn = context.newborns.find(n => n.id === followUp.newbornId);
              const isUpcoming = (() => {
                const followUpDate = new Date(followUp.scheduledDate);
                const today = new Date();
                const twoDaysFromNow = new Date();
                twoDaysFromNow.setDate(today.getDate() + 2);
                return followUpDate <= twoDaysFromNow && followUpDate >= today;
              })();

              // Check if scheduled by doctor
              const scheduledByDoctor = followUp.doctorScheduled || followUp.type === 'subsequent';

              return (
                <Card key={followUp.id} className={isUpcoming ? 'border-orange-300 bg-orange-50' : ''}>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{followUp.newbornName}</CardTitle>
                        <CardDescription>
                          Parent: {newborn?.parentName} | Contact: {newborn?.parentContact}
                        </CardDescription>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge variant={getStatusVariant(followUp.status)} className="w-fit">
                          {getStatusIcon(followUp.status)}
                          <span className="ml-1 capitalize">{followUp.status}</span>
                        </Badge>
                        {scheduledByDoctor && (
                          <Badge variant="outline" className="w-fit text-xs">
                            Scheduled by Doctor
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="size-4 text-gray-500" />
                        <span>{new Date(followUp.scheduledDate).toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="size-4 text-gray-500" />
                        <span>{followUp.scheduledTime}</span>
                      </div>
                    </div>

                    {isUpcoming && (
                      <div className="bg-orange-100 border border-orange-200 rounded-lg p-3 text-sm text-orange-900">
                        <CircleAlert className="size-4 inline mr-2" />
                        Follow-up is within 2 days - Send notification to parent via the Notifications tab!
                      </div>
                    )}

                    {followUp.notes && (
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-sm font-medium text-gray-700 mb-1">Notes:</p>
                        <p className="text-sm text-gray-600">{followUp.notes}</p>
                      </div>
                    )}

                    {followUp.rescheduleReason && (
                      <div className="bg-blue-50 border border-blue-200 p-3 rounded">
                        <p className="text-sm font-medium text-blue-900 mb-1">Reschedule Reason:</p>
                        <p className="text-sm text-blue-800">{followUp.rescheduleReason}</p>
                      </div>
                    )}

                    <div className="text-xs text-gray-500">
                      Scheduled by: {followUp.scheduledBy}
                    </div>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full sm:w-auto"
                      onClick={() => handleReschedule(followUp)}
                    >
                      <RefreshCw className="size-4 mr-2" />
                      Reschedule
                    </Button>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastFollowUps.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Calendar className="size-12 text-gray-300 mb-3" />
                <p className="text-gray-500">No past follow-ups</p>
              </CardContent>
            </Card>
          ) : (
            pastFollowUps.map((followUp) => {
              const newborn = context.newborns.find(n => n.id === followUp.newbornId);
              const scheduledByDoctor = followUp.doctorScheduled || followUp.type === 'subsequent';

              return (
                <Card key={followUp.id}>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{followUp.newbornName}</CardTitle>
                        <CardDescription>
                          Parent: {newborn?.parentName}
                        </CardDescription>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge variant={getStatusVariant(followUp.status)}>
                          {getStatusIcon(followUp.status)}
                          <span className="ml-1 capitalize">{followUp.status}</span>
                        </Badge>
                        {scheduledByDoctor && (
                          <Badge variant="outline" className="w-fit text-xs">
                            Scheduled by Doctor
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="size-4 text-gray-500" />
                        <span>{new Date(followUp.scheduledDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="size-4 text-gray-500" />
                        <span>{followUp.scheduledTime}</span>
                      </div>
                    </div>

                    {followUp.notes && (
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-sm font-medium text-gray-700 mb-1">Notes:</p>
                        <p className="text-sm text-gray-600">{followUp.notes}</p>
                      </div>
                    )}

                    {followUp.status === 'missed' && (
                      <div className="bg-red-50 border border-red-200 p-3 rounded text-sm text-red-900">
                        <CircleX className="size-4 inline mr-2" />
                        This appointment was missed. A doctor needs to schedule a new follow-up.
                      </div>
                    )}

                    <div className="text-xs text-gray-500">
                      Scheduled by: {followUp.scheduledBy}
                    </div>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full sm:w-auto"
                      onClick={() => handleReschedule(followUp)}
                    >
                      <RefreshCw className="size-4 mr-2" />
                      Reschedule
                    </Button>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>
      </Tabs>

      <Dialog open={rescheduleDialogOpen} onOpenChange={setRescheduleDialogOpen}>
        <DialogTrigger />
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Reschedule Follow-Up</DialogTitle>
            <DialogDescription>
              Update the appointment date and time.
            </DialogDescription>
          </DialogHeader>
          
          {selectedFollowUp && (
            <div className="space-y-4">
              {/* Current Appointment Details */}
              <div className="bg-slate-50 border rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="capitalize">
                    {selectedFollowUp.status}
                  </Badge>
                  <Badge variant="secondary" className="capitalize">
                    {selectedFollowUp.type === 'first' ? 'First Visit' : 'Follow-up Visit'}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="size-4 text-gray-500" />
                    <span>{new Date(selectedFollowUp.scheduledDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="size-4 text-gray-500" />
                    <span>{selectedFollowUp.scheduledTime}</span>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  Scheduled by: {selectedFollowUp.scheduledBy}
                </div>
                {selectedFollowUp.notes && (
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">Notes: </span>
                    <span className="text-gray-600">{selectedFollowUp.notes}</span>
                  </div>
                )}
              </div>

              {/* Reschedule Form */}
              <div className="space-y-4">
                <h3 className="font-semibold">Reschedule Appointment</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="newDate">New Date *</Label>
                    <Input
                      id="newDate"
                      type="date"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newTime">New Time *</Label>
                    <Input
                      id="newTime"
                      type="time"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rescheduleReason">Reason for Rescheduling *</Label>
                  <Textarea
                    id="rescheduleReason"
                    value={rescheduleReason}
                    onChange={(e) => setRescheduleReason(e.target.value)}
                    placeholder="Enter reason..."
                    className="h-20"
                    required
                  />
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter className="gap-2">
            <Button 
              variant="outline" 
              onClick={() => {
                setRescheduleDialogOpen(false);
                setRescheduleReason('');
                setNewDate('');
                setNewTime('');
                setSelectedFollowUp(null);
              }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleRescheduleConfirm}
              disabled={!newDate || !newTime || !rescheduleReason.trim()}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}