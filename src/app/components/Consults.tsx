import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import { AppContextType, ConsultsRecord } from '../App';

type ConsultsProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

const CONSULT_SPECIALTIES = [
  { key: 'paediatricCardiology', label: 'Paediatric Cardiology' },
  { key: 'pediatricSurgery', label: 'Pediatric Surgery' },
  { key: 'plasticSurgery', label: 'Plastic Surgery' },
  { key: 'pediatricNeurology', label: 'Pediatric Neurology' },
  { key: 'pulmonology', label: 'Pulmonology' },
  { key: 'genetics', label: 'Genetics' },
  { key: 'others', label: 'Others' },
];

export function Consults({ context, newbornId, newbornName, onBack }: ConsultsProps) {
  const [formData, setFormData] = useState({
    paediatricCardiology: '',
    pediatricSurgery: '',
    plasticSurgery: '',
    pediatricNeurology: '',
    pulmonology: '',
    genetics: '',
    others: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: ConsultsRecord = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      paediatricCardiology: formData.paediatricCardiology,
      pediatricSurgery: formData.pediatricSurgery,
      plasticSurgery: formData.plasticSurgery,
      pediatricNeurology: formData.pediatricNeurology,
      pulmonology: formData.pulmonology,
      genetics: formData.genetics,
      others: formData.others,
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addConsultsRecord(record);
    toast.success('Consults record saved');
    onBack();
  };

  const updateField = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  // Get all records for this newborn
  const records = context.consultsRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>CONSULTS</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                Specialist consultation records for {newbornName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack} className="bg-white text-purple-900 hover:bg-purple-50">
              <ArrowLeft className="size-4 mr-2" />
              Back to Visit
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Consults Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>CONSULTS</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody>
                  {CONSULT_SPECIALTIES.map((specialty) => (
                    <tr key={specialty.key}>
                      <td className="border border-gray-300 px-4 py-3 font-medium bg-gray-50 w-64">
                        {specialty.label}
                      </td>
                      <td className="border border-gray-300 p-2">
                        <Textarea
                          value={formData[specialty.key as keyof typeof formData]}
                          onChange={(e) => updateField(specialty.key, e.target.value)}
                          placeholder={`Enter ${specialty.label.toLowerCase()} consultation details...`}
                          rows={3}
                          className="border-0 focus-visible:ring-0 resize-none"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-3">
          <Button type="submit" size="lg" className="flex-1">
            <Save className="size-4 mr-2" />
            Save Consults Record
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
            <CardTitle>Previous Consult Records</CardTitle>
            <CardDescription>History of specialist consultations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium">Consults Record</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    {CONSULT_SPECIALTIES.map((specialty) => {
                      const value = record[specialty.key as keyof ConsultsRecord] as string;
                      if (value && value.trim()) {
                        return (
                          <div key={specialty.key}>
                            <span className="font-medium text-gray-700">{specialty.label}:</span>
                            <p className="text-gray-600 ml-4">{value}</p>
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>

                  <p className="text-xs text-gray-500 mt-3">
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
