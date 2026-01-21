import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import { AppContextType, ChildPsychologyRecord as ChildPsychologyRecordType } from '../App';

type ChildPsychologyProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function ChildPsychology({ context, newbornId, newbornName, onBack }: ChildPsychologyProps) {
  const [formData, setFormData] = useState<Partial<ChildPsychologyRecordType>>({
    motor6mo: '',
    motor12mo: '',
    motor18mo: '',
    motor24mo: '',
    motor36mo: '',
    mental6mo: '',
    mental12mo: '',
    mental18mo: '',
    mental24mo: '',
    mental36mo: '',
    breathHolding6mo: '',
    breathHolding12mo: '',
    breathHolding18mo: '',
    breathHolding24mo: '',
    breathHolding36mo: '',
    tantrums6mo: '',
    tantrums12mo: '',
    tantrums18mo: '',
    tantrums24mo: '',
    tantrums36mo: '',
    hittingBiting6mo: '',
    hittingBiting12mo: '',
    hittingBiting18mo: '',
    hittingBiting24mo: '',
    hittingBiting36mo: '',
    sleepDisturbances6mo: '',
    sleepDisturbances12mo: '',
    sleepDisturbances18mo: '',
    sleepDisturbances24mo: '',
    sleepDisturbances36mo: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: ChildPsychologyRecordType = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      motor6mo: formData.motor6mo || '',
      motor12mo: formData.motor12mo || '',
      motor18mo: formData.motor18mo || '',
      motor24mo: formData.motor24mo || '',
      motor36mo: formData.motor36mo || '',
      mental6mo: formData.mental6mo || '',
      mental12mo: formData.mental12mo || '',
      mental18mo: formData.mental18mo || '',
      mental24mo: formData.mental24mo || '',
      mental36mo: formData.mental36mo || '',
      breathHolding6mo: formData.breathHolding6mo || '',
      breathHolding12mo: formData.breathHolding12mo || '',
      breathHolding18mo: formData.breathHolding18mo || '',
      breathHolding24mo: formData.breathHolding24mo || '',
      breathHolding36mo: formData.breathHolding36mo || '',
      tantrums6mo: formData.tantrums6mo || '',
      tantrums12mo: formData.tantrums12mo || '',
      tantrums18mo: formData.tantrums18mo || '',
      tantrums24mo: formData.tantrums24mo || '',
      tantrums36mo: formData.tantrums36mo || '',
      hittingBiting6mo: formData.hittingBiting6mo || '',
      hittingBiting12mo: formData.hittingBiting12mo || '',
      hittingBiting18mo: formData.hittingBiting18mo || '',
      hittingBiting24mo: formData.hittingBiting24mo || '',
      hittingBiting36mo: formData.hittingBiting36mo || '',
      sleepDisturbances6mo: formData.sleepDisturbances6mo || '',
      sleepDisturbances12mo: formData.sleepDisturbances12mo || '',
      sleepDisturbances18mo: formData.sleepDisturbances18mo || '',
      sleepDisturbances24mo: formData.sleepDisturbances24mo || '',
      sleepDisturbances36mo: formData.sleepDisturbances36mo || '',
      notes: formData.notes || '',
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addChildPsychologyRecord(record);
    toast.success('Child psychology assessment saved');
    onBack();
  };

  const updateField = (field: keyof ChildPsychologyRecordType, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  // Get all records for this newborn
  const records = context.childPsychologyRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>CHILD PSYCHOLOGY</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                Psychological and behavioral assessment for {newbornName}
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
        {/* Developmental Assessment */}
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>DEVELOPMENTAL ASSESSMENT</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-3 text-left font-medium">DA</th>
                    <th className="border border-gray-300 px-4 py-3 text-center font-medium">6 months</th>
                    <th className="border border-gray-300 px-4 py-3 text-center font-medium">12 months</th>
                    <th className="border border-gray-300 px-4 py-3 text-center font-medium">18 months</th>
                    <th className="border border-gray-300 px-4 py-3 text-center font-medium">24 months</th>
                    <th className="border border-gray-300 px-4 py-3 text-center font-medium">36 months</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Motor Row */}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium bg-gray-50">Motor</td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.motor6mo}
                        onChange={(e) => updateField('motor6mo', e.target.value)}
                        placeholder="Motor at 6 mo"
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.motor12mo}
                        onChange={(e) => updateField('motor12mo', e.target.value)}
                        placeholder="Motor at 12 mo"
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.motor18mo}
                        onChange={(e) => updateField('motor18mo', e.target.value)}
                        placeholder="Motor at 18 mo"
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.motor24mo}
                        onChange={(e) => updateField('motor24mo', e.target.value)}
                        placeholder="Motor at 24 mo"
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.motor36mo}
                        onChange={(e) => updateField('motor36mo', e.target.value)}
                        placeholder="Motor at 36 mo"
                        className="text-sm"
                      />
                    </td>
                  </tr>

                  {/* Mental Row */}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium bg-gray-50">Mental</td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.mental6mo}
                        onChange={(e) => updateField('mental6mo', e.target.value)}
                        placeholder="Mental at 6 mo"
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.mental12mo}
                        onChange={(e) => updateField('mental12mo', e.target.value)}
                        placeholder="Mental at 12 mo"
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.mental18mo}
                        onChange={(e) => updateField('mental18mo', e.target.value)}
                        placeholder="Mental at 18 mo"
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.mental24mo}
                        onChange={(e) => updateField('mental24mo', e.target.value)}
                        placeholder="Mental at 24 mo"
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.mental36mo}
                        onChange={(e) => updateField('mental36mo', e.target.value)}
                        placeholder="Mental at 36 mo"
                        className="text-sm"
                      />
                    </td>
                  </tr>

                  {/* Behavioural Screen - Header Row */}
                  <tr>
                    <td className="border border-gray-300 px-4 py-3 font-medium bg-gray-200" colSpan={6}>
                      <div className="font-medium">Behavioural screen</div>
                    </td>
                  </tr>

                  {/* Breath holding spells */}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 bg-gray-50">
                      <div className="text-sm">• Breath holding spells</div>
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.breathHolding6mo}
                        onChange={(e) => updateField('breathHolding6mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.breathHolding12mo}
                        onChange={(e) => updateField('breathHolding12mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.breathHolding18mo}
                        onChange={(e) => updateField('breathHolding18mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.breathHolding24mo}
                        onChange={(e) => updateField('breathHolding24mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.breathHolding36mo}
                        onChange={(e) => updateField('breathHolding36mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                  </tr>

                  {/* Tantrums */}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 bg-gray-50">
                      <div className="text-sm">• Tantrums</div>
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.tantrums6mo}
                        onChange={(e) => updateField('tantrums6mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.tantrums12mo}
                        onChange={(e) => updateField('tantrums12mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.tantrums18mo}
                        onChange={(e) => updateField('tantrums18mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.tantrums24mo}
                        onChange={(e) => updateField('tantrums24mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.tantrums36mo}
                        onChange={(e) => updateField('tantrums36mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                  </tr>

                  {/* Hitting/biting */}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 bg-gray-50">
                      <div className="text-sm">• Hitting/biting</div>
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.hittingBiting6mo}
                        onChange={(e) => updateField('hittingBiting6mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.hittingBiting12mo}
                        onChange={(e) => updateField('hittingBiting12mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.hittingBiting18mo}
                        onChange={(e) => updateField('hittingBiting18mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.hittingBiting24mo}
                        onChange={(e) => updateField('hittingBiting24mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.hittingBiting36mo}
                        onChange={(e) => updateField('hittingBiting36mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                  </tr>

                  {/* Sleep disturbances */}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 bg-gray-50">
                      <div className="text-sm">• Sleep disturbances</div>
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.sleepDisturbances6mo}
                        onChange={(e) => updateField('sleepDisturbances6mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.sleepDisturbances12mo}
                        onChange={(e) => updateField('sleepDisturbances12mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.sleepDisturbances18mo}
                        onChange={(e) => updateField('sleepDisturbances18mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.sleepDisturbances24mo}
                        onChange={(e) => updateField('sleepDisturbances24mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <Input
                        value={formData.sleepDisturbances36mo}
                        onChange={(e) => updateField('sleepDisturbances36mo', e.target.value)}
                        className="text-sm"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Notes Section */}
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>NOTES</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Label>Additional Notes and Observations</Label>
              <Textarea
                value={formData.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                placeholder="Enter any additional notes, observations, or recommendations..."
                rows={6}
              />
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
            <CardDescription>History of child psychology assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">Child Psychology Assessment</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                  </div>
                  {record.notes && (
                    <div className="mt-2">
                      <p className="text-sm font-medium text-gray-700">Notes:</p>
                      <p className="text-sm text-gray-600">{record.notes}</p>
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
