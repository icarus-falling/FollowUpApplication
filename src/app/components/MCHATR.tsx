import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { toast } from 'sonner';
import { ArrowLeft, Save, Check } from 'lucide-react';
import { AppContextType, MCHATRRecord } from '../App';

type MCHATRProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

const MCHAT_QUESTIONS = [
  {
    number: 1,
    text: "If you point at something across the room, does your child look at it? (FOR EXAMPLE, if you point at a toy or an animal, does your child look at the toy or animal?)"
  },
  {
    number: 2,
    text: "Have you ever wondered if your child might be deaf?"
  },
  {
    number: 3,
    text: "Does your child play pretend or make-believe? (FOR EXAMPLE, pretend to drink from an empty cup, pretend to talk on a phone, or pretend to feed a doll or stuffed animal)"
  },
  {
    number: 4,
    text: "Does your child like climbing on things? (FOR EXAMPLE, furniture, playground equipment, or stairs)"
  },
  {
    number: 5,
    text: "Does your child make unusual finger movements near his or her eyes? (FOR EXAMPLE, does your child wiggle his or her fingers close to his or her eyes?)"
  },
  {
    number: 6,
    text: "Does your child point with one finger to ask for something or to get help? (FOR EXAMPLE, pointing to a snack or toy that is out of reach)"
  },
  {
    number: 7,
    text: "Does your child point with one finger to show you something interesting? (FOR EXAMPLE, pointing to an airplane in the sky or a big truck in the road)"
  },
  {
    number: 8,
    text: "Is your child interested in other children? (FOR EXAMPLE, does your child watch other children, smile at them, or go to them?)"
  },
  {
    number: 9,
    text: "Does your child show you things by bringing them to you or holding them up for you to see – not to get help, but just to share? (FOR EXAMPLE, showing you a flower, a stuffed animal, or a toy truck)"
  },
  {
    number: 10,
    text: "Does your child respond when you call his or her name? (FOR EXAMPLE, does he or she look up, talk or babble, or stop what he or she is doing when you call his or her name?)"
  },
  {
    number: 11,
    text: "When you smile at your child, does he or she smile back at you?"
  },
  {
    number: 12,
    text: "Does your child get upset by everyday noises? (FOR EXAMPLE, a vacuum cleaner or loud music)"
  },
  {
    number: 13,
    text: "Does your child walk?"
  },
  {
    number: 14,
    text: "Does your child look you in the eye when you are talking to him or her, playing with him or her, or dressing him or her?"
  },
  {
    number: 15,
    text: "Does your child try to copy what you do? (FOR EXAMPLE, wave bye-bye, clap, or make a funny noise when you do)"
  },
  {
    number: 16,
    text: "If you turn your head to look at something, does your child look around to see what you are looking at?"
  },
  {
    number: 17,
    text: "Does your child try to get you to watch him or her? (FOR EXAMPLE, does your child look at you to say \"look\" or \"watch me\")"
  },
  {
    number: 18,
    text: "Does your child understand when you tell him or her to do something? (FOR EXAMPLE, if you don't point, can your child understand \"put the book on the chair\" or \"bring me the blanket\")"
  },
  {
    number: 19,
    text: "If something new happens, does your child look at your face to see how you feel about it? (FOR EXAMPLE, if he or she hears a strange or funny noise, or sees a new toy, will he or she look at your face?)"
  },
  {
    number: 20,
    text: "Does your child like movement activities? (FOR EXAMPLE, being swung or bounced on your knee)"
  }
];

