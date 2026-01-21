import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Baby, Search, Calendar, User, Phone, MapPin, FileText, Eye, Stethoscope } from 'lucide-react';
import { AppContextType, Newborn } from '../App';
import { BabyDetails } from './BabyDetails';

type RegisteredBabiesProps = {
  context: AppContextType;
  allowReschedule?: boolean; // New optional prop
};

export function RegisteredBabies({ context, allowReschedule }: RegisteredBabiesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBabyId, setSelectedBabyId] = useState<string | null>(null);

  // Filter babies based on search (including doctor name)
  const filteredBabies = context.newborns.filter(baby => {
    const followUps = context.followUps.filter(f => f.newbornId === baby.id);
    
    // Get the most recent or upcoming follow-up to find assigned doctor
    const upcomingFollowUp = followUps
      .filter(f => f.status === 'scheduled' || f.status === 'rescheduled')
      .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())[0];
    
    const lastFollowUp = followUps
      .sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime())[0];
    
    const assignedDoctor = upcomingFollowUp?.assignedDoctorName || lastFollowUp?.assignedDoctorName || '';
    
    return baby.childName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      baby.parentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      baby.parentContact.includes(searchQuery) ||
      assignedDoctor.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Get selected baby
  const selectedBaby = selectedBabyId ? context.newborns.find(b => b.id === selectedBabyId) : null;

  if (selectedBaby) {
    return (
      <BabyDetails
        context={context}
        baby={selectedBaby}
        onBack={() => setSelectedBabyId(null)}
        allowReschedule={allowReschedule}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Baby className="size-5 text-blue-600" />
                Registered Babies
              </CardTitle>
              <CardDescription>
                {context.newborns.length} {context.newborns.length === 1 ? 'baby' : 'babies'} registered in the system
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
              <Input
                placeholder="Search by child name, parent name, contact number, or doctor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Babies List */}
          {filteredBabies.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              {searchQuery ? (
                <>
                  <Search className="size-12 mx-auto mb-3 text-gray-300" />
                  <p>No babies found matching "{searchQuery}"</p>
                  <p className="text-sm mt-2">Try a different search term</p>
                </>
              ) : (
                <>
                  <Baby className="size-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg">No babies registered yet</p>
                  <p className="text-sm mt-2">Register a newborn to get started</p>
                </>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBabies.map((baby) => {
                const followUps = context.followUps.filter(f => f.newbornId === baby.id);
                const completedFollowUps = followUps.filter(f => f.status === 'completed').length;
                const scheduledFollowUps = followUps.filter(f => f.status === 'scheduled').length;
                const ageInDays = Math.floor(
                  (new Date().getTime() - new Date(baby.dateOfBirth).getTime()) / (1000 * 60 * 60 * 24)
                );

                // Get the most recent or upcoming follow-up to find assigned doctor
                const upcomingFollowUp = followUps
                  .filter(f => f.status === 'scheduled' || f.status === 'rescheduled')
                  .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())[0];
                
                const lastFollowUp = followUps
                  .sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime())[0];
                
                const assignedDoctor = upcomingFollowUp?.assignedDoctorName || lastFollowUp?.assignedDoctorName;

                return (
                  <Card
                    key={baby.id}
                    className="border-2 hover:border-blue-400 transition-all cursor-pointer hover:shadow-lg"
                    onClick={() => setSelectedBabyId(baby.id)}
                  >
                    <CardContent className="pt-6">
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-3 bg-blue-100 rounded-full">
                              <Baby className="size-6 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-lg">{baby.childName}</h3>
                              <Badge variant="outline" className="mt-1 capitalize">
                                {baby.gender}
                              </Badge>
                            </div>
                          </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Calendar className="size-4" />
                            <span>{new Date(baby.dateOfBirth).toLocaleDateString()}</span>
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {ageInDays} days old
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-gray-600">
                            <User className="size-4" />
                            <span>{baby.parentName}</span>
                          </div>

                          <div className="flex items-center gap-2 text-gray-600">
                            <Phone className="size-4" />
                            <span>{baby.parentContact}</span>
                          </div>

                          {baby.address && (
                            <div className="flex items-start gap-2 text-gray-600">
                              <MapPin className="size-4 mt-0.5 flex-shrink-0" />
                              <span className="line-clamp-2">{baby.address}</span>
                            </div>
                          )}
                        </div>

                        {/* Assigned Doctor */}
                        {assignedDoctor ? (
                          <div className="bg-purple-50 border border-purple-200 rounded p-2.5">
                            <div className="flex items-center gap-2">
                              <Stethoscope className="size-4 text-purple-600" />
                              <div>
                                <p className="text-xs text-purple-700 font-medium">Assigned Doctor</p>
                                <p className="text-sm text-purple-900">{assignedDoctor}</p>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="bg-gray-50 border border-gray-200 rounded p-2.5">
                            <div className="flex items-center gap-2">
                              <Stethoscope className="size-4 text-gray-400" />
                              <p className="text-xs text-gray-600">No doctor assigned yet</p>
                            </div>
                          </div>
                        )}

                        {/* Follow-Up Stats */}
                        <div className="pt-3 border-t">
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="p-2 bg-green-50 rounded">
                              <p className="text-xl font-bold text-green-700">{completedFollowUps}</p>
                              <p className="text-xs text-gray-600">Completed</p>
                            </div>
                            <div className="p-2 bg-blue-50 rounded">
                              <p className="text-xl font-bold text-blue-700">{scheduledFollowUps}</p>
                              <p className="text-xs text-gray-600">Scheduled</p>
                            </div>
                            <div className="p-2 bg-gray-50 rounded">
                              <p className="text-xl font-bold text-gray-700">{followUps.length}</p>
                              <p className="text-xs text-gray-600">Total</p>
                            </div>
                          </div>
                        </div>

                        {/* Medical Notes Indicator */}
                        {baby.medicalNotes && (
                          <div className="bg-orange-50 border border-orange-200 rounded p-2 flex items-center gap-2">
                            <FileText className="size-4 text-orange-600" />
                            <span className="text-xs text-orange-800">Has medical notes</span>
                          </div>
                        )}

                        {/* View Button */}
                        <Button className="w-full" size="sm">
                          <Eye className="size-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}