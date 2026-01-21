import { useState } from 'react';
import { ScrollArea } from './ui/scroll-area';
import { ConductVisit } from './ConductVisit';
import { VisitTimeline } from './VisitTimeline';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Baby, Calendar, User, Phone, MapPin, Weight, Activity, 
  FileText, History, Save, CheckCircle, Eye 
} from 'lucide-react';
import { toast } from 'sonner';
import { AppContextType, Newborn, AnthropometryMeasurement } from '../App';

type ChildProfileViewProps = {
  context: AppContextType;
  selectedNewbornId: string | null;
  onSelectNewborn: (newbornId: string | null) => void;
  filterCompletedToday?: boolean;
  onClearFilter?: () => void;
};

export function ChildProfileView({ context, selectedNewbornId, onSelectNewborn, filterCompletedToday = false, onClearFilter }: ChildProfileViewProps) {
  const [showConductVisit, setShowConductVisit] = useState(false);
  const [selectedFollowUpId, setSelectedFollowUpId] = useState<string | null>(null);
  const [showAnthropometryDialog, setShowAnthropometryDialog] = useState(false);
  const [selectedVisitNode, setSelectedVisitNode] = useState<string | null>(null);
  const [showVisitDetailsDialog, setShowVisitDetailsDialog] = useState(false);
  const [anthropometryForm, setAnthropometryForm] = useState({
    dateOfVisit: new Date().toISOString().split('T')[0],
    chronologicalAgeWeeks: '',
    correctedAgeWeeks: '',
    weight: '',
    lengthHeight: '',
    headCircumference: '',
    midArmCircumference: ''
  });

  // Neonatal data state
  const [neonatalData, setNeonatalData] = useState({
    gestationAge: '',
    birthWeight: '',
    agaSgaLga: '',
    apgar: '',
    bbg: '',
    thyroid: '',
    riskFactors: ['', '', '', '', '', ''],
    msCah: '',
    msG6pd: '',
    msGalactose: ''
  });

  // Get today's date
  const today = new Date().toISOString().split('T')[0];

  // Filter newborns to only show those assigned to the current doctor
  let assignedNewborns = context.newborns.filter(newborn => {
    // Check if this newborn has at least one follow-up assigned to the current doctor
    const hasAssignedFollowUp = context.followUps.some(
      followUp => followUp.newbornId === newborn.id && 
                  followUp.assignedDoctorId === context.currentUser?.id
    );
    return hasAssignedFollowUp;
  });

  // If filterCompletedToday is true, further filter to only show babies with visits completed today
  if (filterCompletedToday) {
    assignedNewborns = assignedNewborns.filter(newborn => {
      const hasCompletedVisitToday = context.clinicalVisits.some(visit => {
        const completedDate = new Date(visit.completedAt).toISOString().split('T')[0];
        return visit.newbornId === newborn.id && 
               visit.doctorId === context.currentUser?.id && 
               completedDate === today;
      });
      return hasCompletedVisitToday;
    });
  }

  const selectedNewborn = selectedNewbornId 
    ? assignedNewborns.find(n => n.id === selectedNewbornId) 
    : null;

  // Get follow-ups for selected newborn
  const newbornFollowUps = selectedNewborn
    ? context.followUps.filter(f => f.newbornId === selectedNewborn.id)
    : [];

  // Get clinical visits for selected newborn
  const clinicalVisits = selectedNewborn
    ? context.clinicalVisits.filter(v => v.newbornId === selectedNewborn.id)
    : [];

  // Get anthropometry measurements for selected newborn
  const anthropometryMeasurements = selectedNewborn
    ? context.anthropometryMeasurements.filter(m => m.newbornId === selectedNewborn.id)
    : [];

  // Sort follow-ups by date (most recent first)
  const sortedFollowUps = [...newbornFollowUps]
    .filter(followUp => {
      // Exclude follow-ups that have been completed (have a clinical visit)
      const hasVisit = context.clinicalVisits.some(v => v.followUpId === followUp.id);
      return !hasVisit;
    })
    .sort((a, b) => 
      new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime()
    );

  // Sort clinical visits by date (most recent first)
  const sortedVisits = [...clinicalVisits].sort((a, b) =>
    new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime()
  );

  // Sort anthropometry measurements by date (most recent first)
  const sortedMeasurements = [...anthropometryMeasurements].sort((a, b) =>
    new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime()
  );

  const handleStartVisit = (followUpId: string) => {
    setSelectedFollowUpId(followUpId);
    setShowConductVisit(true);
  };

  const handleVisitComplete = () => {
    setShowConductVisit(false);
    setSelectedFollowUpId(null);
  };

  const handleAddAnthropometry = () => {
    setShowAnthropometryDialog(true);
  };

  const handleSaveAnthropometry = () => {
    if (!selectedNewborn) return;
    
    if (!anthropometryForm.dateOfVisit || !anthropometryForm.chronologicalAgeWeeks || 
        !anthropometryForm.weight || !anthropometryForm.lengthHeight || !anthropometryForm.headCircumference) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newMeasurement: AnthropometryMeasurement = {
      id: Date.now().toString(),
      newbornId: selectedNewborn.id,
      dateOfVisit: anthropometryForm.dateOfVisit,
      chronologicalAgeWeeks: anthropometryForm.chronologicalAgeWeeks,
      correctedAgeWeeks: anthropometryForm.correctedAgeWeeks,
      weight: anthropometryForm.weight,
      lengthHeight: anthropometryForm.lengthHeight,
      headCircumference: anthropometryForm.headCircumference,
      midArmCircumference: anthropometryForm.midArmCircumference,
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addAnthropometryMeasurement(newMeasurement);
    
    toast.success('Anthropometry measurement added successfully');
    
    setAnthropometryForm({
      dateOfVisit: new Date().toISOString().split('T')[0],
      chronologicalAgeWeeks: '',
      correctedAgeWeeks: '',
      weight: '',
      lengthHeight: '',
      headCircumference: '',
      midArmCircumference: ''
    });
    
    setShowAnthropometryDialog(false);
  };

  const handleSaveNeonatalData = () => {
    toast.success('Neonatal data saved successfully');
  };

  if (showConductVisit && selectedFollowUpId && selectedNewborn) {
    const followUp = context.followUps.find(f => f.id === selectedFollowUpId);
    if (followUp) {
      return (
        <ConductVisit
          context={context}
          followUp={followUp}
          newborn={selectedNewborn}
          onComplete={handleVisitComplete}
          onCancel={() => setShowConductVisit(false)}
        />
      );
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Baby className="size-5 text-green-600" />
            Child Profile Manager
          </CardTitle>
          <CardDescription>
            {filterCompletedToday 
              ? 'Showing babies with visits completed today' 
              : 'View complete child information and medical history'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filterCompletedToday && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="size-5 text-green-600" />
                <span className="text-sm font-medium text-green-900">
                  Filtered: Visits Completed Today ({assignedNewborns.length} {assignedNewborns.length === 1 ? 'baby' : 'babies'})
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={onClearFilter}
              >
                Clear Filter
              </Button>
            </div>
          )}
          <div className="space-y-2">
            <label className="text-sm font-medium">Select Child</label>
            <Select
              value={selectedNewbornId || ''}
              onValueChange={(value) => onSelectNewborn(value || null)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose a child to view profile" />
              </SelectTrigger>
              <SelectContent>
                {assignedNewborns.map((newborn) => (
                  <SelectItem key={newborn.id} value={newborn.id}>
                    {newborn.childName} - {new Date(newborn.dateOfBirth).toLocaleDateString()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {selectedNewborn && (
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">
              <FileText className="size-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="followups">
              <Calendar className="size-4 mr-2" />
              Follow-Ups
            </TabsTrigger>
            <TabsTrigger value="visits">
              <History className="size-4 mr-2" />
              Visit History
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Child Information */}
            <Card>
              <CardHeader>
                <CardTitle>Child Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Baby className="size-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Child Name</p>
                      <p className="font-medium">{selectedNewborn.childName}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="size-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Date of Birth</p>
                      <p className="font-medium">
                        {new Date(selectedNewborn.dateOfBirth).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-500">
                        {Math.floor((new Date().getTime() - new Date(selectedNewborn.dateOfBirth).getTime()) / (1000 * 60 * 60 * 24))} days old
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <User className="size-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Gender</p>
                      <p className="font-medium capitalize">{selectedNewborn.gender}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Weight className="size-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Birth Weight</p>
                      <p className="font-medium">{selectedNewborn.birthWeight} kg</p>
                    </div>
                  </div>
                </div>

                {selectedNewborn.medicalNotes && (
                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <div className="flex items-start gap-2">
                      <Activity className="size-5 text-orange-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-orange-900">Medical Notes</p>
                        <p className="text-sm text-orange-800 mt-1">{selectedNewborn.medicalNotes}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Parent/Guardian Information */}
            <Card>
              <CardHeader>
                <CardTitle>Parent/Guardian Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <User className="size-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Parent Name</p>
                      <p className="font-medium">{selectedNewborn.parentName}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="size-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Contact Number</p>
                      <p className="font-medium">{selectedNewborn.parentContact}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="size-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="font-medium">{selectedNewborn.address}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Medical Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Medical Summary</CardTitle>
                <CardDescription>Comprehensive medical information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Registration Info */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-2">Registration Details</p>
                  <p className="text-sm text-gray-600">
                    Registered by: {selectedNewborn.registeredBy}
                  </p>
                  <p className="text-sm text-gray-600">
                    Date: {new Date(selectedNewborn.registeredAt).toLocaleString()}
                  </p>
                </div>

                {/* Medical Notes from Registration */}
                {(selectedNewborn.completeDiagnosis || selectedNewborn.medicalNotes) && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm font-medium text-blue-900 mb-2">Medical Notes</p>
                    {selectedNewborn.completeDiagnosis && (
                      <p className="text-sm text-blue-800 mb-2">
                        <span className="font-medium">Diagnosis: </span>
                        {selectedNewborn.completeDiagnosis}
                      </p>
                    )}
                    {selectedNewborn.medicalNotes && (
                      <p className="text-sm text-blue-800">
                        <span className="font-medium">Notes: </span>
                        {selectedNewborn.medicalNotes}
                      </p>
                    )}
                  </div>
                )}

                {/* Visit Summary */}
                <div className="space-y-2">
                  <p className="font-medium">Visit Summary</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg text-center">
                      <p className="text-2xl font-bold text-blue-600">{clinicalVisits.length}</p>
                      <p className="text-xs text-gray-600">Total Visits</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg text-center">
                      <p className="text-2xl font-bold text-green-600">
                        {newbornFollowUps.filter(f => f.status === 'completed').length}
                      </p>
                      <p className="text-xs text-gray-600">Completed</p>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg text-center">
                      <p className="text-2xl font-bold text-orange-600">
                        {newbornFollowUps.filter(f => f.status === 'scheduled').length}
                      </p>
                      <p className="text-xs text-gray-600">Scheduled</p>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg text-center">
                      <p className="text-2xl font-bold text-red-600">
                        {newbornFollowUps.filter(f => f.status === 'missed').length}
                      </p>
                      <p className="text-xs text-gray-600">Missed</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Visit Timeline */}
            <VisitTimeline 
              visits={clinicalVisits}
              anthropometryMeasurements={anthropometryMeasurements}
            />

            {/* Neonatal Data */}
            <Card className="border-2 border-gray-300">
              <CardHeader className="bg-gray-100 border-b-2 border-gray-300">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Neonatal Data</CardTitle>
                    <CardDescription>Enter key neonatal information and screening results</CardDescription>
                  </div>
                  <Button onClick={handleSaveNeonatalData} size="sm" className="bg-black hover:bg-gray-800 text-white">
                    <Save className="size-4 mr-2" />
                    Save
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* Row 1: Gestation age, Birth weight, AGA/SGA/LGA */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="child-gestationAge">Gestation age:</Label>
                    <Input
                      id="child-gestationAge"
                      value={neonatalData.gestationAge}
                      onChange={(e) => setNeonatalData(prev => ({ ...prev, gestationAge: e.target.value }))}
                      placeholder="Enter weeks"
                      className="bg-gray-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="child-birthWeight">Birth weight:</Label>
                    <Input
                      id="child-birthWeight"
                      value={neonatalData.birthWeight}
                      onChange={(e) => setNeonatalData(prev => ({ ...prev, birthWeight: e.target.value }))}
                      placeholder="Enter weight (grams)"
                      className="bg-gray-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>AGA/SGA/LGA:</Label>
                    <RadioGroup 
                      value={neonatalData.agaSgaLga} 
                      onValueChange={(value) => setNeonatalData(prev => ({ ...prev, agaSgaLga: value }))}
                      className="flex gap-4 pt-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="AGA" id="child-aga" />
                        <Label htmlFor="child-aga" className="font-normal cursor-pointer">AGA</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="SGA" id="child-sga" />
                        <Label htmlFor="child-sga" className="font-normal cursor-pointer">SGA</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="LGA" id="child-lga" />
                        <Label htmlFor="child-lga" className="font-normal cursor-pointer">LGA</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>

                {/* Row 2: APGAR, BBG, Thyroid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="child-apgar">APGAR:</Label>
                    <Input
                      id="child-apgar"
                      value={neonatalData.apgar}
                      onChange={(e) => setNeonatalData(prev => ({ ...prev, apgar: e.target.value }))}
                      placeholder="Enter APGAR score"
                      className="bg-gray-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="child-bbg">BBG:</Label>
                    <Input
                      id="child-bbg"
                      value={neonatalData.bbg}
                      onChange={(e) => setNeonatalData(prev => ({ ...prev, bbg: e.target.value }))}
                      placeholder="Enter BBG value"
                      className="bg-gray-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="child-thyroid">Thyroid:</Label>
                    <Input
                      id="child-thyroid"
                      value={neonatalData.thyroid}
                      onChange={(e) => setNeonatalData(prev => ({ ...prev, thyroid: e.target.value }))}
                      placeholder="Enter thyroid results"
                      className="bg-gray-50"
                    />
                  </div>
                </div>

                {/* Risk Factors Section */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold">Risk Factors:</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {neonatalData.riskFactors.map((factor, index) => (
                      <div key={index} className="space-y-2">
                        <Label htmlFor={`child-riskFactor${index + 1}`} className="text-sm font-medium">
                          Risk Factor {index + 1}:
                        </Label>
                        <Input
                          id={`child-riskFactor${index + 1}`}
                          value={factor}
                          onChange={(e) => {
                            const newFactors = [...neonatalData.riskFactors];
                            newFactors[index] = e.target.value;
                            setNeonatalData(prev => ({ ...prev, riskFactors: newFactors }));
                          }}
                          placeholder={`Enter risk factor ${index + 1}`}
                          className="bg-gray-50"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* MS: Metabolic Screening Section */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold">MS: Metabolic Screening</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="child-msCah">CAH:</Label>
                      <Input
                        id="child-msCah"
                        value={neonatalData.msCah}
                        onChange={(e) => setNeonatalData(prev => ({ ...prev, msCah: e.target.value }))}
                        placeholder="Enter CAH results"
                        className="bg-gray-50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="child-msG6pd">G6PD:</Label>
                      <Input
                        id="child-msG6pd"
                        value={neonatalData.msG6pd}
                        onChange={(e) => setNeonatalData(prev => ({ ...prev, msG6pd: e.target.value }))}
                        placeholder="Enter G6PD results"
                        className="bg-gray-50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="child-msGalactose">GALACTOSE:</Label>
                      <Input
                        id="child-msGalactose"
                        value={neonatalData.msGalactose}
                        onChange={(e) => setNeonatalData(prev => ({ ...prev, msGalactose: e.target.value }))}
                        placeholder="Enter galactose results"
                        className="bg-gray-50"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Follow-Ups Tab */}
          <TabsContent value="followups">
            <Card>
              <CardHeader>
                <CardTitle>Follow-Up Schedule</CardTitle>
                <CardDescription>All scheduled and past follow-ups</CardDescription>
              </CardHeader>
              <CardContent>
                {sortedFollowUps.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Calendar className="size-12 mx-auto mb-3 text-gray-300" />
                    <p>No follow-ups scheduled</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {sortedFollowUps.map((followUp) => (
                      <Card key={followUp.id} className="border-2">
                        <CardContent className="p-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-2">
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
                              </div>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                  <Calendar className="size-4" />
                                  {new Date(followUp.scheduledDate).toLocaleDateString()}
                                </span>
                                <span>{followUp.scheduledTime}</span>
                              </div>
                              {followUp.notes && (
                                <p className="text-sm text-gray-600">{followUp.notes}</p>
                              )}
                            </div>
                            {followUp.status === 'scheduled' && (
                              <Button
                                size="sm"
                                onClick={() => handleStartVisit(followUp.id)}
                              >
                                <Activity className="size-4 mr-2" />
                                Conduct Visit
                              </Button>
                            )}
                            {followUp.status === 'completed' && (
                              <CheckCircle className="size-5 text-green-600" />
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Visit History Tab */}
          <TabsContent value="visits">
            <Card>
              <CardHeader>
                <CardTitle>Clinical Visit History</CardTitle>
                <CardDescription>Complete record of all clinical examinations</CardDescription>
              </CardHeader>
              <CardContent>
                {sortedVisits.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <History className="size-12 mx-auto mb-3 text-gray-300" />
                    <p>No clinical visits recorded yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {sortedVisits.map((visit) => (
                      <Card key={visit.id} className="bg-gradient-to-r from-green-50 to-teal-50 border-2 border-green-200">
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            {/* Header */}
                            <div className="flex items-start justify-between">
                              <div>
                                <p className="font-semibold">Dr. {visit.doctorName}</p>
                                <p className="text-sm text-gray-600">
                                  {new Date(visit.visitDate).toLocaleDateString()} • 
                                  {new Date(visit.completedAt).toLocaleTimeString()}
                                </p>
                              </div>
                              <Badge variant="default">Completed</Badge>
                            </div>

                            {/* Clinical Details */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t">
                              <div>
                                <p className="text-sm font-medium text-gray-700">Current Status</p>
                                <p className="text-sm">{visit.currentStatus}</p>
                              </div>
                              {visit.currentWeight && (
                                <div>
                                  <p className="text-sm font-medium text-gray-700">Current Weight</p>
                                  <p className="text-sm">{visit.currentWeight} kg</p>
                                </div>
                              )}
                              {visit.currentLocation && (
                                <div>
                                  <p className="text-sm font-medium text-gray-700">Location</p>
                                  <p className="text-sm">{visit.currentLocation}</p>
                                </div>
                              )}
                              {visit.vaccinationStatus && (
                                <div>
                                  <p className="text-sm font-medium text-gray-700">Vaccination</p>
                                  <p className="text-sm">{visit.vaccinationStatus}</p>
                                </div>
                              )}
                            </div>

                            {/* Observations & Diagnosis */}
                            {visit.observations && (
                              <div className="bg-white p-3 rounded-lg">
                                <p className="text-sm font-medium text-gray-700">Observations</p>
                                <p className="text-sm text-gray-600 mt-1">{visit.observations}</p>
                              </div>
                            )}
                            {visit.diagnosis && (
                              <div className="bg-white p-3 rounded-lg">
                                <p className="text-sm font-medium text-gray-700">Diagnosis</p>
                                <p className="text-sm text-gray-600 mt-1">{visit.diagnosis}</p>
                              </div>
                            )}
                            {visit.advice && (
                              <div className="bg-white p-3 rounded-lg">
                                <p className="text-sm font-medium text-gray-700">Advice</p>
                                <p className="text-sm text-gray-600 mt-1">{visit.advice}</p>
                              </div>
                            )}
                            {visit.riskIndicators && (
                              <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                                <p className="text-sm font-medium text-red-900">Risk Indicators</p>
                                <p className="text-sm text-red-800 mt-1">{visit.riskIndicators}</p>
                              </div>
                            )}

                            {/* Next Visit */}
                            {visit.nextVisitDate && (
                              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                                <p className="text-sm font-medium text-blue-900">
                                  Next Visit Scheduled: {new Date(visit.nextVisitDate).toLocaleDateString()}
                                </p>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {!selectedNewborn && (
        <Card className="border-dashed">
          <CardContent className="py-16 text-center text-gray-500">
            <Baby className="size-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg">Select a child to view their profile</p>
            <p className="text-sm mt-2">Choose from the dropdown above</p>
          </CardContent>
        </Card>
      )}

      {/* Anthropometry Dialog */}
      <Dialog open={showAnthropometryDialog} onOpenChange={setShowAnthropometryDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add Measurement</DialogTitle>
            <DialogDescription>
              Enter growth measurement data for this visit.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label htmlFor="dateOfVisit">Date of Visit *</Label>
              <Input
                id="dateOfVisit"
                type="date"
                value={anthropometryForm.dateOfVisit}
                onChange={(e) => setAnthropometryForm({ ...anthropometryForm, dateOfVisit: e.target.value })}
              />
            </div>
            
            <div>
              <Label htmlFor="chronologicalAgeWeeks">Chronological Age (weeks) *</Label>
              <Input
                id="chronologicalAgeWeeks"
                type="number"
                step="0.1"
                placeholder="e.g., 12.5"
                value={anthropometryForm.chronologicalAgeWeeks}
                onChange={(e) => setAnthropometryForm({ ...anthropometryForm, chronologicalAgeWeeks: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="correctedAgeWeeks">Corrected Age (weeks) (Optional)</Label>
              <Input
                id="correctedAgeWeeks"
                type="number"
                step="0.1"
                placeholder="e.g., 10.5"
                value={anthropometryForm.correctedAgeWeeks}
                onChange={(e) => setAnthropometryForm({ ...anthropometryForm, correctedAgeWeeks: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="weight">Weight (kg) *</Label>
              <Input
                id="weight"
                type="number"
                step="0.01"
                placeholder="e.g., 4.25"
                value={anthropometryForm.weight}
                onChange={(e) => setAnthropometryForm({ ...anthropometryForm, weight: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="lengthHeight">Length / Height (cm) *</Label>
              <Input
                id="lengthHeight"
                type="number"
                step="0.1"
                placeholder="e.g., 52.5"
                value={anthropometryForm.lengthHeight}
                onChange={(e) => setAnthropometryForm({ ...anthropometryForm, lengthHeight: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="headCircumference">Head Circumference (OFC) (cm) *</Label>
              <Input
                id="headCircumference"
                type="number"
                step="0.1"
                placeholder="e.g., 38.2"
                value={anthropometryForm.headCircumference}
                onChange={(e) => setAnthropometryForm({ ...anthropometryForm, headCircumference: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="midArmCircumference">Mid-Arm Circumference (MAC) (cm) (Optional)</Label>
              <Input
                id="midArmCircumference"
                type="number"
                step="0.1"
                placeholder="e.g., 12.5"
                value={anthropometryForm.midArmCircumference}
                onChange={(e) => setAnthropometryForm({ ...anthropometryForm, midArmCircumference: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAnthropometryDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveAnthropometry}>
              Save Measurement
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}