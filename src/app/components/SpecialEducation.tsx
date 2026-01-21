import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { AppContextType, SpecialEducationRecord } from '../App';

type SpecialEducationProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

const COGNITIVE_SKILLS = [
  {
    age: '2 months',
    skills: [
      'Pays attention to faces',
      'Begins to follow things with eyes and recognize people at a distance',
      "Begins to act bored (cries, fussy) if activity doesn't change.",
    ],
  },
  {
    age: '4 months',
    skills: [
      'Lets you know if she is happy or sad',
      'Responds to affection',
      'Reaches for toy with one hand',
      'Uses hands and eyes together, such as seeing a toy and reaching for it',
      'Follows moving thing with eyes from side to side',
      'Watches faces closely',
      'Recognizes familiar people and things at a distance',
    ],
  },
  {
    age: '6 months',
    skills: [
      'Looks around at things nearby',
      'Shows curiosity about things and tries to get things that are out of reach',
      'Brings things to mouth',
      'Begins to pass things from one hand to the other',
    ],
  },
  {
    age: '9 months',
    skills: [
      'Watches the path of something as it falls',
      'Looks for things he sees you hide',
      'Plays peek-a-boo',
      'Put things in her mouth',
      'Moves things smoothly from one hand to the other',
      'Picks up things between thumb and index finger',
    ],
  },
  {
    age: '12 months',
    skills: [
      'Explores things in different ways like shaking, banging and throwing',
      'Finds hidden things easily',
      "Looks at the right picture or thing when it's named",
      'Copies gestures',
      'Puts things in a container, takes things out of a container',
      'Bangs two things together',
      'Starts to use things correctly for example, shows drinking from a cup, brushes hair',
      'Lets things go without help',
      'Pokes with index (pointer) finger',
      'Follows simple directions like "pick up the toy"',
    ],
  },
  {
    age: '18 months',
    skills: [
      'Knows what ordinary things are for- for example: telephone, brush, spoon',
      'Scribbles on his own',
      'Points to get the attention of others',
      'Points to one body part',
      'Shows interest in a doll or stuffed animal by pretending to feed',
      'Can follow 1 step verbal commands without any gestures e.g. sits when you say "sit down"',
    ],
  },
  {
    age: '24 months',
    skills: [
      'Finds things even when hidden under two or three covers',
      'Begins to sort shapes and colours',
      'Completes sentences and rhymes in familiar books',
      'Builds towers of 4 or more blocks',
      'Plays simple make-believe games',
      'Might use one hand more than the other',
      'Follow two-step instructions such as "pick up your shoes and put them in the closet".',
      'Names items in a picture book such as a cat, bird, or dog',
    ],
  },
];

type MilestoneRow = {
  id: string;
  date: string;
  milestonesAchieved: string;
  chronologicalAge: string;
  intervention: string;
};