export function MCHATR({ context, newbornId, newbornName, onBack }: MCHATRProps) {
  const [responses, setResponses] = useState<{ [key: string]: 'pass' | 'fail' | '' }>(() => {
    const initial: { [key: string]: 'pass' | 'fail' | '' } = {};
    MCHAT_QUESTIONS.forEach(q => {
      initial[`q${q.number}`] = '';
    });
    return initial;
  });
  const [manualTotalScore, setManualTotalScore] = useState<string>('');

  const handleResponseChange = (questionNum: number, value: 'pass' | 'fail') => {
    setResponses(prev => {
      const current = prev[`q${questionNum}`];
      // If clicking the same value, unselect it; otherwise select the new value
      return {
        ...prev,
        [`q${questionNum}`]: current === value ? '' : value
      };
    });
  };

  const calculateTotalScore = () => {
    // Count the number of "fail" responses
    return Object.values(responses).filter(r => r === 'fail').length;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalScore = manualTotalScore !== '' ? parseInt(manualTotalScore) : calculateTotalScore();

    const record: MCHATRRecord = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      responses: responses,
      totalScore: finalScore,
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addMCHATRRecord(record);
    toast.success('M-CHAT-R assessment saved');
    onBack();
  };

  // Get all records for this newborn
  const records = context.mchatrRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  const autoCalculatedScore = calculateTotalScore();
  const displayScore = manualTotalScore !== '' ? manualTotalScore : autoCalculatedScore.toString();

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>M-CHAT - R</CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                Modified Checklist for Autism in Toddlers - Revised for {newbornName}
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
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>M-CHAT - R Scoring Sheet</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="border border-gray-300 px-3 py-2 text-left font-medium w-12"></th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-medium">Question</th>
                    <th className="border border-gray-300 px-3 py-2 text-center font-medium w-24">Pass</th>
                    <th className="border border-gray-300 px-3 py-2 text-center font-medium w-24">Fail</th>
                  </tr>
                </thead>
                <tbody>
                  {MCHAT_QUESTIONS.map((question, index) => (
                    <tr key={question.number} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-100'}>
                      <td className="border border-gray-300 px-3 py-3 font-medium text-center">
                        {question.number}
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm">
                        {question.text}
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-center">
                        <div className="flex justify-center">
                          <button
                            type="button"
                            onClick={() => handleResponseChange(question.number, 'pass')}
                            className={`w-6 h-6 border-2 rounded flex items-center justify-center transition-colors ${
                              responses[`q${question.number}`] === 'pass'
                                ? 'bg-green-500 border-green-600'
                                : 'border-gray-300 hover:border-green-400'
                            }`}
                          >
                            {responses[`q${question.number}`] === 'pass' && (
                              <Check className="size-4 text-white" strokeWidth={3} />
                            )}
                          </button>
                        </div>
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-center">
                        <div className="flex justify-center">
                          <button
                            type="button"
                            onClick={() => handleResponseChange(question.number, 'fail')}
                            className={`w-6 h-6 border-2 rounded flex items-center justify-center transition-colors ${
                              responses[`q${question.number}`] === 'fail'
                                ? 'bg-red-500 border-red-600'
                                : 'border-gray-300 hover:border-red-400'
                            }`}
                          >
                            {responses[`q${question.number}`] === 'fail' && (
                              <Check className="size-4 text-white" strokeWidth={3} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total Score */}
            <div className="border-t-2 border-gray-300 bg-gray-50 px-6 py-4">
              <div className="flex items-center gap-4">
                <Label htmlFor="totalScore" className="font-bold text-lg whitespace-nowrap">TOTAL SCORE :</Label>
                <Input
                  id="totalScore"
                  type="number"
                  min="0"
                  max="20"
                  value={manualTotalScore}
                  onChange={(e) => setManualTotalScore(e.target.value)}
                  placeholder={autoCalculatedScore.toString()}
                  className="w-24 text-2xl font-bold text-purple-900 text-center"
                />
                <span className="text-sm text-gray-500">
                  (Auto-calculated: {autoCalculatedScore})
                </span>
              </div>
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
            <CardTitle>Previous M-CHAT-R Assessments</CardTitle>
            <CardDescription>History of M-CHAT-R screening tests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">M-CHAT-R Assessment</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total Score</p>
                      <p className="text-xl font-bold text-purple-900">{record.totalScore}</p>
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