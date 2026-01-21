import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Calendar, Clock, Activity, Weight, Stethoscope, TestTube,
  Scan, FileImage, Eye, Download, AlertCircle
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ClinicalVisit, AnthropometryMeasurement } from '../App';

type VisitTimelineProps = {
  visits: ClinicalVisit[];
  anthropometryMeasurements: AnthropometryMeasurement[];
};

export function VisitTimeline({ visits, anthropometryMeasurements }: VisitTimelineProps) {
  const [selectedVisitNode, setSelectedVisitNode] = useState<string | null>(null);

  // Sort visits by date (most recent first)
  const sortedVisits = [...visits].sort((a, b) =>
    new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime()
  );

  return (
    <Card className="border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <CardHeader className="border-b border-indigo-200 bg-white/50">
        <CardTitle className="flex items-center gap-2">
          <Activity className="size-5 text-indigo-600" />
          Visit Timeline
        </CardTitle>
        <CardDescription>Complete history of all clinical visits with tests and results</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        {sortedVisits.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Clock className="size-12 mx-auto mb-3 text-gray-300" />
            <p className="font-medium">No visits recorded yet</p>
            <p className="text-sm mt-2">Visit history will appear here after the first clinical examination</p>
          </div>
        ) : (
          <div className="relative">
            {/* Vertical Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-300 via-purple-300 to-pink-300"></div>
            
            {/* Timeline Nodes */}
            <div className="space-y-8">
              {sortedVisits.map((visit, index) => {
                const isSelected = selectedVisitNode === visit.id;
                const visitAnthropometry = anthropometryMeasurements.find(
                  m => m.dateOfVisit === visit.visitDate
                );
                
                return (
                  <div key={visit.id} className="relative pl-20">
                    {/* Timeline Node */}
                    <button
                      onClick={() => setSelectedVisitNode(isSelected ? null : visit.id)}
                      className={`absolute left-0 group cursor-pointer transition-all duration-300 ${
                        isSelected ? 'scale-110' : 'hover:scale-105'
                      }`}
                    >
                      <div className={`relative flex items-center justify-center w-16 h-16 rounded-full border-4 transition-all duration-300 ${
                        isSelected 
                          ? 'bg-indigo-600 border-indigo-200 shadow-lg shadow-indigo-300' 
                          : 'bg-white border-indigo-300 shadow-md group-hover:border-indigo-400 group-hover:shadow-lg'
                      }`}>
                        <Stethoscope className={`size-7 transition-colors ${
                          isSelected ? 'text-white' : 'text-indigo-600'
                        }`} />
                        {index === 0 && (
                          <div className="absolute -top-1 -right-1 bg-green-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            ✓
                          </div>
                        )}
                      </div>
                    </button>

                    {/* Visit Date Card */}
                    <div 
                      onClick={() => setSelectedVisitNode(isSelected ? null : visit.id)}
                      className={`cursor-pointer transition-all duration-300 ${
                        isSelected 
                          ? 'bg-gradient-to-r from-indigo-100 to-purple-100 border-2 border-indigo-400 shadow-lg' 
                          : 'bg-white border-2 border-indigo-200 hover:border-indigo-300 hover:shadow-md'
                      } rounded-lg p-4`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-bold text-lg text-indigo-900">
                            {new Date(visit.visitDate).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </p>
                          <p className="text-sm text-indigo-700">
                            {new Date(visit.completedAt).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                        <Badge variant="default" className="bg-green-600">
                          Completed
                        </Badge>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-indigo-800">
                        <Stethoscope className="size-4" />
                        <span className="font-medium">Dr. {visit.doctorName}</span>
                      </div>

                      {!isSelected && (
                        <p className="text-xs text-indigo-600 mt-3 flex items-center gap-1">
                          <Eye className="size-3" />
                          Click to view tests and details
                        </p>
                      )}
                    </div>

                    {/* Expanded Details */}
                    {isSelected && (
                      <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                        {/* Doctor and Visit Info */}
                        <Card className="border-indigo-300 bg-white">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <Stethoscope className="size-5 text-indigo-600" />
                              Visit Information
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <p className="text-xs font-medium text-gray-500">Examining Doctor</p>
                                <p className="text-sm font-semibold text-gray-900">Dr. {visit.doctorName}</p>
                              </div>
                              <div>
                                <p className="text-xs font-medium text-gray-500">Visit Status</p>
                                <p className="text-sm font-semibold text-gray-900">{visit.currentStatus}</p>
                              </div>
                              {visit.currentWeight && (
                                <div>
                                  <p className="text-xs font-medium text-gray-500">Weight Recorded</p>
                                  <p className="text-sm font-semibold text-gray-900">{visit.currentWeight} kg</p>
                                </div>
                              )}
                              {visit.currentLocation && (
                                <div>
                                  <p className="text-xs font-medium text-gray-500">Location</p>
                                  <p className="text-sm font-semibold text-gray-900">{visit.currentLocation}</p>
                                </div>
                              )}
                              {visit.vaccinationStatus && (
                                <div className="col-span-2">
                                  <p className="text-xs font-medium text-gray-500">Vaccination Status</p>
                                  <p className="text-sm font-semibold text-gray-900">{visit.vaccinationStatus}</p>
                                </div>
                              )}
                            </div>

                            {visit.observations && (
                              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                                <p className="text-xs font-medium text-blue-900 mb-1">Clinical Observations</p>
                                <p className="text-sm text-blue-800">{visit.observations}</p>
                              </div>
                            )}

                            {visit.diagnosis && (
                              <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                                <p className="text-xs font-medium text-purple-900 mb-1">Diagnosis</p>
                                <p className="text-sm text-purple-800">{visit.diagnosis}</p>
                              </div>
                            )}

                            {visit.advice && (
                              <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                                <p className="text-xs font-medium text-green-900 mb-1">Doctor's Advice</p>
                                <p className="text-sm text-green-800">{visit.advice}</p>
                              </div>
                            )}

                            {visit.riskIndicators && (
                              <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                                <p className="text-xs font-medium text-red-900 mb-1 flex items-center gap-1">
                                  <AlertCircle className="size-4" />
                                  Risk Indicators
                                </p>
                                <p className="text-sm text-red-800">{visit.riskIndicators}</p>
                              </div>
                            )}
                          </CardContent>
                        </Card>

                        {/* Tests Performed */}
                        <Card className="border-indigo-300 bg-white">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <TestTube className="size-5 text-purple-600" />
                              Tests & Results
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <Tabs defaultValue="anthropometry" className="w-full">
                              <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="anthropometry" className="text-xs">
                                  <Weight className="size-3 mr-1" />
                                  Growth
                                </TabsTrigger>
                                <TabsTrigger value="blood" className="text-xs">
                                  <TestTube className="size-3 mr-1" />
                                  Blood Tests
                                </TabsTrigger>
                                <TabsTrigger value="scans" className="text-xs">
                                  <Scan className="size-3 mr-1" />
                                  Scans
                                </TabsTrigger>
                              </TabsList>

                              {/* Anthropometry Tab */}
                              <TabsContent value="anthropometry" className="space-y-3 mt-4">
                                {visitAnthropometry ? (
                                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                                    <div className="grid grid-cols-2 gap-3">
                                      <div>
                                        <p className="text-xs font-medium text-gray-600">Weight</p>
                                        <p className="text-lg font-bold text-blue-900">{visitAnthropometry.weight} kg</p>
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-gray-600">Length/Height</p>
                                        <p className="text-lg font-bold text-blue-900">{visitAnthropometry.lengthHeight} cm</p>
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-gray-600">Head Circumference</p>
                                        <p className="text-lg font-bold text-blue-900">{visitAnthropometry.headCircumference} cm</p>
                                      </div>
                                      {visitAnthropometry.midArmCircumference && (
                                        <div>
                                          <p className="text-xs font-medium text-gray-600">Mid-Arm Circ.</p>
                                          <p className="text-lg font-bold text-blue-900">{visitAnthropometry.midArmCircumference} cm</p>
                                        </div>
                                      )}
                                      <div>
                                        <p className="text-xs font-medium text-gray-600">Chronological Age</p>
                                        <p className="text-sm font-semibold text-gray-800">{visitAnthropometry.chronologicalAgeWeeks} weeks</p>
                                      </div>
                                      {visitAnthropometry.correctedAgeWeeks && (
                                        <div>
                                          <p className="text-xs font-medium text-gray-600">Corrected Age</p>
                                          <p className="text-sm font-semibold text-gray-800">{visitAnthropometry.correctedAgeWeeks} weeks</p>
                                        </div>
                                      )}
                                    </div>
                                    <div className="mt-3 pt-3 border-t border-blue-300">
                                      <p className="text-xs text-gray-600">
                                        Recorded by {visitAnthropometry.recordedBy} on {new Date(visitAnthropometry.recordedAt).toLocaleString()}
                                      </p>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
                                    <Weight className="size-8 mx-auto mb-2 text-gray-300" />
                                    <p className="text-sm">No anthropometry measurements recorded for this visit</p>
                                  </div>
                                )}
                              </TabsContent>

                              {/* Blood Tests Tab */}
                              <TabsContent value="blood" className="space-y-3 mt-4">
                                <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg border border-red-200">
                                  <div className="flex items-center justify-between mb-3">
                                    <p className="text-sm font-semibold text-red-900">Blood Test Results</p>
                                    <Button size="sm" variant="outline" className="h-7 text-xs">
                                      <Eye className="size-3 mr-1" />
                                      View Report
                                    </Button>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="bg-white p-2 rounded">
                                      <p className="text-xs text-gray-600">Complete Blood Count (CBC)</p>
                                      <p className="text-xs font-medium text-gray-900 mt-1">Sample mock data - Implementation pending</p>
                                    </div>
                                    <div className="bg-white p-2 rounded">
                                      <p className="text-xs text-gray-600">Blood Glucose</p>
                                      <p className="text-xs font-medium text-gray-900 mt-1">Sample mock data - Implementation pending</p>
                                    </div>
                                    <Button size="sm" variant="ghost" className="w-full mt-2 text-xs text-blue-600">
                                      <Download className="size-3 mr-1" />
                                      Download Full Blood Test Report
                                    </Button>
                                  </div>
                                </div>
                                <p className="text-xs text-center text-gray-500 italic">
                                  Note: Blood test data integration with Labs & Imaging module coming soon
                                </p>
                              </TabsContent>

                              {/* Scans Tab */}
                              <TabsContent value="scans" className="space-y-3 mt-4">
                                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                                  <div className="flex items-center justify-between mb-3">
                                    <p className="text-sm font-semibold text-purple-900">Imaging & Scans</p>
                                    <Button size="sm" variant="outline" className="h-7 text-xs">
                                      <FileImage className="size-3 mr-1" />
                                      View Images
                                    </Button>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="bg-white p-2 rounded flex items-center justify-between">
                                      <div>
                                        <p className="text-xs font-medium text-gray-900">Cranial Ultrasound</p>
                                        <p className="text-xs text-gray-600">Sample mock data</p>
                                      </div>
                                      <Button size="sm" variant="ghost" className="h-6 px-2">
                                        <Eye className="size-3" />
                                      </Button>
                                    </div>
                                    <div className="bg-white p-2 rounded flex items-center justify-between">
                                      <div>
                                        <p className="text-xs font-medium text-gray-900">MRI Brain</p>
                                        <p className="text-xs text-gray-600">Sample mock data</p>
                                      </div>
                                      <Button size="sm" variant="ghost" className="h-6 px-2">
                                        <Eye className="size-3" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                                <p className="text-xs text-center text-gray-500 italic">
                                  Note: Scan data integration with Labs & Imaging module coming soon
                                </p>
                              </TabsContent>
                            </Tabs>
                          </CardContent>
                        </Card>

                        {/* Next Visit Info */}
                        {visit.nextVisitDate && (
                          <Card className="border-green-300 bg-gradient-to-r from-green-50 to-emerald-50">
                            <CardContent className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-100 rounded-full">
                                  <Calendar className="size-5 text-green-700" />
                                </div>
                                <div>
                                  <p className="text-xs font-medium text-green-900">Next Visit Scheduled</p>
                                  <p className="text-sm font-bold text-green-700">
                                    {new Date(visit.nextVisitDate).toLocaleDateString('en-US', {
                                      weekday: 'long',
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric'
                                    })}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