export function SpecialEducation({ context, newbornId, newbornName, onBack }: SpecialEducationProps) {
  const [milestoneRows, setMilestoneRows] = useState<MilestoneRow[]>([
    { id: '1', date: '', milestonesAchieved: '', chronologicalAge: '', intervention: '' },
  ]);

  const addMilestoneRow = () => {
    const newRow: MilestoneRow = {
      id: Date.now().toString(),
      date: '',
      milestonesAchieved: '',
      chronologicalAge: '',
      intervention: '',
    };
    setMilestoneRows([...milestoneRows, newRow]);
  };

  const removeMilestoneRow = (id: string) => {
    if (milestoneRows.length > 1) {
      setMilestoneRows(milestoneRows.filter(row => row.id !== id));
    }
  };

  const updateMilestoneRow = (id: string, field: keyof MilestoneRow, value: string) => {
    setMilestoneRows(milestoneRows.map(row => 
      row.id === id ? { ...row, [field]: value } : row
    ));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: SpecialEducationRecord = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      milestoneRows: milestoneRows,
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addSpecialEducationRecord(record);
    toast.success('Special Education record saved');
    onBack();
  };

  // Get all records for this newborn
  const records = context.specialEducationRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>SPECIAL EDUCATION</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                Cognitive skill assessment and milestone tracking for {newbornName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack} className="bg-white text-purple-900 hover:bg-purple-50">
              <ArrowLeft className="size-4 mr-2" />
              Back to Visit
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Cognitive Skills Reference Table */}
      <Card>
        <CardHeader className="bg-gray-900 text-white">
          <CardTitle>Cognitive skill</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium w-32">Age</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium">Cognitive skill</th>
                </tr>
              </thead>
              <tbody>
                {COGNITIVE_SKILLS.map((item, index) => (
                  <tr key={item.age} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="border border-gray-300 px-4 py-3 font-semibold align-top">
                      {item.age}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.skills.map((skill, idx) => (
                        <div key={idx} className="py-1.5 border-b last:border-b-0 border-gray-200">
                          {skill}
                        </div>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Milestone Tracking Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>Milestone Achievement Tracking</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-3 py-3 text-left font-medium w-36">Date</th>
                    <th className="border border-gray-300 px-3 py-3 text-left font-medium">
                      Milestones achieved upto age level (in months)
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-left font-medium w-64">
                      Chronological/ Corrected age by which milestone has been achieved
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-left font-medium">Intervention</th>
                    <th className="border border-gray-300 px-3 py-3 text-center w-20">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {milestoneRows.map((row, index) => (
                    <tr key={row.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="border border-gray-300 p-2">
                        <Input
                          type="date"
                          value={row.date}
                          onChange={(e) => updateMilestoneRow(row.id, 'date', e.target.value)}
                          className="border-0 focus-visible:ring-0"
                        />
                      </td>
                      <td className="border border-gray-300 p-2">
                        <Textarea
                          value={row.milestonesAchieved}
                          onChange={(e) => updateMilestoneRow(row.id, 'milestonesAchieved', e.target.value)}
                          placeholder="Enter milestones achieved..."
                          rows={3}
                          className="border-0 focus-visible:ring-0 resize-none"
                        />
                      </td>
                      <td className="border border-gray-300 p-2">
                        <Textarea
                          value={row.chronologicalAge}
                          onChange={(e) => updateMilestoneRow(row.id, 'chronologicalAge', e.target.value)}
                          placeholder="Enter age in months..."
                          rows={3}
                          className="border-0 focus-visible:ring-0 resize-none"
                        />
                      </td>
                      <td className="border border-gray-300 p-2">
                        <Textarea
                          value={row.intervention}
                          onChange={(e) => updateMilestoneRow(row.id, 'intervention', e.target.value)}
                          placeholder="Enter intervention details..."
                          rows={3}
                          className="border-0 focus-visible:ring-0 resize-none"
                        />
                      </td>
                      <td className="border border-gray-300 p-2 text-center">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeMilestoneRow(row.id)}
                          disabled={milestoneRows.length === 1}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={addMilestoneRow}
              className="mt-4"
            >
              <Plus className="size-4 mr-2" />
              Add Row
            </Button>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-3">
          <Button type="submit" size="lg" className="flex-1">
            <Save className="size-4 mr-2" />
            Save Special Education Record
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
            <CardTitle>Previous Special Education Records</CardTitle>
            <CardDescription>History of milestone tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium">Special Education Assessment</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Milestone entries</p>
                      <p className="text-lg font-bold text-purple-900">{record.milestoneRows.length}</p>
                    </div>
                  </div>

                  {record.milestoneRows.length > 0 && (
                    <div className="mt-3 border-t pt-3">
                      <p className="text-sm font-medium mb-2">Latest milestone entries:</p>
                      {record.milestoneRows.slice(0, 2).map((row, idx) => (
                        <div key={idx} className="text-sm text-gray-600 mb-1">
                          {row.date && `• ${new Date(row.date).toLocaleDateString()}: ${row.milestonesAchieved.substring(0, 50)}${row.milestonesAchieved.length > 50 ? '...' : ''}`}
                        </div>
                      ))}
                    </div>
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
