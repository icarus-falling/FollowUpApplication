import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import { AppContextType, AmielTisonRecord as AmielTisonRecordType } from '../App';

type AmielTisonProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function AmielTison({ context, newbornId, newbornName, onBack }: AmielTisonProps) {
  const [formData, setFormData] = useState<Partial<AmielTisonRecordType>>({
    ageGroup: '1-3months',
    headCircumference: '',
    anteriorFontanelle: '',
    sutures: '',
    wakefulness: '',
    alertness: '',
    cry: '',
    suckingBehaviour: '',
    convulsions: '',
    hypertoniaElevator: '',
    sunSetting: '',
    strabismus: '',
    sustainedNystagmus: '',
    pursuitOfLight: '',
    acousticBlinkReflex: '',
    atnr: '',
    hypertonicityNeck: '',
    opisthotonus: '',
    closureOfHands: '',
    asymmetryPosture: '',
    facialParalysis: '',
    spontMotorActivity: '',
    abnormalMovements: '',
    dyskineticMovements: '',
    adductor: '',
    popliteal: '',
    heelToEar: '',
    dorsiflexion: '',
    asymmetryDorsiflexion: '',
    responseToStretch: '',
    scarfSign: '',
    asymmetryScarf: '',
    flappingFoot: '',
    flappingHand: '',
    squareWindow: '',
    lateralRotationHead: '',
    repeatedVentralFlexion: '',
    ventralFlexionTrunk: '',
    dorsalExtension: '',
    lateralFlexionTrunk: '',
    activeContractionFlexors: '',
    activeContractionExtensor: '',
    headControl: '',
    pullsToSit: '',
    sitsMonentarily: '',
    sitsAlone30Sec: '',
    straighteningLowerLimbs: '',
    automaticWalking: '',
    palmarGrasp: '',
    responseToTraction: '',
    moro: '',
    atnrEvoked: '',
    biceps: '',
    ankleClonus: '',
    kneeJerk: '',
    lateralPropping: '',
    parachute: '',
    totalScore: '',
    impression: '',
    outcome1_3mo: '',
    outcome4_6mo: '',
    outcome7_9mo: '',
    outcome10_12mo: '',
    comments: '',
    // Clinical Impression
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
    etiologyUnknown: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: AmielTisonRecordType = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      ageGroup: formData.ageGroup!,
      headCircumference: formData.headCircumference || '',
      anteriorFontanelle: formData.anteriorFontanelle || '',
      sutures: formData.sutures || '',
      wakefulness: formData.wakefulness || '',
      alertness: formData.alertness || '',
      cry: formData.cry || '',
      suckingBehaviour: formData.suckingBehaviour || '',
      convulsions: formData.convulsions || '',
      hypertoniaElevator: formData.hypertoniaElevator || '',
      sunSetting: formData.sunSetting || '',
      strabismus: formData.strabismus || '',
      sustainedNystagmus: formData.sustainedNystagmus || '',
      pursuitOfLight: formData.pursuitOfLight || '',
      acousticBlinkReflex: formData.acousticBlinkReflex || '',
      atnr: formData.atnr || '',
      hypertonicityNeck: formData.hypertonicityNeck || '',
      opisthotonus: formData.opisthotonus || '',
      closureOfHands: formData.closureOfHands || '',
      asymmetryPosture: formData.asymmetryPosture || '',
      facialParalysis: formData.facialParalysis || '',
      spontMotorActivity: formData.spontMotorActivity || '',
      abnormalMovements: formData.abnormalMovements || '',
      dyskineticMovements: formData.dyskineticMovements || '',
      adductor: formData.adductor || '',
      popliteal: formData.popliteal || '',
      heelToEar: formData.heelToEar || '',
      dorsiflexion: formData.dorsiflexion || '',
      asymmetryDorsiflexion: formData.asymmetryDorsiflexion || '',
      responseToStretch: formData.responseToStretch || '',
      scarfSign: formData.scarfSign || '',
      asymmetryScarf: formData.asymmetryScarf || '',
      flappingFoot: formData.flappingFoot || '',
      flappingHand: formData.flappingHand || '',
      squareWindow: formData.squareWindow || '',
      lateralRotationHead: formData.lateralRotationHead || '',
      repeatedVentralFlexion: formData.repeatedVentralFlexion || '',
      ventralFlexionTrunk: formData.ventralFlexionTrunk || '',
      dorsalExtension: formData.dorsalExtension || '',
      lateralFlexionTrunk: formData.lateralFlexionTrunk || '',
      activeContractionFlexors: formData.activeContractionFlexors || '',
      activeContractionExtensor: formData.activeContractionExtensor || '',
      headControl: formData.headControl || '',
      pullsToSit: formData.pullsToSit || '',
      sitsMonentarily: formData.sitsMonentarily || '',
      sitsAlone30Sec: formData.sitsAlone30Sec || '',
      straighteningLowerLimbs: formData.straighteningLowerLimbs || '',
      automaticWalking: formData.automaticWalking || '',
      palmarGrasp: formData.palmarGrasp || '',
      responseToTraction: formData.responseToTraction || '',
      moro: formData.moro || '',
      atnrEvoked: formData.atnrEvoked || '',
      biceps: formData.biceps || '',
      ankleClonus: formData.ankleClonus || '',
      kneeJerk: formData.kneeJerk || '',
      lateralPropping: formData.lateralPropping || '',
      parachute: formData.parachute || '',
      totalScore: formData.totalScore || '',
      impression: formData.impression || '',
      outcome1_3mo: formData.outcome1_3mo || '',
      outcome4_6mo: formData.outcome4_6mo || '',
      outcome7_9mo: formData.outcome7_9mo || '',
      outcome10_12mo: formData.outcome10_12mo || '',
      comments: formData.comments || '',
      noAbnormality: formData.noAbnormality || false,
      hyperexcitability: formData.hyperexcitability || false,
      hypertoniaOfNeckExtensors: formData.hypertoniaOfNeckExtensors || false,
      hypotoniaLethargy: formData.hypotoniaLethargy || false,
      primaryReflexesPoorAbsent: formData.primaryReflexesPoorAbsent || false,
      mimickingSpasticDiplegia: formData.mimickingSpasticDiplegia || false,
      mimickingSpasticHemiplegia: formData.mimickingSpasticHemiplegia || false,
      mimickingSpasticQuadriplegia: formData.mimickingSpasticQuadriplegia || false,
      developmentalDelayGlobalSubtle: formData.developmentalDelayGlobalSubtle || false,
      transientMisc: formData.transientMisc || false,
      transientMiscDetails: formData.transientMiscDetails || '',
      cerebralPalsy: formData.cerebralPalsy || false,
      spasticDiplegia: formData.spasticDiplegia || false,
      spasticHemiplegia: formData.spasticHemiplegia || false,
      quadriplegia: formData.quadriplegia || false,
      choreoAthetosis: formData.choreoAthetosis || false,
      microcephaly: formData.microcephaly || false,
      hydrocephalus: formData.hydrocephalus || false,
      mentalRetardation: formData.mentalRetardation || false,
      convulsionFebrile: formData.convulsionFebrile || false,
      convulsionNonFebrile: formData.convulsionNonFebrile || false,
      sensoryAuditory: formData.sensoryAuditory || false,
      sensoryVisual: formData.sensoryVisual || false,
      persistentMisc: formData.persistentMisc || false,
      persistentMiscDetails: formData.persistentMiscDetails || '',
      geneticCertainProbable: formData.geneticCertainProbable || false,
      perinatalPreNatal: formData.perinatalPreNatal || false,
      perinatalIntrapartum: formData.perinatalIntrapartum || false,
      perinatalPostnatal: formData.perinatalPostnatal || false,
      etiologyMisc: formData.etiologyMisc || false,
      etiologyMiscDetails: formData.etiologyMiscDetails || '',
      etiologyUnknown: formData.etiologyUnknown || false,
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };

    context.addAmielTisonRecord(record);
    toast.success('Amiel-Tison assessment saved');
    onBack();
  };

  const updateField = (field: keyof AmielTisonRecordType, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  // Get all records for this newborn
  const records = context.amielTisonRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-700">
        <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                AMIEL-TISON
              </CardTitle>
              <CardDescription className="mt-2 text-purple-100">
                New-Born Follow-Up Record - Comprehensive neurological examination for {newbornName}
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
        {/* Age Group Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Assessment Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Age Group *</Label>
                <Select
                  value={formData.ageGroup}
                  onValueChange={(value) => updateField('ageGroup', value as any)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-3months">1-3 months</SelectItem>
                    <SelectItem value="4-6months">4-6 months</SelectItem>
                    <SelectItem value="7-9months">7-9 months</SelectItem>
                    <SelectItem value="9-12months">9-12 months</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Date of Assessment</Label>
                <Input value={new Date().toLocaleDateString()} disabled className="bg-gray-100" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Clinical Impression of First Year */}
        <Card>
          <CardHeader className="bg-purple-900 text-white">
            <CardTitle>Clinical Impression of First Year (Tick whichever applicable)</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            {/* No Abnormality */}
            <div className="border border-gray-300 p-4 rounded">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="noAbnormality"
                  checked={formData.noAbnormality}
                  onCheckedChange={(checked) => updateField('noAbnormality', !!checked)}
                />
                <Label htmlFor="noAbnormality" className="font-medium text-base cursor-pointer">
                  NO ABNORMALITY
                </Label>
              </div>
            </div>

            {/* Patterns of Transient Abnormality */}
            <div className="border border-gray-300 p-4 rounded bg-gray-50">
              <h3 className="font-medium text-base mb-4">PATTERNS OF TRANSIENT ABNORMALITY</h3>
              <div className="space-y-3 ml-4">
                {/* Hyperexcitability */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="hyperexcitability"
                      checked={formData.hyperexcitability}
                      onCheckedChange={(checked) => updateField('hyperexcitability', !!checked)}
                    />
                    <Label htmlFor="hyperexcitability" className="cursor-pointer">
                      <span className="font-medium">Hyperexcitability</span>
                    </Label>
                  </div>
                  <div className="ml-8 text-sm text-gray-600">
                    <p>• Hypertonia of neck extensors</p>
                  </div>
                </div>

                {/* Hypotonia, Lethargy */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="hypotoniaLethargy"
                      checked={formData.hypotoniaLethargy}
                      onCheckedChange={(checked) => updateField('hypotoniaLethargy', !!checked)}
                    />
                    <Label htmlFor="hypotoniaLethargy" className="cursor-pointer">
                      <span className="font-medium">Hypotonia, Lethargy</span>
                    </Label>
                  </div>
                  <div className="ml-8 text-sm text-gray-600">
                    <p>• Primary reflexes poor/absent</p>
                  </div>
                </div>

                {/* Mimicking Spastic diplegia */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="mimickingSpasticDiplegia"
                      checked={formData.mimickingSpasticDiplegia}
                      onCheckedChange={(checked) => updateField('mimickingSpasticDiplegia', !!checked)}
                    />
                    <Label htmlFor="mimickingSpasticDiplegia" className="cursor-pointer">
                      <span className="font-medium">Mimicking Spastic diplegia</span>
                    </Label>
                  </div>
                  <div className="ml-8 text-sm text-gray-600">
                    <p>• (No relaxation of LL, poor active tone, persistent primary reflexes,</p>
                    <p>• phasic contraction to stretch, Exagg. DTR)</p>
                  </div>
                </div>

                {/* Mimicking Spastic Hemiplegia */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="mimickingSpasticHemiplegia"
                      checked={formData.mimickingSpasticHemiplegia}
                      onCheckedChange={(checked) => updateField('mimickingSpasticHemiplegia', !!checked)}
                    />
                    <Label htmlFor="mimickingSpasticHemiplegia" className="cursor-pointer">
                      <span className="font-medium">Mimicking Spastic Hemiplegia</span>
                    </Label>
                  </div>
                  <div className="ml-8 text-sm text-gray-600">
                    <p>• (No relaxation on one side, asymmetric movements, Exagg DTR)</p>
                  </div>
                </div>

                {/* Mimicking Spastic Quadriplegia */}
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="mimickingSpasticQuadriplegia"
                    checked={formData.mimickingSpasticQuadriplegia}
                    onCheckedChange={(checked) => updateField('mimickingSpasticQuadriplegia', !!checked)}
                  />
                  <Label htmlFor="mimickingSpasticQuadriplegia" className="cursor-pointer">
                    <span className="font-medium">Mimicking Spastic Quadriplegia</span>
                  </Label>
                </div>

                {/* Developmental delay */}
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="developmentalDelayGlobalSubtle"
                    checked={formData.developmentalDelayGlobalSubtle}
                    onCheckedChange={(checked) => updateField('developmentalDelayGlobalSubtle', !!checked)}
                  />
                  <Label htmlFor="developmentalDelayGlobalSubtle" className="cursor-pointer">
                    <span className="font-medium">Developmental delay (global/subtle)</span>
                  </Label>
                </div>

                {/* Misc */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="transientMisc"
                      checked={formData.transientMisc}
                      onCheckedChange={(checked) => updateField('transientMisc', !!checked)}
                    />
                    <Label htmlFor="transientMisc" className="cursor-pointer">
                      <span className="font-medium">Misc.</span>
                    </Label>
                  </div>
                  {formData.transientMisc && (
                    <Input
                      value={formData.transientMiscDetails}
                      onChange={(e) => updateField('transientMiscDetails', e.target.value)}
                      placeholder="Specify miscellaneous findings..."
                      className="ml-8"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Patterns of Persistent Abnormalities */}
            <div className="border border-gray-300 p-4 rounded bg-gray-50">
              <h3 className="font-medium text-base mb-4">PATTERNS OF PERSISTENT ABNORMALITIES:</h3>
              <div className="space-y-3 ml-4">
                {/* Cerebral palsy */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="cerebralPalsy"
                      checked={formData.cerebralPalsy}
                      onCheckedChange={(checked) => updateField('cerebralPalsy', !!checked)}
                    />
                    <Label htmlFor="cerebralPalsy" className="cursor-pointer font-medium">
                      Cerebral palsy
                    </Label>
                  </div>
                  {formData.cerebralPalsy && (
                    <div className="ml-8 space-y-2">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="spasticDiplegia"
                          checked={formData.spasticDiplegia}
                          onCheckedChange={(checked) => updateField('spasticDiplegia', !!checked)}
                        />
                        <Label htmlFor="spasticDiplegia" className="cursor-pointer text-sm">
                          ○ Spastic Diplegia
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="spasticHemiplegia"
                          checked={formData.spasticHemiplegia}
                          onCheckedChange={(checked) => updateField('spasticHemiplegia', !!checked)}
                        />
                        <Label htmlFor="spasticHemiplegia" className="cursor-pointer text-sm">
                          ○ Spastic Hemiplegia
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="quadriplegia"
                          checked={formData.quadriplegia}
                          onCheckedChange={(checked) => updateField('quadriplegia', !!checked)}
                        />
                        <Label htmlFor="quadriplegia" className="cursor-pointer text-sm">
                          ○ Quadriplegia
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="choreoAthetosis"
                          checked={formData.choreoAthetosis}
                          onCheckedChange={(checked) => updateField('choreoAthetosis', !!checked)}
                        />
                        <Label htmlFor="choreoAthetosis" className="cursor-pointer text-sm">
                          ○ Choreo-athetosis
                        </Label>
                      </div>
                    </div>
                  )}
                </div>

                {/* Microcephaly */}
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="microcephaly"
                    checked={formData.microcephaly}
                    onCheckedChange={(checked) => updateField('microcephaly', !!checked)}
                  />
                  <Label htmlFor="microcephaly" className="cursor-pointer font-medium">
                    Microcephaly
                  </Label>
                </div>

                {/* Hydrocephalus */}
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="hydrocephalus"
                    checked={formData.hydrocephalus}
                    onCheckedChange={(checked) => updateField('hydrocephalus', !!checked)}
                  />
                  <Label htmlFor="hydrocephalus" className="cursor-pointer font-medium">
                    Hydrocephalus
                  </Label>
                </div>

                {/* Mental retardation */}
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="mentalRetardation"
                    checked={formData.mentalRetardation}
                    onCheckedChange={(checked) => updateField('mentalRetardation', !!checked)}
                  />
                  <Label htmlFor="mentalRetardation" className="cursor-pointer font-medium">
                    Mental retardation
                  </Label>
                </div>

                {/* Convulsion */}
                <div className="space-y-2">
                  <div className="font-medium">Convulsion:</div>
                  <div className="ml-4 space-y-2">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="convulsionFebrile"
                        checked={formData.convulsionFebrile}
                        onCheckedChange={(checked) => updateField('convulsionFebrile', !!checked)}
                      />
                      <Label htmlFor="convulsionFebrile" className="cursor-pointer">
                        Febrile
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="convulsionNonFebrile"
                        checked={formData.convulsionNonFebrile}
                        onCheckedChange={(checked) => updateField('convulsionNonFebrile', !!checked)}
                      />
                      <Label htmlFor="convulsionNonFebrile" className="cursor-pointer">
                        Non febrile
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Sensory problems */}
                <div className="space-y-2">
                  <div className="font-medium">Sensory problems:</div>
                  <div className="ml-4 space-y-2">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="sensoryAuditory"
                        checked={formData.sensoryAuditory}
                        onCheckedChange={(checked) => updateField('sensoryAuditory', !!checked)}
                      />
                      <Label htmlFor="sensoryAuditory" className="cursor-pointer">
                        Auditory
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="sensoryVisual"
                        checked={formData.sensoryVisual}
                        onCheckedChange={(checked) => updateField('sensoryVisual', !!checked)}
                      />
                      <Label htmlFor="sensoryVisual" className="cursor-pointer">
                        Visual
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Misc */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="persistentMisc"
                      checked={formData.persistentMisc}
                      onCheckedChange={(checked) => updateField('persistentMisc', !!checked)}
                    />
                    <Label htmlFor="persistentMisc" className="cursor-pointer font-medium">
                      Misc.
                    </Label>
                  </div>
                  {formData.persistentMisc && (
                    <Input
                      value={formData.persistentMiscDetails}
                      onChange={(e) => updateField('persistentMiscDetails', e.target.value)}
                      placeholder="Specify miscellaneous findings..."
                      className="ml-8"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Etiology */}
            <div className="border border-gray-300 p-4 rounded bg-gray-50">
              <h3 className="font-medium text-base mb-4">ETIOLOGY</h3>
              <div className="space-y-3 ml-4">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="geneticCertainProbable"
                    checked={formData.geneticCertainProbable}
                    onCheckedChange={(checked) => updateField('geneticCertainProbable', !!checked)}
                  />
                  <Label htmlFor="geneticCertainProbable" className="cursor-pointer">
                    Genetic Certain/Probable
                  </Label>
                </div>

                {/* Perinatal */}
                <div className="space-y-2">
                  <div className="font-medium">Perinatal:</div>
                  <div className="ml-4 space-y-2">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="perinatalPreNatal"
                        checked={formData.perinatalPreNatal}
                        onCheckedChange={(checked) => updateField('perinatalPreNatal', !!checked)}
                      />
                      <Label htmlFor="perinatalPreNatal" className="cursor-pointer">
                        Pre-natal
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="perinatalIntrapartum"
                        checked={formData.perinatalIntrapartum}
                        onCheckedChange={(checked) => updateField('perinatalIntrapartum', !!checked)}
                      />
                      <Label htmlFor="perinatalIntrapartum" className="cursor-pointer">
                        Intrapartum
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="perinatalPostnatal"
                        checked={formData.perinatalPostnatal}
                        onCheckedChange={(checked) => updateField('perinatalPostnatal', !!checked)}
                      />
                      <Label htmlFor="perinatalPostnatal" className="cursor-pointer">
                        Postnatal
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Misc */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="etiologyMisc"
                      checked={formData.etiologyMisc}
                      onCheckedChange={(checked) => updateField('etiologyMisc', !!checked)}
                    />
                    <Label htmlFor="etiologyMisc" className="cursor-pointer">
                      Misc.
                    </Label>
                  </div>
                  {formData.etiologyMisc && (
                    <Input
                      value={formData.etiologyMiscDetails}
                      onChange={(e) => updateField('etiologyMiscDetails', e.target.value)}
                      placeholder="Specify miscellaneous etiology..."
                      className="ml-8"
                    />
                  )}
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="etiologyUnknown"
                    checked={formData.etiologyUnknown}
                    onCheckedChange={(checked) => updateField('etiologyUnknown', !!checked)}
                  />
                  <Label htmlFor="etiologyUnknown" className="cursor-pointer">
                    Unknown
                  </Label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* General Section */}
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>General</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Head circumference (&lt;25P-1 &gt;50P)</Label>
                <Input value={formData.headCircumference} onChange={(e) => updateField('headCircumference', e.target.value)} placeholder="Enter value" />
              </div>
              <div className="space-y-2">
                <Label>Anterior Fontanelle (opened1, closed2)</Label>
                <Input value={formData.anteriorFontanelle} onChange={(e) => updateField('anteriorFontanelle', e.target.value)} placeholder="Enter value" />
              </div>
              <div className="space-y-2">
                <Label>Sutures (separated 1, Overlapping -2)</Label>
                <Input value={formData.sutures} onChange={(e) => updateField('sutures', e.target.value)} placeholder="Enter value" />
              </div>
              <div className="space-y-2">
                <Label>Wakefulness & Sleep (opened1, lethargy2)</Label>
                <Input value={formData.wakefulness} onChange={(e) => updateField('wakefulness', e.target.value)} placeholder="Enter value" />
              </div>
              <div className="space-y-2">
                <Label>Alertness during exam (opened1, lethargy2)</Label>
                <Input value={formData.alertness} onChange={(e) => updateField('alertness', e.target.value)} placeholder="Enter value" />
              </div>
              <div className="space-y-2">
                <Label>Cry (High pitch, weak, monotonous)</Label>
                <Input value={formData.cry} onChange={(e) => updateField('cry', e.target.value)} placeholder="Enter value" />
              </div>
              <div className="space-y-2">
                <Label>Sucking behaviour</Label>
                <Input value={formData.suckingBehaviour} onChange={(e) => updateField('suckingBehaviour', e.target.value)} placeholder="partial palate feed, No palate feed, chokes" />
              </div>
              <div className="space-y-2">
                <Label>Convulsions last month</Label>
                <Input value={formData.convulsions} onChange={(e) => updateField('convulsions', e.target.value)} placeholder="Gen, focal, febrile, infantile spasm" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Eyes Section */}
        <Card>
          <CardHeader className="bg-gray-900 text-white">
            <CardTitle>EYES (Absent - 0; Present - 1)</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Hypertonia of elevator palpebrae superioris</Label>
                <Input value={formData.hypertoniaElevator} onChange={(e) => updateField('hypertoniaElevator', e.target.value)} placeholder="0 or 1" />
              </div>
              <div className="space-y-2">
                <Label>Sun Setting</Label>
                <Input value={formData.sunSetting} onChange={(e) => updateField('sunSetting', e.target.value)} placeholder="0 or 1" />
              </div>
              <div className="space-y-2">
                <Label>Strabismus</Label>
                <Input value={formData.strabismus} onChange={(e) => updateField('strabismus', e.target.value)} placeholder="0 or 1" />
              </div>
              <div className="space-y-2">
                <Label>Sustained Nystagmus</Label>
                <Input value={formData.sustainedNystagmus} onChange={(e) => updateField('sustainedNystagmus', e.target.value)} placeholder="0 or 1" />
              </div>
              <div className="space-y-2">
                <Label>Pursuit of light</Label>
                <Input value={formData.pursuitOfLight} onChange={(e) => updateField('pursuitOfLight', e.target.value)} placeholder="0 or 1" />
              </div>
              <div className="space-y-2">
                <Label>Acoustic Blink reflex</Label>
                <Input value={formData.acousticBlinkReflex} onChange={(e) => updateField('acousticBlinkReflex', e.target.value)} placeholder="0 or 1" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comments */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Comments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label>Comments</Label>
              <Textarea
                value={formData.comments}
                onChange={(e) => updateField('comments', e.target.value)}
                placeholder="Any additional notes or observations"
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
            <CardDescription>History of Amiel-Tison assessments for this child</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {records.map((record) => (
                <div key={record.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">{record.ageGroup}</p>
                      <p className="text-sm text-gray-500">{new Date(record.dateOfVisit).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {record.noAbnormality ? 'No Abnormality' : 'Abnormality Detected'}
                      </p>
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
