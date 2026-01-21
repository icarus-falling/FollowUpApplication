import { useState } from 'react';
import { Calendar } from './ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, User, Phone, MapPin, Clock } from 'lucide-react';
import { AppContextType, FollowUp, Newborn } from '../App';
import { format, isSameDay, startOfDay, endOfDay } from 'date-fns';

type CalendarViewProps = {
  context: AppContextType;
  onViewBabyProfile: (babyId: string) => void;
};

export function CalendarView({ context, onViewBabyProfile }: CalendarViewProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [viewMode, setViewMode] = useState<'upcoming' | 'past' | 'all'>('all');

  // Get all follow-ups with their associated newborn data
  const followUpsWithBabies = context.followUps.map(followUp => {
    const baby = context.newborns.find(n => n.id === followUp.newbornId);
    return { followUp, baby };
  }).filter(item => item.baby !== undefined) as Array<{ followUp: FollowUp; baby: Newborn }>;

  // Filter follow-ups by selected date
  const filteredFollowUps = selectedDate
    ? followUpsWithBabies.filter(({ followUp }) => {
        const followUpDate = new Date(followUp.scheduledDate);
        return isSameDay(followUpDate, selectedDate);
      })
    : followUpsWithBabies;

  // Further filter by view mode
  const viewFilteredFollowUps = filteredFollowUps.filter(({ followUp }) => {
    const followUpDate = new Date(followUp.scheduledDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (viewMode === 'upcoming') {
      return followUpDate >= today;
    } else if (viewMode === 'past') {
      return followUpDate < today;
    }
    return true; // 'all' mode
  });

  // Get dates that have appointments
  const datesWithAppointments = followUpsWithBabies.map(({ followUp }) => 
    startOfDay(new Date(followUp.scheduledDate))
  );

  // Count appointments per date
  const appointmentCounts = datesWithAppointments.reduce((acc, date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    acc[dateStr] = (acc[dateStr] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Custom day content to show appointment indicators
  const modifiers = {
    hasAppointment: datesWithAppointments,
  };

  const modifiersClassNames = {
    hasAppointment: 'relative after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-blue-600 after:rounded-full',
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'rescheduled':
        return 'bg-orange-100 text-orange-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'missed':
        return 'bg-red-100 text-red-800';
      case 'cancelled':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with view mode toggles */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Appointments Calendar</CardTitle>
              <CardDescription>
                View and manage all appointments by date
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'upcoming' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('upcoming')}
              >
                Upcoming
              </Button>
              <Button
                variant={viewMode === 'past' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('past')}
              >
                Past
              </Button>
              <Button
                variant={viewMode === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('all')}
              >
                All
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Section */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Select Date</CardTitle>
            <CardDescription>
              Click a date to view appointments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              modifiers={modifiers}
              modifiersClassNames={modifiersClassNames}
              className="rounded-md border"
            />
            {selectedDate && (
              <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                <div className="text-sm font-medium text-gray-700">
                  {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {viewFilteredFollowUps.length} appointment(s)
                </div>
              </div>
            )}
            <Button
              variant="outline"
              size="sm"
              className="w-full mt-4"
              onClick={() => setSelectedDate(new Date())}
            >
              <CalendarIcon className="size-4 mr-2" />
              Today
            </Button>
          </CardContent>
        </Card>

        {/* Appointments List Section */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>
              {selectedDate
                ? `Appointments for ${format(selectedDate, 'MMM d, yyyy')}`
                : 'All Appointments'}
            </CardTitle>
            <CardDescription>
              {viewFilteredFollowUps.length === 0
                ? 'No appointments found'
                : `${viewFilteredFollowUps.length} appointment(s) scheduled`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {viewFilteredFollowUps.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <CalendarIcon className="size-12 mx-auto mb-3 text-gray-300" />
                <p>No appointments {viewMode !== 'all' ? `(${viewMode})` : ''} for this date</p>
                {selectedDate && (
                  <Button
                    variant="link"
                    className="mt-2"
                    onClick={() => setSelectedDate(undefined)}
                  >
                    View all dates
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {viewFilteredFollowUps
                  .sort((a, b) => {
                    // Sort by date and time
                    const dateA = new Date(a.followUp.scheduledDate);
                    const dateB = new Date(b.followUp.scheduledDate);
                    return dateA.getTime() - dateB.getTime();
                  })
                  .map(({ followUp, baby }) => (
                    <div
                      key={followUp.id}
                      className="p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div className="flex-1 space-y-2">
                          {/* Baby Name - Clickable */}
                          <button
                            onClick={() => onViewBabyProfile(baby.id)}
                            className="text-left group"
                          >
                            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                              {baby.childName}
                            </h3>
                          </button>

                          {/* Parent Info */}
                          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <User className="size-4" />
                              <span>{baby.parentName}</span>
                            </div>
                            {baby.contactNumber && (
                              <div className="flex items-center gap-1">
                                <Phone className="size-4" />
                                <span>{baby.contactNumber}</span>
                              </div>
                            )}
                          </div>

                          {/* Follow-up Details */}
                          <div className="flex flex-wrap gap-3 text-sm">
                            <div className="flex items-center gap-1 text-gray-600">
                              <CalendarIcon className="size-4" />
                              <span>{format(new Date(followUp.scheduledDate), 'MMM d, yyyy')}</span>
                            </div>
                            {followUp.timeSlot && (
                              <div className="flex items-center gap-1 text-gray-600">
                                <Clock className="size-4" />
                                <span>{followUp.timeSlot}</span>
                              </div>
                            )}
                            {followUp.location && (
                              <div className="flex items-center gap-1 text-gray-600">
                                <MapPin className="size-4" />
                                <span>{followUp.location}</span>
                              </div>
                            )}
                          </div>

                          {/* Visit Type */}
                          {followUp.visitType && (
                            <div className="text-sm text-gray-600">
                              Visit Type: <span className="font-medium">{followUp.visitType}</span>
                            </div>
                          )}

                          {/* Notes */}
                          {followUp.notes && (
                            <div className="text-sm text-gray-600 italic">
                              "{followUp.notes}"
                            </div>
                          )}
                        </div>

                        {/* Status Badge */}
                        <div className="flex flex-col gap-2 items-start sm:items-end">
                          <Badge className={getStatusColor(followUp.status)}>
                            {followUp.status}
                          </Badge>
                          {followUp.parentNotified && (
                            <Badge variant="outline" className="text-xs">
                              Parent Notified
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
