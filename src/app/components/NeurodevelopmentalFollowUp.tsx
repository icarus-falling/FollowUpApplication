import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import { AppContextType, NeurodevelopmentalRecord as NeurodevelopmentalRecordType } from '../App';

type NeurodevelopmentalFollowUpProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

type AssessmentData = {
  date: string;
  correctedAge: string;
  grossMotorDQ: string;
  fineMotorDQ: string;
  personalSocialDQ: string;
  languageDQ: string;
  impression: string;
};

export function NeurodevelopmentalFollowUp({ context, newbornId, newbornName, onBack }: NeurodevelopmentalFollowUpProps) {
  // Initialize assessment data for each age period
  const [assessmentData, setAssessmentData] = useState<{[key: string]: AssessmentData}>({
    '3mo': { date: '', correctedAge: '', grossMotorDQ: '', fineMotorDQ: '', personalSocialDQ: '', languageDQ: '', impression: '' },
    '6mo': { date: '', correctedAge: '', grossMotorDQ: '', fineMotorDQ: '', personalSocialDQ: '', languageDQ: '', impression: '' },
    '9mo': { date: '', correctedAge: '', grossMotorDQ: '', fineMotorDQ: '', personalSocialDQ: '', languageDQ: '', impression: '' },
    '12mo': { date: '', correctedAge: '', grossMotorDQ: '', fineMotorDQ: '', personalSocialDQ: '', languageDQ: '', impression: '' },
    '18mo': { date: '', correctedAge: '', grossMotorDQ: '', fineMotorDQ: '', personalSocialDQ: '', languageDQ: '', impression: '' },
    '24mo': { date: '', correctedAge: '', grossMotorDQ: '', fineMotorDQ: '', personalSocialDQ: '', languageDQ: '', impression: '' },
    '36mo': { date: '', correctedAge: '', grossMotorDQ: '', fineMotorDQ: '', personalSocialDQ: '', languageDQ: '', impression: '' },
  });

  const updateField = (age: string, field: keyof AssessmentData, value: string) => {
    setAssessmentData(prev => ({
      ...prev,
      [age]: {
        ...prev[age],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    // Check if any data is filled
    const hasData = Object.values(assessmentData).some(data => 
      data.date || data.correctedAge || data.grossMotorDQ || data.fineMotorDQ || 
      data.personalSocialDQ || data.languageDQ || data.impression
    );

    if (!hasData) {
      toast.info('No data to save');
      return;
    }

    // Save each age period's data as a separate record
    Object.entries(assessmentData).forEach(([age, data]) => {
      if (data.date || data.correctedAge || data.grossMotorDQ || data.fineMotorDQ || 
          data.personalSocialDQ || data.languageDQ || data.impression) {
        
        const record: NeurodevelopmentalRecordType = {
          id: Date.now().toString() + Math.random(),
          newbornId: newbornId,
          dateOfVisit: data.date || new Date().toISOString().split('T')[0],
          age3mo: age === '3mo' ? data.correctedAge : '',
          age6mo: age === '6mo' ? data.correctedAge : '',
          age9mo: age === '9mo' ? data.correctedAge : '',
          age12mo: age === '12mo' ? data.correctedAge : '',
          age18mo: age === '18mo' ? data.correctedAge : '',
          age24mo: age === '24mo' ? data.correctedAge : '',
          age36mo: age === '36mo' ? data.correctedAge : '',
          grossMotor: data.grossMotorDQ,
          fineMotor: data.fineMotorDQ,
          personalSocial: data.personalSocialDQ,
          language: data.languageDQ,
          dqGrossMotor: data.fineMotorDQ,
          dqPersonalSocial: data.personalSocialDQ,
          dqLanguage: data.languageDQ,
          impression: data.impression,
          recordedBy: context.currentUser?.name || '',
          recordedAt: new Date().toISOString(),
        };
        context.addNeurodevelopmentalRecord(record);
      }
    });

    toast.success('Neurodevelopmental assessment saved');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-pink-500">
        <CardHeader className="bg-gradient-to-r from-pink-50 to-rose-50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                Neurodevelopmental Follow Up
              </CardTitle>
              <CardDescription className="mt-2">
                Newborn Follow-up Record - Developmental Assessment
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="size-4 mr-2" />
              Back to Visit
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Main Assessment Form */}
      <Card>
        <CardContent className="p-6">
          {/* Main Table Area */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-400">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="border border-gray-400 px-2 py-3 text-xs font-medium" rowSpan={2}>Domain</th>
                  <th className="border border-gray-400 px-2 py-2 text-xs font-medium">3 mo.</th>
                  <th className="border border-gray-400 px-2 py-2 text-xs font-medium">6 mo.</th>
                  <th className="border border-gray-400 px-2 py-2 text-xs font-medium">9 mo.</th>
                  <th className="border border-gray-400 px-2 py-2 text-xs font-medium">12 mo.</th>
                  <th className="border border-gray-400 px-2 py-2 text-xs font-medium">18 mo.</th>
                  <th className="border border-gray-400 px-2 py-2 text-xs font-medium">24 mo.</th>
                  <th className="border border-gray-400 px-2 py-2 text-xs font-medium">36 mo.</th>
                </tr>
              </thead>
              <tbody>
                {/* Date Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 font-medium text-xs bg-gray-100">Date</td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      type="date"
                      value={assessmentData['3mo'].date}
                      onChange={(e) => updateField('3mo', 'date', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      type="date"
                      value={assessmentData['6mo'].date}
                      onChange={(e) => updateField('6mo', 'date', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      type="date"
                      value={assessmentData['9mo'].date}
                      onChange={(e) => updateField('9mo', 'date', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      type="date"
                      value={assessmentData['12mo'].date}
                      onChange={(e) => updateField('12mo', 'date', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      type="date"
                      value={assessmentData['18mo'].date}
                      onChange={(e) => updateField('18mo', 'date', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      type="date"
                      value={assessmentData['24mo'].date}
                      onChange={(e) => updateField('24mo', 'date', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      type="date"
                      value={assessmentData['36mo'].date}
                      onChange={(e) => updateField('36mo', 'date', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                </tr>

                {/* Corrected Age Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 font-medium text-xs bg-gray-100">Corrected age</td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['3mo'].correctedAge}
                      onChange={(e) => updateField('3mo', 'correctedAge', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                      placeholder="wks"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['6mo'].correctedAge}
                      onChange={(e) => updateField('6mo', 'correctedAge', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                      placeholder="wks"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['9mo'].correctedAge}
                      onChange={(e) => updateField('9mo', 'correctedAge', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                      placeholder="wks"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['12mo'].correctedAge}
                      onChange={(e) => updateField('12mo', 'correctedAge', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                      placeholder="wks"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['18mo'].correctedAge}
                      onChange={(e) => updateField('18mo', 'correctedAge', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                      placeholder="wks"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['24mo'].correctedAge}
                      onChange={(e) => updateField('24mo', 'correctedAge', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                      placeholder="wks"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['36mo'].correctedAge}
                      onChange={(e) => updateField('36mo', 'correctedAge', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                      placeholder="wks"
                    />
                  </td>
                </tr>

                {/* Gross motor DQ Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 font-medium text-xs bg-gray-100">Gross motor DQ</td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['3mo'].grossMotorDQ}
                      onChange={(e) => updateField('3mo', 'grossMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['6mo'].grossMotorDQ}
                      onChange={(e) => updateField('6mo', 'grossMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['9mo'].grossMotorDQ}
                      onChange={(e) => updateField('9mo', 'grossMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['12mo'].grossMotorDQ}
                      onChange={(e) => updateField('12mo', 'grossMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['18mo'].grossMotorDQ}
                      onChange={(e) => updateField('18mo', 'grossMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['24mo'].grossMotorDQ}
                      onChange={(e) => updateField('24mo', 'grossMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['36mo'].grossMotorDQ}
                      onChange={(e) => updateField('36mo', 'grossMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                </tr>

                {/* Fine motor DQ Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 font-medium text-xs bg-gray-100">Fine motor DQ</td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['3mo'].fineMotorDQ}
                      onChange={(e) => updateField('3mo', 'fineMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['6mo'].fineMotorDQ}
                      onChange={(e) => updateField('6mo', 'fineMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['9mo'].fineMotorDQ}
                      onChange={(e) => updateField('9mo', 'fineMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['12mo'].fineMotorDQ}
                      onChange={(e) => updateField('12mo', 'fineMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['18mo'].fineMotorDQ}
                      onChange={(e) => updateField('18mo', 'fineMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['24mo'].fineMotorDQ}
                      onChange={(e) => updateField('24mo', 'fineMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['36mo'].fineMotorDQ}
                      onChange={(e) => updateField('36mo', 'fineMotorDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                </tr>

                {/* Personal-Social DQ Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 font-medium text-xs bg-gray-100">Personal-Social DQ</td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['3mo'].personalSocialDQ}
                      onChange={(e) => updateField('3mo', 'personalSocialDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['6mo'].personalSocialDQ}
                      onChange={(e) => updateField('6mo', 'personalSocialDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['9mo'].personalSocialDQ}
                      onChange={(e) => updateField('9mo', 'personalSocialDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['12mo'].personalSocialDQ}
                      onChange={(e) => updateField('12mo', 'personalSocialDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['18mo'].personalSocialDQ}
                      onChange={(e) => updateField('18mo', 'personalSocialDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['24mo'].personalSocialDQ}
                      onChange={(e) => updateField('24mo', 'personalSocialDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['36mo'].personalSocialDQ}
                      onChange={(e) => updateField('36mo', 'personalSocialDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                </tr>

                {/* Language DQ Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 font-medium text-xs bg-gray-100">Language DQ</td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['3mo'].languageDQ}
                      onChange={(e) => updateField('3mo', 'languageDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['6mo'].languageDQ}
                      onChange={(e) => updateField('6mo', 'languageDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['9mo'].languageDQ}
                      onChange={(e) => updateField('9mo', 'languageDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['12mo'].languageDQ}
                      onChange={(e) => updateField('12mo', 'languageDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['18mo'].languageDQ}
                      onChange={(e) => updateField('18mo', 'languageDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['24mo'].languageDQ}
                      onChange={(e) => updateField('24mo', 'languageDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['36mo'].languageDQ}
                      onChange={(e) => updateField('36mo', 'languageDQ', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                </tr>

                {/* Impression Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 font-medium text-xs bg-gray-100">Impression</td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['3mo'].impression}
                      onChange={(e) => updateField('3mo', 'impression', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['6mo'].impression}
                      onChange={(e) => updateField('6mo', 'impression', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['9mo'].impression}
                      onChange={(e) => updateField('9mo', 'impression', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['12mo'].impression}
                      onChange={(e) => updateField('12mo', 'impression', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['18mo'].impression}
                      onChange={(e) => updateField('18mo', 'impression', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['24mo'].impression}
                      onChange={(e) => updateField('24mo', 'impression', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="border border-gray-400 px-1 py-1">
                    <Input
                      value={assessmentData['36mo'].impression}
                      onChange={(e) => updateField('36mo', 'impression', e.target.value)}
                      className="h-8 text-xs border-0 focus-visible:ring-0"
                    />
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Save Button */}
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={onBack}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Save className="size-4 mr-2" />
                Save Assessment
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}