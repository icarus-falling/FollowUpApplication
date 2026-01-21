import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, User, Filter, Stethoscope, Bell, CalendarClock, Check, RefreshCw } from 'lucide-react';
import { AppContextType, FollowUp } from '../App';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isWithinInterval, startOfWeek, endOfWeek, startOfDay, endOfDay } from 'date-fns';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';

type FollowUpCalendarProps = {
  context: AppContextType;
  onViewBabyProfile?: (babyId: string) => void;
  initialFilter?: 'all' | 'scheduled' | 'upcoming' | 'pending-notifications';
  onClearFilter?: () => void;
};

type DateRange = {
  from: Date | undefined;
  to: Date | undefined;
};

export function FollowUpCalendar({ context, onViewBabyProfile, initialFilter = 'all', onClearFilter }: FollowUpCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [dateRange, setDateRange] = useState<DateRange>({ from: undefined, to: undefined });
  const [filterMode, setFilterMode] = useState<'single' | 'range'>('single');
  const [refreshKey, setRefreshKey] = useState(0);
  
  // Alert and Reschedule dialogs
  const [alertDialogOpen, setAlertDialogOpen] = useState(false);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [rescheduleDialogOpen, setRescheduleDialogOpen] = useState(false);
  const [selectedFollowUp, setSelectedFollowUp] = useState<FollowUp | null>(null);
  
  // Reschedule form state
  const [rescheduleDate, setRescheduleDate] = useState<Date | undefined>();
  const [rescheduleTime, setRescheduleTime] = useState('');
  const [rescheduleReason, setRescheduleReason] = useState('');

  // Apply initial filter when it changes
  useEffect(() => {
    if (initialFilter === 'upcoming') {
      const today = new Date();
      const twoDaysFromNow = new Date();
      twoDaysFromNow.setDate(today.getDate() + 2);
      setFilterMode('range');
      setSelectedDate(undefined);
      setDateRange({ from: today, to: twoDaysFromNow });
    } else if (initialFilter === 'scheduled' || initialFilter === 'pending-notifications') {
      // Show all scheduled follow-ups for the month
      const today = new Date();
      setFilterMode('range');
      setSelectedDate(undefined);
      const thirtyDaysLater = new Date(today);
      thirtyDaysLater.setDate(today.getDate() + 30);
      setDateRange({ from: today, to: thirtyDaysLater });
    }
  }, [initialFilter]);

  // Get days in current month view (including padding days)
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  // Count follow-ups per day
  const getFollowUpsForDay = (day: Date) => {
    return context.followUps.filter(f => {
      const followUpDate = new Date(f.scheduledDate);
      return isSameDay(followUpDate, day);
    });
  };

  // Get filtered follow-ups based on selection
  const getFilteredFollowUps = (): FollowUp[] => {
    let followUps: FollowUp[] = [];
    
    if (filterMode === 'single' && selectedDate) {
      followUps = context.followUps.filter(f => {
        const followUpDate = new Date(f.scheduledDate);
        return isSameDay(followUpDate, selectedDate);
      });
    } else if (filterMode === 'range' && dateRange.from && dateRange.to) {
      followUps = context.followUps.filter(f => {
        const followUpDate = new Date(f.scheduledDate);
        return isWithinInterval(followUpDate, {
          start: startOfDay(dateRange.from!),
          end: endOfDay(dateRange.to!)
        });
      });
    }
    
    // Apply additional filter based on initialFilter
    if (initialFilter === 'pending-notifications') {
      followUps = followUps.filter(f => 
        (f.status === 'scheduled' || f.status === 'rescheduled') && !f.parentNotified
      );
    }
    
    return followUps;
  };

  const filteredFollowUps = getFilteredFollowUps();

  // Quick filter actions
  const handleQuickFilter = (type: 'today' | 'week' | 'month' | 'upcoming' | 'past') => {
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
      case 'past':
        setFilterMode('range');
        setSelectedDate(undefined);
        const thirtyDaysAgo = new Date(today);
        thirtyDaysAgo.setDate(today.getDate() - 30);
        setDateRange({
          from: thirtyDaysAgo,
          to: today
        });
        break;
    }
  };

  const handleClearFilters = () => {
    setSelectedDate(undefined);
    setDateRange({ from: undefined, to: undefined });
    setFilterMode('single');
    onClearFilter?.();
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

  // Handle sending alert - Now sends directly without confirmation
  const handleSendAlert = (followUp: FollowUp) => {
    const baby = context.newborns.find(n => n.id === followUp.newbornId);
    if (!baby) return;
    
    // Directly send alert with 'pending' status
    const updatedFollowUp = {
      ...followUp,
      parentNotified: true,
      notificationDate: new Date().toISOString(),
      notificationStatus: 'pending' as const
    };

    const index = context.followUps.findIndex(f => f.id === followUp.id);
    if (index !== -1) {
      context.followUps[index] = updatedFollowUp;
    }

    // Add audit log
    context.auditLogs.push({
      id: `log-${Date.now()}`,
      userId: context.currentUser?.id || '',
      userRole: context.currentUser?.role || 'staff',
      userName: context.currentUser?.name || '',
      actionType: 'notification-sent',
      actionDetails: `Sent notification to parent for ${followUp.newbornName}'s follow-up appointment (Status: pending)`,
      relatedEntityId: followUp.id,
      relatedEntityType: 'follow-up',
      timestamp: new Date().toISOString()
    });

    toast.success('Alert sent to parent successfully!');
  };

  // Handle updating notification status
  const handleUpdateStatus = (followUp: FollowUp) => {
    setSelectedFollowUp(followUp);
    setStatusDialogOpen(true);
  };

  const handleConfirmStatusUpdate = (notificationStatus: 'pending' | 'confirmed' | 'not-answered') => {
    if (!selectedFollowUp) return;

    const updatedFollowUp = {
      ...selectedFollowUp,
      notificationStatus
    };

    const index = context.followUps.findIndex(f => f.id === selectedFollowUp.id);
    if (index !== -1) {
      context.followUps[index] = updatedFollowUp;
    }

    // Add audit log
    context.auditLogs.push({
      id: `log-${Date.now()}`,
      userId: context.currentUser?.id || '',
      userRole: context.currentUser?.role || 'staff',
      userName: context.currentUser?.name || '',
      actionType: 'notification-status-updated',
      actionDetails: `Updated notification status for ${selectedFollowUp.newbornName}'s follow-up to: ${notificationStatus}`,
      relatedEntityId: selectedFollowUp.id,
      relatedEntityType: 'follow-up',
      timestamp: new Date().toISOString()
    });

    toast.success(`Status updated to: ${notificationStatus}`);
    setStatusDialogOpen(false);
    setSelectedFollowUp(null);
  };

  const handleConfirmAlert = (notificationStatus: 'pending' | 'confirmed' | 'not-answered') => {
    if (!selectedFollowUp) return;

    const updatedFollowUp = {
      ...selectedFollowUp,
      parentNotified: true,
      notificationDate: new Date().toISOString(),
      notificationStatus
    };

    const index = context.followUps.findIndex(f => f.id === selectedFollowUp.id);
    if (index !== -1) {
      context.followUps[index] = updatedFollowUp;
    }

    // Add audit log
    context.auditLogs.push({
      id: `log-${Date.now()}`,
      userId: context.currentUser?.id || '',
      userRole: context.currentUser?.role || 'staff',
      userName: context.currentUser?.name || '',
      actionType: 'notification-sent',
      actionDetails: `Sent notification to parent for ${selectedFollowUp.newbornName}'s follow-up appointment (Status: ${notificationStatus})`,
      relatedEntityId: selectedFollowUp.id,
      relatedEntityType: 'follow-up',
      timestamp: new Date().toISOString()
    });

    toast.success(`Notification sent successfully (Status: ${notificationStatus})`);
    setAlertDialogOpen(false);
    setSelectedFollowUp(null);
  };

  // Handle reschedule
  const handleReschedule = (followUp: FollowUp) => {
    setSelectedFollowUp(followUp);
    setRescheduleDate(new Date(followUp.scheduledDate));
    setRescheduleTime(followUp.scheduledTime);
    setRescheduleReason('');
    setRescheduleDialogOpen(true);
  };

  const handleConfirmReschedule = () => {
    if (!selectedFollowUp || !rescheduleDate || !rescheduleTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    const updatedFollowUp = {
      ...selectedFollowUp,
      scheduledDate: format(rescheduleDate, 'yyyy-MM-dd'),
      scheduledTime: rescheduleTime,
      status: 'rescheduled' as const,
      rescheduleReason,
      parentNotified: false,
      notificationStatus: undefined
    };

    const index = context.followUps.findIndex(f => f.id === selectedFollowUp.id);
    if (index !== -1) {
      context.followUps[index] = updatedFollowUp;
    }

    // Add audit log
    context.auditLogs.push({
      id: `log-${Date.now()}`,
      userId: context.currentUser?.id || '',
      userRole: context.currentUser?.role || 'staff',
      userName: context.currentUser?.name || '',
      actionType: 'follow-up-rescheduled',
      actionDetails: `Rescheduled follow-up for ${selectedFollowUp.newbornName} to ${format(rescheduleDate, 'PPP')} at ${rescheduleTime}. Reason: ${rescheduleReason}`,
      relatedEntityId: selectedFollowUp.id,
      relatedEntityType: 'follow-up',
      timestamp: new Date().toISOString()
    });

    toast.success('Follow-up rescheduled successfully');
    setRescheduleDialogOpen(false);
    setSelectedFollowUp(null);
    setRescheduleDate(undefined);
    setRescheduleTime('');
    setRescheduleReason('');
  };

  // Handle refresh
  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
    toast.success('Follow-up details refreshed');
  };

  // Handle refresh for individual appointment
  const handleRefreshAppointment = (followUp: FollowUp) => {
    // Force a re-render by updating the key
    setRefreshKey(prev => prev + 1);
    toast.success('Appointment refreshed');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <Card>
        <CardHeader>
          <CardTitle>Follow-Up Calendar</CardTitle>
          <CardDescription>
            View upcoming and past newborn follow-up assessments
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
              {(selectedDate || dateRange.from) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearFilters}
                >
                  Clear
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
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickFilter('past')}
                className="h-8"
              >
                Past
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

        {/* Follow-Up List Panel - Right Side */}
        <div className="lg:col-span-7">
          {filteredFollowUps.length > 0 ? (
            <Card className="h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <CardTitle className="text-lg">
                      Follow-Up Details
                      <Badge variant="outline" className="ml-3">
                        {filteredFollowUps.length} {filteredFollowUps.length === 1 ? 'visit' : 'visits'}
                      </Badge>
                    </CardTitle>
                    <CardDescription className="mt-1.5">
                      {filterMode === 'single' && selectedDate && (
                        `Showing visits for ${format(selectedDate, 'PPP')}`
                      )}
                      {filterMode === 'range' && dateRange.from && dateRange.to && (
                        `Showing visits from ${format(dateRange.from, 'PP')} to ${format(dateRange.to, 'PP')}`
                      )}
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRefresh}
                    className="gap-2 shrink-0"
                  >
                    <RefreshCw className="size-4" />
                    Refresh
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 max-h-[600px] overflow-y-auto">
                {filteredFollowUps
                  .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
                  .map((followUp) => {
                    const baby = context.newborns.find(n => n.id === followUp.newbornId);
                    if (!baby) return null;

                    return (
                      <Card
                        key={followUp.id}
                        className={`transition-all hover:shadow-md ${
                          followUp.status === 'completed' 
                            ? 'border-green-200 bg-green-50/50' 
                            : 'border-blue-200 bg-blue-50/50'
                        }`}
                      >
                        <CardContent className="pt-4">
                          <div className="space-y-3">
                            {/* Baby Name and Status */}
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0 flex-1 cursor-pointer" onClick={() => onViewBabyProfile?.(baby.id)}>
                                <div className="flex items-center gap-2 mb-1">
                                  <User className="size-4 text-gray-500 flex-shrink-0" />
                                  <span className="font-medium text-gray-900">{baby.childName}</span>
                                </div>
                                {followUp.assignedDoctorName && (
                                  <div className="flex items-center gap-2 ml-6">
                                    <Stethoscope className="size-3.5 text-purple-600 flex-shrink-0" />
                                    <span className="text-sm text-purple-700">Dr. {followUp.assignedDoctorName}</span>
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                <Badge className={getStatusColor(followUp.status)}>
                                  {followUp.status}
                                </Badge>
                                {followUp.parentNotified && followUp.notificationStatus && (
                                  <Badge 
                                    variant="outline" 
                                    className={`text-xs ${
                                      followUp.notificationStatus === 'confirmed' 
                                        ? 'border-green-500 text-green-700 bg-green-50' 
                                        : followUp.notificationStatus === 'pending'
                                        ? 'border-yellow-500 text-yellow-700 bg-yellow-50'
                                        : 'border-red-500 text-red-700 bg-red-50'
                                    }`}
                                  >
                                    <Bell className="size-3 mr-1" />
                                    {followUp.notificationStatus.replace('-', ' ')}
                                  </Badge>
                                )}
                              </div>
                            </div>

                            {/* Visit Details */}
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center gap-2 text-gray-700">
                                <CalendarIcon className="size-4" />
                                <span>{format(new Date(followUp.scheduledDate), 'MMMM do, yyyy')}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-700">
                                <Clock className="size-4" />
                                <span>{followUp.scheduledTime}</span>
                              </div>
                            </div>

                            {/* Visit Type */}
                            {followUp.visitType && (
                              <div className="text-sm text-gray-700">
                                {followUp.visitType}
                              </div>
                            )}

                            {/* Notes Preview */}
                            {followUp.notes && (
                              <div className="text-sm text-gray-600 bg-white rounded p-2 border">
                                {followUp.notes.slice(0, 100)}
                                {followUp.notes.length > 100 && '...'}
                              </div>
                            )}

                            {/* Action Buttons for Today's and Upcoming Appointments */}
                            {(followUp.status === 'scheduled' || followUp.status === 'rescheduled') && (
                              <div className="flex flex-wrap items-center gap-2 pt-2 border-t">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="gap-2"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSendAlert(followUp);
                                  }}
                                >
                                  <Bell className="size-4" />
                                  Send Alert
                                </Button>
                                {followUp.parentNotified && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="gap-2"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleUpdateStatus(followUp);
                                    }}
                                  >
                                    <Check className="size-4" />
                                    Status
                                  </Button>
                                )}
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="gap-2"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleReschedule(followUp);
                                  }}
                                >
                                  <CalendarClock className="size-4" />
                                  Reschedule
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="gap-2"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRefreshAppointment(followUp);
                                  }}
                                >
                                  <RefreshCw className="size-4" />
                                </Button>
                                <Button
                                  variant="default"
                                  size="sm"
                                  className="gap-2 ml-auto"
                                  onClick={() => onViewBabyProfile?.(baby.id)}
                                >
                                  View Profile
                                </Button>
                              </div>
                            )}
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
                  <CalendarIcon className="size-12 mx-auto mb-3 text-gray-300" />
                  <p className="text-gray-500 mb-2">
                    {(selectedDate || dateRange.from) 
                      ? 'No follow-ups found for the selected date(s)' 
                      : 'Select a date to view follow-ups'}
                  </p>
                  {(selectedDate || dateRange.from) && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleClearFilters}
                      className="mt-2"
                    >
                      Clear filters
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Alert Dialog */}
      <Dialog open={alertDialogOpen} onOpenChange={setAlertDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Send Alert</DialogTitle>
            <DialogDescription>
              Send a notification to the parent about the follow-up appointment.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Bell className="size-4 text-gray-500" />
              <span className="text-sm font-medium">Notification Status:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Checkbox
                id="pending"
                checked={selectedFollowUp?.notificationStatus === 'pending'}
                onCheckedChange={() => handleConfirmAlert('pending')}
              />
              <Label htmlFor="pending" className="text-sm font-medium">
                Pending
              </Label>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Checkbox
                id="confirmed"
                checked={selectedFollowUp?.notificationStatus === 'confirmed'}
                onCheckedChange={() => handleConfirmAlert('confirmed')}
              />
              <Label htmlFor="confirmed" className="text-sm font-medium">
                Confirmed
              </Label>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Checkbox
                id="not-answered"
                checked={selectedFollowUp?.notificationStatus === 'not-answered'}
                onCheckedChange={() => handleConfirmAlert('not-answered')}
              />
              <Label htmlFor="not-answered" className="text-sm font-medium">
                Not Answered
              </Label>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAlertDialogOpen(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reschedule Dialog */}
      <Dialog open={rescheduleDialogOpen} onOpenChange={setRescheduleDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Reschedule Follow-Up</DialogTitle>
            <DialogDescription>
              Reschedule the follow-up appointment for the baby.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CalendarClock className="size-4 text-gray-500" />
              <span className="text-sm font-medium">New Date and Time:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    <CalendarIcon className="size-4" />
                    {rescheduleDate ? format(rescheduleDate, 'PP') : 'Select date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={rescheduleDate}
                    onSelect={(date) => {
                      if (date) {
                        setRescheduleDate(date);
                      }
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <Input
                type="time"
                value={rescheduleTime}
                onChange={(e) => setRescheduleTime(e.target.value)}
                className="w-24"
              />
            </div>
            <div className="flex items-center gap-2">
              <Stethoscope className="size-4 text-gray-500" />
              <span className="text-sm font-medium">Reason for Rescheduling:</span>
            </div>
            <Textarea
              value={rescheduleReason}
              onChange={(e) => setRescheduleReason(e.target.value)}
              className="w-full"
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRescheduleDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleConfirmReschedule}
            >
              Reschedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Status Update Dialog */}
      <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Update Notification Status</DialogTitle>
            <DialogDescription>
              Update the notification status for this follow-up appointment.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="status-pending"
                  checked={selectedFollowUp?.notificationStatus === 'pending'}
                  onCheckedChange={() => handleConfirmStatusUpdate('pending')}
                />
                <Label htmlFor="status-pending" className="text-sm font-medium cursor-pointer">
                  Pending
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="status-confirmed"
                  checked={selectedFollowUp?.notificationStatus === 'confirmed'}
                  onCheckedChange={() => handleConfirmStatusUpdate('confirmed')}
                />
                <Label htmlFor="status-confirmed" className="text-sm font-medium cursor-pointer">
                  Confirmed
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="status-not-answered"
                  checked={selectedFollowUp?.notificationStatus === 'not-answered'}
                  onCheckedChange={() => handleConfirmStatusUpdate('not-answered')}
                />
                <Label htmlFor="status-not-answered" className="text-sm font-medium cursor-pointer">
                  Not Answered
                </Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStatusDialogOpen(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}