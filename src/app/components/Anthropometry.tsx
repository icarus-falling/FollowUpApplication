import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';
import { ArrowLeft, Plus, Edit2, Save, X, TrendingUp, ChartLine } from 'lucide-react';
import { AppContextType, AnthropometryMeasurement, Newborn } from '../App';
import { WHOGrowthCharts } from './WHOGrowthCharts';

type AnthropometryProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function Anthropometry({ context, newbornId, newbornName, onBack }: AnthropometryProps) {
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [showGrowthCharts, setShowGrowthCharts] = useState(false);
  const [newRow, setNewRow] = useState({
    age: '',
    correctedAge: '',
    weight: '',
    length: '',
    ofc: '',
    mac: ''
  });
  const [editRow, setEditRow] = useState({
    age: '',
    correctedAge: '',
    weight: '',
    length: '',
    ofc: '',
    mac: ''
  });

  // Get newborn data
  const newborn = context.newborns.find(n => n.id === newbornId);

  // State for birth/discharge data
  const [birthDischargeData, setBirthDischargeData] = useState({
    birthWeight: newborn?.birthWeight || '',
    birthLength: newborn?.birthLength || '',
    birthOFC: newborn?.birthOFC || '',
    dischargeWeight: newborn?.dischargeWeight || '',
    dischargeLength: newborn?.dischargeLength || '',
    dischargeOFC: newborn?.dischargeOFC || ''
  });

  const [editingBirthDischarge, setEditingBirthDischarge] = useState(false);

  // Get all measurements for this newborn
  const measurements = context.anthropometryMeasurements
    .filter(m => m.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  const handleAddRow = () => {
    if (!newRow.age || !newRow.weight || !newRow.length || !newRow.ofc) {
      toast.error('Please fill in Age, Weight, Length, and OFC');
      return;
    }

    const measurement: AnthropometryMeasurement = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0], // Auto-fill current date
      age: newRow.age,
      correctedAge: newRow.correctedAge || undefined,
      weight: newRow.weight,
      length: newRow.length,
      ofc: newRow.ofc,
      mac: newRow.mac || undefined,
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addAnthropometryMeasurement(measurement);
    
    toast.success('Anthropometry measurement added');
    
    // Reset form
    setNewRow({
      age: '',
      correctedAge: '',
      weight: '',
      length: '',
      ofc: '',
      mac: ''
    });
  };

  const handleStartEdit = (measurement: AnthropometryMeasurement) => {
    setEditingRowId(measurement.id);
    setEditRow({
      age: measurement.age,
      correctedAge: measurement.correctedAge || '',
      weight: measurement.weight,
      length: measurement.length,
      ofc: measurement.ofc,
      mac: measurement.mac || ''
    });
  };

  const handleSaveEdit = (id: string) => {
    if (!editRow.age || !editRow.weight || !editRow.length || !editRow.ofc) {
      toast.error('Please fill in Age, Weight, Length, and OFC');
      return;
    }

    // Since we don't have an update method, we'll need to remove and add
    // For now, just show a toast - you might want to add updateAnthropometryMeasurement to context
    toast.info('Edit functionality requires updateAnthropometryMeasurement in context');
    setEditingRowId(null);
  };

  const handleCancelEdit = () => {
    setEditingRowId(null);
    setEditRow({
      age: '',
      correctedAge: '',
      weight: '',
      length: '',
      ofc: '',
      mac: ''
    });
  };

  const handleSaveBirthDischarge = () => {
    // Update newborn record with birth/discharge data
    // Note: You'll need to add an updateNewborn method to context
    toast.info('Saving birth/discharge data requires updateNewborn in context');
    setEditingBirthDischarge(false);
  };

  // If showing growth charts, render that view
  if (showGrowthCharts && newborn) {
    return (
      <WHOGrowthCharts
        measurements={measurements}
        newborn={newborn}
        onBack={() => setShowGrowthCharts(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-blue-500">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                Anthropometry Records
              </CardTitle>
              <CardDescription className="mt-2">
                Growth measurements for {newbornName}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              {measurements.length > 0 && (
                <Button 
                  onClick={() => setShowGrowthCharts(true)}
                  className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
                >
                  <ChartLine className="size-4 mr-2" />
                  Analysis
                </Button>
              )}
              <Button variant="outline" onClick={onBack}>
                <ArrowLeft className="size-4 mr-2" />
                Back to Visit
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Birth and Discharge Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Birth & Discharge Measurements</CardTitle>
              <CardDescription>Initial measurements at birth and discharge</CardDescription>
            </div>
            {!editingBirthDischarge ? (
              <Button size="sm" variant="outline" onClick={() => setEditingBirthDischarge(true)}>
                <Edit2 className="size-4 mr-2" />
                Edit
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button size="sm" onClick={handleSaveBirthDischarge}>
                  <Save className="size-4 mr-2" />
                  Save
                </Button>
                <Button size="sm" variant="outline" onClick={() => setEditingBirthDischarge(false)}>
                  <X className="size-4 mr-2" />
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-900">
                  <th className="border border-gray-300 px-4 py-3 text-left font-medium text-white"></th>
                  <th className="border border-gray-300 px-4 py-3 text-center font-medium text-white">Weight (kg)</th>
                  <th className="border border-gray-300 px-4 py-3 text-center font-medium text-white">Length (cm)</th>
                  <th className="border border-gray-300 px-4 py-3 text-center font-medium text-white">OFC (cm)</th>
                </tr>
              </thead>
              <tbody>
                {/* Birth Row */}
                <tr className="bg-gray-100">
                  <td className="border border-gray-300 px-4 py-3 font-medium">BIRTH</td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    {editingBirthDischarge ? (
                      <Input
                        type="number"
                        step="0.01"
                        value={birthDischargeData.birthWeight}
                        onChange={(e) => setBirthDischargeData({ ...birthDischargeData, birthWeight: e.target.value })}
                        className="h-8 text-sm text-center"
                      />
                    ) : (
                      <span>{birthDischargeData.birthWeight || '-'}</span>
                    )}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    {editingBirthDischarge ? (
                      <Input
                        type="number"
                        step="0.1"
                        value={birthDischargeData.birthLength}
                        onChange={(e) => setBirthDischargeData({ ...birthDischargeData, birthLength: e.target.value })}
                        className="h-8 text-sm text-center"
                      />
                    ) : (
                      <span>{birthDischargeData.birthLength || '-'}</span>
                    )}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    {editingBirthDischarge ? (
                      <Input
                        type="number"
                        step="0.1"
                        value={birthDischargeData.birthOFC}
                        onChange={(e) => setBirthDischargeData({ ...birthDischargeData, birthOFC: e.target.value })}
                        className="h-8 text-sm text-center"
                      />
                    ) : (
                      <span>{birthDischargeData.birthOFC || '-'}</span>
                    )}
                  </td>
                </tr>

                {/* Discharge Row */}
                <tr className="bg-gray-100">
                  <td className="border border-gray-300 px-4 py-3 font-medium">DISCHARGE</td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    {editingBirthDischarge ? (
                      <Input
                        type="number"
                        step="0.01"
                        value={birthDischargeData.dischargeWeight}
                        onChange={(e) => setBirthDischargeData({ ...birthDischargeData, dischargeWeight: e.target.value })}
                        className="h-8 text-sm text-center"
                      />
                    ) : (
                      <span>{birthDischargeData.dischargeWeight || '-'}</span>
                    )}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    {editingBirthDischarge ? (
                      <Input
                        type="number"
                        step="0.1"
                        value={birthDischargeData.dischargeLength}
                        onChange={(e) => setBirthDischargeData({ ...birthDischargeData, dischargeLength: e.target.value })}
                        className="h-8 text-sm text-center"
                      />
                    ) : (
                      <span>{birthDischargeData.dischargeLength || '-'}</span>
                    )}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    {editingBirthDischarge ? (
                      <Input
                        type="number"
                        step="0.1"
                        value={birthDischargeData.dischargeOFC}
                        onChange={(e) => setBirthDischargeData({ ...birthDischargeData, dischargeOFC: e.target.value })}
                        className="h-8 text-sm text-center"
                      />
                    ) : (
                      <span>{birthDischargeData.dischargeOFC || '-'}</span>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Follow-up Measurements Table */}
      <Card>
        <CardHeader>
          <CardTitle>Follow-Up Measurements</CardTitle>
          <CardDescription>
            Each row represents measurements taken during a visit. Date is automatically recorded.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">Date</th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">Age</th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">Corrected Age</th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">Weight (kg)</th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">Length (cm)</th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">OFC (cm)</th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">MAC (cm)</th>
                  <th className="border border-gray-300 px-3 py-2 text-center font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Existing measurements */}
                {measurements.map((measurement) => {
                  const isEditing = editingRowId === measurement.id;
                  
                  return (
                    <tr key={measurement.id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-3 py-2 text-sm">
                        {new Date(measurement.dateOfVisit).toLocaleDateString()}
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        {isEditing ? (
                          <Input
                            value={editRow.age}
                            onChange={(e) => setEditRow({ ...editRow, age: e.target.value })}
                            placeholder="e.g., 2 weeks"
                            className="h-8 text-sm"
                          />
                        ) : (
                          <span className="text-sm">{measurement.age}</span>
                        )}
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        {isEditing ? (
                          <Input
                            value={editRow.correctedAge}
                            onChange={(e) => setEditRow({ ...editRow, correctedAge: e.target.value })}
                            placeholder="Optional"
                            className="h-8 text-sm"
                          />
                        ) : (
                          <span className="text-sm">{measurement.correctedAge || '-'}</span>
                        )}
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        {isEditing ? (
                          <Input
                            type="number"
                            step="0.01"
                            value={editRow.weight}
                            onChange={(e) => setEditRow({ ...editRow, weight: e.target.value })}
                            className="h-8 text-sm"
                          />
                        ) : (
                          <span className="text-sm">{measurement.weight}</span>
                        )}
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        {isEditing ? (
                          <Input
                            type="number"
                            step="0.1"
                            value={editRow.length}
                            onChange={(e) => setEditRow({ ...editRow, length: e.target.value })}
                            className="h-8 text-sm"
                          />
                        ) : (
                          <span className="text-sm">{measurement.length}</span>
                        )}
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        {isEditing ? (
                          <Input
                            type="number"
                            step="0.1"
                            value={editRow.ofc}
                            onChange={(e) => setEditRow({ ...editRow, ofc: e.target.value })}
                            className="h-8 text-sm"
                          />
                        ) : (
                          <span className="text-sm">{measurement.ofc}</span>
                        )}
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        {isEditing ? (
                          <Input
                            type="number"
                            step="0.1"
                            value={editRow.mac}
                            onChange={(e) => setEditRow({ ...editRow, mac: e.target.value })}
                            className="h-8 text-sm"
                          />
                        ) : (
                          <span className="text-sm">{measurement.mac || '-'}</span>
                        )}
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        <div className="flex items-center justify-center gap-2">
                          {isEditing ? (
                            <>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 px-2"
                                onClick={() => handleSaveEdit(measurement.id)}
                              >
                                <Save className="size-4 text-green-600" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 px-2"
                                onClick={handleCancelEdit}
                              >
                                <X className="size-4 text-gray-600" />
                              </Button>
                            </>
                          ) : (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 px-2"
                              onClick={() => handleStartEdit(measurement)}
                            >
                              <Edit2 className="size-4 text-blue-600" />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {/* New row input */}
                <tr className="bg-blue-50">
                  <td className="border border-gray-300 px-3 py-2 text-sm font-medium text-blue-900">
                    {new Date().toLocaleDateString()}
                    <div className="text-xs text-blue-700">(Auto-filled)</div>
                  </td>
                  <td className="border border-gray-300 px-3 py-2">
                    <Input
                      value={newRow.age}
                      onChange={(e) => setNewRow({ ...newRow, age: e.target.value })}
                      placeholder="e.g., 2 weeks"
                      className="h-8 text-sm"
                    />
                  </td>
                  <td className="border border-gray-300 px-3 py-2">
                    <Input
                      value={newRow.correctedAge}
                      onChange={(e) => setNewRow({ ...newRow, correctedAge: e.target.value })}
                      placeholder="Optional"
                      className="h-8 text-sm"
                    />
                  </td>
                  <td className="border border-gray-300 px-3 py-2">
                    <Input
                      type="number"
                      step="0.01"
                      value={newRow.weight}
                      onChange={(e) => setNewRow({ ...newRow, weight: e.target.value })}
                      placeholder="e.g., 3.5"
                      className="h-8 text-sm"
                    />
                  </td>
                  <td className="border border-gray-300 px-3 py-2">
                    <Input
                      type="number"
                      step="0.1"
                      value={newRow.length}
                      onChange={(e) => setNewRow({ ...newRow, length: e.target.value })}
                      placeholder="e.g., 52.5"
                      className="h-8 text-sm"
                    />
                  </td>
                  <td className="border border-gray-300 px-3 py-2">
                    <Input
                      type="number"
                      step="0.1"
                      value={newRow.ofc}
                      onChange={(e) => setNewRow({ ...newRow, ofc: e.target.value })}
                      placeholder="e.g., 38.2"
                      className="h-8 text-sm"
                    />
                  </td>
                  <td className="border border-gray-300 px-3 py-2">
                    <Input
                      type="number"
                      step="0.1"
                      value={newRow.mac}
                      onChange={(e) => setNewRow({ ...newRow, mac: e.target.value })}
                      placeholder="Optional"
                      className="h-8 text-sm"
                    />
                  </td>
                  <td className="border border-gray-300 px-3 py-2">
                    <Button
                      size="sm"
                      onClick={handleAddRow}
                      className="w-full h-8"
                    >
                      <Plus className="size-4 mr-1" />
                      Add
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {measurements.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>No follow-up measurements recorded yet</p>
              <p className="text-sm mt-2">Add a new measurement using the row above</p>
            </div>
          )}

          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-sm text-blue-900">
            <p className="font-medium mb-1">Instructions:</p>
            <ul className="list-disc list-inside space-y-1 text-blue-800">
              <li>Date is automatically set to today when you add a measurement</li>
              <li>Age, Weight, Length, and OFC are required fields</li>
              <li>Corrected Age and MAC (Mid-Arm Circumference) are optional</li>
              <li>You can edit existing measurements by clicking the edit icon</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Growth Charts */}
      <Card>
        <CardHeader>
          <CardTitle>WHO Growth Charts</CardTitle>
          <CardDescription>
            Visualize growth measurements on WHO standard growth charts
          </CardDescription>
        </CardHeader>
        <CardContent>
          {measurements.length > 0 ? (
            <Button
              onClick={() => setShowGrowthCharts(true)}
              size="lg"
              className="w-full h-auto py-6 flex flex-col items-center gap-3"
            >
              <TrendingUp className="size-8" />
              <div className="text-center">
                <div className="font-medium text-lg">View WHO Growth Charts</div>
                <div className="text-sm opacity-90 mt-1">
                  {measurements.length} measurement{measurements.length !== 1 ? 's' : ''} recorded - Click to view growth curves
                </div>
              </div>
            </Button>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <TrendingUp className="size-12 mx-auto mb-3 text-gray-300" />
              <p>No measurements available for growth charts</p>
              <p className="text-sm mt-2">Add measurements above to generate WHO growth charts</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}