import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, User, Phone, FileText, Filter } from 'lucide-react';
import { AppContextType, FollowUp } from '../App';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isWithinInterval, startOfWeek, endOfWeek, startOfDay, endOfDay } from 'date-fns';

type TodaysFollowUpsProps = {
  context: AppContextType;
  onSelectChild: (newbornId: string) => void;
};

type DateRange = {
  from: Date | undefined;
  to: Date | undefined;
};

export function TodaysFollowUps({ context, onSelectChild }: TodaysFollowUpsProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [dateRange, setDateRange] = useState<DateRange>({ from: undefined, to: undefined });
  const [filterMode, setFilterMode] = useState<'single' | 'range'>('single');

  // Get days in current month view (including padding days)
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  // Count follow-ups per day (only for current doctor)
  const getFollowUpsForDay = (day: Date) => {
    return context.followUps.filter(f => {
      const followUpDate = new Date(f.scheduledDate);
      // Check if this follow-up has been completed (has a clinical visit)
      const hasVisit = context.clinicalVisits.some(v => v.followUpId === f.id);
      return isSameDay(followUpDate, day) && 
             f.assignedDoctorId === context.currentUser?.id &&
             !hasVisit; // Exclude follow-ups that have been completed
    });
  };

  // Get filtered follow-ups based on selection (only for current doctor)
  const getFilteredFollowUps = (): FollowUp[] => {
    if (filterMode === 'single' && selectedDate) {
      return context.followUps.filter(f => {
        const followUpDate = new Date(f.scheduledDate);
        // Check if this follow-up has been completed (has a clinical visit)
        const hasVisit = context.clinicalVisits.some(v => v.followUpId === f.id);
        return isSameDay(followUpDate, selectedDate) && 
               f.assignedDoctorId === context.currentUser?.id &&
               !hasVisit; // Exclude follow-ups that have been completed
      });
    } else if (filterMode === 'range' && dateRange.from && dateRange.to) {
      return context.followUps.filter(f => {
        const followUpDate = new Date(f.scheduledDate);
        // Check if this follow-up has been completed (has a clinical visit)
        const hasVisit = context.clinicalVisits.some(v => v.followUpId === f.id);
        return isWithinInterval(followUpDate, {
          start: startOfDay(dateRange.from!),
          end: endOfDay(dateRange.to!)
        }) && f.assignedDoctorId === context.currentUser?.id &&
           !hasVisit; // Exclude follow-ups that have been completed
      });
    }
    return [];
  };

  const filteredFollowUps = getFilteredFollowUps();

  // Quick filter actions
  const handleQuickFilter = (type: 'today' | 'week' | 'month' | 'upcoming') => {
    const today = new Date();
    
    switch (type) {
      case 'today':
        setFilterMode('single');
        setSelectedDate(today);
        setDateRange({ from: undefined, to: undefined });
        break;
      case 'week':
        setFilterMode('range');
        setSelectedDate(undefined);
        setDateRange({
          from: startOfWeek(today, { weekStartsOn: 1 }),
          to: endOfWeek(today, { weekStartsOn: 1 })
        });
        break;
      case 'month':
        setFilterMode('range');
        setSelectedDate(undefined);
        setDateRange({
          from: startOfMonth(today),
          to: endOfMonth(today)
        });
        break;
      case 'upcoming':
        setFilterMode('range');
        setSelectedDate(undefined);
        const thirtyDaysLater = new Date(today);
        thirtyDaysLater.setDate(today.getDate() + 30);
        setDateRange({
          from: today,
          to: thirtyDaysLater
        });
        break;
    }
  };

  const handleClearFilters = () => {
    setSelectedDate(new Date());
    setDateRange({ from: undefined, to: undefined });
    setFilterMode('single');
  };

  const handleDayClick = (day: Date) => {
    setFilterMode('single');
    setSelectedDate(day);
    setDateRange({ from: undefined, to: undefined });
  };

  const previousMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(currentMonth.getMonth() - 1);
    setCurrentMonth(newDate);
  };

  const nextMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(currentMonth.getMonth() + 1);
    setCurrentMonth(newDate);
  };

  const isDateInRange = (day: Date): boolean => {
    if (filterMode === 'single' && selectedDate) {
      return isSameDay(day, selectedDate);
    }
    if (filterMode === 'range' && dateRange.from && dateRange.to) {
      return isWithinInterval(day, {
        start: startOfDay(dateRange.from),
        end: endOfDay(dateRange.to)
      });
    }
    return false;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'scheduled':
      case 'rescheduled':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'missed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="size-5 text-green-600" />
            My Appointments
          </CardTitle>
          <CardDescription>
            View and manage your assigned follow-up appointments
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Date Selection Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {/* Filter Type Selector */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Filter className="size-4 text-gray-500" />
                <span className="text-sm font-medium">Filter by:</span>
              </div>
              
              {/* Single Date Picker */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={filterMode === 'single' ? 'default' : 'outline'}
                    size="sm"
                    className="gap-2"
                  >
                    <CalendarIcon className="size-4" />
                    {selectedDate ? format(selectedDate, 'PP') : 'Select date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => {
                      if (date) {
                        setFilterMode('single');
                        setSelectedDate(date);
                        setDateRange({ from: undefined, to: undefined });
                      }
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              {/* Date Range Picker */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={filterMode === 'range' ? 'default' : 'outline'}
                    size="sm"
                    className="gap-2"
                  >
                    <CalendarIcon className="size-4" />
                    {dateRange.from && dateRange.to
                      ? `${format(dateRange.from, 'PP')} - ${format(dateRange.to, 'PP')}`
                      : 'Select time interval'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={{ from: dateRange.from, to: dateRange.to }}
                    onSelect={(range) => {
                      if (range?.from) {
                        setFilterMode('range');
                        setSelectedDate(undefined);
                        setDateRange({ from: range.from, to: range.to });
                      }
                    }}
                    numberOfMonths={2}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              {/* Clear Filters */}
              {(selectedDate && !isSameDay(selectedDate, new Date())) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearFilters}
                >
                  Reset to Today
                </Button>
              )}
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-500 mr-2">Quick filters:</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickFilter('today')}
                className="h-8"
              >
                Today
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickFilter('week')}
                className="h-8"
              >
                This week
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickFilter('month')}
                className="h-8"
              >
                This month
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickFilter('upcoming')}
                className="h-8"
              >
                Upcoming
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content - Calendar + Details Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Calendar View - Left Side */}
        <div className="lg:col-span-5">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  {format(currentMonth, 'MMMM yyyy')}
                </CardTitle>
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={previousMonth}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentMonth(new Date())}
                    className="h-8 px-2 text-xs"
                  >
                    Today
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={nextMonth}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="space-y-1">
                {/* Weekday headers */}
                <div className="grid grid-cols-7 gap-1">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
                    <div
                      key={idx}
                      className="text-center text-xs font-medium text-gray-500 py-1"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((day, idx) => {
                    const followUps = getFollowUpsForDay(day);
                    const isCurrentMonth = day.getMonth() === currentMonth.getMonth();
                    const isToday = isSameDay(day, new Date());
                    const isSelected = isDateInRange(day);
                    const upcomingCount = followUps.filter(f => 
                      f.status === 'scheduled' || f.status === 'rescheduled'
                    ).length;
                    const completedCount = followUps.filter(f => 
                      f.status === 'completed'
                    ).length;

                    return (
                      <button
                        key={idx}
                        onClick={() => handleDayClick(day)}
                        className={`
                          min-h-[50px] p-1 rounded border transition-all text-xs
                          ${!isCurrentMonth ? 'bg-gray-50 text-gray-400' : 'bg-white'}
                          ${isToday ? 'border-blue-500 border-2' : 'border-gray-200'}
                          ${isSelected ? 'bg-blue-50 border-blue-400' : ''}
                          hover:border-blue-300 hover:shadow-sm
                        `}
                      >
                        <div className="flex flex-col h-full">
                          <span className={`${isToday ? 'font-bold' : ''}`}>
                            {format(day, 'd')}
                          </span>
                          
                          {followUps.length > 0 && (
                            <div className="mt-auto space-y-0.5">
                              {upcomingCount > 0 && (
                                <div className="flex items-center justify-center">
                                  <span className="inline-flex items-center justify-center size-4 rounded-full bg-blue-500 text-white text-[10px] font-medium">
                                    {upcomingCount}
                                  </span>
                                </div>
                              )}
                              {completedCount > 0 && (
                                <div className="flex items-center justify-center">
                                  <span className="inline-flex items-center justify-center size-4 rounded-full bg-green-500 text-white text-[10px] font-medium">
                                    {completedCount}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="flex flex-wrap items-center gap-3 pt-3 border-t text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="size-3 rounded-full bg-blue-500" />
                    <span className="text-gray-600">Upcoming</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="size-3 rounded-full bg-green-500" />
                    <span className="text-gray-600">Completed</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="size-3 rounded border-2 border-blue-500" />
                    <span className="text-gray-600">Today</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Appointments List Panel - Right Side */}
        <div className="lg:col-span-7">
          {filteredFollowUps.length > 0 ? (
            <Card className="h-full">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      Appointment Details
                    </CardTitle>
                    <CardDescription>
                      {filterMode === 'single' && selectedDate && (
                        `${format(selectedDate, 'EEEE, MMMM do, yyyy')}`
                      )}
                      {filterMode === 'range' && dateRange.from && dateRange.to && (
                        `${format(dateRange.from, 'PP')} to ${format(dateRange.to, 'PP')}`
                      )}
                    </CardDescription>
                  </div>
                  <Badge variant="default" className="text-lg px-4 py-2">
                    {filteredFollowUps.length} {filteredFollowUps.length === 1 ? 'Visit' : 'Visits'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 max-h-[600px] overflow-y-auto">
                {filteredFollowUps
                  .sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime))
                  .map((followUp) => {
                    const baby = context.newborns.find(n => n.id === followUp.newbornId);
                    if (!baby) return null;

                    return (
                      <Card
                        key={followUp.id}
                        className="border-2 hover:border-green-300 transition-colors"
                      >
                        <CardContent className="p-6">
                          <div className="space-y-3">
                            {/* Header */}
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-semibold text-lg">{baby.childName}</h3>
                                <Badge variant={followUp.type === 'first' ? 'default' : 'secondary'} className="mt-1">
                                  {followUp.type === 'first' ? 'Follow-Up Visit' : 'Follow-Up Visit'}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2 text-green-600">
                                <Clock className="size-4" />
                                <span className="font-semibold">{followUp.scheduledTime}</span>
                              </div>
                            </div>

                            {/* Child Info */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <CalendarIcon className="size-4" />
                                <span>DOB: {new Date(baby.dateOfBirth).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <span className="capitalize">Gender: {baby.gender}</span>
                              </div>
                            </div>

                            {/* Parent Info */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t">
                              <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                                <User className="size-4" />
                                <span>Parent: {baby.parentName}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                                <Phone className="size-4" />
                                <span>{baby.parentContact}</span>
                              </div>
                            </div>

                            {/* Notes */}
                            {followUp.notes && (
                              <div className="bg-gray-50 p-3 rounded-lg mt-2">
                                <p className="text-sm text-gray-600">
                                  <span className="font-medium">Notes:</span> {followUp.notes}
                                </p>
                              </div>
                            )}

                            {baby.medicalNotes && (
                              <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                                <p className="text-sm text-orange-800">
                                  <span className="font-medium">Medical Notes:</span> {baby.medicalNotes}
                                </p>
                              </div>
                            )}

                            {/* Action Button */}
                            <div className="pt-2">
                              <Button
                                className="w-full"
                                onClick={() => onSelectChild(baby.id)}
                              >
                                <FileText className="size-4 mr-2" />
                                View Profile
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
              </CardContent>
            </Card>
          ) : (
            <Card className="h-full">
              <CardContent className="py-12 flex items-center justify-center">
                <div className="text-center">
                  <CalendarIcon className="size-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg text-gray-500 mb-2">
                    {(selectedDate || dateRange.from) 
                      ? 'No appointments found for the selected date(s)' 
                      : 'Select a date to view appointments'}
                  </p>
                  <p className="text-sm text-gray-400">
                    {isSameDay(selectedDate || new Date(), new Date()) && "You're all caught up for today!"}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}