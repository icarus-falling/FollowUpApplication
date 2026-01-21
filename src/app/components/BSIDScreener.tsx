import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import { AppContextType, BSIDScreenerRecord as BSIDScreenerRecordType } from '../App';

type BSIDScreenerProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

type AgeData = {
  date: string;
  cognitiveRaw: string;
  cognitiveCategory: string;
  receptiveRaw: string;
  receptiveCategory: string;
  expressiveRaw: string;
  expressiveCategory: string;
  grossMotorRaw: string;
  grossMotorCategory: string;
  fineMotorRaw: string;
  fineMotorCategory: string;
  finalImpression: string;
};

export function BSIDScreener({ context, newbornId, newbornName, onBack }: BSIDScreenerProps) {
  const [formData, setFormData] = useState<{[key: string]: AgeData}>({
    '3': { date: '', cognitiveRaw: '', cognitiveCategory: '', receptiveRaw: '', receptiveCategory: '', expressiveRaw: '', expressiveCategory: '', grossMotorRaw: '', grossMotorCategory: '', fineMotorRaw: '', fineMotorCategory: '', finalImpression: '' },
    '6': { date: '', cognitiveRaw: '', cognitiveCategory: '', receptiveRaw: '', receptiveCategory: '', expressiveRaw: '', expressiveCategory: '', grossMotorRaw: '', grossMotorCategory: '', fineMotorRaw: '', fineMotorCategory: '', finalImpression: '' },
    '9': { date: '', cognitiveRaw: '', cognitiveCategory: '', receptiveRaw: '', receptiveCategory: '', expressiveRaw: '', expressiveCategory: '', grossMotorRaw: '', grossMotorCategory: '', fineMotorRaw: '', fineMotorCategory: '', finalImpression: '' },
    '12': { date: '', cognitiveRaw: '', cognitiveCategory: '', receptiveRaw: '', receptiveCategory: '', expressiveRaw: '', expressiveCategory: '', grossMotorRaw: '', grossMotorCategory: '', fineMotorRaw: '', fineMotorCategory: '', finalImpression: '' },
    '15': { date: '', cognitiveRaw: '', cognitiveCategory: '', receptiveRaw: '', receptiveCategory: '', expressiveRaw: '', expressiveCategory: '', grossMotorRaw: '', grossMotorCategory: '', fineMotorRaw: '', fineMotorCategory: '', finalImpression: '' },
    '18': { date: '', cognitiveRaw: '', cognitiveCategory: '', receptiveRaw: '', receptiveCategory: '', expressiveRaw: '', expressiveCategory: '', grossMotorRaw: '', grossMotorCategory: '', fineMotorRaw: '', fineMotorCategory: '', finalImpression: '' },
    '24': { date: '', cognitiveRaw: '', cognitiveCategory: '', receptiveRaw: '', receptiveCategory: '', expressiveRaw: '', expressiveCategory: '', grossMotorRaw: '', grossMotorCategory: '', fineMotorRaw: '', fineMotorCategory: '', finalImpression: '' },
    '36': { date: '', cognitiveRaw: '', cognitiveCategory: '', receptiveRaw: '', receptiveCategory: '', expressiveRaw: '', expressiveCategory: '', grossMotorRaw: '', grossMotorCategory: '', fineMotorRaw: '', fineMotorCategory: '', finalImpression: '' },
  });

  const ages = ['3', '6', '9', '12', '15', '18', '24', '36'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: BSIDScreenerRecordType = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      date3mo: formData['3'].date,
      date6mo: formData['6'].date,
      date9mo: formData['9'].date,
      date12mo: formData['12'].date,
      date15mo: formData['15'].date,
      date18mo: formData['18'].date,
      date24mo: formData['24'].date,
      date36mo: formData['36'].date,
      correctedAge3mo: '3',
      correctedAge6mo: '6',
      correctedAge9mo: '9',
      correctedAge12mo: '12',
      correctedAge15mo: '15',
      correctedAge18mo: '18',
      correctedAge24mo: '24',
      correctedAge36mo: '36',
      cognitiveRaw3mo: formData['3'].cognitiveRaw,
      cognitiveRaw6mo: formData['6'].cognitiveRaw,
      cognitiveRaw9mo: formData['9'].cognitiveRaw,
      cognitiveRaw12mo: formData['12'].cognitiveRaw,
      cognitiveRaw15mo: formData['15'].cognitiveRaw,
      cognitiveRaw18mo: formData['18'].cognitiveRaw,
      cognitiveRaw24mo: formData['24'].cognitiveRaw,
      cognitiveRaw36mo: formData['36'].cognitiveRaw,
      cognitiveCategory3mo: formData['3'].cognitiveCategory,
      cognitiveCategory6mo: formData['6'].cognitiveCategory,
      cognitiveCategory9mo: formData['9'].cognitiveCategory,
      cognitiveCategory12mo: formData['12'].cognitiveCategory,
      cognitiveCategory15mo: formData['15'].cognitiveCategory,
      cognitiveCategory18mo: formData['18'].cognitiveCategory,
      cognitiveCategory24mo: formData['24'].cognitiveCategory,
      cognitiveCategory36mo: formData['36'].cognitiveCategory,
      receptiveRaw3mo: formData['3'].receptiveRaw,
      receptiveRaw6mo: formData['6'].receptiveRaw,
      receptiveRaw9mo: formData['9'].receptiveRaw,
      receptiveRaw12mo: formData['12'].receptiveRaw,
      receptiveRaw15mo: formData['15'].receptiveRaw,
      receptiveRaw18mo: formData['18'].receptiveRaw,
      receptiveRaw24mo: formData['24'].receptiveRaw,
      receptiveRaw36mo: formData['36'].receptiveRaw,
      receptiveCategory3mo: formData['3'].receptiveCategory,
      receptiveCategory6mo: formData['6'].receptiveCategory,
      receptiveCategory9mo: formData['9'].receptiveCategory,
      receptiveCategory12mo: formData['12'].receptiveCategory,
      receptiveCategory15mo: formData['15'].receptiveCategory,
      receptiveCategory18mo: formData['18'].receptiveCategory,
      receptiveCategory24mo: formData['24'].receptiveCategory,
      receptiveCategory36mo: formData['36'].receptiveCategory,
      expressiveRaw3mo: formData['3'].expressiveRaw,
      expressiveRaw6mo: formData['6'].expressiveRaw,
      expressiveRaw9mo: formData['9'].expressiveRaw,
      expressiveRaw12mo: formData['12'].expressiveRaw,
      expressiveRaw15mo: formData['15'].expressiveRaw,
      expressiveRaw18mo: formData['18'].expressiveRaw,
      expressiveRaw24mo: formData['24'].expressiveRaw,
      expressiveRaw36mo: formData['36'].expressiveRaw,
      expressiveCategory3mo: formData['3'].expressiveCategory,
      expressiveCategory6mo: formData['6'].expressiveCategory,
      expressiveCategory9mo: formData['9'].expressiveCategory,
      expressiveCategory12mo: formData['12'].expressiveCategory,
      expressiveCategory15mo: formData['15'].expressiveCategory,
      expressiveCategory18mo: formData['18'].expressiveCategory,
      expressiveCategory24mo: formData['24'].expressiveCategory,
      expressiveCategory36mo: formData['36'].expressiveCategory,
      grossMotorRaw3mo: formData['3'].grossMotorRaw,
      grossMotorRaw6mo: formData['6'].grossMotorRaw,
      grossMotorRaw9mo: formData['9'].grossMotorRaw,
      grossMotorRaw12mo: formData['12'].grossMotorRaw,
      grossMotorRaw15mo: formData['15'].grossMotorRaw,
      grossMotorRaw18mo: formData['18'].grossMotorRaw,
      grossMotorRaw24mo: formData['24'].grossMotorRaw,
      grossMotorRaw36mo: formData['36'].grossMotorRaw,
      grossMotorCategory3mo: formData['3'].grossMotorCategory,
      grossMotorCategory6mo: formData['6'].grossMotorCategory,
      grossMotorCategory9mo: formData['9'].grossMotorCategory,
      grossMotorCategory12mo: formData['12'].grossMotorCategory,
      grossMotorCategory15mo: formData['15'].grossMotorCategory,
      grossMotorCategory18mo: formData['18'].grossMotorCategory,
      grossMotorCategory24mo: formData['24'].grossMotorCategory,
      grossMotorCategory36mo: formData['36'].grossMotorCategory,
      fineMotorRaw3mo: formData['3'].fineMotorRaw,
      fineMotorRaw6mo: formData['6'].fineMotorRaw,
      fineMotorRaw9mo: formData['9'].fineMotorRaw,
      fineMotorRaw12mo: formData['12'].fineMotorRaw,
      fineMotorRaw15mo: formData['15'].fineMotorRaw,
      fineMotorRaw18mo: formData['18'].fineMotorRaw,
      fineMotorRaw24mo: formData['24'].fineMotorRaw,
      fineMotorRaw36mo: formData['36'].fineMotorRaw,
      fineMotorCategory3mo: formData['3'].fineMotorCategory,
      fineMotorCategory6mo: formData['6'].fineMotorCategory,
      fineMotorCategory9mo: formData['9'].fineMotorCategory,
      fineMotorCategory12mo: formData['12'].fineMotorCategory,
      fineMotorCategory15mo: formData['15'].fineMotorCategory,
      fineMotorCategory18mo: formData['18'].fineMotorCategory,
      fineMotorCategory24mo: formData['24'].fineMotorCategory,
      fineMotorCategory36mo: formData['36'].fineMotorCategory,
      finalImpression: formData['3'].finalImpression + '\n' + 
                       formData['6'].finalImpression + '\n' +
                       formData['9'].finalImpression + '\n' +
                       formData['12'].finalImpression + '\n' +
                       formData['15'].finalImpression + '\n' +
                       formData['18'].finalImpression + '\n' +
                       formData['24'].finalImpression + '\n' +
                       formData['36'].finalImpression,
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addBSIDScreenerRecord(record);
    toast.success('BSID Screener assessment saved');
    onBack();
  };

  const updateField = (age: string, field: keyof AgeData, value: string) => {
    setFormData({
      ...formData,
      [age]: {
        ...formData[age],
        [field]: value
      }
    });
  };

  // Get all records for this newborn
  const records = context.bsisScreenerRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>BSID SCREENER</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                Bayley Scales of Infant Development - Developmental screening for {newbornName}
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
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="border border-gray-300 px-3 py-2 font-medium" rowSpan={2}>Date</th>
                    <th className="border border-gray-300 px-3 py-2 font-medium" rowSpan={2}>Corr Age<br/>(mo)</th>
                    <th className="border border-gray-300 px-2 py-2 font-medium text-center" colSpan={2}>Cognitive</th>
                    <th className="border border-gray-300 px-2 py-2 font-medium text-center" colSpan={2}>Receptive<br/>communication</th>
                    <th className="border border-gray-300 px-2 py-2 font-medium text-center" colSpan={2}>Expressive<br/>communication</th>
                    <th className="border border-gray-300 px-2 py-2 font-medium text-center" colSpan={2}>Gross motor</th>
                    <th className="border border-gray-300 px-2 py-2 font-medium text-center" colSpan={2}>Fine motor</th>
                    <th className="border border-gray-300 px-3 py-2 font-medium" rowSpan={2}>Final<br/>Impression</th>
                  </tr>
                  <tr className="bg-gray-800 text-white">
                    <th className="border border-gray-300 px-2 py-1 text-xs">Raw<br/>score</th>
                    <th className="border border-gray-300 px-2 py-1 text-xs">Category</th>
                    <th className="border border-gray-300 px-2 py-1 text-xs">Raw<br/>score</th>
                    <th className="border border-gray-300 px-2 py-1 text-xs">Category</th>
                    <th className="border border-gray-300 px-2 py-1 text-xs">Raw<br/>score</th>
                    <th className="border border-gray-300 px-2 py-1 text-xs">Category</th>
                    <th className="border border-gray-300 px-2 py-1 text-xs">Raw<br/>score</th>
                    <th className="border border-gray-300 px-2 py-1 text-xs">Category</th>
                    <th className="border border-gray-300 px-2 py-1 text-xs">Raw<br/>score</th>
                    <th className="border border-gray-300 px-2 py-1 text-xs">Category</th>
                  </tr>
                </thead>
                <tbody>
                  {ages.map((age, index) => (
                    <tr key={age} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      {/* Date */}
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          type="date"
                          value={formData[age].date}
                          onChange={(e) => updateField(age, 'date', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      {/* Corr Age (mo) - Fixed value */}
                      <td className="border border-gray-300 px-2 py-2 text-center font-medium">
                        {age}
                      </td>
                      {/* Cognitive */}
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].cognitiveRaw}
                          onChange={(e) => updateField(age, 'cognitiveRaw', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].cognitiveCategory}
                          onChange={(e) => updateField(age, 'cognitiveCategory', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      {/* Receptive communication */}
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].receptiveRaw}
                          onChange={(e) => updateField(age, 'receptiveRaw', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].receptiveCategory}
                          onChange={(e) => updateField(age, 'receptiveCategory', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      {/* Expressive communication */}
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].expressiveRaw}
                          onChange={(e) => updateField(age, 'expressiveRaw', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].expressiveCategory}
                          onChange={(e) => updateField(age, 'expressiveCategory', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      {/* Gross motor */}
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].grossMotorRaw}
                          onChange={(e) => updateField(age, 'grossMotorRaw', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].grossMotorCategory}
                          onChange={(e) => updateField(age, 'grossMotorCategory', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      {/* Fine motor */}
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].fineMotorRaw}
                          onChange={(e) => updateField(age, 'fineMotorRaw', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].fineMotorCategory}
                          onChange={(e) => updateField(age, 'fineMotorCategory', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                      {/* Final Impression */}
                      <td className="border border-gray-300 px-1 py-1">
                        <Input
                          value={formData[age].finalImpression}
                          onChange={(e) => updateField(age, 'finalImpression', e.target.value)}
                          className="h-8 text-xs border-0 focus-visible:ring-0"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onBack}>
                Cancel
              </Button>
              <Button type="submit">
                <Save className="size-4 mr-2" />
                Save Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      {/* Previous Assessments */}
      {records.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Previous Assessments</CardTitle>
            <CardDescription>History of BSID Screener assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">BSID Screener Assessment</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">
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
