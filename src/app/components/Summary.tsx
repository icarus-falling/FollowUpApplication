import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import { AppContextType, SummaryRecord } from '../App';

type SummaryProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

const RISK_CATEGORIES = [
  'Neuro-motor',
  'Cognitive, Social, Adaptive',
  'Behaviour',
  'Vision',
  'Hearing',
  'Others'
];

const RISK_ROWS = ['Assessment', 'Interventions', 'Residual concerns'];

export function Summary({ context, newbornId, newbornName, onBack }: SummaryProps) {
  const [riskFactors, setRiskFactors] = useState<{ [key: string]: string }>({});
  const [needFollowUp, setNeedFollowUp] = useState<'yes' | 'no' | ''>('');
  const [careHandedOverTo, setCareHandedOverTo] = useState('');

  const handleRiskFactorChange = (row: string, column: string, value: string) => {
    const key = `${row}_${column}`;
    setRiskFactors({ ...riskFactors, [key]: value });
  };

  const getRiskFactorValue = (row: string, column: string) => {
    const key = `${row}_${column}`;
    return riskFactors[key] || '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: SummaryRecord = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      riskFactors: riskFactors,
      needFollowUp: needFollowUp,
      careHandedOverTo: careHandedOverTo,
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addSummaryRecord(record);
    toast.success('Summary record saved');
    onBack();
  };

  // Get all records for this newborn
  const records = context.summaryRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>SUMMARY</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                New-born follow-up record summary for {newbornName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack} className="bg-white text-purple-900 hover:bg-purple-50">
              <ArrowLeft className="size-4 mr-2" />
              Back to Visit
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Summary Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>SUMMARY</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Risk Factors Table */}
            <div>
              <h3 className="text-lg font-bold mb-4">Risk factors of adverse neurodevelopment:</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-3 py-2 text-left font-medium w-40"></th>
                      {RISK_CATEGORIES.map((category) => (
                        <th key={category} className="border border-gray-300 px-3 py-2 text-center font-medium text-sm">
                          {category}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {RISK_ROWS.map((row) => (
                      <tr key={row}>
                        <td className="border border-gray-300 px-3 py-3 font-medium bg-gray-50">
                          {row}
                        </td>
                        {RISK_CATEGORIES.map((column) => (
                          <td key={column} className="border border-gray-300 p-2">
                            <Textarea
                              value={getRiskFactorValue(row, column)}
                              onChange={(e) => handleRiskFactorChange(row, column, e.target.value)}
                              placeholder="Enter details..."
                              rows={3}
                              className="border-0 focus-visible:ring-0 resize-none text-sm"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Need to follow up in WOH */}
            <div className="space-y-3">
              <Label className="text-base font-medium italic">Need to follow up in UOH?</Label>
              <RadioGroup value={needFollowUp} onValueChange={(value) => setNeedFollowUp(value as 'yes' | 'no')}>
                <div className="flex gap-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="yes" />
                    <Label htmlFor="yes" className="cursor-pointer">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="no" />
                    <Label htmlFor="no" className="cursor-pointer">No</Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Care of child Handed over to */}
            <div className="space-y-2">
              <Label htmlFor="careHandedOver" className="text-base italic">
                Care of child Handed over to
              </Label>
              <Input
                id="careHandedOver"
                value={careHandedOverTo}
                onChange={(e) => setCareHandedOverTo(e.target.value)}
                placeholder="Enter name or department..."
                className="max-w-md"
              />
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-3">
          <Button type="submit" size="lg" className="flex-1">
            <Save className="size-4 mr-2" />
            Save Summary Record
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
            <CardTitle>Previous Summary Records</CardTitle>
            <CardDescription>History of follow-up summaries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium">Summary Record</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Follow-up needed</p>
                      <p className="text-lg font-bold text-purple-900">
                        {record.needFollowUp ? record.needFollowUp.toUpperCase() : 'Not specified'}
                      </p>
                    </div>
                  </div>

                  {record.careHandedOverTo && (
                    <p className="text-sm mb-2">
                      <span className="font-medium">Care handed over to:</span> {record.careHandedOverTo}
                    </p>
                  )}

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