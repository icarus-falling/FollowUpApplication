import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, Baby, Calendar, User, Phone, MapPin, 
  FileText, Clock, Edit, X, ChevronDown, ChevronUp, Stethoscope, UserPlus, Trash2 
} from 'lucide-react';
import { toast } from 'sonner';
import { AppContextType, Newborn, AuditLog } from '../App';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

type BabyDetailsProps = {
  context: AppContextType;
  baby: Newborn;
  onBack: () => void;
  allowReschedule?: boolean; // New optional prop, defaults to true for staff
};

export function BabyDetails({ context, baby, onBack, allowReschedule = true }: BabyDetailsProps) {
  const [showRescheduleForm, setShowRescheduleForm] = useState<string | null>(null);
  const [rescheduleData, setRescheduleData] = useState({
    date: '',
    time: '',
    reason: '',
  });
  const [showFollowUpHistory, setShowFollowUpHistory] = useState(false);
  const [showClinicalVisits, setShowClinicalVisits] = useState(false);
  const [selectedDoctorToAdd, setSelectedDoctorToAdd] = useState<string>('');
  const [isEditingPrimaryDoctor, setIsEditingPrimaryDoctor] = useState(false);
  const [selectedPrimaryDoctor, setSelectedPrimaryDoctor] = useState<string>('');

  const followUps = context.followUps.filter(f => f.newbornId === baby.id);
  const clinicalVisits = context.clinicalVisits.filter(v => v.newbornId === baby.id);
  const ageInDays = Math.floor(
    (new Date().getTime() - new Date(baby.dateOfBirth).getTime()) / (1000 * 60 * 60 * 24)
  );

  // Get the assigned doctor from the most recent or upcoming follow-up
  const upcomingFollowUp = followUps
    .filter(f => f.status === 'scheduled' || f.status === 'rescheduled')
    .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())[0];
  
  const lastFollowUp = followUps
    .sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime())[0];
  
  const assignedDoctor = upcomingFollowUp?.assignedDoctorName || lastFollowUp?.assignedDoctorName;

  const handleReschedule = (e: React.FormEvent, followUpId: string) => {
    e.preventDefault();

    if (!rescheduleData.date || !rescheduleData.time || !rescheduleData.reason) {
      toast.error('Please fill in all required fields');
      return;
    }

    context.updateFollowUp(followUpId, {
      scheduledDate: rescheduleData.date,
      scheduledTime: rescheduleData.time,
      status: 'rescheduled',
      rescheduleReason: rescheduleData.reason,
      parentNotified: false,
    });

    // Add audit log
    const auditLog: AuditLog = {
      id: Date.now().toString() + '-audit',
      userId: context.currentUser!.id,
      userRole: context.currentUser!.role,
      userName: context.currentUser!.name,
      actionType: 'Follow-Up Rescheduled',
      actionDetails: `Rescheduled visit for ${baby.childName} to ${rescheduleData.date}. Reason: ${rescheduleData.reason}`,
      relatedEntityId: followUpId,
      relatedEntityType: 'follow-up',
      timestamp: new Date().toISOString(),
    };
    context.addAuditLog(auditLog);

    toast.success('Follow-up rescheduled successfully');
    setShowRescheduleForm(null);
    setRescheduleData({ date: '', time: '', reason: '' });
  };

  const handlePrimaryDoctorChange = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedPrimaryDoctor) {
      toast.error('Please select a doctor');
      return;
    }

    const doctor = context.users.find(u => u.id === selectedPrimaryDoctor);
    if (!doctor) return;

    // Preserve other assigned doctors, only change the primary (first position)
    const currentDoctorIds = baby.assignedDoctorIds || [];
    const otherDoctors = currentDoctorIds.slice(1); // Get all doctors except the primary
    
    // Create new array with selected primary doctor first, followed by others (excluding if they're already in the list)
    const updatedDoctorIds = [
      selectedPrimaryDoctor,
      ...otherDoctors.filter(id => id !== selectedPrimaryDoctor) // Avoid duplicates
    ];

    context.updateNewborn(baby.id, {
      assignedDoctorIds: updatedDoctorIds
    });

    // Add audit log
    const auditLog: AuditLog = {
      id: Date.now().toString() + '-audit',
      userId: context.currentUser!.id,
      userRole: context.currentUser!.role,
      userName: context.currentUser!.name,
      actionType: 'Primary Doctor Changed',
      actionDetails: `Changed primary doctor to ${doctor.name} for ${baby.childName}`,
      relatedEntityId: baby.id,
      relatedEntityType: 'newborn',
      timestamp: new Date().toISOString(),
    };
    context.addAuditLog(auditLog);

    toast.success(`${doctor.name} set as primary doctor`);
    setIsEditingPrimaryDoctor(false);
    setSelectedPrimaryDoctor('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={onBack}>
              <ArrowLeft className="size-4 mr-2" />
              Back
            </Button>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Baby className="size-6 text-blue-600" />
                {baby.childName}
              </CardTitle>
              <CardDescription>Complete baby profile and follow-up management</CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Baby Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Child Details */}
        <Card>
          <CardHeader>
            <CardTitle>Child Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-medium">{baby.childName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Gender</p>
                <p className="font-medium capitalize">{baby.gender}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Date of Birth</p>
                <p className="font-medium">{new Date(baby.dateOfBirth).toLocaleDateString()}</p>
                <p className="text-xs text-gray-500">{ageInDays} days old</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Birth Weight</p>
                <p className="font-medium">{baby.birthWeight} kg</p>
              </div>
            </div>

            {baby.medicalNotes && (
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <p className="text-sm font-medium text-orange-900 mb-1">Medical Notes</p>
                <p className="text-sm text-orange-800">{baby.medicalNotes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Parent Details */}
        <Card>
          <CardHeader>
            <CardTitle>Parent/Guardian Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="font-medium">{baby.parentName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Primary Contact</p>
              <p className="font-medium">{baby.parentContact}</p>
            </div>
            {baby.parentContactOptional && (
              <div>
                <p className="text-sm text-gray-500">Alternative Contact</p>
                <p className="font-medium">{baby.parentContactOptional}</p>
              </div>
            )}
            {baby.parentEmail && (
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{baby.parentEmail}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="font-medium">{baby.address}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assigned Doctor - Consolidated Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope className="size-5 text-purple-600" />
            Assigned Doctor
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Primary Care Doctor */}
          <div>
            {baby.assignedDoctorIds && baby.assignedDoctorIds.length > 0 ? (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-purple-100 rounded-full">
                      <Stethoscope className="size-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-purple-700">Primary Care Doctor</p>
                      <p className="text-lg font-semibold text-purple-900">
                        {context.users.find(u => u.id === baby.assignedDoctorIds![0])?.name || 'Unknown Doctor'}
                      </p>
                    </div>
                  </div>
                  {context.currentUser?.role === 'staff' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setIsEditingPrimaryDoctor(true);
                        setSelectedPrimaryDoctor(baby.assignedDoctorIds![0]);
                      }}
                      className="text-purple-600 hover:text-purple-700 hover:bg-purple-100"
                    >
                      <Edit className="size-4 mr-1" />
                      Change
                    </Button>
                  )}
                </div>

                {/* Edit Primary Doctor Form */}
                {isEditingPrimaryDoctor && context.currentUser?.role === 'staff' && (
                  <form onSubmit={handlePrimaryDoctorChange} className="mt-4 pt-4 border-t border-purple-200">
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-purple-900">Change Primary Doctor:</p>
                      <div className="flex gap-2">
                        <Select
                          value={selectedPrimaryDoctor}
                          onValueChange={setSelectedPrimaryDoctor}
                        >
                          <SelectTrigger className="flex-1 bg-white">
                            <SelectValue placeholder="Select new primary doctor..." />
                          </SelectTrigger>
                          <SelectContent>
                            {context.users
                              .filter(u => u.role === 'doctor' && u.status === 'active')
                              .map((doctor) => (
                                <SelectItem key={doctor.id} value={doctor.id}>
                                  {doctor.name} - {doctor.contact}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                        <Button type="submit" size="sm" disabled={!selectedPrimaryDoctor}>
                          Save
                        </Button>
                        <Button 
                          type="button" 
                          size="sm" 
                          variant="outline"
                          onClick={() => {
                            setIsEditingPrimaryDoctor(false);
                            setSelectedPrimaryDoctor('');
                          }}
                        >
                          <X className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            ) : assignedDoctor ? (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-purple-100 rounded-full">
                    <Stethoscope className="size-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-purple-700">Primary Care Doctor</p>
                    <p className="text-lg font-semibold text-purple-900">{assignedDoctor}</p>
                  </div>
                </div>
                <p className="text-xs text-purple-600 mt-2">
                  From scheduled follow-up
                </p>
              </div>
            ) : (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                <Stethoscope className="size-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">No doctor assigned yet</p>
                <p className="text-xs text-gray-500 mt-1">A doctor will be assigned when the first follow-up is scheduled</p>
              </div>
            )}
          </div>

          {/* Manage Assigned Doctors - Only for Staff */}
          {context.currentUser?.role === 'staff' && (
            <div className="border-t pt-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-teal-900 flex items-center gap-2 mb-1">
                    <UserPlus className="size-4 text-teal-600" />
                    Manage Assigned Doctors
                  </h3>
                  <p className="text-xs text-gray-600">
                    Add or remove doctors who can access this baby's data and provide consultations
                  </p>
                </div>

                {/* Add Doctor Form - Always Available */}
                <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                  <p className="text-sm font-medium text-teal-900 mb-3 flex items-center gap-2">
                    <UserPlus className="size-4" />
                    Add Doctor:
                  </p>
                  <div className="flex gap-2">
                    <Select
                      value={selectedDoctorToAdd}
                      onValueChange={setSelectedDoctorToAdd}
                    >
                      <SelectTrigger className="flex-1 bg-white">
                        <SelectValue placeholder="Select a doctor to add..." />
                      </SelectTrigger>
                      <SelectContent>
                        {context.users
                          .filter(u => 
                            u.role === 'doctor' && 
                            u.status === 'active' &&
                            !baby.assignedDoctorIds?.includes(u.id)
                          )
                          .map((doctor) => (
                            <SelectItem key={doctor.id} value={doctor.id}>
                              {doctor.name} - {doctor.contact}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                    <Button
                      onClick={() => {
                        if (!selectedDoctorToAdd) {
                          toast.error('Please select a doctor');
                          return;
                        }

                        const doctor = context.users.find(u => u.id === selectedDoctorToAdd);
                        if (!doctor) return;

                        const currentDoctorIds = baby.assignedDoctorIds || [];
                        context.updateNewborn(baby.id, {
                          assignedDoctorIds: [...currentDoctorIds, selectedDoctorToAdd]
                        });

                        // Add audit log
                        const auditLog: AuditLog = {
                          id: Date.now().toString() + '-audit',
                          userId: context.currentUser!.id,
                          userRole: context.currentUser!.role,
                          userName: context.currentUser!.name,
                          actionType: 'Doctor Assigned to Baby',
                          actionDetails: `Assigned ${doctor.name} to ${baby.childName}`,
                          relatedEntityId: baby.id,
                          relatedEntityType: 'newborn',
                          timestamp: new Date().toISOString(),
                        };
                        context.addAuditLog(auditLog);

                        toast.success(`${doctor.name} added to assigned doctors`);
                        setSelectedDoctorToAdd('');
                      }}
                      disabled={!selectedDoctorToAdd}
                      className="bg-teal-600 hover:bg-teal-700 text-white"
                    >
                      <UserPlus className="size-4 mr-2" />
                      Add
                    </Button>
                  </div>
                  <p className="text-xs text-teal-700 mt-2">
                    {baby.assignedDoctorIds && baby.assignedDoctorIds.length > 0 
                      ? "Add additional doctors at any time to expand the care team"
                      : "Add the first doctor to begin building the care team"}
                  </p>
                </div>

                {/* Currently Assigned Doctors (excluding primary) */}
                {baby.assignedDoctorIds && baby.assignedDoctorIds.length > 1 ? (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Additional Assigned Doctors:</p>
                    <div className="space-y-2">
                      {baby.assignedDoctorIds.slice(1).map((doctorId) => {
                        const doctor = context.users.find(u => u.id === doctorId && u.role === 'doctor');
                        if (!doctor) return null;
                        
                        return (
                          <div
                            key={doctorId}
                            className="flex items-center justify-between bg-teal-50 border border-teal-200 rounded-lg p-3"
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-teal-100 rounded-full">
                                <Stethoscope className="size-4 text-teal-600" />
                              </div>
                              <div>
                                <p className="font-medium text-teal-900">{doctor.name}</p>
                                <p className="text-xs text-teal-700">{doctor.contact}</p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                const updatedDoctorIds = baby.assignedDoctorIds!.filter(id => id !== doctorId);
                                context.updateNewborn(baby.id, {
                                  assignedDoctorIds: updatedDoctorIds
                                });

                                // Add audit log
                                const auditLog: AuditLog = {
                                  id: Date.now().toString() + '-audit',
                                  userId: context.currentUser!.id,
                                  userRole: context.currentUser!.role,
                                  userName: context.currentUser!.name,
                                  actionType: 'Doctor Removed from Baby',
                                  actionDetails: `Removed ${doctor.name} from assigned doctors for ${baby.childName}`,
                                  relatedEntityId: baby.id,
                                  relatedEntityType: 'newborn',
                                  timestamp: new Date().toISOString(),
                                };
                                context.addAuditLog(auditLog);

                                toast.success(`${doctor.name} removed from assigned doctors`);
                              }}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="size-4 mr-1" />
                              Remove
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                    <UserPlus className="size-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-600">No additional doctors assigned</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Add doctors for consultations and specialist care
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Follow-Up Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-3xl font-bold text-blue-600">{followUps.length}</p>
              <p className="text-sm text-gray-600">Total Follow-Ups</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg text-center">
              <p className="text-3xl font-bold text-green-600">
                {followUps.filter(f => f.status === 'completed').length}
              </p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg text-center">
              <p className="text-3xl font-bold text-orange-600">
                {followUps.filter(f => f.status === 'scheduled').length}
              </p>
              <p className="text-sm text-gray-600">Scheduled</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg text-center">
              <p className="text-3xl font-bold text-purple-600">{clinicalVisits.length}</p>
              <p className="text-sm text-gray-600">Clinical Visits</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Follow-Up History */}
      <Card>
        <CardHeader 
          className="cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => setShowFollowUpHistory(!showFollowUpHistory)}
        >
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                Follow-Up History
                <Badge variant="secondary" className="ml-2">
                  {followUps.length}
                </Badge>
              </CardTitle>
              <CardDescription>View and reschedule appointments</CardDescription>
            </div>
            {showFollowUpHistory ? (
              <ChevronUp className="size-5 text-gray-500" />
            ) : (
              <ChevronDown className="size-5 text-gray-500" />
            )}
          </div>
        </CardHeader>
        {showFollowUpHistory && (
          <CardContent>
            {followUps.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="size-12 mx-auto mb-3 text-gray-300" />
                <p>No follow-ups scheduled yet</p>
                <p className="text-sm mt-2">First follow-up can be scheduled during registration</p>
              </div>
            ) : (
              <div className="space-y-3">
                {followUps
                  .sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime())
                  .map((followUp) => {
                    const scheduledByDoctor = followUp.doctorScheduled || followUp.type === 'subsequent';
                    
                    return (
                      <Card key={followUp.id} className="border-2">
                        <CardContent className="p-4">
                          <div className="flex flex-col gap-4">
                            {/* Follow-up Info */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                              <div className="space-y-2 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <Badge variant={
                                    followUp.status === 'completed' ? 'default' :
                                    followUp.status === 'scheduled' ? 'secondary' :
                                    followUp.status === 'missed' ? 'destructive' : 'outline'
                                  }>
                                    {followUp.status}
                                  </Badge>
                                  <Badge variant="outline">
                                    {followUp.type === 'first' ? 'First Visit' : 'Follow-Up'}
                                  </Badge>
                                  {scheduledByDoctor && (
                                    <Badge variant="outline" className="text-xs bg-green-50">
                                      Scheduled by Doctor
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="size-4" />
                                    {new Date(followUp.scheduledDate).toLocaleDateString()}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="size-4" />
                                    {followUp.scheduledTime}
                                  </span>
                                </div>
                                <div className="text-xs text-gray-500">
                                  Scheduled by: {followUp.scheduledBy}
                                </div>
                                {followUp.notes && (
                                  <div className="bg-gray-50 p-2 rounded">
                                    <p className="text-xs text-gray-500 mb-0.5">Notes:</p>
                                    <p className="text-sm text-gray-600">{followUp.notes}</p>
                                  </div>
                                )}
                                {followUp.rescheduleReason && (
                                  <div className="bg-orange-50 border border-orange-200 p-2 rounded">
                                    <p className="text-xs text-orange-700 mb-0.5">Reschedule Reason:</p>
                                    <p className="text-sm text-orange-800">{followUp.rescheduleReason}</p>
                                  </div>
                                )}
                              </div>

                              {/* Reschedule Button - Only for scheduled/rescheduled follow-ups */}
                              {(followUp.status === 'scheduled' || followUp.status === 'rescheduled') && 
                               showRescheduleForm !== followUp.id && allowReschedule && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setShowRescheduleForm(followUp.id);
                                    setRescheduleData({ 
                                      date: followUp.scheduledDate, 
                                      time: followUp.scheduledTime, 
                                      reason: '' 
                                    });
                                  }}
                                >
                                  <Edit className="size-4 mr-2" />
                                  Reschedule
                                </Button>
                              )}
                            </div>

                            {/* Reschedule Form */}
                            {showRescheduleForm === followUp.id && (
                              <div className="border-t pt-4">
                                <form onSubmit={(e) => handleReschedule(e, followUp.id)} className="space-y-4">
                                  <div>
                                    <p className="text-sm font-medium mb-3">Reschedule Appointment</p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                      <div>
                                        <label className="text-xs text-gray-600 mb-1 block">New Date *</label>
                                        <Input
                                          type="date"
                                          value={rescheduleData.date}
                                          onChange={(e) => setRescheduleData({ ...rescheduleData, date: e.target.value })}
                                          min={new Date().toISOString().split('T')[0]}
                                          required
                                        />
                                      </div>
                                      <div>
                                        <label className="text-xs text-gray-600 mb-1 block">New Time *</label>
                                        <Input
                                          type="time"
                                          value={rescheduleData.time}
                                          onChange={(e) => setRescheduleData({ ...rescheduleData, time: e.target.value })}
                                          required
                                        />
                                      </div>
                                    </div>
                                    <div className="mt-3">
                                      <label className="text-xs text-gray-600 mb-1 block">Reason for Rescheduling *</label>
                                      <Input
                                        placeholder="Enter reason..."
                                        value={rescheduleData.reason}
                                        onChange={(e) => setRescheduleData({ ...rescheduleData, reason: e.target.value })}
                                        required
                                      />
                                    </div>
                                  </div>
                                  <div className="flex gap-2">
                                    <Button type="submit" size="sm">
                                      Save Changes
                                    </Button>
                                    <Button 
                                      type="button" 
                                      size="sm" 
                                      variant="outline"
                                      onClick={() => {
                                        setShowRescheduleForm(null);
                                        setRescheduleData({ date: '', time: '', reason: '' });
                                      }}
                                    >
                                      <X className="size-4 mr-2" />
                                      Cancel
                                    </Button>
                                  </div>
                                </form>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
              </div>
            )}
          </CardContent>
        )}
      </Card>

      {/* Clinical Visits Summary */}
      {clinicalVisits.length > 0 && (
        <Card>
          <CardHeader 
            className="cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => setShowClinicalVisits(!showClinicalVisits)}
          >
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  Clinical Visits Summary
                  <Badge variant="secondary" className="ml-2">
                    {clinicalVisits.length}
                  </Badge>
                </CardTitle>
                <CardDescription>Recent doctor examinations</CardDescription>
              </div>
              {showClinicalVisits ? (
                <ChevronUp className="size-5 text-gray-500" />
              ) : (
                <ChevronDown className="size-5 text-gray-500" />
              )}
            </div>
          </CardHeader>
          {showClinicalVisits && (
            <CardContent>
              <div className="space-y-3">
                {clinicalVisits
                  .sort((a, b) => new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime())
                  .slice(0, 5)
                  .map((visit) => (
                    <div key={visit.id} className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-green-900">Dr. {visit.doctorName}</p>
                        <Badge variant="outline" className="bg-white">
                          {new Date(visit.visitDate).toLocaleDateString()}
                        </Badge>
                      </div>
                      {visit.currentStatus && (
                        <p className="text-sm text-green-800 mb-1">
                          <strong>Status:</strong> {visit.currentStatus}
                        </p>
                      )}
                      {visit.currentWeight && (
                        <p className="text-sm text-green-800">
                          <strong>Weight:</strong> {visit.currentWeight} kg
                        </p>
                      )}
                      {visit.diagnosis && (
                        <p className="text-sm text-green-800">
                          <strong>Diagnosis:</strong> {visit.diagnosis}
                        </p>
                      )}
                    </div>
                  ))}
                {clinicalVisits.length > 5 && (
                  <p className="text-center text-sm text-gray-500">
                    +{clinicalVisits.length - 5} more visit(s)
                  </p>
                )}
              </div>
            </CardContent>
          )}
        </Card>
      )}

      {/* Registration Info */}
      <Card className="bg-gray-50">
        <CardHeader>
          <CardTitle className="text-sm">Registration Details</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-1">
          <p>Registered by: {baby.registeredBy}</p>
          <p>Date: {new Date(baby.registeredAt).toLocaleString()}</p>
        </CardContent>
      </Card>
    </div>
  );
}