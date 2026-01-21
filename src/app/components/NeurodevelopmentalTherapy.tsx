import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { AppContextType, NeurodevelopmentalTherapyRecord as NeurodevelopmentalTherapyRecordType } from '../App';

type NeurodevelopmentalTherapyProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function NeurodevelopmentalTherapy({ context, newbornId, newbornName, onBack }: NeurodevelopmentalTherapyProps) {
  const [formData, setFormData] = useState<Partial<NeurodevelopmentalTherapyRecordType>>({
    therapyEntries: [
      { date: '', correctedAge: '', assessment: '', typeOfIntervention: '' }
    ]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: NeurodevelopmentalTherapyRecordType = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      therapyEntries: formData.therapyEntries || [],
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addNeurodevelopmentalTherapyRecord(record);
    toast.success('Neurodevelopmental therapy record saved');
    onBack();
  };

  const addTherapyEntry = () => {
    setFormData({
      ...formData,
      therapyEntries: [
        ...(formData.therapyEntries || []),
        { date: '', correctedAge: '', assessment: '', typeOfIntervention: '' }
      ]
    });
  };

  const removeTherapyEntry = (index: number) => {
    const entries = formData.therapyEntries || [];
    setFormData({
      ...formData,
      therapyEntries: entries.filter((_, i) => i !== index)
    });
  };

  const updateTherapyEntry = (
    index: number,
    field: 'date' | 'correctedAge' | 'assessment' | 'typeOfIntervention',
    value: string
  ) => {
    const entries = [...(formData.therapyEntries || [])];
    entries[index] = { ...entries[index], [field]: value };
    setFormData({ ...formData, therapyEntries: entries });
  };

  // Get all records for this newborn
  const records = context.neurodevelopmentalTherapyRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>NEURODEVELOPMENTAL THERAPY</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                Therapy assessment and intervention tracking for {newbornName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack} className="bg-white text-purple-900 hover:bg-purple-50">
              <ArrowLeft className="size-4 mr-2" />
              Back to Visit
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Therapy Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Therapy Sessions</CardTitle>
            <CardDescription>Track therapy assessments and interventions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-900 text-white">
                      <th className="border border-gray-300 px-4 py-3 text-left font-medium">Date</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-medium">Corrected Age</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-medium">Assessment</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-medium">Type of intervention</th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.therapyEntries?.map((entry, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="border border-gray-300 px-2 py-2">
                          <Input
                            value={entry.date}
                            onChange={(e) => updateTherapyEntry(index, 'date', e.target.value)}
                            placeholder="Date"
                            className="min-w-[120px]"
                          />
                        </td>
                        <td className="border border-gray-300 px-2 py-2">
                          <Input
                            value={entry.correctedAge}
                            onChange={(e) => updateTherapyEntry(index, 'correctedAge', e.target.value)}
                            placeholder="Corrected age"
                            className="min-w-[120px]"
                          />
                        </td>
                        <td className="border border-gray-300 px-2 py-2">
                          <Input
                            value={entry.assessment}
                            onChange={(e) => updateTherapyEntry(index, 'assessment', e.target.value)}
                            placeholder="Assessment findings"
                            className="min-w-[200px]"
                          />
                        </td>
                        <td className="border border-gray-300 px-2 py-2">
                          <Input
                            value={entry.typeOfIntervention}
                            onChange={(e) => updateTherapyEntry(index, 'typeOfIntervention', e.target.value)}
                            placeholder="Type of intervention"
                            className="min-w-[200px]"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex gap-2">
                <Button type="button" size="sm" onClick={addTherapyEntry} variant="outline">
                  <Plus className="size-4 mr-2" />
                  Add Therapy Entry
                </Button>
                {formData.therapyEntries && formData.therapyEntries.length > 1 && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => removeTherapyEntry(formData.therapyEntries!.length - 1)}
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
            Save Record
          </Button>
          <Button type="button" variant="outline" size="lg" onClick={onBack}>
            Cancel
          </Button>
        </div>
      </form>

      {/* Previous Records */}
      {records.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Previous Therapy Records</CardTitle>
            <CardDescription>History of neurodevelopmental therapy sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">Therapy Record</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">{record.therapyEntries.length} session(s)</p>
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