import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import { AppContextType } from '../App';

type AmielTisonNewProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function AmielTisonNew({ context, newbornId, newbornName, onBack }: AmielTisonNewProps) {
  const [assessmentData, setAssessmentData] = useState<{[key: string]: string | boolean}>({
    // Clinical Impression checkboxes
    noAbnormality: false,
    hyperexcitability: false,
    hypertoniaOfNeckExtensors: false,
    hypotoniaLethargy: false,
    primaryReflexesPoorAbsent: false,
    mimickingSpasticDiplegia: false,
    mimickingSpasticHemiplegia: false,
    mimickingSpasticQuadriplegia: false,
    developmentalDelayGlobalSubtle: false,
    transientMisc: false,
    transientMiscDetails: '',
    cerebralPalsy: false,
    spasticDiplegia: false,
    spasticHemiplegia: false,
    quadriplegia: false,
    choreoAthetosis: false,
    microcephaly: false,
    hydrocephalus: false,
    mentalRetardation: false,
    convulsionFebrile: false,
    convulsionNonFebrile: false,
    sensoryAuditory: false,
    sensoryVisual: false,
    persistentMisc: false,
    persistentMiscDetails: '',
    geneticCertainProbable: false,
    perinatalPreNatal: false,
    perinatalIntrapartum: false,
    perinatalPostnatal: false,
    etiologyMisc: false,
    etiologyMiscDetails: '',
    etiologyUnknown: false,
  });

  const updateField = (key: string, value: string | boolean) => {
    setAssessmentData({ ...assessmentData, [key]: value });
  };

  const handleSave = () => {
    // Save logic here
    toast.success('AMIEL-TISON assessment saved');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-black">
        <CardHeader className="bg-black text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-center">AMIEL-TISON</CardTitle>
              <CardDescription className="mt-2 text-white text-center">
                New-Born Follow-Up Record for {newbornName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack} className="bg-white text-black">
              <ArrowLeft className="size-4 mr-2" />
              Back to Visit
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Main Assessment Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-black">
              <thead>
                <tr>
                  <th className="border border-black p-2 bg-white text-left font-bold">Parameter</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">1-3months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">4-6months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">7-9 months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">9-12 months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">Comments</th>
                </tr>
              </thead>
              <tbody>
                {/* GENERAL Section */}
                <tr>
                  <td colSpan={6} className="border border-black p-2 bg-black text-white text-center font-bold">
                    General
                  </td>
                </tr>
                
                <tr>
                  <td className="border border-black p-2">
                    <strong>Head circumference</strong><br />
                    <span className="text-sm">(+2SD-1, -2SD-2)</span>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('headCirc_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('headCirc_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('headCirc_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('headCirc_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('headCirc_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Anterior Fontanelle</strong><br />
                    <span className="text-sm">(tense-1, depressed-2)</span>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('fontanelle_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('fontanelle_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('fontanelle_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('fontanelle_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('fontanelle_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Sutures</strong><br />
                    <span className="text-sm">(Separated-1, Overlapping – 2)</span>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sutures_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sutures_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sutures_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sutures_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sutures_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Wakefulness & Sleep</strong><br />
                    <span className="text-sm">(agitated-1, lethargic-2)</span>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('wakefulness_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('wakefulness_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('wakefulness_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('wakefulness_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('wakefulness_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Alertness during exam</strong><br />
                    <span className="text-sm">(agitated-1, lethargic-2)</span>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('alertness_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('alertness_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('alertness_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('alertness_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('alertness_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Cry</strong><br />
                    <span className="text-sm">(high-pitch, weak, monotonous)</span>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('cry_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('cry_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('cry_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('cry_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('cry_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Sucking behaviour</strong><br />
                    <span className="text-sm">(partial palada feed, No palada feed, chokes)</span>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sucking_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sucking_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sucking_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sucking_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sucking_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Convulsions last month</strong><br />
                    <span className="text-sm">(Gen, focal, febrile, infantile spasm)</span>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('convulsions_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('convulsions_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('convulsions_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('convulsions_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('convulsions_comments', e.target.value)} /></td>
                </tr>

                {/* EYES Section */}
                <tr>
                  <td colSpan={6} className="border border-black p-2 bg-black text-white text-center font-bold">
                    EYES (Absent = 0; Present = 1)
                  </td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Hypertonia of elevator palpebrae superioris</strong>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('hypertonia_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('hypertonia_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('hypertonia_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('hypertonia_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('hypertonia_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Sun Setting</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sunSetting_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sunSetting_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sunSetting_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sunSetting_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sunSetting_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Strabismus</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('strabismus_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('strabismus_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('strabismus_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('strabismus_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('strabismus_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Sustained Nystagmus</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('nystagmus_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('nystagmus_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('nystagmus_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('nystagmus_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('nystagmus_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Pursuit of light</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('pursuit_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('pursuit_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('pursuit_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('pursuit_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('pursuit_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Acoustic Blink reflex</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('acoustic_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('acoustic_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('acoustic_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('acoustic_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('acoustic_comments', e.target.value)} /></td>
                </tr>

                {/* POSTURE Section */}
                <tr>
                  <td colSpan={6} className="border border-black p-2 bg-black text-white text-center font-bold">
                    Posture (Absent = 0; Present- 1)
                  </td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>ATNR</strong></td>
                  <td className="border border-black p-2 text-sm italic">Tolerable</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('atnr_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Hypertonicity neck extensor</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('hyperNeck_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('hyperNeck_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('hyperNeck_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('hyperNeck_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('hyperNeck_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Opisthotonus</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('opisthotonus_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('opisthotonus_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('opisthotonus_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('opisthotonus_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('opisthotonus_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Closure of hands</strong></td>
                  <td className="border border-black p-2 text-sm italic">Tolerable</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('closure_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Asymmetry of posture of limbs</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymmetry_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymmetry_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymmetry_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymmetry_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymmetry_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Facial paralysis(R/L)</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('facial_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('facial_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('facial_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('facial_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('facial_comments', e.target.value)} /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* IMAGE 2 - Motor Activity Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-black">
              <thead>
                <tr>
                  <th className="border border-black p-2 bg-white text-left font-bold">Parameter</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">1-3months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">4-6months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">7-9 months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">9-12 months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">Comments</th>
                </tr>
              </thead>
              <tbody>
                {/* Motor Activity Section */}
                <tr>
                  <td colSpan={6} className="border border-black p-2 bg-black text-white text-center font-bold">
                    Motor Activity
                  </td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Spont. Motor activity</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('spontMotor_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('spontMotor_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('spontMotor_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('spontMotor_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('spontMotor_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Abnormal movements</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('abnormalMov_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('abnormalMov_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('abnormalMov_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('abnormalMov_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('abnormalMov_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Dyskinetic movements</strong><br />
                    <span className="text-sm italic">(Indicate side)</span>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dyskinetic_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dyskinetic_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dyskinetic_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dyskinetic_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dyskinetic_comments', e.target.value)} /></td>
                </tr>

                {/* Angles Section */}
                <tr>
                  <td colSpan={6} className="border border-black p-2 bg-black text-white text-center font-bold">
                    Angles (limited, exaggerated, indicate R/L)
                  </td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Adductor</strong></td>
                  <td className="border border-black p-2 text-sm italic">40-80</td>
                  <td className="border border-black p-2 text-sm italic">70-110</td>
                  <td className="border border-black p-2 text-sm italic">100-140</td>
                  <td className="border border-black p-2 text-sm italic">130-150</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('adductor_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Popliteal</strong></td>
                  <td className="border border-black p-2">
                    <div className="grid grid-cols-2 gap-1">
                      <div>
                        <div className="text-xs text-center mb-1">R</div>
                        <Input className="h-7 text-xs" onChange={(e) => updateField('popliteal_1_3_R', e.target.value)} />
                      </div>
                      <div>
                        <div className="text-xs text-center mb-1">L</div>
                        <Input className="h-7 text-xs" onChange={(e) => updateField('popliteal_1_3_L', e.target.value)} />
                      </div>
                    </div>
                    <div className="text-xs text-center mt-1 italic">80-100</div>
                  </td>
                  <td className="border border-black p-2">
                    <div className="grid grid-cols-2 gap-1">
                      <div>
                        <div className="text-xs text-center mb-1">R</div>
                        <Input className="h-7 text-xs" onChange={(e) => updateField('popliteal_4_6_R', e.target.value)} />
                      </div>
                      <div>
                        <div className="text-xs text-center mb-1">L</div>
                        <Input className="h-7 text-xs" onChange={(e) => updateField('popliteal_4_6_L', e.target.value)} />
                      </div>
                    </div>
                    <div className="text-xs text-center mt-1 italic">90-120</div>
                  </td>
                  <td className="border border-black p-2">
                    <div className="grid grid-cols-2 gap-1">
                      <div>
                        <div className="text-xs text-center mb-1">R</div>
                        <Input className="h-7 text-xs" onChange={(e) => updateField('popliteal_7_9_R', e.target.value)} />
                      </div>
                      <div>
                        <div className="text-xs text-center mb-1">L</div>
                        <Input className="h-7 text-xs" onChange={(e) => updateField('popliteal_7_9_L', e.target.value)} />
                      </div>
                    </div>
                    <div className="text-xs text-center mt-1 italic">110-160</div>
                  </td>
                  <td className="border border-black p-2">
                    <div className="grid grid-cols-2 gap-1">
                      <div>
                        <div className="text-xs text-center mb-1">R</div>
                        <Input className="h-7 text-xs" onChange={(e) => updateField('popliteal_9_12_R', e.target.value)} />
                      </div>
                      <div>
                        <div className="text-xs text-center mb-1">L</div>
                        <Input className="h-7 text-xs" onChange={(e) => updateField('popliteal_9_12_L', e.target.value)} />
                      </div>
                    </div>
                    <div className="text-xs text-center mt-1 italic">150-170</div>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('popliteal_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Heel to ear</strong></td>
                  <td className="border border-black p-2 text-sm italic">80-100</td>
                  <td className="border border-black p-2 text-sm italic">90-120</td>
                  <td className="border border-black p-2 text-sm italic">120-150</td>
                  <td className="border border-black p-2 text-sm italic">140-170</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('heelToEar_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Dorsiflexion</strong><br />
                    <span className="text-sm italic">(Indic slow & fast. Diff&gt;10)</span>
                  </td>
                  <td className="border border-black p-2 text-sm italic">60-70</td>
                  <td className="border border-black p-2 text-sm italic">60-70</td>
                  <td className="border border-black p-2 text-sm italic">60-70</td>
                  <td className="border border-black p-2 text-sm italic">60-70</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dorsiflexion_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Asymmetry of dorsiflexion</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymDorsi_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymDorsi_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymDorsi_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymDorsi_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymDorsi_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Response to stretch</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('responseStretch_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('responseStretch_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('responseStretch_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('responseStretch_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('responseStretch_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Scarf Sign</strong><br />
                    <span className="text-sm italic">(Limited/ Exagg)</span>
                  </td>
                  <td className="border border-black p-2 text-sm italic">1</td>
                  <td className="border border-black p-2 text-sm italic">2</td>
                  <td className="border border-black p-2 text-sm italic">3</td>
                  <td className="border border-black p-2 text-sm italic">4</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('scarf_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Asymmetry of scarf</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymScarf_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymScarf_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymScarf_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymScarf_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('asymScarf_comments', e.target.value)} /></td>
                </tr>

                {/* Asymmetry Section */}
                <tr>
                  <td colSpan={6} className="border border-black p-2 bg-black text-white text-center font-bold">
                    Do next 4 items if asymmetry is present- Indicate which side is more(R/L)
                  </td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Flapping of foot</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('flappingFoot_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('flappingFoot_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('flappingFoot_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('flappingFoot_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('flappingFoot_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Flapping of hand</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('flappingHand_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('flappingHand_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('flappingHand_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('flappingHand_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('flappingHand_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Square window</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('squareWindow_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('squareWindow_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('squareWindow_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('squareWindow_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('squareWindow_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Lateral rotation of head</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralRotation_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralRotation_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralRotation_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralRotation_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralRotation_comments', e.target.value)} /></td>
                </tr>

                {/* Axial Tone Section */}
                <tr>
                  <td colSpan={6} className="border border-black p-2 bg-black text-white text-center font-bold">
                    Axial tone (Normal/ Exagg/ Impossible)
                  </td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Repeated ventral flexion of head</strong><br />
                    <span className="text-sm italic">(Identical/ stiff)</span>
                  </td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ventralFlexHead_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ventralFlexHead_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ventralFlexHead_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ventralFlexHead_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ventralFlexHead_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Ventral flexion of trunk</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ventralFlexTrunk_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ventralFlexTrunk_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ventralFlexTrunk_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ventralFlexTrunk_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ventralFlexTrunk_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Dorsal extension</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dorsalExtension_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dorsalExtension_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dorsalExtension_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dorsalExtension_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('dorsalExtension_comments', e.target.value)} /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* IMAGE 3 - Remaining Parameters and Outcome Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-black">
              <thead>
                <tr>
                  <th className="border border-black p-2 bg-white text-left font-bold">Parameter</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">1-3months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">4-6months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">7-9 months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">9-12 months</th>
                  <th className="border border-black p-2 bg-white text-center font-bold">Comments</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-black p-2"><strong>Lateral flexion of trunk</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralFlexTrunk_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralFlexTrunk_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralFlexTrunk_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralFlexTrunk_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralFlexTrunk_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Active Contraction of neck flexors</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('activeNeckFlex_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('activeNeckFlex_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('activeNeckFlex_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('activeNeckFlex_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('activeNeckFlex_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Active contraction of neck extensor</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('activeNeckExt_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('activeNeckExt_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('activeNeckExt_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('activeNeckExt_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('activeNeckExt_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Head control</strong></td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Inconstant</td>
                  <td className="border border-black p-2 text-sm italic">Present</td>
                  <td className="border border-black p-2 text-sm italic">Present</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('headControl_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Pulls to sit</strong></td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Inconstant</td>
                  <td className="border border-black p-2 text-sm italic">Present (7.5 mo.)</td>
                  <td className="border border-black p-2 text-sm italic">Present</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('pullsToSit_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Sits momentarily</strong></td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Inconstant</td>
                  <td className="border border-black p-2 text-sm italic">Present (8 mo.)</td>
                  <td className="border border-black p-2 text-sm italic">Present</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sitsMomentarily_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Sits alone for 30 sec</strong></td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Inconstant</td>
                  <td className="border border-black p-2 text-sm italic">Present (8 mo.)</td>
                  <td className="border border-black p-2 text-sm italic">Present</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('sitsAlone_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Straightening with lower limbs and trunk</strong><br />
                    <span className="text-sm italic">(restoring/trunk arching)</span>
                  </td>
                  <td className="border border-black p-2 text-sm italic">Present(2mo)</td>
                  <td className="border border-black p-2 text-sm italic">Inconstant</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Present</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('straightening_comments', e.target.value)} /></td>
                </tr>

                {/* Reflexes Section */}
                <tr>
                  <td colSpan={6} className="border border-black p-2 bg-black text-white text-center font-bold">
                    Reflexes
                  </td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Automatic walking</strong><br />
                    <span className="text-sm italic">(Disapp 5 mo)</span>
                  </td>
                  <td className="border border-black p-2 text-sm italic">Present</td>
                  <td className="border border-black p-2 text-sm italic">Inconstant</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('automaticWalking_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Palmar grasp</strong><br />
                    <span className="text-sm italic">(Disapp 4 mo)</span>
                  </td>
                  <td className="border border-black p-2 text-sm italic">Present</td>
                  <td className="border border-black p-2 text-sm italic">Inconstant</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('palmarGrasp_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Response to traction</strong><br />
                    <span className="text-sm italic">(Disapp 4 mo)</span>
                  </td>
                  <td className="border border-black p-2 text-sm italic">Present</td>
                  <td className="border border-black p-2 text-sm italic">Inconstant</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('responseTraction_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2">
                    <strong>Moro</strong> <span className="text-sm italic">Disapp 5 mo)</span><br />
                    <span className="text-sm italic">(indicate asymm / clonic movements)</span>
                  </td>
                  <td className="border border-black p-2 text-sm italic">Present</td>
                  <td className="border border-black p-2 text-sm italic">Inconstant</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('moro_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>ATNR(Evoked)</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('atnrEvoked_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('atnrEvoked_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('atnrEvoked_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('atnrEvoked_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('atnrEvoked_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Biceps</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('biceps_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('biceps_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('biceps_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('biceps_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('biceps_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Ankle clonus</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ankleClonus_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ankleClonus_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ankleClonus_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ankleClonus_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('ankleClonus_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Knee Jerk</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('kneeJerk_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('kneeJerk_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('kneeJerk_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('kneeJerk_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('kneeJerk_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Lateral propping</strong></td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2 text-sm italic">Inconstant</td>
                  <td className="border border-black p-2 text-sm italic">Absent</td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('lateralPropping_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Parachute</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('parachute_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('parachute_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('parachute_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('parachute_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('parachute_comments', e.target.value)} /></td>
                </tr>

                <tr>
                  <td className="border border-black p-2"><strong>Total Score / Impression</strong></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('totalScore_1_3', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('totalScore_4_6', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('totalScore_7_9', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('totalScore_9_12', e.target.value)} /></td>
                  <td className="border border-black p-2"><Input className="h-8" onChange={(e) => updateField('totalScore_comments', e.target.value)} /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* OUTCOME Table */}
      <Card>
        <CardHeader>
          <CardTitle>OUTCOME:</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-2 border-black">
              <thead>
                <tr>
                  <th className="border-2 border-black p-2 bg-white text-left font-bold"></th>
                  <th className="border-2 border-black p-2 bg-white text-center font-bold">1-3mo</th>
                  <th className="border-2 border-black p-2 bg-white text-center font-bold">4-6mo</th>
                  <th className="border-2 border-black p-2 bg-white text-center font-bold">7-9mo</th>
                  <th className="border-2 border-black p-2 bg-white text-center font-bold">10-12mo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Normal</td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_normal_1_3', e.target.value)} /></td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_normal_4_6', e.target.value)} /></td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_normal_7_9', e.target.value)} /></td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_normal_10_12', e.target.value)} /></td>
                </tr>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Moderate deficit</td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_moderate_1_3', e.target.value)} /></td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_moderate_4_6', e.target.value)} /></td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_moderate_7_9', e.target.value)} /></td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_moderate_10_12', e.target.value)} /></td>
                </tr>
                <tr>
                  <td className="border-2 border-black p-2 font-bold">Severe deficit</td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_severe_1_3', e.target.value)} /></td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_severe_4_6', e.target.value)} /></td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_severe_7_9', e.target.value)} /></td>
                  <td className="border-2 border-black p-2"><Input className="h-8" onChange={(e) => updateField('outcome_severe_10_12', e.target.value)} /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Clinical Impression of First Year (New Section Below Outcome) */}
      <Card>
        <CardHeader className="bg-black text-white">
          <CardTitle>Clinical Impression of First Year (Tick whichever applicable)</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          {/* NO ABNORMALITY */}
          <div className="border border-gray-300 p-4 rounded bg-gray-50">
            <div className="flex items-center space-x-3">
              <Checkbox
                id="noAbnormalityBottom"
                checked={assessmentData.noAbnormality as boolean}
                onCheckedChange={(checked) => updateField('noAbnormality', !!checked)}
              />
              <Label htmlFor="noAbnormalityBottom" className="cursor-pointer font-bold">
                NO ABNORMALITY
              </Label>
            </div>
          </div>

          {/* PATTERNS OF TRANSIENT ABNORMALITY */}
          <div className="border border-gray-300 p-4 rounded">
            <h3 className="font-bold mb-4 text-blue-900">PATTERNS OF TRANSIENT ABNORMALITY</h3>
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="hyperexcitabilityBottom"
                    checked={assessmentData.hyperexcitability as boolean}
                    onCheckedChange={(checked) => updateField('hyperexcitability', !!checked)}
                  />
                  <Label htmlFor="hyperexcitabilityBottom" className="cursor-pointer font-semibold">
                    Hyperexcitability
                  </Label>
                </div>
                <div className="ml-6 text-sm text-gray-700">• Hypertonia of neck extensors</div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="hypotoniaLethargyBottom"
                    checked={assessmentData.hypotoniaLethargy as boolean}
                    onCheckedChange={(checked) => updateField('hypotoniaLethargy', !!checked)}
                  />
                  <Label htmlFor="hypotoniaLethargyBottom" className="cursor-pointer font-semibold">
                    Hypotonia, Lethargy
                  </Label>
                </div>
                <div className="ml-6 text-sm text-gray-700">• Primary reflexes poor/absent</div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="mimickingSpasticDiplegiaBottom"
                    checked={assessmentData.mimickingSpasticDiplegia as boolean}
                    onCheckedChange={(checked) => updateField('mimickingSpasticDiplegia', !!checked)}
                  />
                  <Label htmlFor="mimickingSpasticDiplegiaBottom" className="cursor-pointer font-semibold">
                    Mimicking Spastic diplegia
                  </Label>
                </div>
                <div className="ml-6 text-sm text-gray-700">
                  • (No relaxation of LL, poor active tone, persistent primary reflexes,<br/>
                  • phasic contraction to stretch, Exagg. DTR)
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="mimickingSpasticHemiplegiaBottom"
                    checked={assessmentData.mimickingSpasticHemiplegia as boolean}
                    onCheckedChange={(checked) => updateField('mimickingSpasticHemiplegia', !!checked)}
                  />
                  <Label htmlFor="mimickingSpasticHemiplegiaBottom" className="cursor-pointer font-semibold">
                    Mimicking Spastic Hemiplegia
                  </Label>
                </div>
                <div className="ml-6 text-sm text-gray-700">• (No relaxation on one side, asymmetric movements, Exagg DTR)</div>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="mimickingSpasticQuadriplegiaBottom"
                  checked={assessmentData.mimickingSpasticQuadriplegia as boolean}
                  onCheckedChange={(checked) => updateField('mimickingSpasticQuadriplegia', !!checked)}
                />
                <Label htmlFor="mimickingSpasticQuadriplegiaBottom" className="cursor-pointer font-semibold">
                  Mimicking Spastic Quadriplegia
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="developmentalDelayGlobalSubtleBottom"
                  checked={assessmentData.developmentalDelayGlobalSubtle as boolean}
                  onCheckedChange={(checked) => updateField('developmentalDelayGlobalSubtle', !!checked)}
                />
                <Label htmlFor="developmentalDelayGlobalSubtleBottom" className="cursor-pointer font-semibold">
                  Developmental delay (global/subtle)
                </Label>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="transientMiscBottom"
                    checked={assessmentData.transientMisc as boolean}
                    onCheckedChange={(checked) => updateField('transientMisc', !!checked)}
                  />
                  <Label htmlFor="transientMiscBottom" className="cursor-pointer font-semibold">
                    Misc.
                  </Label>
                </div>
                {assessmentData.transientMisc && (
                  <Textarea
                    value={assessmentData.transientMiscDetails as string}
                    onChange={(e) => updateField('transientMiscDetails', e.target.value)}
                    placeholder="Specify miscellaneous findings..."
                    className="ml-6"
                    rows={2}
                  />
                )}
              </div>
            </div>
          </div>

          {/* PATTERNS OF PERSISTENT ABNORMALITIES */}
          <div className="border border-gray-300 p-4 rounded">
            <h3 className="font-bold mb-4 text-blue-900">PATTERNS OF PERSISTENT ABNORMALITIES:</h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <Checkbox
                    id="cerebralPalsyBottom"
                    checked={assessmentData.cerebralPalsy as boolean}
                    onCheckedChange={(checked) => updateField('cerebralPalsy', !!checked)}
                  />
                  <Label htmlFor="cerebralPalsyBottom" className="cursor-pointer font-semibold">
                    Cerebral palsy
                  </Label>
                </div>
                {assessmentData.cerebralPalsy && (
                  <div className="ml-6 space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400">○</span>
                      <Checkbox
                        id="spasticDiplegiaBottom"
                        checked={assessmentData.spasticDiplegia as boolean}
                        onCheckedChange={(checked) => updateField('spasticDiplegia', !!checked)}
                      />
                      <Label htmlFor="spasticDiplegiaBottom" className="cursor-pointer">
                        Spastic Diplegia
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400">○</span>
                      <Checkbox
                        id="spasticHemiplegiaBottom"
                        checked={assessmentData.spasticHemiplegia as boolean}
                        onCheckedChange={(checked) => updateField('spasticHemiplegia', !!checked)}
                      />
                      <Label htmlFor="spasticHemiplegiaBottom" className="cursor-pointer">
                        Spastic Hemiplegia
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400">○</span>
                      <Checkbox
                        id="quadriplegiaBottom"
                        checked={assessmentData.quadriplegia as boolean}
                        onCheckedChange={(checked) => updateField('quadriplegia', !!checked)}
                      />
                      <Label htmlFor="quadriplegiaBottom" className="cursor-pointer">
                        Quadriplegia
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400">○</span>
                      <Checkbox
                        id="choreoAthetosisBottom"
                        checked={assessmentData.choreoAthetosis as boolean}
                        onCheckedChange={(checked) => updateField('choreoAthetosis', !!checked)}
                      />
                      <Label htmlFor="choreoAthetosisBottom" className="cursor-pointer">
                        Choreo-athetosis
                      </Label>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="microcephalyBottom"
                  checked={assessmentData.microcephaly as boolean}
                  onCheckedChange={(checked) => updateField('microcephaly', !!checked)}
                />
                <Label htmlFor="microcephalyBottom" className="cursor-pointer font-semibold">
                  Microcephaly
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="hydrocephalusBottom"
                  checked={assessmentData.hydrocephalus as boolean}
                  onCheckedChange={(checked) => updateField('hydrocephalus', !!checked)}
                />
                <Label htmlFor="hydrocephalusBottom" className="cursor-pointer font-semibold">
                  Hydrocephalus
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="mentalRetardationBottom"
                  checked={assessmentData.mentalRetardation as boolean}
                  onCheckedChange={(checked) => updateField('mentalRetardation', !!checked)}
                />
                <Label htmlFor="mentalRetardationBottom" className="cursor-pointer font-semibold">
                  Mental retardation
                </Label>
              </div>

              <div>
                <div className="font-semibold mb-2">Convulsion (Febrile/ Non febrile)</div>
                <div className="ml-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">○</span>
                    <Checkbox
                      id="convulsionFebrileBottom"
                      checked={assessmentData.convulsionFebrile as boolean}
                      onCheckedChange={(checked) => updateField('convulsionFebrile', !!checked)}
                    />
                    <Label htmlFor="convulsionFebrileBottom" className="cursor-pointer">
                      Febrile
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">○</span>
                    <Checkbox
                      id="convulsionNonFebrileBottom"
                      checked={assessmentData.convulsionNonFebrile as boolean}
                      onCheckedChange={(checked) => updateField('convulsionNonFebrile', !!checked)}
                    />
                    <Label htmlFor="convulsionNonFebrileBottom" className="cursor-pointer">
                      Non febrile
                    </Label>
                  </div>
                </div>
              </div>

              <div>
                <div className="font-semibold mb-2">Sensory problems (Auditory/ Visual)</div>
                <div className="ml-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">○</span>
                    <Checkbox
                      id="sensoryAuditoryBottom"
                      checked={assessmentData.sensoryAuditory as boolean}
                      onCheckedChange={(checked) => updateField('sensoryAuditory', !!checked)}
                    />
                    <Label htmlFor="sensoryAuditoryBottom" className="cursor-pointer">
                      Auditory
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">○</span>
                    <Checkbox
                      id="sensoryVisualBottom"
                      checked={assessmentData.sensoryVisual as boolean}
                      onCheckedChange={(checked) => updateField('sensoryVisual', !!checked)}
                    />
                    <Label htmlFor="sensoryVisualBottom" className="cursor-pointer">
                      Visual
                    </Label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="persistentMiscBottom"
                    checked={assessmentData.persistentMisc as boolean}
                    onCheckedChange={(checked) => updateField('persistentMisc', !!checked)}
                  />
                  <Label htmlFor="persistentMiscBottom" className="cursor-pointer font-semibold">
                    Misc.
                  </Label>
                </div>
                {assessmentData.persistentMisc && (
                  <Textarea
                    value={assessmentData.persistentMiscDetails as string}
                    onChange={(e) => updateField('persistentMiscDetails', e.target.value)}
                    placeholder="Specify miscellaneous findings..."
                    className="ml-6"
                    rows={2}
                  />
                )}
              </div>
            </div>
          </div>

          {/* ETIOLOGY */}
          <div className="border border-gray-300 p-4 rounded">
            <h3 className="font-bold mb-4 text-blue-900">ETIOLOGY</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="geneticCertainProbableBottom"
                  checked={assessmentData.geneticCertainProbable as boolean}
                  onCheckedChange={(checked) => updateField('geneticCertainProbable', !!checked)}
                />
                <Label htmlFor="geneticCertainProbableBottom" className="cursor-pointer">
                  Genetic Certain/Probable
                </Label>
              </div>

              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <Checkbox
                    id="perinatalPreNatalBottom"
                    checked={assessmentData.perinatalPreNatal as boolean}
                    onCheckedChange={(checked) => updateField('perinatalPreNatal', !!checked)}
                  />
                  <Label htmlFor="perinatalPreNatalBottom" className="cursor-pointer">
                    Perinatal <span className="text-red-600">(Pre-natal/Intrapartum/postnatal)</span>
                  </Label>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="etiologyMiscBottom"
                    checked={assessmentData.etiologyMisc as boolean}
                    onCheckedChange={(checked) => updateField('etiologyMisc', !!checked)}
                  />
                  <Label htmlFor="etiologyMiscBottom" className="cursor-pointer">
                    Misc.
                  </Label>
                </div>
                {assessmentData.etiologyMisc && (
                  <Textarea
                    value={assessmentData.etiologyMiscDetails as string}
                    onChange={(e) => updateField('etiologyMiscDetails', e.target.value)}
                    placeholder="Specify miscellaneous findings..."
                    className="ml-6"
                    rows={2}
                  />
                )}
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="etiologyUnknownBottom"
                  checked={assessmentData.etiologyUnknown as boolean}
                  onCheckedChange={(checked) => updateField('etiologyUnknown', !!checked)}
                />
                <Label htmlFor="etiologyUnknownBottom" className="cursor-pointer">
                  Unknown
                </Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-4">
        <Button variant="outline" onClick={onBack}>
          Cancel
        </Button>
        <Button onClick={handleSave} size="lg">
          <Save className="size-4 mr-2" />
          Save Assessment
        </Button>
      </div>
    </div>
  );
}
