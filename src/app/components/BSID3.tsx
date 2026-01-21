import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { AppContextType, BSID3Record as BSID3RecordType } from '../App';

type BSID3Props = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function BSID3({ context, newbornId, newbornName, onBack }: BSID3Props) {
  const [formData, setFormData] = useState<Partial<BSID3RecordType>>({
    assessmentEntries: [
      {
        date: '',
        correctedAge: '',
        cognitiveRaw: '',
        cognitiveDQ: '',
        receptiveRaw: '',
        receptiveDQ: '',
        expressiveRaw: '',
        expressiveDQ: '',
        grossMotorRaw: '',
        grossMotorDQ: '',
        fineMotorRaw: '',
        fineMotorDQ: '',
        finalImpression: ''
      }
    ],
    finalImpression: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: BSID3RecordType = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      assessmentEntries: formData.assessmentEntries || [],
      finalImpression: formData.finalImpression || '',
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addBSID3Record(record);
    toast.success('BSID-3 assessment saved');
    onBack();
  };

  const updateField = (field: keyof BSID3RecordType, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const addAssessmentEntry = () => {
    setFormData({
      ...formData,
      assessmentEntries: [
        ...(formData.assessmentEntries || []),
        {
          date: '',
          correctedAge: '',
          cognitiveRaw: '',
          cognitiveDQ: '',
          receptiveRaw: '',
          receptiveDQ: '',
          expressiveRaw: '',
          expressiveDQ: '',
          grossMotorRaw: '',
          grossMotorDQ: '',
          fineMotorRaw: '',
          fineMotorDQ: '',
          finalImpression: ''
        }
      ]
    });
  };

  const removeAssessmentEntry = (index: number) => {
    const entries = formData.assessmentEntries || [];
    setFormData({
      ...formData,
      assessmentEntries: entries.filter((_, i) => i !== index)
    });
  };

  const updateAssessmentEntry = (index: number, field: string, value: string) => {
    const entries = [...(formData.assessmentEntries || [])];
    entries[index] = { ...entries[index], [field]: value };
    setFormData({ ...formData, assessmentEntries: entries });
  };

  // Get all records for this newborn
  const records = context.bsis3Records
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>BSID-3</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                Bayley Scales of Infant and Toddler Development - 3rd Edition for {newbornName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack} className="bg-white text-purple-900 hover:bg-purple-50">
              <ArrowLeft className="size-4 mr-2" />
              Back to Visit
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Assessment Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>BSID-3 Assessment Table</CardTitle>
            <CardDescription>Track developmental scores across multiple time periods</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-900 text-white">
                      <th className="border border-gray-300 px-3 py-2 text-left font-medium" rowSpan={2}>Date</th>
                      <th className="border border-gray-300 px-3 py-2 text-left font-medium" rowSpan={2}>Corr age</th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-medium" colSpan={2}>Cognitive</th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-medium" colSpan={2}>Receptive communication</th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-medium" colSpan={2}>Expressive communication</th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-medium" colSpan={2}>Gross motor</th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-medium" colSpan={2}>Fine motor</th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-medium" rowSpan={2}>Final impression</th>
                    </tr>
                    <tr className="bg-gray-800 text-white">
                      <th className="border border-gray-300 px-2 py-1 text-xs">Raw score</th>
                      <th className="border border-gray-300 px-2 py-1 text-xs">DQ</th>
                      <th className="border border-gray-300 px-2 py-1 text-xs">Raw score</th>
                      <th className="border border-gray-300 px-2 py-1 text-xs">DQ</th>
                      <th className="border border-gray-300 px-2 py-1 text-xs">Raw score</th>
                      <th className="border border-gray-300 px-2 py-1 text-xs">DQ</th>
                      <th className="border border-gray-300 px-2 py-1 text-xs">Raw score</th>
                      <th className="border border-gray-300 px-2 py-1 text-xs">DQ</th>
                      <th className="border border-gray-300 px-2 py-1 text-xs">Raw score</th>
                      <th className="border border-gray-300 px-2 py-1 text-xs">DQ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.assessmentEntries?.map((entry, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.date}
                            onChange={(e) => updateAssessmentEntry(index, 'date', e.target.value)}
                            placeholder="Date"
                            className="h-8 text-xs min-w-[100px]"
                          />
                        </td>
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.correctedAge}
                            onChange={(e) => updateAssessmentEntry(index, 'correctedAge', e.target.value)}
                            placeholder="Age"
                            className="h-8 text-xs min-w-[80px]"
                          />
                        </td>
                        {/* Cognitive */}
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.cognitiveRaw}
                            onChange={(e) => updateAssessmentEntry(index, 'cognitiveRaw', e.target.value)}
                            placeholder="Raw"
                            className="h-8 text-xs min-w-[70px]"
                          />
                        </td>
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.cognitiveDQ}
                            onChange={(e) => updateAssessmentEntry(index, 'cognitiveDQ', e.target.value)}
                            placeholder="DQ"
                            className="h-8 text-xs min-w-[70px]"
                          />
                        </td>
                        {/* Receptive */}
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.receptiveRaw}
                            onChange={(e) => updateAssessmentEntry(index, 'receptiveRaw', e.target.value)}
                            placeholder="Raw"
                            className="h-8 text-xs min-w-[70px]"
                          />
                        </td>
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.receptiveDQ}
                            onChange={(e) => updateAssessmentEntry(index, 'receptiveDQ', e.target.value)}
                            placeholder="DQ"
                            className="h-8 text-xs min-w-[70px]"
                          />
                        </td>
                        {/* Expressive */}
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.expressiveRaw}
                            onChange={(e) => updateAssessmentEntry(index, 'expressiveRaw', e.target.value)}
                            placeholder="Raw"
                            className="h-8 text-xs min-w-[70px]"
                          />
                        </td>
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.expressiveDQ}
                            onChange={(e) => updateAssessmentEntry(index, 'expressiveDQ', e.target.value)}
                            placeholder="DQ"
                            className="h-8 text-xs min-w-[70px]"
                          />
                        </td>
                        {/* Gross Motor */}
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.grossMotorRaw}
                            onChange={(e) => updateAssessmentEntry(index, 'grossMotorRaw', e.target.value)}
                            placeholder="Raw"
                            className="h-8 text-xs min-w-[70px]"
                          />
                        </td>
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.grossMotorDQ}
                            onChange={(e) => updateAssessmentEntry(index, 'grossMotorDQ', e.target.value)}
                            placeholder="DQ"
                            className="h-8 text-xs min-w-[70px]"
                          />
                        </td>
                        {/* Fine Motor */}
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.fineMotorRaw}
                            onChange={(e) => updateAssessmentEntry(index, 'fineMotorRaw', e.target.value)}
                            placeholder="Raw"
                            className="h-8 text-xs min-w-[70px]"
                          />
                        </td>
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.fineMotorDQ}
                            onChange={(e) => updateAssessmentEntry(index, 'fineMotorDQ', e.target.value)}
                            placeholder="DQ"
                            className="h-8 text-xs min-w-[70px]"
                          />
                        </td>
                        {/* Final Impression */}
                        <td className="border border-gray-300 px-1 py-1">
                          <Input
                            value={entry.finalImpression}
                            onChange={(e) => updateAssessmentEntry(index, 'finalImpression', e.target.value)}
                            placeholder="Final impression"
                            className="h-8 text-xs min-w-[150px]"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex gap-2">
                <Button type="button" size="sm" onClick={addAssessmentEntry} variant="outline">
                  <Plus className="size-4 mr-2" />
                  Add Assessment Period
                </Button>
                {formData.assessmentEntries && formData.assessmentEntries.length > 1 && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => removeAssessmentEntry(formData.assessmentEntries!.length - 1)}
                  >
                    <Trash2 className="size-4 mr-2" />
                    Remove Last Entry
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-3">
          <Button type="submit" size="lg" className="flex-1">
            <Save className="size-4 mr-2" />
            Save Assessment
          </Button>
          <Button type="button" variant="outline" size="lg" onClick={onBack}>
            Cancel
          </Button>
        </div>
      </form>

      {/* Previous Assessments */}
      {records.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Previous Assessments</CardTitle>
            <CardDescription>History of BSID-3 assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">BSID-3 Assessment</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">{record.assessmentEntries.length} period(s)</p>
                    </div>
                  </div>
                  {record.finalImpression && (
                    <div className="mt-2">
                      <p className="text-sm font-medium text-gray-700">Final Impression:</p>
                      <p className="text-sm text-gray-600">{record.finalImpression}</p>
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    Recorded by {record.recordedBy} on {new Date(record.recordedAt).toLocaleString()}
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