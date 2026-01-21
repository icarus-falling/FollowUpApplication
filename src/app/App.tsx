// Newborn Follow-up Application
import { useState } from "react";
import { AdminPanel } from "./components/AdminPanel";
import { StaffLogin } from "./components/StaffLogin";
import { StaffDashboard } from "./components/StaffDashboard";
import { DoctorDashboard } from "./components/DoctorDashboard";
import { Toaster } from "./components/ui/sonner";

export type User = {
  id: string;
  name: string;
  role: "staff" | "doctor" | "admin";
  contact: string;
  username: string;
  password: string;
  status: "active" | "paused" | "deactivated";
};

export type Newborn = {
  id: string;
  childName: string;
  dateOfBirth: string;
  gender: string;
  birthWeight: string;
  birthLength?: string;
  birthOFC?: string;
  hospitalNo?: string;
  birthAdmissionStatus?: string;
  dateOfAdmission?: string;
  dateOfDischarge?: string;
  dischargeWeight?: string;
  dischargeLength?: string;
  dischargeOFC?: string;
  correctedDOB?: string;
  gestationalAge?: string;
  apgarScore1Min?: string;
  apgarScore5Min?: string;
  neonatalBirthWeight?: string;
  agaSgaLga?: string;
  bloodGlucose?: string;
  thyroidScreening?: string;
  cahScreening?: string;
  g6pdScreening?: string;
  galactosemiaScreening?: string;
  riskFactor1?: string;
  riskFactor2?: string;
  riskFactor3?: string;
  riskFactor4?: string;
  riskFactor5?: string;
  riskFactor6?: string;
  completeDiagnosis?: string;
  motherName?: string;
  motherEducation?: string;
  motherProfession?: string;
  fatherName?: string;
  fatherEducation?: string;
  fatherProfession?: string;
  parentName: string;
  parentContact: string;
  parentContactOptional?: string;
  parentEmail: string;
  address: string;
  medicalNotes: string;
  registeredBy: string;
  registeredAt: string;
  assignedDoctorIds?: string[]; // Array of doctor IDs who can access this baby
};

export type ClinicalVisit = {
  id: string;
  followUpId: string;
  newbornId: string;
  visitDate: string;
  doctorId: string;
  doctorName: string;
  currentWeight?: string;
  currentLocation?: string;
  currentStatus: string;
  advice?: string;
  observations?: string;
  diagnosis?: string;
  riskIndicators?: string;
  vaccinationStatus?: string;
  nextVisitDate?: string;
  completedAt: string;
};

export type FollowUp = {
  id: string;
  newbornId: string;
  newbornName: string;
  scheduledDate: string;
  scheduledTime: string;
  type: "first" | "subsequent";
  status: "scheduled" | "completed" | "missed" | "rescheduled";
  scheduledBy: string;
  assignedDoctorId?: string;
  assignedDoctorName?: string;
  notes?: string;
  parentNotified?: boolean;
  notificationDate?: string;
  notificationStatus?: "pending" | "confirmed" | "not-answered";
  rescheduleReason?: string;
  clinicalVisitId?: string;
  doctorScheduled?: boolean;
};

export type AuditLog = {
  id: string;
  userId: string;
  userRole: "staff" | "doctor";
  userName: string;
  actionType: string;
  actionDetails: string;
  relatedEntityId?: string;
  relatedEntityType?: string;
  timestamp: string;
};

export type AnthropometryMeasurement = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  age: string; // Combined age field
  correctedAge?: string; // Corrected age
  weight: string;
  length: string;
  ofc: string; // Occipitofrontal Circumference (Head Circumference)
  mac?: string; // Mid-Arm Circumference (optional)
  recordedBy: string;
  recordedAt: string;
};

export type Notification = {
  id: string;
  followUpId: string;
  newbornName: string;
  parentContact: string;
  scheduledDate: string;
  notificationMethod: "phone" | "message" | "both";
  status: "pending" | "sent" | "failed";
  triggerDate: string;
  sentAt?: string;
};

export type MedicalExamination = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  // Date columns
  dateDischarge: string;
  date40wk: string;
  date3mo: string;
  date6mo: string;
  date9mo: string;
  date12mo: string;
  date18mo: string;
  date24mo: string;
  date36mo: string;
  // Seizures (checkbox + text inputs)
  seizuresChecked: boolean;
  seizuresDischarge: string;
  seizures40wk: string;
  seizures3mo: string;
  seizures6mo: string;
  seizures9mo: string;
  seizures12mo: string;
  seizures18mo: string;
  seizures24mo: string;
  seizures36mo: string;
  // Pallor, icterus (checkbox + text inputs)
  pallorChecked: boolean;
  pallorDischarge: string;
  pallor40wk: string;
  pallor3mo: string;
  pallor6mo: string;
  pallor9mo: string;
  pallor12mo: string;
  pallor18mo: string;
  pallor24mo: string;
  pallor36mo: string;
  // Rickets, AF (checkbox + text inputs)
  ricketsChecked: boolean;
  ricketsDischarge: string;
  rickets40wk: string;
  rickets3mo: string;
  rickets6mo: string;
  rickets9mo: string;
  rickets12mo: string;
  rickets18mo: string;
  rickets24mo: string;
  rickets36mo: string;
  // Oral thrush (checkbox + text inputs)
  oralThrushChecked: boolean;
  oralThrushDischarge: string;
  oralThrush40wk: string;
  oralThrush3mo: string;
  oralThrush6mo: string;
  oralThrush9mo: string;
  oralThrush12mo: string;
  oralThrush18mo: string;
  oralThrush24mo: string;
  oralThrush36mo: string;
  // DDH (checkbox + text inputs)
  ddhChecked: boolean;
  ddhDischarge: string;
  ddh40wk: string;
  ddh3mo: string;
  ddh6mo: string;
  ddh9mo: string;
  ddh12mo: string;
  ddh18mo: string;
  ddh24mo: string;
  ddh36mo: string;
  // CVS - Murmur (checkbox + text inputs)
  cvsMurmurChecked: boolean;
  cvsMurmurDischarge: string;
  cvsMurmur40wk: string;
  cvsMurmur3mo: string;
  cvsMurmur6mo: string;
  cvsMurmur9mo: string;
  cvsMurmur12mo: string;
  cvsMurmur18mo: string;
  cvsMurmur24mo: string;
  cvsMurmur36mo: string;
  // CVS - Heart sounds (checkbox + text inputs)
  cvsHeartSoundsChecked: boolean;
  cvsHeartSoundsDischarge: string;
  cvsHeartSounds40wk: string;
  cvsHeartSounds3mo: string;
  cvsHeartSounds6mo: string;
  cvsHeartSounds9mo: string;
  cvsHeartSounds12mo: string;
  cvsHeartSounds18mo: string;
  cvsHeartSounds24mo: string;
  cvsHeartSounds36mo: string;
  // Lungs - BPD (checkbox + text inputs)
  lungsBpdChecked: boolean;
  lungsBpdDischarge: string;
  lungsBpd40wk: string;
  lungsBpd3mo: string;
  lungsBpd6mo: string;
  lungsBpd9mo: string;
  lungsBpd12mo: string;
  lungsBpd18mo: string;
  lungsBpd24mo: string;
  lungsBpd36mo: string;
  // Lungs - HRAD (checkbox + text inputs)
  lungsHradChecked: boolean;
  lungsHradDischarge: string;
  lungsHrad40wk: string;
  lungsHrad3mo: string;
  lungsHrad6mo: string;
  lungsHrad9mo: string;
  lungsHrad12mo: string;
  lungsHrad18mo: string;
  lungsHrad24mo: string;
  lungsHrad36mo: string;
  // Abdomen - Hepatosplenomegaly (checkbox + text inputs)
  abdomenHepatomegaly: boolean;
  abdomenHepatomegalyDischarge: string;
  abdomenHepatomegaly40wk: string;
  abdomenHepatomegaly3mo: string;
  abdomenHepatomegaly6mo: string;
  abdomenHepatomegaly9mo: string;
  abdomenHepatomegaly12mo: string;
  abdomenHepatomegaly18mo: string;
  abdomenHepatomegaly24mo: string;
  abdomenHepatomegaly36mo: string;
  // Umbilical hernia (checkbox + text inputs)
  umbilicalHerniaChecked: boolean;
  umbilicalHerniaDischarge: string;
  umbilicalHernia40wk: string;
  umbilicalHernia3mo: string;
  umbilicalHernia6mo: string;
  umbilicalHernia9mo: string;
  umbilicalHernia12mo: string;
  umbilicalHernia18mo: string;
  umbilicalHernia24mo: string;
  umbilicalHernia36mo: string;
  // Inguinal hernia (checkbox + text inputs)
  inguinalHerniaChecked: boolean;
  inguinalHerniaDischarge: string;
  inguinalHernia40wk: string;
  inguinalHernia3mo: string;
  inguinalHernia6mo: string;
  inguinalHernia9mo: string;
  inguinalHernia12mo: string;
  inguinalHernia18mo: string;
  inguinalHernia24mo: string;
  inguinalHernia36mo: string;
  // Undescended testis (checkbox + text inputs)
  undescendedTestisChecked: boolean;
  undescendedTestisDischarge: string;
  undescendedTestis40wk: string;
  undescendedTestis3mo: string;
  undescendedTestis6mo: string;
  undescendedTestis9mo: string;
  undescendedTestis12mo: string;
  undescendedTestis18mo: string;
  undescendedTestis24mo: string;
  undescendedTestis36mo: string;
  // Medications (text inputs)
  medicationsDischarge: string;
  medications40wk: string;
  medications3mo: string;
  medications6mo: string;
  medications9mo: string;
  medications12mo: string;
  medications18mo: string;
  medications24mo: string;
  medications36mo: string;
  // Others (text inputs)
  othersDischarge: string;
  others40wk: string;
  others3mo: string;
  others6mo: string;
  others9mo: string;
  others12mo: string;
  others18mo: string;
  others24mo: string;
  others36mo: string;
  // Bottom sections (text areas)
  reAdmissionText: string;
  surgeryText: string;
  bloodTransfusionText: string;
  recordedBy: string;
  recordedAt: string;
};

