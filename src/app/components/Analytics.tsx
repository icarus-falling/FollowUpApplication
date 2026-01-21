import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Baby, TrendingUp, TrendingDown, ChartPie, AlertCircle, CheckCircle } from 'lucide-react';
import { AppContextType } from '../App';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

type AnalyticsProps = {
  context: AppContextType;
};

export function Analytics({ context }: AnalyticsProps) {
  // Calculate analytics data
  const totalChildren = context.newborns.length;

  // Categorize children based on follow-up behavior
  const childrenCategories = context.newborns.map(child => {
    const childFollowUps = context.followUps.filter(f => f.newbornId === child.id);
    
    if (childFollowUps.length === 0) {
      return { childId: child.id, childName: child.childName, category: 'never-returned' };
    }

    const hasMissed = childFollowUps.some(f => f.status === 'missed' || f.status === 'rescheduled');
    
    if (hasMissed) {
      return { childId: child.id, childName: child.childName, category: 'irregular' };
    }

    const hasOnlyFirstVisit = childFollowUps.length === 1 && childFollowUps[0].type === 'first';
    if (hasOnlyFirstVisit && childFollowUps[0].status === 'completed') {
      return { childId: child.id, childName: child.childName, category: 'never-returned' };
    }

    return { childId: child.id, childName: child.childName, category: 'regular' };
  });

  // Count by category
  const regularChildren = childrenCategories.filter(c => c.category === 'regular').length;
  const irregularChildren = childrenCategories.filter(c => c.category === 'irregular').length;
  const neverReturnedChildren = childrenCategories.filter(c => c.category === 'never-returned').length;

  // Calculate missed follow-ups
  const missedFollowUps = context.followUps.filter(f => f.status === 'missed').length;

  // Calculate compliance rate
  const totalScheduledOrCompleted = context.followUps.filter(
    f => f.status === 'scheduled' || f.status === 'completed'
  ).length;
  const completedFollowUps = context.followUps.filter(f => f.status === 'completed').length;
  const complianceRate = totalScheduledOrCompleted > 0 
    ? Math.round((completedFollowUps / totalScheduledOrCompleted) * 100)
    : 0;

  // Determine compliance color
  const getComplianceColor = (rate: number) => {
    if (rate >= 80) return { color: 'text-green-600', bg: 'bg-green-50', badge: 'Good', badgeVariant: 'default' as const };
    if (rate >= 60) return { color: 'text-yellow-600', bg: 'bg-yellow-50', badge: 'Attention Needed', badgeVariant: 'secondary' as const };
    return { color: 'text-red-600', bg: 'bg-red-50', badge: 'Poor', badgeVariant: 'destructive' as const };
  };

  const complianceStatus = getComplianceColor(complianceRate);

  // Prepare pie chart data
  const pieChartData = [
    { 
      name: 'Regular Follow-Up', 
      value: regularChildren, 
      color: '#10b981', // green-500
      description: 'No missed follow-ups'
    },
    { 
      name: 'Irregular Follow-Up', 
      value: irregularChildren, 
      color: '#f59e0b', // amber-500
      description: '≥1 missed or rescheduled'
    },
    { 
      name: 'Never Returned', 
      value: neverReturnedChildren, 
      color: '#ef4444', // red-500
      description: 'Only first visit done'
    },
  ].filter(item => item.value > 0); // Only show non-zero values

  // Custom label for pie chart
  const renderCustomLabel = (entry: any) => {
    const percent = ((entry.value / totalChildren) * 100).toFixed(0);
    return `${percent}%`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChartPie className="size-5 text-blue-600" />
            Follow-Up Analytics & Compliance
          </CardTitle>
          <CardDescription>Track and analyze newborn follow-up patterns</CardDescription>
        </CardHeader>
      </Card>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Registered Children */}
        <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-blue-700 font-medium mb-1">Total Registered</p>
                <p className="text-4xl font-bold text-blue-900">{totalChildren}</p>
                <p className="text-xs text-blue-600 mt-1">Children</p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <Baby className="size-6 text-blue-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Children With Regular Follow-Ups */}
        <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-green-100">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-green-700 font-medium mb-1">Regular Follow-Ups</p>
                <p className="text-4xl font-bold text-green-900">{regularChildren}</p>
                <p className="text-xs text-green-600 mt-1">Children on track</p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <CheckCircle className="size-6 text-green-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Children With Missed Follow-Ups */}
        <Card className="border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-orange-700 font-medium mb-1">Irregular/Missed</p>
                <p className="text-4xl font-bold text-orange-900">{irregularChildren + neverReturnedChildren}</p>
                <p className="text-xs text-orange-600 mt-1">Need attention</p>
              </div>
              <div className="p-3 bg-orange-200 rounded-full">
                <AlertCircle className="size-6 text-orange-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Follow-Up Compliance Rate */}
        <Card className={`border-2 ${
          complianceRate >= 80 ? 'border-green-200 bg-gradient-to-br from-green-50 to-green-100' :
          complianceRate >= 60 ? 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-yellow-100' :
          'border-red-200 bg-gradient-to-br from-red-50 to-red-100'
        }`}>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className={`text-sm font-medium mb-1 ${
                  complianceRate >= 80 ? 'text-green-700' :
                  complianceRate >= 60 ? 'text-yellow-700' :
                  'text-red-700'
                }`}>Compliance Rate</p>
                <p className={`text-4xl font-bold ${
                  complianceRate >= 80 ? 'text-green-900' :
                  complianceRate >= 60 ? 'text-yellow-900' :
                  'text-red-900'
                }`}>{complianceRate}%</p>
                <Badge variant={complianceStatus.badgeVariant} className="mt-2">
                  {complianceStatus.badge}
                </Badge>
              </div>
              <div className={`p-3 rounded-full ${
                complianceRate >= 80 ? 'bg-green-200' :
                complianceRate >= 60 ? 'bg-yellow-200' :
                'bg-red-200'
              }`}>
                {complianceRate >= 80 ? (
                  <TrendingUp className={`size-6 ${
                    complianceRate >= 80 ? 'text-green-700' :
                    complianceRate >= 60 ? 'text-yellow-700' :
                    'text-red-700'
                  }`} />
                ) : (
                  <TrendingDown className={`size-6 ${
                    complianceRate >= 80 ? 'text-green-700' :
                    complianceRate >= 60 ? 'text-yellow-700' :
                    'text-red-700'
                  }`} />
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Pie Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Regular vs Irregular Follow-Ups Distribution</CardTitle>
          <CardDescription>Visual breakdown of follow-up compliance patterns</CardDescription>
        </CardHeader>
        <CardContent>
          {totalChildren === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <ChartPie className="size-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg">No data available yet</p>
              <p className="text-sm mt-2">Register children to see analytics</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Chart */}
              <div className="h-80 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieChartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderCustomLabel}
                      outerRadius={100}
                      innerRadius={60}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => [`${value} children`, 'Count']}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        padding: '8px 12px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend & Stats */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-4">Category Breakdown</h3>
                  <div className="space-y-3">
                    {/* Regular */}
                    <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="size-4 bg-green-500 rounded-full mt-1 flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-green-900">Regular Follow-Up</p>
                          <Badge variant="default" className="bg-green-600">
                            {regularChildren}
                          </Badge>
                        </div>
                        <p className="text-sm text-green-700">No missed follow-ups</p>
                        <p className="text-xs text-green-600 mt-1">
                          {totalChildren > 0 ? Math.round((regularChildren / totalChildren) * 100) : 0}% of total
                        </p>
                      </div>
                    </div>

                    {/* Irregular */}
                    <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg border border-amber-200">
                      <div className="size-4 bg-amber-500 rounded-full mt-1 flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-amber-900">Irregular Follow-Up</p>
                          <Badge variant="secondary" className="bg-amber-600 text-white">
                            {irregularChildren}
                          </Badge>
                        </div>
                        <p className="text-sm text-amber-700">≥1 missed or rescheduled</p>
                        <p className="text-xs text-amber-600 mt-1">
                          {totalChildren > 0 ? Math.round((irregularChildren / totalChildren) * 100) : 0}% of total
                        </p>
                      </div>
                    </div>

                    {/* Never Returned */}
                    <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="size-4 bg-red-500 rounded-full mt-1 flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-red-900">Never Returned</p>
                          <Badge variant="destructive">
                            {neverReturnedChildren}
                          </Badge>
                        </div>
                        <p className="text-sm text-red-700">Only first visit completed</p>
                        <p className="text-xs text-red-600 mt-1">
                          {totalChildren > 0 ? Math.round((neverReturnedChildren / totalChildren) * 100) : 0}% of total
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Total Follow-Ups</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{context.followUps.length}</p>
            <p className="text-sm text-gray-500 mt-1">All appointments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Completed Visits</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{completedFollowUps}</p>
            <p className="text-sm text-gray-500 mt-1">Successfully done</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Missed Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">{missedFollowUps}</p>
            <p className="text-sm text-gray-500 mt-1">Require follow-up</p>
          </CardContent>
        </Card>
      </div>

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-sm">How Compliance is Calculated</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-gray-700 space-y-2">
          <p>✓ <strong>Regular:</strong> Children with no missed follow-ups</p>
          <p>✓ <strong>Irregular:</strong> Children with ≥1 missed or rescheduled appointments</p>
          <p>✓ <strong>Never Returned:</strong> Children who completed only the first visit</p>
          <p>✓ <strong>Compliance Rate:</strong> (Completed ÷ Total Scheduled/Completed) × 100</p>
        </CardContent>
      </Card>
    </div>
  );
}
