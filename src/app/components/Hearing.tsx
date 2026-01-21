import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { AppContextType, HearingRecord as HearingRecordType } from '../App';

type HearingProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function Hearing({ context, newbornId, newbornName, onBack }: HearingProps) {
  const [formData, setFormData] = useState<Partial<HearingRecordType>>({
    hearingScreeningNumber: '',
    boaScheduledDate: '',
    boaTestedDate: '',
    boaResult: '',
    boaComments: '',
    oaeScheduledDate: '',
    oaeTestedDate: '',
    oaeResult: '',
    oaeComments: '',
    beraScheduledDate: '',
    beraTestedDate: '',
    beraResult: '',
    beraComments: '',
    speechAssessmentEntries: [
      { date: '', correctedAge: '', receptiveLanguageAge: '', expressiveLanguageAge: '', advice: '' }
    ]
  });

  // State for BERA single text box
  const [beraText, setBeraText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: HearingRecordType = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      hearingScreeningNumber: formData.hearingScreeningNumber || '',
      boaScheduledDate: formData.boaScheduledDate || '',
      boaTestedDate: formData.boaTestedDate || '',
      boaResult: formData.boaResult || '',
      boaComments: formData.boaComments || '',
      oaeScheduledDate: formData.oaeScheduledDate || '',
      oaeTestedDate: formData.oaeTestedDate || '',
      oaeResult: formData.oaeResult || '',
      oaeComments: formData.oaeComments || '',
      beraScheduledDate: formData.beraScheduledDate || '',
      beraTestedDate: formData.beraTestedDate || '',
      beraResult: formData.beraResult || '',
      beraComments: formData.beraComments || '',
      speechAssessmentEntries: formData.speechAssessmentEntries || [],
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addHearingRecord(record);
    toast.success('Hearing assessment saved');
    onBack();
  };

  const updateField = (field: keyof HearingRecordType, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const addSpeechEntry = () => {
    setFormData({
      ...formData,
      speechAssessmentEntries: [
        ...(formData.speechAssessmentEntries || []),
        { date: '', correctedAge: '', receptiveLanguageAge: '', expressiveLanguageAge: '', advice: '' }
      ]
    });
  };

  const removeSpeechEntry = (index: number) => {
    const entries = formData.speechAssessmentEntries || [];
    setFormData({
      ...formData,
      speechAssessmentEntries: entries.filter((_, i) => i !== index)
    });
  };

  const updateSpeechEntry = (
    index: number,
    field: 'date' | 'correctedAge' | 'receptiveLanguageAge' | 'expressiveLanguageAge' | 'advice',
    value: string
  ) => {
    const entries = [...(formData.speechAssessmentEntries || [])];
    entries[index] = { ...entries[index], [field]: value };
    setFormData({ ...formData, speechAssessmentEntries: entries });
  };

  // Get all records for this newborn
  const records = context.hearingRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>HEARING</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                Hearing and speech assessment for {newbornName}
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
        {/* Hearing Screening Number */}
        <Card>
          <CardHeader>
            <CardTitle>Hearing Screening Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label>Hearing screening number:</Label>
              <Input
                value={formData.hearingScreeningNumber}
                onChange={(e) => updateField('hearingScreeningNumber', e.target.value)}
                placeholder="Enter hearing screening number"
              />
            </div>
          </CardContent>
        </Card>

        {/* Hearing Tests */}
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>Hearing Tests</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2 text-left font-medium">Test</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-medium">Scheduled date</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-medium">Tested date</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-medium">Result</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-medium">Comments</th>
                  </tr>
                </thead>
                <tbody>
                  {/* BOA */}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium bg-gray-50">BOA</td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.boaScheduledDate}
                        onChange={(e) => updateField('boaScheduledDate', e.target.value)}
                        placeholder="Scheduled date"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.boaTestedDate}
                        onChange={(e) => updateField('boaTestedDate', e.target.value)}
                        placeholder="Tested date"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.boaResult}
                        onChange={(e) => updateField('boaResult', e.target.value)}
                        placeholder="Result"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.boaComments}
                        onChange={(e) => updateField('boaComments', e.target.value)}
                        placeholder="Comments"
                      />
                    </td>
                  </tr>

                  {/* OAE */}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium bg-gray-50">OAE</td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.oaeScheduledDate}
                        onChange={(e) => updateField('oaeScheduledDate', e.target.value)}
                        placeholder="Scheduled date"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.oaeTestedDate}
                        onChange={(e) => updateField('oaeTestedDate', e.target.value)}
                        placeholder="Tested date"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.oaeResult}
                        onChange={(e) => updateField('oaeResult', e.target.value)}
                        placeholder="Result"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.oaeComments}
                        onChange={(e) => updateField('oaeComments', e.target.value)}
                        placeholder="Comments"
                      />
                    </td>
                  </tr>

                  {/* BERA */}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium bg-gray-50">BERA</td>
                    <td colSpan={4} className="border border-gray-300 px-2 py-2">
                      <Textarea
                        value={beraText}
                        onChange={(e) => setBeraText(e.target.value)}
                        className="w-full min-h-[60px] resize-y border-gray-300"
                        placeholder="Enter BERA test details (scheduled date, tested date, result, comments)..."
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Speech and Language Assessment */}
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>Speech and Language Assessment</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                        <div>Date</div>
                        <div>Corrected age</div>
                      </th>
                      <th className="border border-gray-300 px-3 py-2 text-center font-medium" colSpan={2}>
                        REELS assessment
                      </th>
                      <th className="border border-gray-300 px-3 py-2 text-left font-medium">Advice</th>
                    </tr>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-3 py-1"></th>
                      <th className="border border-gray-300 px-3 py-1 text-center text-xs">Receptive language age</th>
                      <th className="border border-gray-300 px-3 py-1 text-center text-xs">Expressive language age</th>
                      <th className="border border-gray-300 px-3 py-1"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.speechAssessmentEntries?.map((entry, index) => (
                      <tr key={index}>
                        <td className="border border-gray-300 px-2 py-2">
                          <div className="space-y-1">
                            <Input
                              value={entry.date}
                              onChange={(e) => updateSpeechEntry(index, 'date', e.target.value)}
                              placeholder="Date"
                              className="text-sm h-8"
                            />
                            <Input
                              value={entry.correctedAge}
                              onChange={(e) => updateSpeechEntry(index, 'correctedAge', e.target.value)}
                              placeholder="Corrected age"
                              className="text-sm h-8"
                            />
                          </div>
                        </td>
                        <td className="border border-gray-300 px-2 py-2">
                          <Input
                            value={entry.receptiveLanguageAge}
                            onChange={(e) => updateSpeechEntry(index, 'receptiveLanguageAge', e.target.value)}
                            placeholder="Receptive"
                            className="text-sm"
                          />
                        </td>
                        <td className="border border-gray-300 px-2 py-2">
                          <Input
                            value={entry.expressiveLanguageAge}
                            onChange={(e) => updateSpeechEntry(index, 'expressiveLanguageAge', e.target.value)}
                            placeholder="Expressive"
                            className="text-sm"
                          />
                        </td>
                        <td className="border border-gray-300 px-2 py-2">
                          <Input
                            value={entry.advice}
                            onChange={(e) => updateSpeechEntry(index, 'advice', e.target.value)}
                            placeholder="Advice"
                            className="text-sm"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Button type="button" size="sm" onClick={addSpeechEntry} variant="outline">
                <Plus className="size-4 mr-2" />
                Add Speech Assessment Entry
              </Button>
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
            <CardDescription>History of hearing assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">Hearing Assessment</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm"><strong>Screening #:</strong> {record.hearingScreeningNumber || 'Not specified'}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs mt-2">
                    <div>
                      <span className="font-medium">BOA:</span> {record.boaResult || 'N/A'}
                    </div>
                    <div>
                      <span className="font-medium">OAE:</span> {record.oaeResult || 'N/A'}
                    </div>
                    <div>
                      <span className="font-medium">BERA:</span> {record.beraResult || 'N/A'}
                    </div>
                  </div>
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