export type NutritionRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  chronologicalAge: string;
  correctedAge: string;
  volumeOfFeed: string;
  typeOfFeed: string;
  routeOfFeeding: string;
  kmcDuration: string;
  plan: string;
  anyBottleFeeding: string;
  dateInitiated: string;
  complementaryFeeds: string;
  totalDurationBreastfeeding: string;
  recordedBy: string;
  recordedAt: string;
};

export type LabsImagingRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  relevantBloodTests: string;
  neuroImagingUSG: string;
  neuroImagingMRI: string;
  neuroImagingEEG: string;
  neuroImagingOthers: string;
  labsAtReAdmission: string;
  recordedBy: string;
  recordedAt: string;
};

export type GeneralMovementRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  correctedAgeAtBirth: string;
  assessment: string; // General movement assessment findings
  trajectoryNotes: string; // Developmental trajectory notes
  recordedBy: string;
  recordedAt: string;
};

export type NeurodevelopmentalRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  age3mo: string; // Data for 3 months
  age6mo: string; // Data for 6 months
  age9mo: string; // Data for 9 months
  age12mo: string; // Data for 12 months
  age18mo: string; // Data for 18 months (Nmo could be 18)
  age24mo: string; // Data for 24 months
  age36mo: string; // Data for 36 months
  grossMotor: string;
  fineMotor: string;
  personalSocial: string;
  language: string;
  dqGrossMotor: string; // Development Quotient
  dqPersonalSocial: string;
  dqLanguage: string;
  impression: string;
  recordedBy: string;
  recordedAt: string;
};

export type AmielTisonRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  ageGroup:
    | "1-3months"
    | "4-6months"
    | "7-9months"
    | "9-12months";
  // General
  headCircumference: string;
  anteriorFontanelle: string;
  sutures: string;
  wakefulness: string;
  alertness: string;
  cry: string;
  suckingBehaviour: string;
  convulsions: string;
  // Eyes
  hypertoniaElevator: string;
  sunSetting: string;
  strabismus: string;
  sustainedNystagmus: string;
  pursuitOfLight: string;
  acousticBlinkReflex: string;
  // Posture
  atnr: string;
  hypertonicityNeck: string;
  opisthotonus: string;
  closureOfHands: string;
  asymmetryPosture: string;
  facialParalysis: string;
  // Motor Activity
  spontMotorActivity: string;
  abnormalMovements: string;
  dyskineticMovements: string;
  // Angles
  adductor: string;
  popliteal: string;
  heelToEar: string;
  dorsiflexion: string;
  asymmetryDorsiflexion: string;
  responseToStretch: string;
  scarfSign: string;
  asymmetryScarf: string;
  // Asymmetry items
  flappingFoot: string;
  flappingHand: string;
  squareWindow: string;
  lateralRotationHead: string;
  // Axial tone
  repeatedVentralFlexion: string;
  ventralFlexionTrunk: string;
  dorsalExtension: string;
  lateralFlexionTrunk: string;
  activeContractionFlexors: string;
  activeContractionExtensor: string;
  headControl: string;
  pullsToSit: string;
  sitsMonentarily: string;
  sitsAlone30Sec: string;
  straighteningLowerLimbs: string;
  // Reflexes
  automaticWalking: string;
  palmarGrasp: string;
  responseToTraction: string;
  moro: string;
  atnrEvoked: string;
  biceps: string;
  ankleClonus: string;
  kneeJerk: string;
  lateralPropping: string;
  parachute: string;
  totalScore: string;
  impression: string;
  // Outcome
  outcome1_3mo: string;
  outcome4_6mo: string;
  outcome7_9mo: string;
  outcome10_12mo: string;
  comments: string;
  // Clinical Impression of First Year
  noAbnormality: boolean;
  // Transient Abnormality
  hyperexcitability: boolean;
  hypertoniaOfNeckExtensors: boolean;
  hypotoniaLethargy: boolean;
  primaryReflexesPoorAbsent: boolean;
  mimickingSpasticDiplegia: boolean;
  mimickingSpasticHemiplegia: boolean;
  mimickingSpasticQuadriplegia: boolean;
  developmentalDelayGlobalSubtle: boolean;
  transientMisc: boolean;
  transientMiscDetails: string;
  // Persistent Abnormalities
  cerebralPalsy: boolean;
  spasticDiplegia: boolean;
  spasticHemiplegia: boolean;
  quadriplegia: boolean;
  choreoAthetosis: boolean;
  microcephaly: boolean;
  hydrocephalus: boolean;
  mentalRetardation: boolean;
  convulsionFebrile: boolean;
  convulsionNonFebrile: boolean;
  sensoryAuditory: boolean;
  sensoryVisual: boolean;
  persistentMisc: boolean;
  persistentMiscDetails: string;
  // Etiology
  geneticCertainProbable: boolean;
  perinatalPreNatal: boolean;
  perinatalIntrapartum: boolean;
  perinatalPostnatal: boolean;
  etiologyMisc: boolean;
  etiologyMiscDetails: string;
  etiologyUnknown: boolean;
  recordedBy: string;
  recordedAt: string;
};

export type BSIDScreenerRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  // Age-based assessments (months: 3, 6, 9, 12, 15, 18, 24, 36)
  date3mo: string;
  date6mo: string;
  date9mo: string;
  date12mo: string;
  date15mo: string;
  date18mo: string;
  date24mo: string;
  date36mo: string;
  correctedAge3mo: string;
  correctedAge6mo: string;
  correctedAge9mo: string;
  correctedAge12mo: string;
  correctedAge15mo: string;
  correctedAge18mo: string;
  correctedAge24mo: string;
  correctedAge36mo: string;
  // Cognitive
  cognitiveRaw3mo: string;
  cognitiveRaw6mo: string;
  cognitiveRaw9mo: string;
  cognitiveRaw12mo: string;
  cognitiveRaw15mo: string;
  cognitiveRaw18mo: string;
  cognitiveRaw24mo: string;
  cognitiveRaw36mo: string;
  cognitiveCategory3mo: string;
  cognitiveCategory6mo: string;
  cognitiveCategory9mo: string;
  cognitiveCategory12mo: string;
  cognitiveCategory15mo: string;
  cognitiveCategory18mo: string;
  cognitiveCategory24mo: string;
  cognitiveCategory36mo: string;
  // Receptive communication
  receptiveRaw3mo: string;
  receptiveRaw6mo: string;
  receptiveRaw9mo: string;
  receptiveRaw12mo: string;
  receptiveRaw15mo: string;
  receptiveRaw18mo: string;
  receptiveRaw24mo: string;
  receptiveRaw36mo: string;
  receptiveCategory3mo: string;
  receptiveCategory6mo: string;
  receptiveCategory9mo: string;
  receptiveCategory12mo: string;
  receptiveCategory15mo: string;
  receptiveCategory18mo: string;
  receptiveCategory24mo: string;
  receptiveCategory36mo: string;
  // Expressive communication
  expressiveRaw3mo: string;
  expressiveRaw6mo: string;
  expressiveRaw9mo: string;
  expressiveRaw12mo: string;
  expressiveRaw15mo: string;
  expressiveRaw18mo: string;
  expressiveRaw24mo: string;
  expressiveRaw36mo: string;
  expressiveCategory3mo: string;
  expressiveCategory6mo: string;
  expressiveCategory9mo: string;
  expressiveCategory12mo: string;
  expressiveCategory15mo: string;
  expressiveCategory18mo: string;
  expressiveCategory24mo: string;
  expressiveCategory36mo: string;
  // Gross motor
  grossMotorRaw3mo: string;
  grossMotorRaw6mo: string;
  grossMotorRaw9mo: string;
  grossMotorRaw12mo: string;
  grossMotorRaw15mo: string;
  grossMotorRaw18mo: string;
  grossMotorRaw24mo: string;
  grossMotorRaw36mo: string;
  grossMotorCategory3mo: string;
  grossMotorCategory6mo: string;
  grossMotorCategory9mo: string;
  grossMotorCategory12mo: string;
  grossMotorCategory15mo: string;
  grossMotorCategory18mo: string;
  grossMotorCategory24mo: string;
  grossMotorCategory36mo: string;
  // Fine motor
  fineMotorRaw3mo: string;
  fineMotorRaw6mo: string;
  fineMotorRaw9mo: string;
  fineMotorRaw12mo: string;
  fineMotorRaw15mo: string;
  fineMotorRaw18mo: string;
  fineMotorRaw24mo: string;
  fineMotorRaw36mo: string;
  fineMotorCategory3mo: string;
  fineMotorCategory6mo: string;
  fineMotorCategory9mo: string;
  fineMotorCategory12mo: string;
  fineMotorCategory15mo: string;
  fineMotorCategory18mo: string;
  fineMotorCategory24mo: string;
  fineMotorCategory36mo: string;
  // Final impression
  finalImpression: string;
  recordedBy: string;
  recordedAt: string;
};

