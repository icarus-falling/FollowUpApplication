import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { ArrowLeft, Save, Plus } from 'lucide-react';
import { AppContextType, NutritionRecord as NutritionRecordType } from '../App';

type NutritionProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

type TableRow = {
  chronologicalAge: string;
  correctedAge: string;
  volumeOfFeed: string;
  typeOfFeed: string;
  routeOfFeeding: string;
  kmcDuration: string;
  plan: string;
};

export function Nutrition({ context, newbornId, newbornName, onBack }: NutritionProps) {
  // Initialize with 1 empty row
  const [tableRows, setTableRows] = useState<TableRow[]>([
    {
      chronologicalAge: '',
      correctedAge: '',
      volumeOfFeed: '',
      typeOfFeed: '',
      routeOfFeeding: '',
      kmcDuration: '',
      plan: ''
    }
  ]);

  const [additionalFields, setAdditionalFields] = useState({
    complementaryFeeds: '',
    dateInitiated: '',
    anyBottleFeeding: '',
    totalDurationBreastfeeding: ''
  });

  const updateTableRow = (index: number, field: keyof TableRow, value: string) => {
    const newRows = [...tableRows];
    newRows[index] = { ...newRows[index], [field]: value };
    setTableRows(newRows);
  };

  const addNewRow = () => {
    setTableRows([
      ...tableRows,
      {
        chronologicalAge: '',
        correctedAge: '',
        volumeOfFeed: '',
        typeOfFeed: '',
        routeOfFeeding: '',
        kmcDuration: '',
        plan: ''
      }
    ]);
  };

  const handleSave = () => {
    // Save all filled rows as nutrition records
    const filledRows = tableRows.filter(row => 
      row.chronologicalAge || row.correctedAge || 
      row.volumeOfFeed || row.typeOfFeed || row.routeOfFeeding || 
      row.kmcDuration || row.plan
    );

    // Get current date for all records
    const currentDate = new Date().toISOString().split('T')[0];

    filledRows.forEach(row => {
      const record: NutritionRecordType = {
        id: Date.now().toString() + Math.random(),
        newbornId: newbornId,
        dateOfVisit: currentDate,
        chronologicalAge: row.chronologicalAge,
        correctedAge: row.correctedAge,
        volumeOfFeed: row.volumeOfFeed,
        typeOfFeed: row.typeOfFeed,
        routeOfFeeding: row.routeOfFeeding,
        kmcDuration: row.kmcDuration,
        plan: row.plan,
        anyBottleFeeding: additionalFields.anyBottleFeeding,
        dateInitiated: additionalFields.dateInitiated,
        complementaryFeeds: additionalFields.complementaryFeeds,
        totalDurationBreastfeeding: additionalFields.totalDurationBreastfeeding,
        recordedBy: context.currentUser?.name || '',
        recordedAt: new Date().toISOString(),
      };
      context.addNutritionRecord(record);
    });

    if (filledRows.length > 0) {
      toast.success(`Nutrition record saved for ${currentDate}`);
    } else {
      toast.info('No data to save');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-orange-500">
        <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                Nutrition Assessment
              </CardTitle>
              <CardDescription className="mt-2">
                Feeding and nutrition tracking for {newbornName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="size-4 mr-2" />
              Back to Visit
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Nutrition Table */}
      <Card>
        <CardHeader>
          <CardTitle>Feeding Records</CardTitle>
          <CardDescription>Date will be automatically recorded as: {new Date().toLocaleDateString()}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-left">Date</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-left">Chronological<br/>age</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-left">Corrected<br/>age</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-left">Volume of feed<br/>(ml/kg/day)</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-left">Type of<br/>feeds</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-left">Route of<br/>feeding</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-left">KMC<br/>duration</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-left">Plan</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 px-3 py-2 text-xs bg-gray-50 text-gray-600">
                      {new Date().toLocaleDateString()}
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input
                        value={row.chronologicalAge}
                        onChange={(e) => updateTableRow(index, 'chronologicalAge', e.target.value)}
                        className="h-8 text-xs border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input
                        value={row.correctedAge}
                        onChange={(e) => updateTableRow(index, 'correctedAge', e.target.value)}
                        className="h-8 text-xs border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input
                        value={row.volumeOfFeed}
                        onChange={(e) => updateTableRow(index, 'volumeOfFeed', e.target.value)}
                        className="h-8 text-xs border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input
                        value={row.typeOfFeed}
                        onChange={(e) => updateTableRow(index, 'typeOfFeed', e.target.value)}
                        className="h-8 text-xs border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input
                        value={row.routeOfFeeding}
                        onChange={(e) => updateTableRow(index, 'routeOfFeeding', e.target.value)}
                        className="h-8 text-xs border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input
                        value={row.kmcDuration}
                        onChange={(e) => updateTableRow(index, 'kmcDuration', e.target.value)}
                        className="h-8 text-xs border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </td>
                    <td className="border border-gray-300 px-1 py-1">
                      <Input
                        value={row.plan}
                        onChange={(e) => updateTableRow(index, 'plan', e.target.value)}
                        className="h-8 text-xs border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add New Row Button */}
          <div className="flex justify-end">
            <Button variant="outline" onClick={addNewRow}>
              <Plus className="size-4 mr-2" />
              Add New Row
            </Button>
          </div>

          {/* Additional Fields Below Table */}
          <div className="border border-gray-300 bg-gray-50">
            <div className="grid grid-cols-2 gap-0">
              {/* Left column */}
              <div className="border-r border-gray-300 p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <Label className="min-w-[160px]">Complementary Feeds:</Label>
                  <Input
                    value={additionalFields.complementaryFeeds}
                    onChange={(e) => setAdditionalFields({ ...additionalFields, complementaryFeeds: e.target.value })}
                    className="flex-1"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Label className="min-w-[160px]">Date initiated:</Label>
                  <Input
                    type="date"
                    value={additionalFields.dateInitiated}
                    onChange={(e) => setAdditionalFields({ ...additionalFields, dateInitiated: e.target.value })}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Right column */}
              <div className="p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <Label className="min-w-[180px]">Any Bottle feeding?</Label>
                  <Input
                    value={additionalFields.anyBottleFeeding}
                    onChange={(e) => setAdditionalFields({ ...additionalFields, anyBottleFeeding: e.target.value })}
                    placeholder="Yes/No"
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            {/* Total duration row */}
            <div className="border-t border-gray-300 p-4">
              <div className="flex items-center gap-2">
                <Label className="min-w-[200px]">Total duration of breastfeeding -</Label>
                <Input
                  value={additionalFields.totalDurationBreastfeeding}
                  onChange={(e) => setAdditionalFields({ ...additionalFields, totalDurationBreastfeeding: e.target.value })}
                  placeholder="Duration"
                  className="max-w-md"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onBack}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Save className="size-4 mr-2" />
              Save Nutrition Record
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}