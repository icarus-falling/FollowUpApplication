import { GeneralMovements } from './GeneralMovements';
import { NeurodevelopmentalFollowUp } from './NeurodevelopmentalFollowUp';
import { AmielTisonNew } from './AmielTisonNew';
import { BSIDScreener } from './BSIDScreener';
import { Vision } from './Vision';
import { Hearing } from './Hearing';
import { NeurodevelopmentalTherapy } from './NeurodevelopmentalTherapy';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { Save, X, Calendar, Baby, CheckCircle, FlaskConical, Stethoscope, Apple, TestTube, Activity, Brain, Scan, ClipboardList, Eye, Ear, HeartPulse, Users, Heart, UserCheck, GraduationCap } from 'lucide-react';
import { AppContextType, FollowUp, Newborn, ClinicalVisit, AuditLog, Notification } from '../App';
import { Anthropometry } from './Anthropometry';
import { MedicalExamination } from './MedicalExamination';
import { Nutrition } from './Nutrition';
import { LabsImaging } from './LabsImaging';
import { LabsScans } from './LabsScans';
import { BSID3 } from './BSID3';
import { ChildPsychology } from './ChildPsychology';
import { MCHATR } from './MCHATR';
import { Consults } from './Consults';
import { Summary } from './Summary';
import { SpecialEducation } from './SpecialEducation';
import { OtherScansReports } from './OtherScansReports';
import { FileText } from 'lucide-react';
import { format } from 'date-fns';

type ConductVisitProps = {
  context: AppContextType;
  followUp: FollowUp;
  newborn: Newborn;
  onComplete: () => void;
  onCancel: () => void;
};