export type VisionRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  // ROP Screening
  ropScreeningEntries: Array<{
    date: string;
    right: string;
    left: string;
  }>;
  laserOrSurgery: string;
  // Other Visual Problems
  cataract: string; // Yes/No
  visionNeonate: string; // at 40 weeks
  vision9mo: string;
  vision12mo: string;
  squint: string;
  refractionAt1Year: string;
  corticalVisualImpairment: string;
  // VEP
  vep: string;
  // Vision Rehabilitation
  visionRehabilitation: string;
  recordedBy: string;
  recordedAt: string;
};

export type HearingRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  hearingScreeningNumber: string;
  // Tests
  boaScheduledDate: string;
  boaTestedDate: string;
  boaResult: string;
  boaComments: string;
  oaeScheduledDate: string;
  oaeTestedDate: string;
  oaeResult: string;
  oaeComments: string;
  beraScheduledDate: string;
  beraTestedDate: string;
  beraResult: string;
  beraComments: string;
  // Speech and Language Assessment entries
  speechAssessmentEntries: Array<{
    date: string;
    correctedAge: string;
    receptiveLanguageAge: string;
    expressiveLanguageAge: string;
    advice: string;
  }>;
  recordedBy: string;
  recordedAt: string;
};

export type NeurodevelopmentalTherapyRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  therapyEntries: Array<{
    date: string;
    correctedAge: string;
    assessment: string;
    typeOfIntervention: string;
  }>;
  recordedBy: string;
  recordedAt: string;
};

export type BSID3Record = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  // Multiple assessment periods (columns)
  assessmentEntries: Array<{
    date: string;
    correctedAge: string;
    cognitiveRaw: string;
    cognitiveDQ: string;
    receptiveRaw: string;
    receptiveDQ: string;
    expressiveRaw: string;
    expressiveDQ: string;
    grossMotorRaw: string;
    grossMotorDQ: string;
    fineMotorRaw: string;
    fineMotorDQ: string;
    finalImpression: string;
  }>;
  finalImpression: string;
  recordedBy: string;
  recordedAt: string;
};

export type ChildPsychologyRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  // DA assessments at different ages
  motor6mo: string;
  motor12mo: string;
  motor18mo: string;
  motor24mo: string;
  motor36mo: string;
  mental6mo: string;
  mental12mo: string;
  mental18mo: string;
  mental24mo: string;
  mental36mo: string;
  // Behavioural screen
  breathHolding6mo: string;
  breathHolding12mo: string;
  breathHolding18mo: string;
  breathHolding24mo: string;
  breathHolding36mo: string;
  tantrums6mo: string;
  tantrums12mo: string;
  tantrums18mo: string;
  tantrums24mo: string;
  tantrums36mo: string;
  hittingBiting6mo: string;
  hittingBiting12mo: string;
  hittingBiting18mo: string;
  hittingBiting24mo: string;
  hittingBiting36mo: string;
  sleepDisturbances6mo: string;
  sleepDisturbances12mo: string;
  sleepDisturbances18mo: string;
  sleepDisturbances24mo: string;
  sleepDisturbances36mo: string;
  notes: string;
  recordedBy: string;
  recordedAt: string;
};

export type MCHATRRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  responses: {
    [key: string]: 'pass' | 'fail' | '';
  };
  totalScore: number;
  recordedBy: string;
  recordedAt: string;
};

export type ConsultsRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  paediatricCardiology: string;
  pediatricSurgery: string;
  plasticSurgery: string;
  pediatricNeurology: string;
  pulmonology: string;
  genetics: string;
  others: string;
  recordedBy: string;
  recordedAt: string;
};

export type SummaryRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  riskFactors: { [key: string]: string };
  needFollowUp: 'yes' | 'no' | '';
  careHandedOverTo: string;
  recordedBy: string;
  recordedAt: string;
};

export type SpecialEducationRecord = {
  id: string;
  newbornId: string;
  dateOfVisit: string;
  milestoneRows: Array<{
    id: string;
    date: string;
    milestonesAchieved: string;
    chronologicalAge: string;
    intervention: string;
  }>;
  recordedBy: string;
  recordedAt: string;
};

export type LabsScanRecord = {
  id: string;
  newbornId: string;
  newbornName: string;
  name: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  notes: string;
  uploadDate: string;
  uploadedBy: string;
  uploadedAt: string;
};

export type AppContextType = {
  users: User[];
  newborns: Newborn[];
  followUps: FollowUp[];
  clinicalVisits: ClinicalVisit[];
  auditLogs: AuditLog[];
  notifications: Notification[];
  anthropometryMeasurements: AnthropometryMeasurement[];
  medicalExaminations: MedicalExamination[];
  nutritionRecords: NutritionRecord[];
  labsImagingRecords: LabsImagingRecord[];
  generalMovementRecords: GeneralMovementRecord[];
  neurodevelopmentalRecords: NeurodevelopmentalRecord[];
  amielTisonRecords: AmielTisonRecord[];
  bsisScreenerRecords: BSIDScreenerRecord[];
  visionRecords: VisionRecord[];
  hearingRecords: HearingRecord[];
  neurodevelopmentalTherapyRecords: NeurodevelopmentalTherapyRecord[];
  bsis3Records: BSID3Record[];
  childPsychologyRecords: ChildPsychologyRecord[];
  mchatrRecords: MCHATRRecord[];
  consultsRecords: ConsultsRecord[];
  summaryRecords: SummaryRecord[];
  specialEducationRecords: SpecialEducationRecord[];
  labsScanRecords: LabsScanRecord[];
  addUser: (user: User) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  addNewborn: (newborn: Newborn) => void;
  updateNewborn: (id: string, updates: Partial<Newborn>) => void;
  addFollowUp: (followUp: FollowUp) => void;
  updateFollowUp: (
    id: string,
    updates: Partial<FollowUp>,
  ) => void;
  addClinicalVisit: (visit: ClinicalVisit) => void;
  addAuditLog: (log: AuditLog) => void;
  addNotification: (notification: Notification) => void;
  updateNotification: (
    id: string,
    updates: Partial<Notification>,
  ) => void;
  addAnthropometryMeasurement: (
    measurement: AnthropometryMeasurement,
  ) => void;
  addMedicalExamination: (
    examination: MedicalExamination,
  ) => void;
  addNutritionRecord: (record: NutritionRecord) => void;
  addLabsImagingRecord: (record: LabsImagingRecord) => void;
  addGeneralMovementRecord: (
    record: GeneralMovementRecord,
  ) => void;
  addNeurodevelopmentalRecord: (
    record: NeurodevelopmentalRecord,
  ) => void;
  addAmielTisonRecord: (record: AmielTisonRecord) => void;
  addBSIDScreenerRecord: (
    record: BSIDScreenerRecord,
  ) => void;
  addVisionRecord: (record: VisionRecord) => void;
  addHearingRecord: (record: HearingRecord) => void;
  addNeurodevelopmentalTherapyRecord: (
    record: NeurodevelopmentalTherapyRecord,
  ) => void;
  addBSID3Record: (record: BSID3Record) => void;
  addChildPsychologyRecord: (
    record: ChildPsychologyRecord,
  ) => void;
  addMCHATRRecord: (record: MCHATRRecord) => void;
  addConsultsRecord: (record: ConsultsRecord) => void;
  addSummaryRecord: (record: SummaryRecord) => void;
  addSpecialEducationRecord: (
    record: SpecialEducationRecord,
  ) => void;
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
};

