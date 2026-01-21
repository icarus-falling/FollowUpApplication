import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import { AppContextType, MedicalExamination as MedicalExaminationType } from '../App';

type MedicalExaminationProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function MedicalExamination({ context, newbornId, newbornName, onBack }: MedicalExaminationProps) {
  const [formData, setFormData] = useState<Partial<MedicalExaminationType>>({
    dateDischarge: '',
    date40wk: '',
    date3mo: '',
    date6mo: '',
    date9mo: '',
    date12mo: '',
    date18mo: '',
    date24mo: '',
    date36mo: '',
    seizuresChecked: false,
    seizuresDischarge: '',
    seizures40wk: '',
    seizures3mo: '',
    seizures6mo: '',
    seizures9mo: '',
    seizures12mo: '',
    seizures18mo: '',
    seizures24mo: '',
    seizures36mo: '',
    pallorChecked: false,
    pallorDischarge: '',
    pallor40wk: '',
    pallor3mo: '',
    pallor6mo: '',
    pallor9mo: '',
    pallor12mo: '',
    pallor18mo: '',
    pallor24mo: '',
    pallor36mo: '',
    ricketsChecked: false,
    ricketsDischarge: '',
    rickets40wk: '',
    rickets3mo: '',
    rickets6mo: '',
    rickets9mo: '',
    rickets12mo: '',
    rickets18mo: '',
    rickets24mo: '',
    rickets36mo: '',
    oralThrushChecked: false,
    oralThrushDischarge: '',
    oralThrush40wk: '',
    oralThrush3mo: '',
    oralThrush6mo: '',
    oralThrush9mo: '',
    oralThrush12mo: '',
    oralThrush18mo: '',
    oralThrush24mo: '',
    oralThrush36mo: '',
    ddhChecked: false,
    ddhDischarge: '',
    ddh40wk: '',
    ddh3mo: '',
    ddh6mo: '',
    ddh9mo: '',
    ddh12mo: '',
    ddh18mo: '',
    ddh24mo: '',
    ddh36mo: '',
    cvsMurmurChecked: false,
    cvsMurmurDischarge: '',
    cvsMurmur40wk: '',
    cvsMurmur3mo: '',
    cvsMurmur6mo: '',
    cvsMurmur9mo: '',
    cvsMurmur12mo: '',
    cvsMurmur18mo: '',
    cvsMurmur24mo: '',
    cvsMurmur36mo: '',
    cvsHeartSoundsChecked: false,
    cvsHeartSoundsDischarge: '',
    cvsHeartSounds40wk: '',
    cvsHeartSounds3mo: '',
    cvsHeartSounds6mo: '',
    cvsHeartSounds9mo: '',
    cvsHeartSounds12mo: '',
    cvsHeartSounds18mo: '',
    cvsHeartSounds24mo: '',
    cvsHeartSounds36mo: '',
    lungsBpdChecked: false,
    lungsBpdDischarge: '',
    lungsBpd40wk: '',
    lungsBpd3mo: '',
    lungsBpd6mo: '',
    lungsBpd9mo: '',
    lungsBpd12mo: '',
    lungsBpd18mo: '',
    lungsBpd24mo: '',
    lungsBpd36mo: '',
    lungsHradChecked: false,
    lungsHradDischarge: '',
    lungsHrad40wk: '',
    lungsHrad3mo: '',
    lungsHrad6mo: '',
    lungsHrad9mo: '',
    lungsHrad12mo: '',
    lungsHrad18mo: '',
    lungsHrad24mo: '',
    lungsHrad36mo: '',
    abdomenHepatomegaly: false,
    abdomenHepatomegalyDischarge: '',
    abdomenHepatomegaly40wk: '',
    abdomenHepatomegaly3mo: '',
    abdomenHepatomegaly6mo: '',
    abdomenHepatomegaly9mo: '',
    abdomenHepatomegaly12mo: '',
    abdomenHepatomegaly18mo: '',
    abdomenHepatomegaly24mo: '',
    abdomenHepatomegaly36mo: '',
    umbilicalHerniaChecked: false,
    umbilicalHerniaDischarge: '',
    umbilicalHernia40wk: '',
    umbilicalHernia3mo: '',
    umbilicalHernia6mo: '',
    umbilicalHernia9mo: '',
    umbilicalHernia12mo: '',
    umbilicalHernia18mo: '',
    umbilicalHernia24mo: '',
    umbilicalHernia36mo: '',
    inguinalHerniaChecked: false,
    inguinalHerniaDischarge: '',
    inguinalHernia40wk: '',
    inguinalHernia3mo: '',
    inguinalHernia6mo: '',
    inguinalHernia9mo: '',
    inguinalHernia12mo: '',
    inguinalHernia18mo: '',
    inguinalHernia24mo: '',
    inguinalHernia36mo: '',
    undescendedTestisChecked: false,
    undescendedTestisDischarge: '',
    undescendedTestis40wk: '',
    undescendedTestis3mo: '',
    undescendedTestis6mo: '',
    undescendedTestis9mo: '',
    undescendedTestis12mo: '',
    undescendedTestis18mo: '',
    undescendedTestis24mo: '',
    undescendedTestis36mo: '',
    medicationsDischarge: '',
    medications40wk: '',
    medications3mo: '',
    medications6mo: '',
    medications9mo: '',
    medications12mo: '',
    medications18mo: '',
    medications24mo: '',
    medications36mo: '',
    othersDischarge: '',
    others40wk: '',
    others3mo: '',
    others6mo: '',
    others9mo: '',
    others12mo: '',
    others18mo: '',
    others24mo: '',
    others36mo: '',
    reAdmissionText: '',
    surgeryText: '',
    bloodTransfusionText: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const examination: MedicalExaminationType = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      dateDischarge: formData.dateDischarge || '',
      date40wk: formData.date40wk || '',
      date3mo: formData.date3mo || '',
      date6mo: formData.date6mo || '',
      date9mo: formData.date9mo || '',
      date12mo: formData.date12mo || '',
      date18mo: formData.date18mo || '',
      date24mo: formData.date24mo || '',
      date36mo: formData.date36mo || '',
      seizuresChecked: formData.seizuresChecked || false,
      seizuresDischarge: formData.seizuresDischarge || '',
      seizures40wk: formData.seizures40wk || '',
      seizures3mo: formData.seizures3mo || '',
      seizures6mo: formData.seizures6mo || '',
      seizures9mo: formData.seizures9mo || '',
      seizures12mo: formData.seizures12mo || '',
      seizures18mo: formData.seizures18mo || '',
      seizures24mo: formData.seizures24mo || '',
      seizures36mo: formData.seizures36mo || '',
      pallorChecked: formData.pallorChecked || false,
      pallorDischarge: formData.pallorDischarge || '',
      pallor40wk: formData.pallor40wk || '',
      pallor3mo: formData.pallor3mo || '',
      pallor6mo: formData.pallor6mo || '',
      pallor9mo: formData.pallor9mo || '',
      pallor12mo: formData.pallor12mo || '',
      pallor18mo: formData.pallor18mo || '',
      pallor24mo: formData.pallor24mo || '',
      pallor36mo: formData.pallor36mo || '',
      ricketsChecked: formData.ricketsChecked || false,
      ricketsDischarge: formData.ricketsDischarge || '',
      rickets40wk: formData.rickets40wk || '',
      rickets3mo: formData.rickets3mo || '',
      rickets6mo: formData.rickets6mo || '',
      rickets9mo: formData.rickets9mo || '',
      rickets12mo: formData.rickets12mo || '',
      rickets18mo: formData.rickets18mo || '',
      rickets24mo: formData.rickets24mo || '',
      rickets36mo: formData.rickets36mo || '',
      oralThrushChecked: formData.oralThrushChecked || false,
      oralThrushDischarge: formData.oralThrushDischarge || '',
      oralThrush40wk: formData.oralThrush40wk || '',
      oralThrush3mo: formData.oralThrush3mo || '',
      oralThrush6mo: formData.oralThrush6mo || '',
      oralThrush9mo: formData.oralThrush9mo || '',
      oralThrush12mo: formData.oralThrush12mo || '',
      oralThrush18mo: formData.oralThrush18mo || '',
      oralThrush24mo: formData.oralThrush24mo || '',
      oralThrush36mo: formData.oralThrush36mo || '',
      ddhChecked: formData.ddhChecked || false,
      ddhDischarge: formData.ddhDischarge || '',
      ddh40wk: formData.ddh40wk || '',
      ddh3mo: formData.ddh3mo || '',
      ddh6mo: formData.ddh6mo || '',
      ddh9mo: formData.ddh9mo || '',
      ddh12mo: formData.ddh12mo || '',
      ddh18mo: formData.ddh18mo || '',
      ddh24mo: formData.ddh24mo || '',
      ddh36mo: formData.ddh36mo || '',
      cvsMurmurChecked: formData.cvsMurmurChecked || false,
      cvsMurmurDischarge: formData.cvsMurmurDischarge || '',
      cvsMurmur40wk: formData.cvsMurmur40wk || '',
      cvsMurmur3mo: formData.cvsMurmur3mo || '',
      cvsMurmur6mo: formData.cvsMurmur6mo || '',
      cvsMurmur9mo: formData.cvsMurmur9mo || '',
      cvsMurmur12mo: formData.cvsMurmur12mo || '',
      cvsMurmur18mo: formData.cvsMurmur18mo || '',
      cvsMurmur24mo: formData.cvsMurmur24mo || '',
      cvsMurmur36mo: formData.cvsMurmur36mo || '',
      cvsHeartSoundsChecked: formData.cvsHeartSoundsChecked || false,
      cvsHeartSoundsDischarge: formData.cvsHeartSoundsDischarge || '',
      cvsHeartSounds40wk: formData.cvsHeartSounds40wk || '',
      cvsHeartSounds3mo: formData.cvsHeartSounds3mo || '',
      cvsHeartSounds6mo: formData.cvsHeartSounds6mo || '',
      cvsHeartSounds9mo: formData.cvsHeartSounds9mo || '',
      cvsHeartSounds12mo: formData.cvsHeartSounds12mo || '',
      cvsHeartSounds18mo: formData.cvsHeartSounds18mo || '',
      cvsHeartSounds24mo: formData.cvsHeartSounds24mo || '',
      cvsHeartSounds36mo: formData.cvsHeartSounds36mo || '',
      lungsBpdChecked: formData.lungsBpdChecked || false,
      lungsBpdDischarge: formData.lungsBpdDischarge || '',
      lungsBpd40wk: formData.lungsBpd40wk || '',
      lungsBpd3mo: formData.lungsBpd3mo || '',
      lungsBpd6mo: formData.lungsBpd6mo || '',
      lungsBpd9mo: formData.lungsBpd9mo || '',
      lungsBpd12mo: formData.lungsBpd12mo || '',
      lungsBpd18mo: formData.lungsBpd18mo || '',
      lungsBpd24mo: formData.lungsBpd24mo || '',
      lungsBpd36mo: formData.lungsBpd36mo || '',
      lungsHradChecked: formData.lungsHradChecked || false,
      lungsHradDischarge: formData.lungsHradDischarge || '',
      lungsHrad40wk: formData.lungsHrad40wk || '',
      lungsHrad3mo: formData.lungsHrad3mo || '',
      lungsHrad6mo: formData.lungsHrad6mo || '',
      lungsHrad9mo: formData.lungsHrad9mo || '',
      lungsHrad12mo: formData.lungsHrad12mo || '',
      lungsHrad18mo: formData.lungsHrad18mo || '',
      lungsHrad24mo: formData.lungsHrad24mo || '',
      lungsHrad36mo: formData.lungsHrad36mo || '',
      abdomenHepatomegaly: formData.abdomenHepatomegaly || false,
      abdomenHepatomegalyDischarge: formData.abdomenHepatomegalyDischarge || '',
      abdomenHepatomegaly40wk: formData.abdomenHepatomegaly40wk || '',
      abdomenHepatomegaly3mo: formData.abdomenHepatomegaly3mo || '',
      abdomenHepatomegaly6mo: formData.abdomenHepatomegaly6mo || '',
      abdomenHepatomegaly9mo: formData.abdomenHepatomegaly9mo || '',
      abdomenHepatomegaly12mo: formData.abdomenHepatomegaly12mo || '',
      abdomenHepatomegaly18mo: formData.abdomenHepatomegaly18mo || '',
      abdomenHepatomegaly24mo: formData.abdomenHepatomegaly24mo || '',
      abdomenHepatomegaly36mo: formData.abdomenHepatomegaly36mo || '',
      umbilicalHerniaChecked: formData.umbilicalHerniaChecked || false,
      umbilicalHerniaDischarge: formData.umbilicalHerniaDischarge || '',
      umbilicalHernia40wk: formData.umbilicalHernia40wk || '',
      umbilicalHernia3mo: formData.umbilicalHernia3mo || '',
      umbilicalHernia6mo: formData.umbilicalHernia6mo || '',
      umbilicalHernia9mo: formData.umbilicalHernia9mo || '',
      umbilicalHernia12mo: formData.umbilicalHernia12mo || '',
      umbilicalHernia18mo: formData.umbilicalHernia18mo || '',
      umbilicalHernia24mo: formData.umbilicalHernia24mo || '',
      umbilicalHernia36mo: formData.umbilicalHernia36mo || '',
      inguinalHerniaChecked: formData.inguinalHerniaChecked || false,
      inguinalHerniaDischarge: formData.inguinalHerniaDischarge || '',
      inguinalHernia40wk: formData.inguinalHernia40wk || '',
      inguinalHernia3mo: formData.inguinalHernia3mo || '',
      inguinalHernia6mo: formData.inguinalHernia6mo || '',
      inguinalHernia9mo: formData.inguinalHernia9mo || '',
      inguinalHernia12mo: formData.inguinalHernia12mo || '',
      inguinalHernia18mo: formData.inguinalHernia18mo || '',
      inguinalHernia24mo: formData.inguinalHernia24mo || '',
      inguinalHernia36mo: formData.inguinalHernia36mo || '',
      undescendedTestisChecked: formData.undescendedTestisChecked || false,
      undescendedTestisDischarge: formData.undescendedTestisDischarge || '',
      undescendedTestis40wk: formData.undescendedTestis40wk || '',
      undescendedTestis3mo: formData.undescendedTestis3mo || '',
      undescendedTestis6mo: formData.undescendedTestis6mo || '',
      undescendedTestis9mo: formData.undescendedTestis9mo || '',
      undescendedTestis12mo: formData.undescendedTestis12mo || '',
      undescendedTestis18mo: formData.undescendedTestis18mo || '',
      undescendedTestis24mo: formData.undescendedTestis24mo || '',
      undescendedTestis36mo: formData.undescendedTestis36mo || '',
      medicationsDischarge: formData.medicationsDischarge || '',
      medications40wk: formData.medications40wk || '',
      medications3mo: formData.medications3mo || '',
      medications6mo: formData.medications6mo || '',
      medications9mo: formData.medications9mo || '',
      medications12mo: formData.medications12mo || '',
      medications18mo: formData.medications18mo || '',
      medications24mo: formData.medications24mo || '',
      medications36mo: formData.medications36mo || '',
      othersDischarge: formData.othersDischarge || '',
      others40wk: formData.others40wk || '',
      others3mo: formData.others3mo || '',
      others6mo: formData.others6mo || '',
      others9mo: formData.others9mo || '',
      others12mo: formData.others12mo || '',
      others18mo: formData.others18mo || '',
      others24mo: formData.others24mo || '',
      others36mo: formData.others36mo || '',
      reAdmissionText: formData.reAdmissionText || '',
      surgeryText: formData.surgeryText || '',
      bloodTransfusionText: formData.bloodTransfusionText || '',
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addMedicalExamination(examination);
    toast.success('Medical examination record saved');
    onBack();
  };

  const updateField = (field: string, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  // Get all examinations for this newborn
  const examinations = context.medicalExaminations
    .filter(m => m.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>MEDICAL EXAMINATION</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                Comprehensive medical examination tracking for {newbornName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack} className="bg-white text-purple-900 hover:bg-purple-50">
              <ArrowLeft className="size-4 mr-2" />
              Back to Visit
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Examination Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Medical Examination Record</CardTitle>
            <CardDescription>Track examination findings across multiple visits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="border border-gray-300 px-3 py-2 text-left font-medium min-w-[200px]">Date</th>
                    <th className="border border-gray-300 px-2 py-2 text-center font-medium min-w-[90px]">Discharge</th>
                    <th className="border border-gray-300 px-2 py-2 text-center font-medium min-w-[90px]">40 wk</th>
                    <th className="border border-gray-300 px-2 py-2 text-center font-medium min-w-[90px]">3 mo</th>
                    <th className="border border-gray-300 px-2 py-2 text-center font-medium min-w-[90px]">6 mo</th>
                    <th className="border border-gray-300 px-2 py-2 text-center font-medium min-w-[90px]">9 mo</th>
                    <th className="border border-gray-300 px-2 py-2 text-center font-medium min-w-[90px]">12 mo</th>
                    <th className="border border-gray-300 px-2 py-2 text-center font-medium min-w-[90px]">18 mo</th>
                    <th className="border border-gray-300 px-2 py-2 text-center font-medium min-w-[90px]">24 mo</th>
                    <th className="border border-gray-300 px-2 py-2 text-center font-medium min-w-[90px]">36 mo</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Symptoms Section Header */}
                  <tr className="bg-gray-200">
                    <td className="border border-gray-300 px-3 py-2 font-medium" colSpan={10}>
                      Symptoms
                    </td>
                  </tr>

                  {/* Seizures */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.seizuresChecked} 
                          onCheckedChange={(checked) => updateField('seizuresChecked', checked as boolean)} 
                        />
                        <span>Seizures</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.seizuresDischarge} onChange={(e) => updateField('seizuresDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.seizures40wk} onChange={(e) => updateField('seizures40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.seizures3mo} onChange={(e) => updateField('seizures3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.seizures6mo} onChange={(e) => updateField('seizures6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.seizures9mo} onChange={(e) => updateField('seizures9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.seizures12mo} onChange={(e) => updateField('seizures12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.seizures18mo} onChange={(e) => updateField('seizures18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.seizures24mo} onChange={(e) => updateField('seizures24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.seizures36mo} onChange={(e) => updateField('seizures36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* General Physical Exam Section Header */}
                  <tr className="bg-gray-200">
                    <td className="border border-gray-300 px-3 py-2 font-medium" colSpan={10}>
                      General physical Exam
                    </td>
                  </tr>

                  {/* Pallor, icterus */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.pallorChecked} 
                          onCheckedChange={(checked) => updateField('pallorChecked', checked as boolean)} 
                        />
                        <span>Pallor, icterus</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.pallorDischarge} onChange={(e) => updateField('pallorDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.pallor40wk} onChange={(e) => updateField('pallor40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.pallor3mo} onChange={(e) => updateField('pallor3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.pallor6mo} onChange={(e) => updateField('pallor6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.pallor9mo} onChange={(e) => updateField('pallor9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.pallor12mo} onChange={(e) => updateField('pallor12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.pallor18mo} onChange={(e) => updateField('pallor18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.pallor24mo} onChange={(e) => updateField('pallor24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.pallor36mo} onChange={(e) => updateField('pallor36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* Rickets,AF */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.ricketsChecked} 
                          onCheckedChange={(checked) => updateField('ricketsChecked', checked as boolean)} 
                        />
                        <span>Rickets, AF</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.ricketsDischarge} onChange={(e) => updateField('ricketsDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.rickets40wk} onChange={(e) => updateField('rickets40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.rickets3mo} onChange={(e) => updateField('rickets3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.rickets6mo} onChange={(e) => updateField('rickets6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.rickets9mo} onChange={(e) => updateField('rickets9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.rickets12mo} onChange={(e) => updateField('rickets12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.rickets18mo} onChange={(e) => updateField('rickets18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.rickets24mo} onChange={(e) => updateField('rickets24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.rickets36mo} onChange={(e) => updateField('rickets36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* Oral thrush */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.oralThrushChecked} 
                          onCheckedChange={(checked) => updateField('oralThrushChecked', checked as boolean)} 
                        />
                        <span>Oral thrush</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.oralThrushDischarge} onChange={(e) => updateField('oralThrushDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.oralThrush40wk} onChange={(e) => updateField('oralThrush40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.oralThrush3mo} onChange={(e) => updateField('oralThrush3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.oralThrush6mo} onChange={(e) => updateField('oralThrush6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.oralThrush9mo} onChange={(e) => updateField('oralThrush9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.oralThrush12mo} onChange={(e) => updateField('oralThrush12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.oralThrush18mo} onChange={(e) => updateField('oralThrush18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.oralThrush24mo} onChange={(e) => updateField('oralThrush24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.oralThrush36mo} onChange={(e) => updateField('oralThrush36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* DDH */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.ddhChecked} 
                          onCheckedChange={(checked) => updateField('ddhChecked', checked as boolean)} 
                        />
                        <span>DDH</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.ddhDischarge} onChange={(e) => updateField('ddhDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.ddh40wk} onChange={(e) => updateField('ddh40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.ddh3mo} onChange={(e) => updateField('ddh3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.ddh6mo} onChange={(e) => updateField('ddh6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.ddh9mo} onChange={(e) => updateField('ddh9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.ddh12mo} onChange={(e) => updateField('ddh12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.ddh18mo} onChange={(e) => updateField('ddh18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.ddh24mo} onChange={(e) => updateField('ddh24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.ddh36mo} onChange={(e) => updateField('ddh36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* CVS Section Header */}
                  <tr className="bg-gray-200">
                    <td className="border border-gray-300 px-3 py-2 font-medium" colSpan={10}>
                      CVS
                    </td>
                  </tr>

                  {/* Murmur */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.cvsMurmurChecked} 
                          onCheckedChange={(checked) => updateField('cvsMurmurChecked', checked as boolean)} 
                        />
                        <span>Murmur</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsMurmurDischarge} onChange={(e) => updateField('cvsMurmurDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsMurmur40wk} onChange={(e) => updateField('cvsMurmur40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsMurmur3mo} onChange={(e) => updateField('cvsMurmur3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsMurmur6mo} onChange={(e) => updateField('cvsMurmur6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsMurmur9mo} onChange={(e) => updateField('cvsMurmur9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsMurmur12mo} onChange={(e) => updateField('cvsMurmur12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsMurmur18mo} onChange={(e) => updateField('cvsMurmur18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsMurmur24mo} onChange={(e) => updateField('cvsMurmur24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsMurmur36mo} onChange={(e) => updateField('cvsMurmur36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* Heart sounds */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.cvsHeartSoundsChecked} 
                          onCheckedChange={(checked) => updateField('cvsHeartSoundsChecked', checked as boolean)} 
                        />
                        <span>Heart sounds</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsHeartSoundsDischarge} onChange={(e) => updateField('cvsHeartSoundsDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsHeartSounds40wk} onChange={(e) => updateField('cvsHeartSounds40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsHeartSounds3mo} onChange={(e) => updateField('cvsHeartSounds3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsHeartSounds6mo} onChange={(e) => updateField('cvsHeartSounds6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsHeartSounds9mo} onChange={(e) => updateField('cvsHeartSounds9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsHeartSounds12mo} onChange={(e) => updateField('cvsHeartSounds12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsHeartSounds18mo} onChange={(e) => updateField('cvsHeartSounds18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsHeartSounds24mo} onChange={(e) => updateField('cvsHeartSounds24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.cvsHeartSounds36mo} onChange={(e) => updateField('cvsHeartSounds36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* Lungs Section Header */}
                  <tr className="bg-gray-200">
                    <td className="border border-gray-300 px-3 py-2 font-medium" colSpan={10}>
                      Lungs
                    </td>
                  </tr>

                  {/* BPD */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.lungsBpdChecked} 
                          onCheckedChange={(checked) => updateField('lungsBpdChecked', checked as boolean)} 
                        />
                        <span>BPD</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsBpdDischarge} onChange={(e) => updateField('lungsBpdDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsBpd40wk} onChange={(e) => updateField('lungsBpd40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsBpd3mo} onChange={(e) => updateField('lungsBpd3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsBpd6mo} onChange={(e) => updateField('lungsBpd6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsBpd9mo} onChange={(e) => updateField('lungsBpd9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsBpd12mo} onChange={(e) => updateField('lungsBpd12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsBpd18mo} onChange={(e) => updateField('lungsBpd18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsBpd24mo} onChange={(e) => updateField('lungsBpd24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsBpd36mo} onChange={(e) => updateField('lungsBpd36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* HRAD */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.lungsHradChecked} 
                          onCheckedChange={(checked) => updateField('lungsHradChecked', checked as boolean)} 
                        />
                        <span>HRAD</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsHradDischarge} onChange={(e) => updateField('lungsHradDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsHrad40wk} onChange={(e) => updateField('lungsHrad40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsHrad3mo} onChange={(e) => updateField('lungsHrad3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsHrad6mo} onChange={(e) => updateField('lungsHrad6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsHrad9mo} onChange={(e) => updateField('lungsHrad9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsHrad12mo} onChange={(e) => updateField('lungsHrad12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsHrad18mo} onChange={(e) => updateField('lungsHrad18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsHrad24mo} onChange={(e) => updateField('lungsHrad24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.lungsHrad36mo} onChange={(e) => updateField('lungsHrad36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* Abdomen Section Header */}
                  <tr className="bg-gray-200">
                    <td className="border border-gray-300 px-3 py-2 font-medium" colSpan={10}>
                      Abdomen
                    </td>
                  </tr>

                  {/* Hepatosplenomegaly */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.abdomenHepatomegaly} 
                          onCheckedChange={(checked) => updateField('abdomenHepatomegaly', checked as boolean)} 
                        />
                        <span>Hepatosplenomegaly</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.abdomenHepatomegalyDischarge} onChange={(e) => updateField('abdomenHepatomegalyDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.abdomenHepatomegaly40wk} onChange={(e) => updateField('abdomenHepatomegaly40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.abdomenHepatomegaly3mo} onChange={(e) => updateField('abdomenHepatomegaly3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.abdomenHepatomegaly6mo} onChange={(e) => updateField('abdomenHepatomegaly6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.abdomenHepatomegaly9mo} onChange={(e) => updateField('abdomenHepatomegaly9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.abdomenHepatomegaly12mo} onChange={(e) => updateField('abdomenHepatomegaly12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.abdomenHepatomegaly18mo} onChange={(e) => updateField('abdomenHepatomegaly18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.abdomenHepatomegaly24mo} onChange={(e) => updateField('abdomenHepatomegaly24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.abdomenHepatomegaly36mo} onChange={(e) => updateField('abdomenHepatomegaly36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* Umbilical hernia */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.umbilicalHerniaChecked} 
                          onCheckedChange={(checked) => updateField('umbilicalHerniaChecked', checked as boolean)} 
                        />
                        <span>Umbilical hernia</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.umbilicalHerniaDischarge} onChange={(e) => updateField('umbilicalHerniaDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.umbilicalHernia40wk} onChange={(e) => updateField('umbilicalHernia40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.umbilicalHernia3mo} onChange={(e) => updateField('umbilicalHernia3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.umbilicalHernia6mo} onChange={(e) => updateField('umbilicalHernia6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.umbilicalHernia9mo} onChange={(e) => updateField('umbilicalHernia9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.umbilicalHernia12mo} onChange={(e) => updateField('umbilicalHernia12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.umbilicalHernia18mo} onChange={(e) => updateField('umbilicalHernia18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.umbilicalHernia24mo} onChange={(e) => updateField('umbilicalHernia24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.umbilicalHernia36mo} onChange={(e) => updateField('umbilicalHernia36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* Inguinal hernia */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.inguinalHerniaChecked} 
                          onCheckedChange={(checked) => updateField('inguinalHerniaChecked', checked as boolean)} 
                        />
                        <span>Inguinal hernia</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.inguinalHerniaDischarge} onChange={(e) => updateField('inguinalHerniaDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.inguinalHernia40wk} onChange={(e) => updateField('inguinalHernia40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.inguinalHernia3mo} onChange={(e) => updateField('inguinalHernia3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.inguinalHernia6mo} onChange={(e) => updateField('inguinalHernia6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.inguinalHernia9mo} onChange={(e) => updateField('inguinalHernia9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.inguinalHernia12mo} onChange={(e) => updateField('inguinalHernia12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.inguinalHernia18mo} onChange={(e) => updateField('inguinalHernia18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.inguinalHernia24mo} onChange={(e) => updateField('inguinalHernia24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.inguinalHernia36mo} onChange={(e) => updateField('inguinalHernia36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* Undescended testis */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <Checkbox 
                          checked={formData.undescendedTestisChecked} 
                          onCheckedChange={(checked) => updateField('undescendedTestisChecked', checked as boolean)} 
                        />
                        <span>Undescended testis</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.undescendedTestisDischarge} onChange={(e) => updateField('undescendedTestisDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.undescendedTestis40wk} onChange={(e) => updateField('undescendedTestis40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.undescendedTestis3mo} onChange={(e) => updateField('undescendedTestis3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.undescendedTestis6mo} onChange={(e) => updateField('undescendedTestis6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.undescendedTestis9mo} onChange={(e) => updateField('undescendedTestis9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.undescendedTestis12mo} onChange={(e) => updateField('undescendedTestis12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.undescendedTestis18mo} onChange={(e) => updateField('undescendedTestis18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.undescendedTestis24mo} onChange={(e) => updateField('undescendedTestis24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.undescendedTestis36mo} onChange={(e) => updateField('undescendedTestis36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* MEDICATIONS */}
                  <tr className="bg-gray-200">
                    <td className="border border-gray-300 px-3 py-2 font-medium" colSpan={10}>
                      MEDICATIONS (other than supplements)
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50"></td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.medicationsDischarge} onChange={(e) => updateField('medicationsDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.medications40wk} onChange={(e) => updateField('medications40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.medications3mo} onChange={(e) => updateField('medications3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.medications6mo} onChange={(e) => updateField('medications6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.medications9mo} onChange={(e) => updateField('medications9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.medications12mo} onChange={(e) => updateField('medications12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.medications18mo} onChange={(e) => updateField('medications18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.medications24mo} onChange={(e) => updateField('medications24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.medications36mo} onChange={(e) => updateField('medications36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* OTHERS */}
                  <tr className="bg-gray-200">
                    <td className="border border-gray-300 px-3 py-2 font-medium" colSpan={10}>
                      OTHERS
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 pl-6 bg-gray-50"></td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.othersDischarge} onChange={(e) => updateField('othersDischarge', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.others40wk} onChange={(e) => updateField('others40wk', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.others3mo} onChange={(e) => updateField('others3mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.others6mo} onChange={(e) => updateField('others6mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.others9mo} onChange={(e) => updateField('others9mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.others12mo} onChange={(e) => updateField('others12mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.others18mo} onChange={(e) => updateField('others18mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.others24mo} onChange={(e) => updateField('others24mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input value={formData.others36mo} onChange={(e) => updateField('others36mo', e.target.value)} className="h-8 text-xs" />
                    </td>
                  </tr>

                  {/* Bottom row with three columns */}
                  <tr>
                    <td className="border border-gray-300 px-3 py-2 font-medium bg-gray-100">Re-admission with date and diagnosis :</td>
                    <td className="border border-gray-300 px-2 py-2" colSpan={3}>
                      <Textarea
                        value={formData.reAdmissionText}
                        onChange={(e) => updateField('reAdmissionText', e.target.value)}
                        placeholder="Enter re-admission details..."
                        rows={3}
                        className="text-xs"
                      />
                    </td>
                    <td className="border border-gray-300 px-3 py-2 font-medium bg-gray-100">Surgery with date:</td>
                    <td className="border border-gray-300 px-2 py-2" colSpan={2}>
                      <Textarea
                        value={formData.surgeryText}
                        onChange={(e) => updateField('surgeryText', e.target.value)}
                        placeholder="Enter surgery details..."
                        rows={3}
                        className="text-xs"
                      />
                    </td>
                    <td className="border border-gray-300 px-3 py-2 font-medium bg-gray-100">Blood transfusions at FU with date:</td>
                    <td className="border border-gray-300 px-2 py-2" colSpan={3}>
                      <Textarea
                        value={formData.bloodTransfusionText}
                        onChange={(e) => updateField('bloodTransfusionText', e.target.value)}
                        placeholder="Enter transfusion details..."
                        rows={3}
                        className="text-xs"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-3">
          <Button type="submit" size="lg" className="flex-1">
            <Save className="size-4 mr-2" />
            Save Examination Record
          </Button>
          <Button type="button" variant="outline" size="lg" onClick={onBack}>
            Cancel
          </Button>
        </div>
      </form>

      {/* Previous Records */}
      {examinations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Previous Examination Records</CardTitle>
            <CardDescription>History of medical examinations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {examinations.map((exam) => (
                <div key={exam.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">Medical Examination</p>
                      <p className="text-sm text-gray-500">{new Date(exam.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">
                    Recorded by {exam.recordedBy} on {new Date(exam.recordedAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