export function ConductVisit({ context, followUp, newborn, onComplete, onCancel }: ConductVisitProps) {
  const [showAnthropometry, setShowAnthropometry] = useState(false);
  const [showMedicalExamination, setShowMedicalExamination] = useState(false);
  const [showNutrition, setShowNutrition] = useState(false);
  const [showLabsImaging, setShowLabsImaging] = useState(false);
  const [showLabsScans, setShowLabsScans] = useState(false);
  const [showGeneralMovements, setShowGeneralMovements] = useState(false);
  const [showNeurodevelopmentalFollowUp, setShowNeurodevelopmentalFollowUp] = useState(false);
  const [showAmielTison, setShowAmielTison] = useState(false);
  const [showBSIDScreener, setShowBSIDScreener] = useState(false);
  const [showVision, setShowVision] = useState(false);
  const [showHearing, setShowHearing] = useState(false);
  const [showNeurodevelopmentalTherapy, setShowNeurodevelopmentalTherapy] = useState(false);
  const [showBSID3, setShowBSID3] = useState(false);
  const [showChildPsychology, setShowChildPsychology] = useState(false);
  const [showMCHATR, setShowMCHATR] = useState(false);
  const [showConsults, setShowConsults] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showSpecialEducation, setShowSpecialEducation] = useState(false);
  const [showOtherScansReports, setShowOtherScansReports] = useState(false);
  const [visitData, setVisitData] = useState({
    currentWeight: '',
    currentLocation: '',
    currentStatus: '',
    observations: '',
    diagnosis: '',
    advice: '',
    riskIndicators: '',
    vaccinationStatus: '',
    scheduleNext: false,
    nextVisitDate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!visitData.currentStatus) {
      toast.error('Please enter current status');
      return;
    }

    // Create clinical visit record
    const clinicalVisit: ClinicalVisit = {
      id: Date.now().toString(),
      followUpId: followUp.id,
      newbornId: newborn.id,
      visitDate: followUp.scheduledDate,
      doctorId: context.currentUser!.id,
      doctorName: context.currentUser!.name,
      currentWeight: visitData.currentWeight,
      currentLocation: visitData.currentLocation,
      currentStatus: visitData.currentStatus,
      observations: visitData.observations,
      diagnosis: visitData.diagnosis,
      advice: visitData.advice,
      riskIndicators: visitData.riskIndicators,
      vaccinationStatus: visitData.vaccinationStatus,
      nextVisitDate: visitData.scheduleNext ? visitData.nextVisitDate : undefined,
      completedAt: new Date().toISOString(),
    };

    context.addClinicalVisit(clinicalVisit);

    // Update follow-up status to completed
    context.updateFollowUp(followUp.id, {
      status: 'completed',
      clinicalVisitId: clinicalVisit.id,
    });

    // Add audit log
    const auditLog: AuditLog = {
      id: Date.now().toString() + '-audit',
      userId: context.currentUser!.id,
      userRole: context.currentUser!.role,
      userName: context.currentUser!.name,
      actionType: 'Clinical Visit Completed',
      actionDetails: `Completed follow-up visit for ${newborn.childName}`,
      relatedEntityId: followUp.id,
      relatedEntityType: 'follow-up',
      timestamp: new Date().toISOString(),
    };
    context.addAuditLog(auditLog);

    // If scheduling next visit, create new follow-up
    if (visitData.scheduleNext && visitData.nextVisitDate) {
      const nextFollowUp: FollowUp = {
        id: Date.now().toString() + '-next',
        newbornId: newborn.id,
        newbornName: newborn.childName,
        scheduledDate: visitData.nextVisitDate,
        scheduledTime: '10:00', // Default time
        type: 'subsequent',
        status: 'scheduled',
        assignedDoctorId: context.currentUser!.id,
        scheduledBy: context.currentUser!.name,
        notes: 'Scheduled after clinical visit',
        doctorScheduled: true,
      };

      context.addFollowUp(nextFollowUp);

      // Create notification for the new follow-up
      const triggerDate = new Date(visitData.nextVisitDate);
      triggerDate.setDate(triggerDate.getDate() - 2); // 2 days before

      const notification: Notification = {
        id: Date.now().toString() + '-notif',
        followUpId: nextFollowUp.id,
        newbornName: newborn.childName,
        parentContact: newborn.parentContact,
        scheduledDate: visitData.nextVisitDate,
        notificationMethod: 'both',
        status: 'pending',
        triggerDate: triggerDate.toISOString().split('T')[0],
      };

      context.addNotification(notification);

      // Add audit log for scheduling
      const scheduleAudit: AuditLog = {
        id: Date.now().toString() + '-schedule-audit',
        userId: context.currentUser!.id,
        userRole: context.currentUser!.role,
        userName: context.currentUser!.name,
        actionType: 'Follow-Up Scheduled',
        actionDetails: `Scheduled next follow-up for ${newborn.childName} on ${visitData.nextVisitDate}`,
        relatedEntityId: nextFollowUp.id,
        relatedEntityType: 'follow-up',
        timestamp: new Date().toISOString(),
      };
      context.addAuditLog(scheduleAudit);

      toast.success('Visit completed and next follow-up scheduled', {
        description: `Next visit: ${new Date(visitData.nextVisitDate).toLocaleDateString()}`,
      });
    } else {
      toast.success('Clinical visit completed successfully');
    }

    onComplete();
  };

  // If showing anthropometry, render that component
  if (showAnthropometry) {
    return (
      <Anthropometry
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowAnthropometry(false)}
      />
    );
  }

  // If showing medical examination, render that component
  if (showMedicalExamination) {
    return (
      <MedicalExamination
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowMedicalExamination(false)}
      />
    );
  }

  // If showing nutrition, render that component
  if (showNutrition) {
    return (
      <Nutrition
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowNutrition(false)}
      />
    );
  }

  // If showing labs and imaging, render that component
  if (showLabsImaging) {
    return (
      <LabsImaging
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowLabsImaging(false)}
      />
    );
  }

  // If showing labs and scans, render that component
  if (showLabsScans) {
    return (
      <LabsScans
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowLabsScans(false)}
      />
    );
  }

  // If showing general movements, render that component
  if (showGeneralMovements) {
    return (
      <GeneralMovements
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowGeneralMovements(false)}
      />
    );
  }

  // If showing neurodevelopmental follow-up, render that component
  if (showNeurodevelopmentalFollowUp) {
    return (
      <NeurodevelopmentalFollowUp
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowNeurodevelopmentalFollowUp(false)}
      />
    );
  }

  // If showing Amiel-Tison test, render that component
  if (showAmielTison) {
    return (
      <AmielTisonNew
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowAmielTison(false)}
      />
    );
  }

  // If showing BSID Screener, render that component
  if (showBSIDScreener) {
    return (
      <BSIDScreener
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowBSIDScreener(false)}
      />
    );
  }

  // If showing Vision, render that component
  if (showVision) {
    return (
      <Vision
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowVision(false)}
      />
    );
  }

  // If showing Hearing, render that component
  if (showHearing) {
    return (
      <Hearing
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowHearing(false)}
      />
    );
  }

  // If showing Neurodevelopmental Therapy, render that component
  if (showNeurodevelopmentalTherapy) {
    return (
      <NeurodevelopmentalTherapy
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowNeurodevelopmentalTherapy(false)}
      />
    );
  }

  // If showing BSID3, render that component
  if (showBSID3) {
    return (
      <BSID3
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowBSID3(false)}
      />
    );
  }

  // If showing Child Psychology, render that component
  if (showChildPsychology) {
    return (
      <ChildPsychology
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowChildPsychology(false)}
      />
    );
  }

  // If showing MCHATR, render that component
  if (showMCHATR) {
    return (
      <MCHATR
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowMCHATR(false)}
      />
    );
  }

  // If showing Consults, render that component
  if (showConsults) {
    return (
      <Consults
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowConsults(false)}
      />
    );
  }

  // If showing Summary, render that component
  if (showSummary) {
    return (
      <Summary
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowSummary(false)}
      />
    );
  }

  // If showing Special Education, render that component
  if (showSpecialEducation) {
    return (
      <SpecialEducation
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowSpecialEducation(false)}
      />
    );
  }

  // If showing Other Scans Reports, render that component
  if (showOtherScansReports) {
    return (
      <OtherScansReports
        context={context}
        newbornId={newborn.id}
        newbornName={newborn.childName}
        onBack={() => setShowOtherScansReports(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-green-500">
        <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="size-5 text-green-600" />
                Conduct Clinical Visit
              </CardTitle>
              <CardDescription className="mt-2">
                Recording examination for {newborn.childName}
              </CardDescription>
            </div>
            <Badge variant="default">In Progress</Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Child Info Summary */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500">Child Name</p>
              <p className="font-medium">{newborn.childName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Date of Birth</p>
              <p className="font-medium">{new Date(newborn.dateOfBirth).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Birth Weight</p>
              <p className="font-medium">{newborn.birthWeight} kg</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visit Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Current Visit Details */}
        <Card>
          <CardHeader>
            <CardTitle>Current Visit Details</CardTitle>
            <CardDescription>Record examination findings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="currentWeight">Current Weight (kg)</Label>
                <Input
                  id="currentWeight"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 3.5"
                  value={visitData.currentWeight}
                  onChange={(e) => setVisitData({ ...visitData, currentWeight: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentLocation">Current Location</Label>
                <Input
                  id="currentLocation"
                  placeholder="e.g., Hospital, Home"
                  value={visitData.currentLocation}
                  onChange={(e) => setVisitData({ ...visitData, currentLocation: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentStatus">Current Status *</Label>
              <Input
                id="currentStatus"
                placeholder="e.g., Healthy, Stable, Under observation"
                value={visitData.currentStatus}
                onChange={(e) => setVisitData({ ...visitData, currentStatus: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="vaccinationStatus">Vaccination Status</Label>
              <Input
                id="vaccinationStatus"
                placeholder="e.g., BCG given, Pending OPV"
                value={visitData.vaccinationStatus}
                onChange={(e) => setVisitData({ ...visitData, vaccinationStatus: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Tests Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FlaskConical className="size-5 text-purple-600" />
              Tests
            </CardTitle>
            <CardDescription>Access test records and measurements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowAnthropometry(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <FlaskConical className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Anthropometry</div>
                  <div className="text-xs text-gray-500 mt-1">Growth measurements</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowMedicalExamination(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <Stethoscope className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Medical Examination</div>
                  <div className="text-xs text-gray-500 mt-1">Physical examination</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowNutrition(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <Apple className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Nutrition</div>
                  <div className="text-xs text-gray-500 mt-1">Feeding and nutrition</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowLabsImaging(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <TestTube className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Labs & Imaging</div>
                  <div className="text-xs text-gray-500 mt-1">Laboratory and imaging tests</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowGeneralMovements(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <Activity className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">General Movements</div>
                  <div className="text-xs text-gray-500 mt-1">Motor development</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowNeurodevelopmentalFollowUp(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <Brain className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Neurodevelopmental Follow-Up</div>
                  <div className="text-xs text-gray-500 mt-1">Cognitive and motor skills</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowAmielTison(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <Scan className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Amiel-Tison Test</div>
                  <div className="text-xs text-gray-500 mt-1">Motor development assessment</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowBSIDScreener(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <ClipboardList className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">BSID Screener</div>
                  <div className="text-xs text-gray-500 mt-1">Behavioral screening</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowVision(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <Eye className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Vision</div>
                  <div className="text-xs text-gray-500 mt-1">Visual assessment</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowHearing(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <Ear className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Hearing</div>
                  <div className="text-xs text-gray-500 mt-1">Hearing assessment</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowNeurodevelopmentalTherapy(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <HeartPulse className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Neurodevelopmental Therapy</div>
                  <div className="text-xs text-gray-500 mt-1">Therapeutic interventions</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowBSID3(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <Users className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">BSID3</div>
                  <div className="text-xs text-gray-500 mt-1">Behavioral screening</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowChildPsychology(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <Heart className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Child Psychology</div>
                  <div className="text-xs text-gray-500 mt-1">Psychological assessment</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowMCHATR(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <Heart className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">MCHAT-R</div>
                  <div className="text-xs text-gray-500 mt-1">Autism screening</div>
                </div>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300"
                onClick={() => setShowSpecialEducation(true)}
              >
                <div className="p-3 bg-purple-100 rounded-full">
                  <GraduationCap className="size-6 text-purple-600" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Special Education</div>
                  <div className="text-xs text-gray-500 mt-1">Cognitive skills & milestones</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Labs & Scans Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scan className="size-5 text-teal-600" />
              Labs & Scans
            </CardTitle>
            <CardDescription>Upload laboratory tests and imaging scans with notes</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              type="button"
              variant="outline"
              className="w-full h-auto py-4 flex flex-col items-center gap-2 hover:bg-teal-50 hover:border-teal-300"
              onClick={() => setShowLabsScans(true)}
            >
              <div className="p-3 bg-teal-100 rounded-full">
                <Scan className="size-6 text-teal-600" />
              </div>
              <div className="text-center">
                <div className="font-medium">Upload & Manage Labs/Scans</div>
                <div className="text-xs text-gray-500 mt-1">Upload files with auto-dated notes</div>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* Other Scans and Reports Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="size-5 text-indigo-600" />
              Other Scans and Reports
            </CardTitle>
            <CardDescription>View all uploaded laboratory tests and imaging scans</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              type="button"
              variant="outline"
              className="w-full h-auto py-4 flex flex-col items-center gap-2 hover:bg-indigo-50 hover:border-indigo-300"
              onClick={() => setShowOtherScansReports(true)}
            >
              <div className="p-3 bg-indigo-100 rounded-full">
                <FileText className="size-6 text-indigo-600" />
              </div>
              <div className="text-center">
                <div className="font-medium">View & Manage Scans/Reports</div>
                <div className="text-xs text-gray-500 mt-1">Access all uploaded files</div>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* Consults Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="size-5 text-blue-600" />
              Consults
            </CardTitle>
            <CardDescription>Specialist consultation records</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              type="button"
              variant="outline"
              className="w-full h-auto py-4 flex flex-col items-center gap-2 hover:bg-blue-50 hover:border-blue-300"
              onClick={() => setShowConsults(true)}
            >
              <div className="p-3 bg-blue-100 rounded-full">
                <UserCheck className="size-6 text-blue-600" />
              </div>
              <div className="text-center">
                <div className="font-medium">View & Record Consults</div>
                <div className="text-xs text-gray-500 mt-1">Manage specialist consultations</div>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* Summary Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="size-5 text-green-600" />
              Summary
            </CardTitle>
            <CardDescription>New-born follow-up record summary</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              type="button"
              variant="outline"
              className="w-full h-auto py-4 flex flex-col items-center gap-2 hover:bg-green-50 hover:border-green-300"
              onClick={() => setShowSummary(true)}
            >
              <div className="p-3 bg-green-100 rounded-full">
                <ClipboardList className="size-6 text-green-600" />
              </div>
              <div className="text-center">
                <div className="font-medium">View & Edit Summary</div>
                <div className="text-xs text-gray-500 mt-1">Risk factors and follow-up summary</div>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* Clinical Findings */}
        <Card>
          <CardHeader>
            <CardTitle>Clinical Findings</CardTitle>
            <CardDescription>Detailed examination notes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="observations">Clinical Observations</Label>
              <Textarea
                id="observations"
                placeholder="Record physical examination findings, vital signs, etc."
                rows={4}
                value={visitData.observations}
                onChange={(e) => setVisitData({ ...visitData, observations: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="diagnosis">Diagnosis</Label>
              <Textarea
                id="diagnosis"
                placeholder="Enter diagnosis or assessment"
                rows={3}
                value={visitData.diagnosis}
                onChange={(e) => setVisitData({ ...visitData, diagnosis: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="advice">Advice & Recommendations</Label>
              <Textarea
                id="advice"
                placeholder="Care instructions, feeding guidelines, etc."
                rows={3}
                value={visitData.advice}
                onChange={(e) => setVisitData({ ...visitData, advice: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="riskIndicators" className="text-red-600">Risk Indicators (if any)</Label>
              <Textarea
                id="riskIndicators"
                placeholder="Note any risk factors, warning signs, or concerns"
                rows={3}
                className="border-red-200"
                value={visitData.riskIndicators}
                onChange={(e) => setVisitData({ ...visitData, riskIndicators: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Schedule Next Visit */}
        <Card>
          <CardHeader>
            <CardTitle>Schedule Next Follow-Up</CardTitle>
            <CardDescription>Set up the next appointment if needed</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-900">
              <p className="font-medium mb-1">Automated Staff Notification</p>
              <p>When you schedule a follow-up, staff will be automatically notified so they can remind parents 2 days before the appointment.</p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="scheduleNext"
                checked={visitData.scheduleNext}
                onChange={(e) => setVisitData({ ...visitData, scheduleNext: e.target.checked })}
                className="size-4"
              />
              <Label htmlFor="scheduleNext" className="cursor-pointer">
                Schedule next follow-up visit
              </Label>
            </div>

            {visitData.scheduleNext && (
              <div className="space-y-2">
                <Label htmlFor="nextVisitDate">Next Visit Date *</Label>
                <Input
                  id="nextVisitDate"
                  type="date"
                  value={visitData.nextVisitDate}
                  onChange={(e) => setVisitData({ ...visitData, nextVisitDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  required={visitData.scheduleNext}
                />
                <p className="text-xs text-gray-500">
                  Staff will be automatically notified and parents will receive reminder 2 days before
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button type="submit" size="lg" className="flex-1">
            <Save className="size-4 mr-2" />
            Complete Visit & Save
          </Button>
          <Button type="button" variant="outline" size="lg" onClick={onCancel}>
            <X className="size-4 mr-2" />
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}