import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import { Baby, Calendar, User, Stethoscope } from 'lucide-react';
import { AppContextType, Newborn, FollowUp } from '../App';

type RegisterNewbornProps = {
  context: AppContextType;
};

export function RegisterNewborn({ context }: RegisterNewbornProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    childName: '',
    dateOfBirth: '',
    gender: '',
    birthWeight: '',
    hospitalNo: '',
    birthAdmissionStatus: '',
    dateOfAdmission: '',
    dateOfDischarge: '',
    correctedDOB: '',
    gestationalAge: '',
    apgarScore1Min: '',
    apgarScore5Min: '',
    neonatalBirthWeight: '',
    agaSgaLga: '',
    bloodGlucose: '',
    thyroidScreening: '',
    cahScreening: '',
    g6pdScreening: '',
    galactosemiaScreening: '',
    riskFactor1: '',
    riskFactor2: '',
    riskFactor3: '',
    riskFactor4: '',
    riskFactor5: '',
    riskFactor6: '',
    completeDiagnosis: '',
    motherName: '',
    motherEducation: '',
    motherProfession: '',
    fatherName: '',
    fatherEducation: '',
    fatherProfession: '',
    parentName: '',
    parentContact: '',
    parentContactOptional: '',
    parentEmail: '',
    address: '',
    medicalNotes: '',
    followUpDate: '',
    followUpTime: '',
    assignedDoctorId: '',
  });

  const handleNext = () => {
    if (step === 1) {
      if (!formData.childName || !formData.dateOfBirth || !formData.gender || !formData.birthWeight || !formData.birthAdmissionStatus) {
        toast.error('Please fill in all required child details');
        return;
      }
    } else if (step === 2) {
      if (!formData.parentName || !formData.parentContact || !formData.address) {
        toast.error('Please fill in all required parent/guardian details');
        return;
      }
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.followUpDate || !formData.followUpTime) {
      toast.error('Please schedule the first follow-up');
      return;
    }

    if (!formData.assignedDoctorId) {
      toast.error('Please select a doctor for the follow-up');
      return;
    }

    const newbornId = Date.now().toString();
    const selectedDoctor = context.users.find(u => u.id === formData.assignedDoctorId);

    // Create newborn record
    const newborn: Newborn = {
      id: newbornId,
      childName: formData.childName,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      birthWeight: formData.birthWeight,
      hospitalNo: formData.hospitalNo,
      birthAdmissionStatus: formData.birthAdmissionStatus,
      dateOfAdmission: formData.dateOfAdmission,
      dateOfDischarge: formData.dateOfDischarge,
      correctedDOB: formData.correctedDOB,
      gestationalAge: formData.gestationalAge,
      apgarScore1Min: formData.apgarScore1Min,
      apgarScore5Min: formData.apgarScore5Min,
      neonatalBirthWeight: formData.neonatalBirthWeight,
      agaSgaLga: formData.agaSgaLga,
      bloodGlucose: formData.bloodGlucose,
      thyroidScreening: formData.thyroidScreening,
      cahScreening: formData.cahScreening,
      g6pdScreening: formData.g6pdScreening,
      galactosemiaScreening: formData.galactosemiaScreening,
      riskFactor1: formData.riskFactor1,
      riskFactor2: formData.riskFactor2,
      riskFactor3: formData.riskFactor3,
      riskFactor4: formData.riskFactor4,
      riskFactor5: formData.riskFactor5,
      riskFactor6: formData.riskFactor6,
      completeDiagnosis: formData.completeDiagnosis,
      motherName: formData.motherName,
      motherEducation: formData.motherEducation,
      motherProfession: formData.motherProfession,
      fatherName: formData.fatherName,
      fatherEducation: formData.fatherEducation,
      fatherProfession: formData.fatherProfession,
      parentName: formData.parentName,
      parentContact: formData.parentContact,
      parentContactOptional: formData.parentContactOptional || undefined,
      parentEmail: formData.parentEmail,
      address: formData.address,
      medicalNotes: formData.medicalNotes,
      registeredBy: context.currentUser?.name || '',
      registeredAt: new Date().toISOString(),
    };

    // Create first follow-up
    const followUp: FollowUp = {
      id: Date.now().toString() + '-followup',
      newbornId: newbornId,
      newbornName: formData.childName,
      scheduledDate: formData.followUpDate,
      scheduledTime: formData.followUpTime,
      type: 'first',
      status: 'scheduled',
      scheduledBy: context.currentUser?.name || '',
      assignedDoctorId: formData.assignedDoctorId,
      assignedDoctorName: selectedDoctor?.name || '',
      notes: 'First follow-up visit',
    };

    context.addNewborn(newborn);
    context.addFollowUp(followUp);

    toast.success('Newborn registered successfully!', {
      description: `First follow-up scheduled for ${new Date(formData.followUpDate).toLocaleDateString()} with ${selectedDoctor?.name}`,
    });

    // Reset form
    setFormData({
      childName: '',
      dateOfBirth: '',
      gender: '',
      birthWeight: '',
      hospitalNo: '',
      birthAdmissionStatus: '',
      dateOfAdmission: '',
      dateOfDischarge: '',
      correctedDOB: '',
      gestationalAge: '',
      apgarScore1Min: '',
      apgarScore5Min: '',
      neonatalBirthWeight: '',
      agaSgaLga: '',
      bloodGlucose: '',
      thyroidScreening: '',
      cahScreening: '',
      g6pdScreening: '',
      galactosemiaScreening: '',
      riskFactor1: '',
      riskFactor2: '',
      riskFactor3: '',
      riskFactor4: '',
      riskFactor5: '',
      riskFactor6: '',
      completeDiagnosis: '',
      motherName: '',
      motherEducation: '',
      motherProfession: '',
      fatherName: '',
      fatherEducation: '',
      fatherProfession: '',
      parentName: '',
      parentContact: '',
      parentContactOptional: '',
      parentEmail: '',
      address: '',
      medicalNotes: '',
      followUpDate: '',
      followUpTime: '',
      assignedDoctorId: '',
    });
    setStep(1);
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>Register Newborn</CardTitle>
        <CardDescription>
          Step {step} of 3: {step === 1 ? 'Child Details' : step === 2 ? 'Parent/Guardian Details' : 'Schedule First Follow-Up'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Child Details */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <Baby className="size-5 text-blue-600" />
                <h3 className="font-medium">Child Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="childName">Full Name *</Label>
                  <Input
                    id="childName"
                    placeholder="Enter child's full name"
                    value={formData.childName}
                    onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hospitalNo">Hospital No.</Label>
                  <Input
                    id="hospitalNo"
                    placeholder="Enter hospital number"
                    value={formData.hospitalNo}
                    onChange={(e) => setFormData({ ...formData, hospitalNo: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gender *</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) => setFormData({ ...formData, gender: value })}
                  >
                    <SelectTrigger id="gender">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthWeight">Birth Weight (kg) *</Label>
                  <Input
                    id="birthWeight"
                    type="number"
                    step="0.01"
                    placeholder="e.g., 3.5"
                    value={formData.birthWeight}
                    onChange={(e) => setFormData({ ...formData, birthWeight: e.target.value })}
                  />
                </div>
              </div>

              {/* Neonatal Admission Details Section */}
              <div className="pt-4">
                <h3 className="font-medium mb-4">Neonatal Admission Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="birthAdmissionStatus">Birth Admission Status *</Label>
                    <Select
                      value={formData.birthAdmissionStatus}
                      onValueChange={(value) => setFormData({ ...formData, birthAdmissionStatus: value })}
                    >
                      <SelectTrigger id="birthAdmissionStatus">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inborn">Inborn</SelectItem>
                        <SelectItem value="outborn">Outborn</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfAdmission">Date of Admission (DOA)</Label>
                    <Input
                      id="dateOfAdmission"
                      type="date"
                      value={formData.dateOfAdmission}
                      onChange={(e) => setFormData({ ...formData, dateOfAdmission: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfDischarge">Date of Discharge</Label>
                    <Input
                      id="dateOfDischarge"
                      type="date"
                      value={formData.dateOfDischarge}
                      onChange={(e) => setFormData({ ...formData, dateOfDischarge: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="correctedDOB">Corrected DOB (Optional)</Label>
                    <Input
                      id="correctedDOB"
                      type="date"
                      value={formData.correctedDOB}
                      onChange={(e) => setFormData({ ...formData, correctedDOB: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Parent/Guardian Details */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <User className="size-5 text-green-600" />
                <h3 className="font-medium">Parent/Guardian Information</h3>
              </div>

              {/* Mother's Details */}
              <div>
                <h3 className="font-medium mb-4">Mother's Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="motherName">Mother's Name</Label>
                    <Input
                      id="motherName"
                      placeholder="Enter mother's full name"
                      value={formData.motherName}
                      onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="motherEducation">Mother's Education</Label>
                    <Input
                      id="motherEducation"
                      placeholder="Enter educational qualification"
                      value={formData.motherEducation}
                      onChange={(e) => setFormData({ ...formData, motherEducation: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="motherProfession">Mother's Profession</Label>
                    <Input
                      id="motherProfession"
                      placeholder="Enter profession"
                      value={formData.motherProfession}
                      onChange={(e) => setFormData({ ...formData, motherProfession: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Father's Details */}
              <div>
                <h3 className="font-medium mb-4">Father's Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="fatherName">Father's Name</Label>
                    <Input
                      id="fatherName"
                      placeholder="Enter father's full name"
                      value={formData.fatherName}
                      onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fatherEducation">Father's Education</Label>
                    <Input
                      id="fatherEducation"
                      placeholder="Enter educational qualification"
                      value={formData.fatherEducation}
                      onChange={(e) => setFormData({ ...formData, fatherEducation: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fatherProfession">Father's Profession</Label>
                    <Input
                      id="fatherProfession"
                      placeholder="Enter profession"
                      value={formData.fatherProfession}
                      onChange={(e) => setFormData({ ...formData, fatherProfession: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Primary Contact Information */}
              <div>
                <h3 className="font-medium mb-4">Primary Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="parentName">Full Name *</Label>
                    <Input
                      id="parentName"
                      placeholder="Enter parent/guardian's full name"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="parentContact">Contact Number *</Label>
                    <Input
                      id="parentContact"
                      type="tel"
                      placeholder="Enter contact number"
                      value={formData.parentContact}
                      onChange={(e) => setFormData({ ...formData, parentContact: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="parentContactOptional">Alternative Contact Number</Label>
                    <Input
                      id="parentContactOptional"
                      type="tel"
                      placeholder="Enter alternative contact number"
                      value={formData.parentContactOptional}
                      onChange={(e) => setFormData({ ...formData, parentContactOptional: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="parentEmail">Email (Optional)</Label>
                    <Input
                      id="parentEmail"
                      type="email"
                      placeholder="Enter email address"
                      value={formData.parentEmail}
                      onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Address *</Label>
                    <Textarea
                      id="address"
                      placeholder="Enter complete address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              {/* Medical Notes */}
              <div>
                <h3 className="font-medium mb-4">Medical Notes</h3>
                <div className="space-y-2">
                  <Textarea
                    id="completeDiagnosis"
                    placeholder="Enter medical notes..."
                    value={formData.completeDiagnosis}
                    onChange={(e) => setFormData({ ...formData, completeDiagnosis: e.target.value })}
                    rows={4}
                  />
                  <p className="text-xs text-gray-500">
                    Enter any relevant medical information or notes
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Schedule First Follow-Up */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="size-5 text-purple-600" />
                <h3 className="font-medium">Schedule First Follow-Up</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="followUpDate">Follow-Up Date *</Label>
                  <Input
                    id="followUpDate"
                    type="date"
                    value={formData.followUpDate}
                    onChange={(e) => setFormData({ ...formData, followUpDate: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="followUpTime">Follow-Up Time *</Label>
                  <Input
                    id="followUpTime"
                    type="time"
                    value={formData.followUpTime}
                    onChange={(e) => setFormData({ ...formData, followUpTime: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="assignedDoctor" className="flex items-center gap-2">
                  <Stethoscope className="size-4" />
                  Assigned Doctor *
                </Label>
                <Select
                  value={formData.assignedDoctorId}
                  onValueChange={(value) => setFormData({ ...formData, assignedDoctorId: value })}
                >
                  <SelectTrigger id="assignedDoctor">
                    <SelectValue placeholder="Select a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {context.users
                      .filter(user => user.role === 'doctor' && user.status === 'active')
                      .map(doctor => (
                        <SelectItem key={doctor.id} value={doctor.id}>
                          {doctor.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500">
                  Select the doctor who will conduct the first follow-up visit
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
                <p className="font-medium text-blue-900 mb-1">Summary</p>
                <p className="text-blue-700">Child: {formData.childName}</p>
                <p className="text-blue-700">Parent: {formData.parentName}</p>
                <p className="text-blue-700">Contact: {formData.parentContact}</p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-4">
            {step > 1 && (
              <Button type="button" variant="outline" onClick={handleBack}>
                Back
              </Button>
            )}
            {step < 3 ? (
              <Button type="button" onClick={handleNext} className="ml-auto">
                Next
              </Button>
            ) : (
              <Button type="submit" className="ml-auto">
                Save & Schedule
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}