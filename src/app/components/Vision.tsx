import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { AppContextType, VisionRecord as VisionRecordType } from '../App';

type VisionProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function Vision({ context, newbornId, newbornName, onBack }: VisionProps) {
  const [formData, setFormData] = useState<Partial<VisionRecordType>>({
    ropScreeningEntries: [{ date: '', right: '', left: '' }],
    laserOrSurgery: '',
    cataract: '',
    visionNeonate: '',
    vision9mo: '',
    vision12mo: '',
    squint: '',
    refractionAt1Year: '',
    corticalVisualImpairment: '',
    vep: '',
    visionRehabilitation: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: VisionRecordType = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      ropScreeningEntries: formData.ropScreeningEntries || [],
      laserOrSurgery: formData.laserOrSurgery || '',
      cataract: formData.cataract || '',
      visionNeonate: formData.visionNeonate || '',
      vision9mo: formData.vision9mo || '',
      vision12mo: formData.vision12mo || '',
      squint: formData.squint || '',
      refractionAt1Year: formData.refractionAt1Year || '',
      corticalVisualImpairment: formData.corticalVisualImpairment || '',
      vep: formData.vep || '',
      visionRehabilitation: formData.visionRehabilitation || '',
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addVisionRecord(record);
    toast.success('Vision assessment saved');
    onBack();
  };

  const updateField = (field: keyof VisionRecordType, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const addRopEntry = () => {
    setFormData({
      ...formData,
      ropScreeningEntries: [...(formData.ropScreeningEntries || []), { date: '', right: '', left: '' }]
    });
  };

  const removeRopEntry = (index: number) => {
    const entries = formData.ropScreeningEntries || [];
    setFormData({
      ...formData,
      ropScreeningEntries: entries.filter((_, i) => i !== index)
    });
  };

  const updateRopEntry = (index: number, field: 'date' | 'right' | 'left', value: string) => {
    const entries = [...(formData.ropScreeningEntries || [])];
    entries[index] = { ...entries[index], [field]: value };
    setFormData({ ...formData, ropScreeningEntries: entries });
  };

  // Get all records for this newborn
  const records = context.visionRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>VISION</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                Visual assessment and screening for {newbornName}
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
        {/* ROP Screening */}
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>ROP SCREENING</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-2 text-left font-medium">Date</th>
                      <th className="border border-gray-300 px-4 py-2 text-left font-medium">Right</th>
                      <th className="border border-gray-300 px-4 py-2 text-left font-medium">Left</th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.ropScreeningEntries?.map((entry, index) => (
                      <tr key={index}>
                        <td className="border border-gray-300 px-2 py-2">
                          <Input
                            value={entry.date}
                            onChange={(e) => updateRopEntry(index, 'date', e.target.value)}
                            placeholder="Date"
                          />
                        </td>
                        <td className="border border-gray-300 px-2 py-2">
                          <Input
                            value={entry.right}
                            onChange={(e) => updateRopEntry(index, 'right', e.target.value)}
                            placeholder="Right eye findings"
                          />
                        </td>
                        <td className="border border-gray-300 px-2 py-2">
                          <Input
                            value={entry.left}
                            onChange={(e) => updateRopEntry(index, 'left', e.target.value)}
                            placeholder="Left eye findings"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Button type="button" size="sm" onClick={addRopEntry} variant="outline">
                <Plus className="size-4 mr-2" />
                Add ROP Screening Entry
              </Button>

              <div className="space-y-2 mt-4">
                <Label>LASER OR SURGERY</Label>
                <Input
                  value={formData.laserOrSurgery}
                  onChange={(e) => updateField('laserOrSurgery', e.target.value)}
                  placeholder="Details of laser treatment or surgery if applicable"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Other Visual Problems */}
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>OTHER VISUAL PROBLEMS</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <Label>Cataract</Label>
              <Input
                value={formData.cataract}
                onChange={(e) => updateField('cataract', e.target.value)}
                placeholder="Yes / No"
              />
            </div>

            <div className="border border-gray-300 rounded p-4 space-y-3">
              <Label className="font-medium">VISION</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm">Neonate (40 w)</Label>
                  <Input
                    value={formData.visionNeonate}
                    onChange={(e) => updateField('visionNeonate', e.target.value)}
                    placeholder="Vision status at 40 weeks"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">9 mo</Label>
                  <Input
                    value={formData.vision9mo}
                    onChange={(e) => updateField('vision9mo', e.target.value)}
                    placeholder="Vision status at 9 months"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">12 mo</Label>
                  <Input
                    value={formData.vision12mo}
                    onChange={(e) => updateField('vision12mo', e.target.value)}
                    placeholder="Vision status at 12 months"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>SQUINT</Label>
              <Input
                value={formData.squint}
                onChange={(e) => updateField('squint', e.target.value)}
                placeholder="Squint assessment findings"
              />
            </div>

            <div className="space-y-2">
              <Label>REFRACTION at 1 year</Label>
              <Textarea
                value={formData.refractionAt1Year}
                onChange={(e) => updateField('refractionAt1Year', e.target.value)}
                placeholder="Cortical visual impairment details"
                rows={3}
              />
              <p className="text-sm text-gray-500 mt-1">Cortical visual impairment</p>
            </div>

            <div className="space-y-2">
              <Label>Cortical visual impairment</Label>
              <Input
                value={formData.corticalVisualImpairment}
                onChange={(e) => updateField('corticalVisualImpairment', e.target.value)}
                placeholder="Additional notes on cortical visual impairment"
              />
            </div>
          </CardContent>
        </Card>

        {/* VEP */}
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>VEP</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Label>Visual Evoked Potential (VEP) Assessment</Label>
              <Textarea
                value={formData.vep}
                onChange={(e) => updateField('vep', e.target.value)}
                placeholder="VEP test results and findings..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Vision Rehabilitation */}
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>VISION REHABILATATION</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Label>Vision Rehabilitation Plan and Progress</Label>
              <Textarea
                value={formData.visionRehabilitation}
                onChange={(e) => updateField('visionRehabilitation', e.target.value)}
                placeholder="Details of vision rehabilitation program, interventions, and progress..."
                rows={4}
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
            <CardDescription>History of vision assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">Vision Assessment</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm"><strong>Cataract:</strong> {record.cataract || 'Not specified'}</p>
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