import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { Bell, Phone, Mail, MessageSquare, CircleCheck, Calendar, Clock, Stethoscope } from 'lucide-react';
import { AppContextType, FollowUp } from '../App';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';

type NotificationManagerProps = {
  context: AppContextType;
  onViewBabyProfile?: (babyId: string) => void;
};

export function NotificationManager({ context, onViewBabyProfile }: NotificationManagerProps) {
  const [selectedMethod, setSelectedMethod] = useState<'phone' | 'message' | 'both'>('both');

  // Get follow-ups that need notification (scheduled, within 2 days, not yet notified)
  const pendingNotifications = context.followUps.filter(f => {
    if ((f.status !== 'scheduled' && f.status !== 'rescheduled') || f.parentNotified) return false;
    const followUpDate = new Date(f.scheduledDate);
    followUpDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const twoDaysFromNow = new Date();
    twoDaysFromNow.setHours(0, 0, 0, 0);
    twoDaysFromNow.setDate(today.getDate() + 2);
    return followUpDate <= twoDaysFromNow && followUpDate >= today;
  });

  // Get already notified follow-ups
  const notifiedFollowUps = context.followUps.filter(f => f.parentNotified);

  const handleSendNotification = (followUp: FollowUp) => {
    const newborn = context.newborns.find(n => n.id === followUp.newbornId);
    
    if (!newborn) {
      toast.error('Newborn record not found');
      return;
    }

    context.updateFollowUp(followUp.id, {
      parentNotified: true,
      notificationDate: new Date().toISOString(),
    });

    const methodText = selectedMethod === 'phone' ? 'Phone call' : 
                       selectedMethod === 'message' ? 'Message' : 
                       'Phone call and message';

    toast.success('Notification sent successfully!', {
      description: `${methodText} to ${newborn.parentName} (${newborn.parentContact})`,
    });
  };

  const handleBulkNotify = () => {
    if (pendingNotifications.length === 0) {
      toast.error('No pending notifications');
      return;
    }

    pendingNotifications.forEach(followUp => {
      context.updateFollowUp(followUp.id, {
        parentNotified: true,
        notificationDate: new Date().toISOString(),
      });
    });

    toast.success(`Sent ${pendingNotifications.length} notification(s)`, {
      description: 'All parents have been notified',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Manager</CardTitle>
          <CardDescription>
            Send appointment reminders to parents/guardians 2 days before follow-ups
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Pending Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Pending Notifications</CardTitle>
              <CardDescription>
                {pendingNotifications.length} parent(s) need to be notified
              </CardDescription>
            </div>
            {pendingNotifications.length > 0 && (
              <Button onClick={handleBulkNotify}>
                <Bell className="size-4 mr-2" />
                Notify All
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {pendingNotifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="size-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">No pending notifications</p>
              <p className="text-sm text-gray-400">All parents have been notified</p>
            </div>
          ) : (
            pendingNotifications.map((followUp) => {
              const newborn = context.newborns.find(n => n.id === followUp.newbornId);
              if (!newborn) return null;

              const daysUntil = Math.ceil(
                (new Date(followUp.scheduledDate).getTime() - new Date().getTime()) / 
                (1000 * 60 * 60 * 24)
              );

              return (
                <Card key={followUp.id} className="border-orange-300 bg-orange-50">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h3 
                            className={`font-medium ${onViewBabyProfile ? 'text-blue-600 hover:text-blue-700 cursor-pointer hover:underline' : ''}`}
                            onClick={() => onViewBabyProfile && onViewBabyProfile(newborn.id)}
                          >
                            {followUp.newbornName}
                          </h3>
                          <p className="text-sm text-gray-600">Parent: {newborn.parentName}</p>
                          {followUp.assignedDoctorName && (
                            <div className="flex items-center gap-1.5">
                              <Stethoscope className="size-3.5 text-purple-600" />
                              <p className="text-sm text-purple-700">Dr. {followUp.assignedDoctorName}</p>
                            </div>
                          )}
                        </div>
                        <Badge variant="destructive">
                          {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                        </Badge>
                      </div>

                      {/* Follow-up Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-white rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="size-4 text-gray-500" />
                          <span>{new Date(followUp.scheduledDate).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric'
                          })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="size-4 text-gray-500" />
                          <span>{followUp.scheduledTime}</span>
                        </div>
                      </div>

                      {/* Contact Info */}
                      <div className="bg-white rounded-lg p-3 space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Phone className="size-4 text-gray-500" />
                          <span>{newborn.parentContact}</span>
                        </div>
                        {newborn.parentEmail && (
                          <div className="flex items-center gap-2">
                            <Mail className="size-4 text-gray-500" />
                            <span>{newborn.parentEmail}</span>
                          </div>
                        )}
                      </div>

                      {/* Send Notification Dialog */}
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="w-full">
                            <Bell className="size-4 mr-2" />
                            Send Notification
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Send Notification</DialogTitle>
                            <DialogDescription>
                              Choose how to notify {newborn.parentName} about the upcoming appointment
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2 text-sm">
                              <p><strong>Child:</strong> {followUp.newbornName}</p>
                              <p><strong>Appointment:</strong> {new Date(followUp.scheduledDate).toLocaleDateString()} at {followUp.scheduledTime}</p>
                              <p><strong>Contact:</strong> {newborn.parentContact}</p>
                            </div>

                            <div className="space-y-3">
                              <Label>Select notification method:</Label>
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                  <Checkbox
                                    id="phone"
                                    checked={selectedMethod === 'phone' || selectedMethod === 'both'}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        setSelectedMethod(selectedMethod === 'message' ? 'both' : 'phone');
                                      } else {
                                        setSelectedMethod(selectedMethod === 'both' ? 'message' : 'both');
                                      }
                                    }}
                                  />
                                  <Label htmlFor="phone" className="flex items-center gap-2 cursor-pointer">
                                    <Phone className="size-4" />
                                    Phone Call
                                  </Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Checkbox
                                    id="message"
                                    checked={selectedMethod === 'message' || selectedMethod === 'both'}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        setSelectedMethod(selectedMethod === 'phone' ? 'both' : 'message');
                                      } else {
                                        setSelectedMethod(selectedMethod === 'both' ? 'phone' : 'both');
                                      }
                                    }}
                                  />
                                  <Label htmlFor="message" className="flex items-center gap-2 cursor-pointer">
                                    <MessageSquare className="size-4" />
                                    SMS/Message
                                  </Label>
                                </div>
                              </div>
                            </div>

                            <Button onClick={() => handleSendNotification(followUp)} className="w-full">
                              <Bell className="size-4 mr-2" />
                              Confirm & Send
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </CardContent>
      </Card>
    </div>
  );
}