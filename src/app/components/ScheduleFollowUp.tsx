import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import { Calendar, Clock, Plus } from 'lucide-react';
import { AppContextType, FollowUp, AuditLog, Notification } from '../App';

type ScheduleFollowUpProps = {
  context: AppContextType;
};

export function ScheduleFollowUp({ context }: ScheduleFollowUpProps) {
  const [formData, setFormData] = useState({
    newbornId: '',
    scheduledDate: '',
    scheduledTime: '10:00',
    type: 'subsequent' as 'first' | 'subsequent',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.newbornId || !formData.scheduledDate || !formData.scheduledTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    const selectedNewborn = context.newborns.find(n => n.id === formData.newbornId);
    if (!selectedNewborn) return;

    // Create follow-up
    const followUp: FollowUp = {
      id: Date.now().toString(),
      newbornId: formData.newbornId,
      newbornName: selectedNewborn.childName,
      scheduledDate: formData.scheduledDate,
      scheduledTime: formData.scheduledTime,
      type: formData.type,
      status: 'scheduled',
      scheduledBy: context.currentUser!.name,
      notes: formData.notes,
      doctorScheduled: true,
    };

    context.addFollowUp(followUp);

    // Create notification (trigger 2 days before)
    const triggerDate = new Date(formData.scheduledDate);
    triggerDate.setDate(triggerDate.getDate() - 2);

    const notification: Notification = {
      id: Date.now().toString() + '-notif',
      followUpId: followUp.id,
      newbornName: selectedNewborn.childName,
      parentContact: selectedNewborn.parentContact,
      scheduledDate: formData.scheduledDate,
      notificationMethod: 'both',
      status: 'pending',
      triggerDate: triggerDate.toISOString().split('T')[0],
    };

    context.addNotification(notification);

    // Add audit log
    const auditLog: AuditLog = {
      id: Date.now().toString() + '-audit',
      userId: context.currentUser!.id,
      userRole: context.currentUser!.role,
      userName: context.currentUser!.name,
      actionType: 'Follow-Up Scheduled',
      actionDetails: `Scheduled ${formData.type} visit for ${selectedNewborn.childName} on ${formData.scheduledDate}`,
      relatedEntityId: followUp.id,
      relatedEntityType: 'follow-up',
      timestamp: new Date().toISOString(),
    };
    context.addAuditLog(auditLog);

    toast.success('Follow-up scheduled successfully', {
      description: `Appointment created for ${selectedNewborn.childName}`,
    });

    // Reset form
    setFormData({
      newbornId: '',
      scheduledDate: '',
      scheduledTime: '10:00',
      type: 'subsequent',
      notes: '',
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="size-5 text-green-600" />
            Schedule New Follow-Up
          </CardTitle>
          <CardDescription>Create a new appointment for a child</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Select Child */}
            <div className="space-y-2">
              <Label htmlFor="newborn">Select Child *</Label>
              <Select
                value={formData.newbornId}
                onValueChange={(value) => setFormData({ ...formData, newbornId: value })}
              >
                <SelectTrigger id="newborn">
                  <SelectValue placeholder="Choose a child" />
                </SelectTrigger>
                <SelectContent>
                  {context.newborns.length === 0 ? (
                    <div className="p-4 text-center text-sm text-gray-500">
                      No newborns registered yet
                    </div>
                  ) : (
                    context.newborns.map((newborn) => (
                      <SelectItem key={newborn.id} value={newborn.id}>
                        {newborn.childName} - DOB: {new Date(newborn.dateOfBirth).toLocaleDateString()}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            {/* Visit Type */}
            <div className="space-y-2">
              <Label htmlFor="type">Visit Type *</Label>
              <Select
                value={formData.type}
                onValueChange={(value: 'first' | 'subsequent') => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="first">First Visit</SelectItem>
                  <SelectItem value="subsequent">Follow-Up Visit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">
                  <Calendar className="size-4 inline mr-1" />
                  Date *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">
                  <Clock className="size-4 inline mr-1" />
                  Time *
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any special instructions or notes for this appointment"
                rows={4}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>

            {/* Submit Button */}
            <Button type="submit" size="lg" className="w-full">
              <Plus className="size-4 mr-2" />
              Schedule Follow-Up
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-sm">Automated Workflow</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-gray-700 space-y-2">
          <p>✓ Follow-up will be flagged as "Doctor Scheduled"</p>
          <p>✓ Staff will receive automatic notification</p>
          <p>✓ Parents will be reminded 2 days before the appointment</p>
          <p>✓ All actions are logged in the audit trail</p>
        </CardContent>
      </Card>

      {/* Recent Scheduled */}
      <Card>
        <CardHeader>
          <CardTitle>Recently Scheduled</CardTitle>
          <CardDescription>Your latest appointments</CardDescription>
        </CardHeader>
        <CardContent>
          {context.followUps.filter(f => f.doctorScheduled && f.status === 'scheduled').length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Calendar className="size-12 mx-auto mb-3 text-gray-300" />
              <p>No appointments scheduled yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {context.followUps
                .filter(f => f.doctorScheduled && f.status === 'scheduled')
                .slice(-5)
                .reverse()
                .map((followUp) => (
                  <div key={followUp.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{followUp.newbornName}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(followUp.scheduledDate).toLocaleDateString()} at {followUp.scheduledTime}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">{followUp.type === 'first' ? 'First Visit' : 'Follow-Up'}</p>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