export default function App() {
  const [currentView, setCurrentView] = useState<
    | "admin"
    | "staff-login"
    | "staff-dashboard"
    | "doctor-dashboard"
  >("staff-login");
  const [users, setUsers] = useState<User[]>([
    // 2 Doctors
    {
      id: "doc1",
      name: "Dr. Sarah Chen",
      role: "doctor",
      contact: "+1234567890",
      username: "dr.chen",
      password: "doctor123",
      status: "active",
    },
    {
      id: "doc2",
      name: "Dr. Michael Okonkwo",
      role: "doctor",
      contact: "+1234567891",
      username: "dr.okonkwo",
      password: "doctor123",
      status: "active",
    },
    // 2 Staff
    {
      id: "staff1",
      name: "Nurse Jane Smith",
      role: "staff",
      contact: "+1234567892",
      username: "nurse.jane",
      password: "staff123",
      status: "active",
    },
    {
      id: "staff2",
      name: "Nurse Ahmed Hassan",
      role: "staff",
      contact: "+1234567893",
      username: "nurse.ahmed",
      password: "staff123",
      status: "active",
    },
  ]);
  const [newborns, setNewborns] = useState<Newborn[]>([
    // Baby 1: Completed checkups (recovered case)
    {
      id: "nb1",
      childName: "Emma Johnson",
      dateOfBirth: "2025-11-29",
      gender: "Female",
      birthWeight: "2.8",
      birthLength: "48",
      birthOFC: "33",
      gestationalAge: "38",
      hospitalNo: "H001",
      parentName: "Mary Johnson",
      parentContact: "+1555001001",
      parentEmail: "mary.j@email.com",
      address: "123 Oak Street, City",
      medicalNotes:
        "Recovered from initial complications. Stable and healthy.",
      registeredBy: "Nurse Jane Smith",
      registeredAt: "2025-11-29",
      riskFactor1: "Low birth weight (resolved)",
      completeDiagnosis: "Healthy - no current concerns",
    },
    // Baby 2: Pending checkup
    {
      id: "nb2",
      childName: "Liam Chen",
      dateOfBirth: "2025-12-15",
      gender: "Male",
      birthWeight: "3",
      birthLength: "50",
      birthOFC: "34",
      gestationalAge: "40",
      hospitalNo: "H002",
      parentName: "Wei Chen",
      parentContact: "+1555001002",
      parentEmail: "wei.c@email.com",
      address: "456 Maple Ave, City",
      medicalNotes: "Follow-up scheduled",
      registeredBy: "Nurse Ahmed Hassan",
      registeredAt: "2025-12-15",
      completeDiagnosis: "Routine follow-up",
    },
    // Baby 3: Missed checkup
    {
      id: "nb3",
      childName: "Sophia Martinez",
      dateOfBirth: "2025-11-29",
      gender: "Female",
      birthWeight: "3",
      birthLength: "49",
      birthOFC: "34",
      gestationalAge: "39",
      hospitalNo: "H003",
      parentName: "Maria Martinez",
      parentContact: "+1555001003",
      parentEmail: "maria.m@email.com",
      address: "789 Pine Road, City",
      medicalNotes:
        "Parent did not attend scheduled appointment",
      registeredBy: "Nurse Jane Smith",
      registeredAt: "2025-11-29",
      completeDiagnosis: "Missed last follow-up",
    },
    // Baby 4: Vaccination due
    {
      id: "nb4",
      childName: "Noah Williams",
      dateOfBirth: "2025-12-15",
      gender: "Male",
      birthWeight: "3",
      birthLength: "51",
      birthOFC: "35",
      gestationalAge: "40",
      hospitalNo: "H004",
      parentName: "John Williams",
      parentContact: "+1555001004",
      parentEmail: "john.w@email.com",
      address: "321 Cedar Lane, City",
      medicalNotes: "Due for 2-week vaccinations",
      registeredBy: "Nurse Ahmed Hassan",
      registeredAt: "2025-12-15",
      completeDiagnosis: "Vaccinations pending",
    },
    // Baby 5: Underweight / Growth monitoring needed
    {
      id: "nb5",
      childName: "Olivia Brown",
      dateOfBirth: "2025-11-29",
      gender: "Female",
      birthWeight: "2",
      birthLength: "45",
      birthOFC: "31",
      gestationalAge: "36",
      hospitalNo: "H005",
      parentName: "Sarah Brown",
      parentContact: "+1555001005",
      parentEmail: "sarah.b@email.com",
      address: "654 Birch Street, City",
      medicalNotes:
        "Low birth weight - requires close growth monitoring",
      registeredBy: "Nurse Jane Smith",
      registeredAt: "2025-11-29",
      riskFactor1: "Low birth weight",
      riskFactor2: "Preterm birth",
      agaSgaLga: "SGA",
      completeDiagnosis: "Growth monitoring - underweight",
    },
    // Baby 6: Recovered high-risk case
    {
      id: "nb6",
      childName: "Ethan Davis",
      dateOfBirth: "2025-11-29",
      gender: "Male",
      birthWeight: "2.5",
      birthLength: "47",
      birthOFC: "32",
      gestationalAge: "37",
      hospitalNo: "H006",
      parentName: "Tom Davis",
      parentContact: "+1555001006",
      parentEmail: "tom.d@email.com",
      address: "987 Elm Court, City",
      medicalNotes:
        "Previously high-risk, now recovered and thriving",
      registeredBy: "Nurse Ahmed Hassan",
      registeredAt: "2025-11-29",
      riskFactor1: "Respiratory distress (resolved)",
      riskFactor2: "Hypoglycemia (resolved)",
      completeDiagnosis: "Recovered - doing well",
    },
    // Baby 7: Current high-risk baby
    {
      id: "nb7",
      childName: "Ava Garcia",
      dateOfBirth: "2025-12-22",
      gender: "Female",
      birthWeight: "1.8",
      birthLength: "42",
      birthOFC: "29",
      gestationalAge: "33",
      hospitalNo: "H007",
      parentName: "Carmen Garcia",
      parentContact: "+1555001007",
      parentEmail: "carmen.g@email.com",
      address: "147 Spruce Ave, City",
      medicalNotes:
        "Very low birth weight, preterm, requires intensive monitoring",
      registeredBy: "Nurse Jane Smith",
      registeredAt: "2025-12-22",
      riskFactor1: "Very low birth weight",
      riskFactor2: "Preterm birth (33 weeks)",
      riskFactor3: "Respiratory support required",
      agaSgaLga: "SGA",
      completeDiagnosis: "High-risk - active monitoring",
    },
    // Baby 8: New admission
    {
      id: "nb8",
      childName: "Mason Lee",
      dateOfBirth: "2025-12-29",
      gender: "Male",
      birthWeight: "3.3",
      birthLength: "50",
      birthOFC: "34",
      gestationalAge: "39",
      hospitalNo: "H008",
      parentName: "Lisa Lee",
      parentContact: "+1555001008",
      parentEmail: "lisa.l@email.com",
      address: "258 Willow Drive, City",
      medicalNotes:
        "New admission today - first assessment pending",
      registeredBy: "Nurse Ahmed Hassan",
      registeredAt: "2025-12-29",
      completeDiagnosis: "New admission - assessment pending",
    },
    // Baby 9: Emergency case
    {
      id: "nb9",
      childName: "Isabella Ahmed",
      dateOfBirth: "2025-12-27",
      gender: "Female",
      birthWeight: "2.9",
      birthLength: "48",
      birthOFC: "33",
      gestationalAge: "38",
      hospitalNo: "H009",
      parentName: "Fatima Ahmed",
      parentContact: "+1555001009",
      parentEmail: "fatima.a@email.com",
      address: "369 Poplar Lane, City",
      medicalNotes:
        "EMERGENCY: Seizures reported, requires immediate attention",
      registeredBy: "Nurse Jane Smith",
      registeredAt: "2025-12-27",
      riskFactor1: "Neonatal seizures",
      riskFactor2: "Birth asphyxia",
      completeDiagnosis: "EMERGENCY - Seizures",
    },
    // Baby 10: Multiple follow-ups scheduled
    {
      id: "nb10",
      childName: "Lucas Wilson",
      dateOfBirth: "2025-11-29",
      gender: "Male",
      birthWeight: "3",
      birthLength: "49",
      birthOFC: "34",
      gestationalAge: "38",
      hospitalNo: "H010",
      parentName: "Jennifer Wilson",
      parentContact: "+1555001010",
      parentEmail: "jennifer.w@email.com",
      address: "753 Ash Boulevard, City",
      medicalNotes: "Regular monitoring for minor heart murmur",
      registeredBy: "Nurse Ahmed Hassan",
      registeredAt: "2025-11-29",
      riskFactor1: "Heart murmur - monitoring",
      completeDiagnosis: "Stable - routine monitoring",
    },
  ]);
  const [followUps, setFollowUps] = useState<FollowUp[]>([
    // Baby 1: Emma Johnson - Completed follow-up (recovered case)
    {
      id: "fu1",
      newbornId: "nb1",
      newbornName: "Emma Johnson",
      scheduledDate: "2025-12-22",
      scheduledTime: "10:00",
      type: "subsequent",
      status: "completed",
      scheduledBy: "Dr. Sarah Chen",
      notes: "Regular follow-up - recovery assessment",
      parentNotified: true,
      notificationDate: "2025-12-20",
      clinicalVisitId: "cv1",
      doctorScheduled: true,
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    // Baby 2: Liam Chen - Scheduled for TODAY
    {
      id: "fu2",
      newbornId: "nb2",
      newbornName: "Liam Chen",
      scheduledDate: "2025-12-29",
      scheduledTime: "09:00",
      type: "first",
      status: "scheduled",
      scheduledBy: "Nurse Ahmed Hassan",
      notes: "First follow-up visit",
      parentNotified: true,
      notificationDate: "2025-12-27",
      notificationStatus: "confirmed",
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    // Baby 3: Sophia Martinez - MISSED appointment
    {
      id: "fu3",
      newbornId: "nb3",
      newbornName: "Sophia Martinez",
      scheduledDate: "2025-12-27",
      scheduledTime: "11:00",
      type: "subsequent",
      status: "missed",
      scheduledBy: "Dr. Michael Okonkwo",
      notes: "Follow-up visit - parent did not show",
      parentNotified: true,
      notificationDate: "2025-12-25",
      notificationStatus: "not-answered",
      doctorScheduled: true,
      assignedDoctorId: "doc2",
      assignedDoctorName: "Dr. Michael Okonkwo",
    },
    // Baby 4: Noah Williams - Scheduled for TODAY (Vaccination)
    {
      id: "fu4",
      newbornId: "nb4",
      newbornName: "Noah Williams",
      scheduledDate: "2025-12-29",
      scheduledTime: "14:00",
      type: "subsequent",
      status: "scheduled",
      scheduledBy: "Dr. Sarah Chen",
      notes: "Vaccination appointment",
      parentNotified: true,
      notificationDate: "2025-12-29",
      notificationStatus: "pending",
      doctorScheduled: true,
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    // Baby 5: Olivia Brown - Completed + New scheduled for next week
    {
      id: "fu5a",
      newbornId: "nb5",
      newbornName: "Olivia Brown",
      scheduledDate: "2025-12-20",
      scheduledTime: "10:30",
      type: "first",
      status: "completed",
      scheduledBy: "Nurse Jane Smith",
      notes: "First follow-up - weight check",
      parentNotified: true,
      notificationDate: "2025-12-18",
      clinicalVisitId: "cv2",
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    {
      id: "fu5b",
      newbornId: "nb5",
      newbornName: "Olivia Brown",
      scheduledDate: "2025-01-03",
      scheduledTime: "10:30",
      type: "subsequent",
      status: "scheduled",
      scheduledBy: "Dr. Sarah Chen",
      notes: "Growth monitoring - weight check",
      parentNotified: true,
      notificationDate: "2025-01-01",
      doctorScheduled: true,
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    // Baby 6: Ethan Davis - Regular completed follow-ups
    {
      id: "fu6a",
      newbornId: "nb6",
      newbornName: "Ethan Davis",
      scheduledDate: "2025-12-15",
      scheduledTime: "15:00",
      type: "first",
      status: "completed",
      scheduledBy: "Nurse Ahmed Hassan",
      notes: "First follow-up",
      parentNotified: true,
      notificationDate: "2025-12-13",
      clinicalVisitId: "cv3",
      assignedDoctorId: "doc2",
      assignedDoctorName: "Dr. Michael Okonkwo",
    },
    {
      id: "fu6b",
      newbornId: "nb6",
      newbornName: "Ethan Davis",
      scheduledDate: "2025-12-23",
      scheduledTime: "15:00",
      type: "subsequent",
      status: "completed",
      scheduledBy: "Dr. Michael Okonkwo",
      notes: "Recovery assessment",
      parentNotified: true,
      notificationDate: "2025-12-21",
      clinicalVisitId: "cv4",
      doctorScheduled: true,
      assignedDoctorId: "doc2",
      assignedDoctorName: "Dr. Michael Okonkwo",
    },
    {
      id: "fu6c",
      newbornId: "nb6",
      newbornName: "Ethan Davis",
      scheduledDate: "2025-01-06",
      scheduledTime: "15:00",
      type: "subsequent",
      status: "scheduled",
      scheduledBy: "Dr. Michael Okonkwo",
      notes: "Regular follow-up",
      parentNotified: false,
      doctorScheduled: true,
      assignedDoctorId: "doc2",
      assignedDoctorName: "Dr. Michael Okonkwo",
    },
    // Baby 7: Ava Garcia - High-risk, scheduled tomorrow
    {
      id: "fu7",
      newbornId: "nb7",
      newbornName: "Ava Garcia",
      scheduledDate: "2025-12-30",
      scheduledTime: "08:00",
      type: "first",
      status: "scheduled",
      scheduledBy: "Nurse Jane Smith",
      notes: "URGENT: High-risk baby - first assessment",
      parentNotified: true,
      notificationDate: "2025-12-28",
      assignedDoctorId: "doc2",
      assignedDoctorName: "Dr. Michael Okonkwo",
    },
    // Baby 8: Mason Lee - New admission, scheduled for next week
    {
      id: "fu8",
      newbornId: "nb8",
      newbornName: "Mason Lee",
      scheduledDate: "2025-01-05",
      scheduledTime: "09:30",
      type: "first",
      status: "scheduled",
      scheduledBy: "Nurse Ahmed Hassan",
      notes: "First follow-up after admission",
      parentNotified: false,
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    // Baby 9: Isabella Ahmed - EMERGENCY, had missed appointment, rescheduled for Jan 2
    {
      id: "fu9a",
      newbornId: "nb9",
      newbornName: "Isabella Ahmed",
      scheduledDate: "2025-12-28",
      scheduledTime: "08:00",
      type: "first",
      status: "missed",
      scheduledBy: "Nurse Jane Smith",
      notes: "EMERGENCY: Seizure assessment - MISSED",
      parentNotified: true,
      notificationDate: "2025-12-26",
      assignedDoctorId: "doc2",
      assignedDoctorName: "Dr. Michael Okonkwo",
    },
    {
      id: "fu9b",
      newbornId: "nb9",
      newbornName: "Isabella Ahmed",
      scheduledDate: "2025-01-02",
      scheduledTime: "08:00",
      type: "first",
      status: "scheduled",
      scheduledBy: "Dr. Michael Okonkwo",
      notes: "URGENT RESCHEDULED: Emergency seizure follow-up",
      parentNotified: true,
      notificationDate: "2025-12-29",
      rescheduleReason:
        "Parent emergency - rescheduled urgently",
      doctorScheduled: true,
      assignedDoctorId: "doc2",
      assignedDoctorName: "Dr. Michael Okonkwo",
    },
    // Baby 10: Lucas Wilson - Multiple follow-ups (heart murmur monitoring)
    {
      id: "fu10a",
      newbornId: "nb10",
      newbornName: "Lucas Wilson",
      scheduledDate: "2025-12-10",
      scheduledTime: "13:00",
      type: "first",
      status: "completed",
      scheduledBy: "Nurse Ahmed Hassan",
      notes: "First follow-up",
      parentNotified: true,
      notificationDate: "2025-12-08",
      clinicalVisitId: "cv5",
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    {
      id: "fu10b",
      newbornId: "nb10",
      newbornName: "Lucas Wilson",
      scheduledDate: "2025-12-22",
      scheduledTime: "16:00",
      type: "subsequent",
      status: "completed",
      scheduledBy: "Dr. Sarah Chen",
      notes: "Heart murmur assessment",
      parentNotified: true,
      notificationDate: "2025-12-20",
      clinicalVisitId: "cv6",
      doctorScheduled: true,
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    {
      id: "fu10c",
      newbornId: "nb10",
      newbornName: "Lucas Wilson",
      scheduledDate: "2025-12-31",
      scheduledTime: "16:00",
      type: "subsequent",
      status: "scheduled",
      scheduledBy: "Dr. Sarah Chen",
      notes: "Follow-up heart assessment",
      parentNotified: true,
      notificationDate: "2025-12-29",
      doctorScheduled: true,
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    // PENDING NOTIFICATIONS - scheduled within 2 days from Jan 2, 2026
    // Baby 10: Lucas Wilson - TODAY (Jan 2)
    {
      id: "fu10d",
      newbornId: "nb10",
      newbornName: "Lucas Wilson",
      scheduledDate: "2026-01-02",
      scheduledTime: "14:00",
      type: "subsequent",
      status: "scheduled",
      scheduledBy: "Dr. Sarah Chen",
      notes: "Heart murmur follow-up - urgent check",
      parentNotified: false,
      doctorScheduled: true,
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    // Baby 2: Liam Chen - TOMORROW (Jan 3)
    {
      id: "fu2b",
      newbornId: "nb2",
      newbornName: "Liam Chen",
      scheduledDate: "2026-01-03",
      scheduledTime: "10:00",
      type: "subsequent",
      status: "scheduled",
      scheduledBy: "Dr. Sarah Chen",
      notes: "Weight gain assessment",
      parentNotified: false,
      doctorScheduled: true,
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    // Baby 3: Sophia Martinez - Jan 4 (rescheduled after missed)
    {
      id: "fu3b",
      newbornId: "nb3",
      newbornName: "Sophia Martinez",
      scheduledDate: "2026-01-04",
      scheduledTime: "09:00",
      type: "subsequent",
      status: "rescheduled",
      scheduledBy: "Dr. Michael Okonkwo",
      notes: "Rescheduled - jaundice monitoring",
      parentNotified: false,
      rescheduleReason: "Previous appointment missed - parent called to reschedule",
      doctorScheduled: true,
      assignedDoctorId: "doc2",
      assignedDoctorName: "Dr. Michael Okonkwo",
    },
    // Baby 4: Noah Williams - TODAY (Jan 2)
    {
      id: "fu4b",
      newbornId: "nb4",
      newbornName: "Noah Williams",
      scheduledDate: "2026-01-02",
      scheduledTime: "11:30",
      type: "subsequent",
      status: "scheduled",
      scheduledBy: "Dr. Sarah Chen",
      notes: "Post-vaccination check",
      parentNotified: false,
      doctorScheduled: true,
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
    // Baby 7: Ava Garcia - TOMORROW (Jan 3)
    {
      id: "fu7b",
      newbornId: "nb7",
      newbornName: "Ava Garcia",
      scheduledDate: "2026-01-03",
      scheduledTime: "08:30",
      type: "subsequent",
      status: "scheduled",
      scheduledBy: "Dr. Michael Okonkwo",
      notes: "High-risk monitoring - breathing assessment",
      parentNotified: false,
      doctorScheduled: true,
      assignedDoctorId: "doc2",
      assignedDoctorName: "Dr. Michael Okonkwo",
    },
    // Baby 1: Emma Johnson - Jan 4
    {
      id: "fu1b",
      newbornId: "nb1",
      newbornName: "Emma Johnson",
      scheduledDate: "2026-01-04",
      scheduledTime: "15:00",
      type: "subsequent",
      status: "scheduled",
      scheduledBy: "Dr. Sarah Chen",
      notes: "Final recovery assessment",
      parentNotified: false,
      doctorScheduled: true,
      assignedDoctorId: "doc1",
      assignedDoctorName: "Dr. Sarah Chen",
    },
  ]);
  const [clinicalVisits, setClinicalVisits] = useState<
    ClinicalVisit[]
  >([
    // Completed visit for Emma Johnson
    {
      id: "cv1",
      followUpId: "fu1",
      newbornId: "nb1",
      visitDate: "2025-12-22",
      doctorId: "doc1",
      doctorName: "Dr. Sarah Chen",
      currentWeight: "3200",
      currentStatus: "Healthy",
      observations:
        "Baby is thriving, good weight gain, no concerns",
      diagnosis: "Recovered from initial complications",
      vaccinationStatus: "Up to date",
      advice: "Continue current feeding schedule",
      completedAt: "2025-12-22",
    },
    // Completed visit for Olivia Brown (underweight baby)
    {
      id: "cv2",
      followUpId: "fu5a",
      newbornId: "nb5",
      visitDate: "2025-12-20",
      doctorId: "doc1",
      doctorName: "Dr. Sarah Chen",
      currentWeight: "2400",
      currentStatus: "Underweight - monitoring",
      observations:
        "Slow weight gain, requires close monitoring",
      diagnosis: "Growth monitoring needed",
      riskIndicators: "Low birth weight, slow weight gain",
      vaccinationStatus: "Up to date",
      advice:
        "Increase feeding frequency, follow-up in 2 weeks",
      nextVisitDate: "2025-01-03",
      completedAt: "2025-12-20",
    },
    // Completed visit for Ethan Davis (first visit)
    {
      id: "cv3",
      followUpId: "fu6a",
      newbornId: "nb6",
      visitDate: "2025-12-15",
      doctorId: "doc2",
      doctorName: "Dr. Michael Okonkwo",
      currentWeight: "2700",
      currentStatus: "Improving",
      observations: "Good recovery progress, vitals stable",
      diagnosis: "Recovering well from initial complications",
      vaccinationStatus: "Scheduled",
      advice: "Continue monitoring, next visit in 1 week",
      nextVisitDate: "2025-12-23",
      completedAt: "2025-12-15",
    },
    // Completed visit for Ethan Davis (recovery assessment)
    {
      id: "cv4",
      followUpId: "fu6b",
      newbornId: "nb6",
      visitDate: "2025-12-23",
      doctorId: "doc2",
      doctorName: "Dr. Michael Okonkwo",
      currentWeight: "2900",
      currentStatus: "Recovered",
      observations:
        "Excellent recovery, all vital signs normal",
      diagnosis: "No longer high-risk, stable condition",
      vaccinationStatus: "Completed",
      advice: "Standard follow-up schedule",
      nextVisitDate: "2025-01-06",
      completedAt: "2025-12-23",
    },
    // Completed visit for Lucas Wilson (first visit)
    {
      id: "cv5",
      followUpId: "fu10a",
      newbornId: "nb10",
      visitDate: "2025-12-10",
      doctorId: "doc1",
      doctorName: "Dr. Sarah Chen",
      currentWeight: "3100",
      currentStatus: "Stable",
      observations:
        "Heart murmur detected, requires monitoring",
      diagnosis: "Benign heart murmur suspected",
      riskIndicators: "Heart murmur",
      vaccinationStatus: "Up to date",
      advice: "Continue monitoring, follow-up in 2 weeks",
      nextVisitDate: "2025-12-22",
      completedAt: "2025-12-10",
    },
    // Completed visit for Lucas Wilson (heart assessment)
    {
      id: "cv6",
      followUpId: "fu10b",
      newbornId: "nb10",
      visitDate: "2025-12-22",
      doctorId: "doc1",
      doctorName: "Dr. Sarah Chen",
      currentWeight: "3400",
      currentStatus: "Stable",
      observations:
        "Heart murmur still present but stable, no changes",
      diagnosis: "Benign heart murmur - continue monitoring",
      riskIndicators: "Heart murmur",
      vaccinationStatus: "Up to date",
      advice: "Follow-up in 1 week for continued assessment",
      nextVisitDate: "2025-12-31",
      completedAt: "2025-12-22",
    },
  ]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [notifications, setNotifications] = useState<
    Notification[]
  >([
    // Notification for Emma Johnson (sent)
    {
      id: "notif1",
      followUpId: "fu1",
      newbornName: "Emma Johnson",
      parentContact: "+1555001001",
      scheduledDate: "2025-12-22",
      notificationMethod: "both",
      status: "sent",
      triggerDate: "2025-12-20",
      sentAt: "2025-12-20",
    },
    // Notification for Liam Chen - TODAY
    {
      id: "notif2",
      followUpId: "fu2",
      newbornName: "Liam Chen",
      parentContact: "+1555001002",
      scheduledDate: "2025-12-29",
      notificationMethod: "message",
      status: "sent",
      triggerDate: "2025-12-27",
      sentAt: "2025-12-27",
    },
    // Notification for Sophia Martinez (missed appointment)
    {
      id: "notif3",
      followUpId: "fu3",
      newbornName: "Sophia Martinez",
      parentContact: "+1555001003",
      scheduledDate: "2025-12-27",
      notificationMethod: "phone",
      status: "sent",
      triggerDate: "2025-12-25",
      sentAt: "2025-12-25",
    },
    // Notification for Noah Williams - TODAY (Vaccination)
    {
      id: "notif4",
      followUpId: "fu4",
      newbornName: "Noah Williams",
      parentContact: "+1555001004",
      scheduledDate: "2025-12-29",
      notificationMethod: "both",
      status: "sent",
      triggerDate: "2025-12-27",
      sentAt: "2025-12-27",
    },
    // Notification for Olivia Brown (next week - pending)
    {
      id: "notif5",
      followUpId: "fu5b",
      newbornName: "Olivia Brown",
      parentContact: "+1555001005",
      scheduledDate: "2025-01-03",
      notificationMethod: "both",
      status: "sent",
      triggerDate: "2025-01-01",
      sentAt: "2025-01-01",
    },
    // Notification for Ava Garcia (tomorrow)
    {
      id: "notif6",
      followUpId: "fu7",
      newbornName: "Ava Garcia",
      parentContact: "+1555001007",
      scheduledDate: "2025-12-30",
      notificationMethod: "both",
      status: "sent",
      triggerDate: "2025-12-28",
      sentAt: "2025-12-28",
    },
    // Notification for Isabella Ahmed (original missed)
    {
      id: "notif7",
      followUpId: "fu9a",
      newbornName: "Isabella Ahmed",
      parentContact: "+1555001009",
      scheduledDate: "2025-12-28",
      notificationMethod: "both",
      status: "sent",
      triggerDate: "2025-12-26",
      sentAt: "2025-12-26",
    },
    // Notification for Isabella Ahmed (rescheduled)
    {
      id: "notif8",
      followUpId: "fu9b",
      newbornName: "Isabella Ahmed",
      parentContact: "+1555001009",
      scheduledDate: "2025-01-02",
      notificationMethod: "both",
      status: "sent",
      triggerDate: "2025-12-29",
      sentAt: "2025-12-29",
    },
    // Notification for Lucas Wilson (Dec 31)
    {
      id: "notif9",
      followUpId: "fu10c",
      newbornName: "Lucas Wilson",
      parentContact: "+1555001010",
      scheduledDate: "2025-12-31",
      notificationMethod: "message",
      status: "sent",
      triggerDate: "2025-12-29",
      sentAt: "2025-12-29",
    },
    // Notification for Ethan Davis (next week - not yet sent)
    {
      id: "notif10",
      followUpId: "fu6c",
      newbornName: "Ethan Davis",
      parentContact: "+1555001006",
      scheduledDate: "2025-01-06",
      notificationMethod: "both",
      status: "pending",
      triggerDate: "2025-01-04",
    },
  ]);
  const [
    anthropometryMeasurements,
    setAnthropometryMeasurements,
  ] = useState<AnthropometryMeasurement[]>([
    // Emma Johnson (nb1) - measurements from birth to 6 months
    {
      id: "anth1",
      newbornId: "nb1",
      dateOfVisit: "2025-11-29",
      age: "0 days",
      weight: "2.8",
      length: "47.5",
      ofc: "33.2",
      mac: "9.5",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2025-11-29T10:00:00Z",
    },
    {
      id: "anth2",
      newbornId: "nb1",
      dateOfVisit: "2025-12-13",
      age: "2 weeks",
      weight: "3.1",
      length: "49.0",
      ofc: "34.0",
      mac: "10.0",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2025-12-13T10:00:00Z",
    },
    {
      id: "anth3",
      newbornId: "nb1",
      dateOfVisit: "2025-12-29",
      age: "1 month",
      weight: "3.8",
      length: "52.0",
      ofc: "35.5",
      mac: "10.8",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2025-12-29T10:00:00Z",
    },
    {
      id: "anth4",
      newbornId: "nb1",
      dateOfVisit: "2026-01-29",
      age: "2 months",
      weight: "4.9",
      length: "55.5",
      ofc: "37.2",
      mac: "11.5",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2026-01-29T10:00:00Z",
    },
    {
      id: "anth5",
      newbornId: "nb1",
      dateOfVisit: "2026-02-28",
      age: "3 months",
      weight: "5.7",
      length: "58.8",
      ofc: "38.8",
      mac: "12.2",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2026-02-28T10:00:00Z",
    },
    {
      id: "anth6",
      newbornId: "nb1",
      dateOfVisit: "2026-05-29",
      age: "6 months",
      weight: "7.2",
      length: "64.5",
      ofc: "41.5",
      mac: "13.8",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2026-05-29T10:00:00Z",
    },
    // Liam Chen (nb2) - measurements from birth to 9 months
    {
      id: "anth7",
      newbornId: "nb2",
      dateOfVisit: "2025-10-15",
      age: "0 days",
      weight: "3.2",
      length: "49.0",
      ofc: "34.0",
      mac: "10.2",
      recordedBy: "Dr. Michael Brown",
      recordedAt: "2025-10-15T10:00:00Z",
    },
    {
      id: "anth8",
      newbornId: "nb2",
      dateOfVisit: "2025-10-29",
      age: "2 weeks",
      weight: "3.5",
      length: "50.5",
      ofc: "34.8",
      mac: "10.5",
      recordedBy: "Dr. Michael Brown",
      recordedAt: "2025-10-29T10:00:00Z",
    },
    {
      id: "anth9",
      newbornId: "nb2",
      dateOfVisit: "2025-11-15",
      age: "1 month",
      weight: "4.2",
      length: "53.2",
      ofc: "36.0",
      mac: "11.0",
      recordedBy: "Dr. Michael Brown",
      recordedAt: "2025-11-15T10:00:00Z",
    },
    {
      id: "anth10",
      newbornId: "nb2",
      dateOfVisit: "2025-12-15",
      age: "2 months",
      weight: "5.3",
      length: "56.8",
      ofc: "37.8",
      mac: "11.8",
      recordedBy: "Dr. Michael Brown",
      recordedAt: "2025-12-15T10:00:00Z",
    },
    {
      id: "anth11",
      newbornId: "nb2",
      dateOfVisit: "2026-01-15",
      age: "3 months",
      weight: "6.1",
      length: "60.0",
      ofc: "39.5",
      mac: "12.5",
      recordedBy: "Dr. Michael Brown",
      recordedAt: "2026-01-15T10:00:00Z",
    },
    {
      id: "anth12",
      newbornId: "nb2",
      dateOfVisit: "2026-04-15",
      age: "6 months",
      weight: "7.6",
      length: "66.2",
      ofc: "42.0",
      mac: "14.0",
      recordedBy: "Dr. Michael Brown",
      recordedAt: "2026-04-15T10:00:00Z",
    },
    {
      id: "anth13",
      newbornId: "nb2",
      dateOfVisit: "2026-07-15",
      age: "9 months",
      weight: "8.5",
      length: "70.5",
      ofc: "43.8",
      mac: "14.8",
      recordedBy: "Dr. Michael Brown",
      recordedAt: "2026-07-15T10:00:00Z",
    },
    // Sophia Martinez (nb3) - measurements from birth to 12 months
    {
      id: "anth14",
      newbornId: "nb3",
      dateOfVisit: "2025-09-10",
      age: "0 days",
      weight: "3.0",
      length: "48.5",
      ofc: "33.8",
      mac: "9.8",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2025-09-10T10:00:00Z",
    },
    {
      id: "anth15",
      newbornId: "nb3",
      dateOfVisit: "2025-09-24",
      age: "2 weeks",
      weight: "3.3",
      length: "50.0",
      ofc: "34.5",
      mac: "10.3",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2025-09-24T10:00:00Z",
    },
    {
      id: "anth16",
      newbornId: "nb3",
      dateOfVisit: "2025-10-10",
      age: "1 month",
      weight: "4.0",
      length: "52.8",
      ofc: "36.2",
      mac: "11.0",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2025-10-10T10:00:00Z",
    },
    {
      id: "anth17",
      newbornId: "nb3",
      dateOfVisit: "2025-11-10",
      age: "2 months",
      weight: "5.1",
      length: "56.2",
      ofc: "38.0",
      mac: "11.7",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2025-11-10T10:00:00Z",
    },
    {
      id: "anth18",
      newbornId: "nb3",
      dateOfVisit: "2025-12-10",
      age: "3 months",
      weight: "5.9",
      length: "59.5",
      ofc: "39.8",
      mac: "12.4",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2025-12-10T10:00:00Z",
    },
    {
      id: "anth19",
      newbornId: "nb3",
      dateOfVisit: "2026-03-10",
      age: "6 months",
      weight: "7.4",
      length: "65.8",
      ofc: "42.2",
      mac: "13.9",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2026-03-10T10:00:00Z",
    },
    {
      id: "anth20",
      newbornId: "nb3",
      dateOfVisit: "2026-06-10",
      age: "9 months",
      weight: "8.7",
      length: "71.2",
      ofc: "44.0",
      mac: "14.9",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2026-06-10T10:00:00Z",
    },
    {
      id: "anth21",
      newbornId: "nb3",
      dateOfVisit: "2026-09-10",
      age: "12 months",
      weight: "9.5",
      length: "74.8",
      ofc: "45.2",
      mac: "15.5",
      recordedBy: "Dr. Sarah Ahmed",
      recordedAt: "2026-09-10T10:00:00Z",
    },
  ]);
  const [medicalExaminations, setMedicalExaminations] =
    useState<MedicalExamination[]>([]);
  const [nutritionRecords, setNutritionRecords] = useState<
    NutritionRecord[]
  >([]);
  const [labsImagingRecords, setLabsImagingRecords] = useState<
    LabsImagingRecord[]
  >([]);
  const [generalMovementRecords, setGeneralMovementRecords] =
    useState<GeneralMovementRecord[]>([]);
  const [
    neurodevelopmentalRecords,
    setNeurodevelopmentalRecords,
  ] = useState<NeurodevelopmentalRecord[]>([]);
  const [amielTisonRecords, setAmielTisonRecords] = useState<
    AmielTisonRecord[]
  >([]);
  const [bsisScreenerRecords, setBSIDScreenerRecords] =
    useState<BSIDScreenerRecord[]>([]);
  const [visionRecords, setVisionRecords] = useState<
    VisionRecord[]
  >([]);
  const [hearingRecords, setHearingRecords] = useState<
    HearingRecord[]
  >([]);
  const [
    neurodevelopmentalTherapyRecords,
    setNeurodevelopmentalTherapyRecords,
  ] = useState<NeurodevelopmentalTherapyRecord[]>([]);
  const [bsis3Records, setBSID3Records] = useState<
    BSID3Record[]
  >([]);
  const [childPsychologyRecords, setChildPsychologyRecords] =
    useState<ChildPsychologyRecord[]>([]);
  const [mchatrRecords, setMCHATRRecords] = useState<
    MCHATRRecord[]
  >([]);
  const [consultsRecords, setConsultsRecords] = useState<
    ConsultsRecord[]
  >([]);
  const [summaryRecords, setSummaryRecords] = useState<
    SummaryRecord[]
  >([]);
  const [specialEducationRecords, setSpecialEducationRecords] =
    useState<SpecialEducationRecord[]>([]);
  const [labsScanRecords, setLabsScanRecords] = useState<LabsScanRecord[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(
    null,
  );

  const addUser = (user: User) => {
    setUsers([...users, user]);
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, ...updates } : u,
      ),
    );
  };

  const addNewborn = (newborn: Newborn) => {
    setNewborns([...newborns, newborn]);
  };

  const updateNewborn = (id: string, updates: Partial<Newborn>) => {
    setNewborns(
      newborns.map((n) =>
        n.id === id ? { ...n, ...updates } : n,
      ),
    );
  };

  const addFollowUp = (followUp: FollowUp) => {
    setFollowUps([...followUps, followUp]);
  };

  const updateFollowUp = (
    id: string,
    updates: Partial<FollowUp>,
  ) => {
    setFollowUps(
      followUps.map((fu) =>
        fu.id === id ? { ...fu, ...updates } : fu,
      ),
    );
  };

  const addClinicalVisit = (visit: ClinicalVisit) => {
    setClinicalVisits([...clinicalVisits, visit]);
  };

  const addAuditLog = (log: AuditLog) => {
    setAuditLogs([...auditLogs, log]);
  };

  const addNotification = (notification: Notification) => {
    setNotifications([...notifications, notification]);
  };

  const updateNotification = (
    id: string,
    updates: Partial<Notification>,
  ) => {
    setNotifications(
      notifications.map((n) =>
        n.id === id ? { ...n, ...updates } : n,
      ),
    );
  };

  const addAnthropometryMeasurement = (
    measurement: AnthropometryMeasurement,
  ) => {
    setAnthropometryMeasurements([
      ...anthropometryMeasurements,
      measurement,
    ]);
  };

  const addMedicalExamination = (
    examination: MedicalExamination,
  ) => {
    setMedicalExaminations([
      ...medicalExaminations,
      examination,
    ]);
  };

  const addNutritionRecord = (record: NutritionRecord) => {
    setNutritionRecords([...nutritionRecords, record]);
  };

  const addLabsImagingRecord = (record: LabsImagingRecord) => {
    setLabsImagingRecords([...labsImagingRecords, record]);
  };

  const addGeneralMovementRecord = (
    record: GeneralMovementRecord,
  ) => {
    setGeneralMovementRecords([
      ...generalMovementRecords,
      record,
    ]);
  };

  const addNeurodevelopmentalRecord = (
    record: NeurodevelopmentalRecord,
  ) => {
    setNeurodevelopmentalRecords([
      ...neurodevelopmentalRecords,
      record,
    ]);
  };

  const addAmielTisonRecord = (record: AmielTisonRecord) => {
    setAmielTisonRecords([...amielTisonRecords, record]);
  };

  const addBSIDScreenerRecord = (
    record: BSIDScreenerRecord,
  ) => {
    setBSIDScreenerRecords([...bsisScreenerRecords, record]);
  };

  const addVisionRecord = (record: VisionRecord) => {
    setVisionRecords([...visionRecords, record]);
  };

  const addHearingRecord = (record: HearingRecord) => {
    setHearingRecords([...hearingRecords, record]);
  };

  const addNeurodevelopmentalTherapyRecord = (
    record: NeurodevelopmentalTherapyRecord,
  ) => {
    setNeurodevelopmentalTherapyRecords([
      ...neurodevelopmentalTherapyRecords,
      record,
    ]);
  };

  const addBSID3Record = (record: BSID3Record) => {
    setBSID3Records([...bsis3Records, record]);
  };

  const addChildPsychologyRecord = (
    record: ChildPsychologyRecord,
  ) => {
    setChildPsychologyRecords([
      ...childPsychologyRecords,
      record,
    ]);
  };

  const addMCHATRRecord = (record: MCHATRRecord) => {
    setMCHATRRecords([...mchatrRecords, record]);
  };

  const addConsultsRecord = (record: ConsultsRecord) => {
    setConsultsRecords([...consultsRecords, record]);
  };

  const addSummaryRecord = (record: SummaryRecord) => {
    setSummaryRecords([...summaryRecords, record]);
  };

  const addSpecialEducationRecord = (
    record: SpecialEducationRecord,
  ) => {
    setSpecialEducationRecords([
      ...specialEducationRecords,
      record,
    ]);
  };

  const context: AppContextType = {
    users,
    newborns,
    followUps,
    clinicalVisits,
    auditLogs,
    notifications,
    anthropometryMeasurements,
    medicalExaminations,
    nutritionRecords,
    labsImagingRecords,
    generalMovementRecords,
    neurodevelopmentalRecords,
    amielTisonRecords,
    bsisScreenerRecords,
    visionRecords,
    hearingRecords,
    neurodevelopmentalTherapyRecords,
    bsis3Records,
    childPsychologyRecords,
    mchatrRecords,
    consultsRecords,
    summaryRecords,
    specialEducationRecords,
    labsScanRecords,
    addUser,
    updateUser,
    addNewborn,
    updateNewborn,
    addFollowUp,
    updateFollowUp,
    addClinicalVisit,
    addAuditLog,
    addNotification,
    updateNotification,
    addAnthropometryMeasurement,
    addMedicalExamination,
    addNutritionRecord,
    addLabsImagingRecord,
    addGeneralMovementRecord,
    addNeurodevelopmentalRecord,
    addAmielTisonRecord,
    addBSIDScreenerRecord,
    addVisionRecord,
    addHearingRecord,
    addNeurodevelopmentalTherapyRecord,
    addBSID3Record,
    addChildPsychologyRecord,
    addMCHATRRecord,
    addConsultsRecord,
    addSummaryRecord,
    addSpecialEducationRecord,
    currentUser,
    setCurrentUser,
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Toaster />

      {currentView === "admin" && (
        <AdminPanel
          context={context}
          onNavigate={(view) => setCurrentView(view)}
        />
      )}

      {currentView === "staff-login" && (
        <StaffLogin
          context={context}
          onNavigate={(view) => setCurrentView(view)}
        />
      )}

      {currentView === "staff-dashboard" &&
        currentUser &&
        currentUser.role === "staff" && (
          <StaffDashboard
            context={context}
            onNavigate={(view) => setCurrentView(view)}
          />
        )}

      {currentView === "doctor-dashboard" &&
        currentUser &&
        currentUser.role === "doctor" && (
          <DoctorDashboard
            context={context}
            onNavigate={(view) => setCurrentView(view)}
          />
        )}
    </div>
  );
}