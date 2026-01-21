import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AnthropometryMeasurement, Newborn } from '../App';

type WHOGrowthChartsProps = {
  measurements: AnthropometryMeasurement[];
  newborn: Newborn;
  onBack: () => void;
};

// WHO Growth Standards - Percentile data (3rd, 15th, 50th, 85th, 97th)
// Age in months, measurements in appropriate units

const WHO_WEIGHT_FOR_AGE_BOYS = [
  { age: 0, p3: 2.5, p15: 2.9, p50: 3.3, p85: 3.9, p97: 4.4 },
  { age: 1, p3: 3.4, p15: 3.9, p50: 4.5, p85: 5.1, p97: 5.8 },
  { age: 2, p3: 4.3, p15: 4.9, p50: 5.6, p85: 6.3, p97: 7.1 },
  { age: 3, p3: 5.0, p15: 5.7, p50: 6.4, p85: 7.2, p97: 8.0 },
  { age: 4, p3: 5.6, p15: 6.2, p50: 7.0, p85: 7.8, p97: 8.7 },
  { age: 5, p3: 6.0, p15: 6.7, p50: 7.5, p85: 8.4, p97: 9.3 },
  { age: 6, p3: 6.4, p15: 7.3, p50: 7.9, p85: 8.8, p97: 9.8 },
  { age: 7, p3: 6.7, p15: 7.6, p50: 8.3, p85: 9.2, p97: 10.3 },
  { age: 8, p3: 6.9, p15: 7.8, p50: 8.6, p85: 9.6, p97: 10.7 },
  { age: 9, p3: 7.1, p15: 8.0, p50: 8.9, p85: 9.9, p97: 10.9 },
  { age: 10, p3: 7.4, p15: 8.2, p50: 9.2, p85: 10.2, p97: 11.4 },
  { age: 11, p3: 7.6, p15: 8.4, p50: 9.4, p85: 10.5, p97: 11.7 },
  { age: 12, p3: 7.7, p15: 8.6, p50: 9.6, p85: 10.8, p97: 11.8 },
  { age: 15, p3: 8.2, p15: 9.2, p50: 10.3, p85: 11.5, p97: 12.8 },
  { age: 18, p3: 8.4, p15: 9.4, p50: 10.9, p85: 12.2, p97: 13.7 },
  { age: 21, p3: 9.2, p15: 10.1, p50: 11.5, p85: 12.9, p97: 14.5 },
  { age: 24, p3: 9.7, p15: 10.8, p50: 12.2, p85: 13.6, p97: 15.3 },
  { age: 27, p3: 10.1, p15: 11.3, p50: 12.7, p85: 14.3, p97: 16.2 },
  { age: 30, p3: 10.5, p15: 11.8, p50: 13.3, p85: 15.0, p97: 17.0 },
  { age: 33, p3: 10.9, p15: 12.2, p50: 13.8, p85: 15.6, p97: 17.7 },
  { age: 36, p3: 11.3, p15: 12.7, p50: 14.3, p85: 16.2, p97: 18.3 },
  { age: 39, p3: 11.6, p15: 13.1, p50: 14.8, p85: 16.8, p97: 19.0 },
  { age: 42, p3: 12.0, p15: 13.5, p50: 15.3, p85: 17.4, p97: 19.7 },
  { age: 45, p3: 12.3, p15: 13.9, p50: 15.7, p85: 17.9, p97: 20.3 },
  { age: 48, p3: 12.7, p15: 14.3, p50: 16.3, p85: 18.6, p97: 21.2 },
  { age: 51, p3: 13.0, p15: 14.7, p50: 16.7, p85: 19.1, p97: 21.8 },
  { age: 54, p3: 13.3, p15: 15.0, p50: 17.2, p85: 19.7, p97: 22.5 },
  { age: 57, p3: 13.7, p15: 15.4, p50: 17.7, p85: 20.3, p97: 23.2 },
  { age: 60, p3: 14.1, p15: 15.9, p50: 18.3, p85: 21.0, p97: 24.2 },
];

const WHO_LENGTH_FOR_AGE_BOYS = [
  { age: 0, p3: 46.1, p15: 48.0, p50: 49.9, p85: 51.8, p97: 53.7 },
  { age: 1, p3: 50.8, p15: 52.8, p50: 54.7, p85: 56.7, p97: 58.6 },
  { age: 2, p3: 54.4, p15: 56.4, p50: 58.4, p85: 60.4, p97: 62.4 },
  { age: 3, p3: 57.3, p15: 59.4, p50: 61.4, p85: 63.5, p97: 65.5 },
  { age: 4, p3: 59.7, p15: 61.8, p50: 63.9, p85: 66.0, p97: 68.0 },
  { age: 5, p3: 61.7, p15: 63.8, p50: 65.9, p85: 68.0, p97: 70.1 },
  { age: 6, p3: 63.3, p15: 65.5, p50: 67.6, p85: 69.8, p97: 71.9 },
  { age: 7, p3: 64.8, p15: 67.0, p50: 69.2, p85: 71.3, p97: 73.5 },
  { age: 8, p3: 66.2, p15: 68.4, p50: 70.6, p85: 72.8, p97: 75.0 },
  { age: 9, p3: 67.7, p15: 70.1, p50: 72.0, p85: 74.2, p97: 76.5 },
  { age: 10, p3: 68.7, p15: 71.0, p50: 73.3, p85: 75.6, p97: 77.9 },
  { age: 11, p3: 69.9, p15: 72.2, p50: 74.5, p85: 76.9, p97: 79.2 },
  { age: 12, p3: 71.0, p15: 73.4, p50: 75.7, p85: 78.1, p97: 80.5 },
  { age: 15, p3: 73.6, p15: 76.0, p50: 78.3, p85: 80.7, p97: 83.1 },
  { age: 18, p3: 76.0, p15: 78.7, p50: 81.0, p85: 83.6, p97: 86.2 },
  { age: 21, p3: 78.0, p15: 80.5, p50: 83.2, p85: 86.2, p97: 89.2 },
  { age: 24, p3: 79.9, p15: 82.5, p50: 85.6, p85: 88.4, p97: 91.9 },
  { age: 27, p3: 82.5, p15: 85.6, p50: 88.0, p85: 91.4, p97: 94.9 },
  { age: 30, p3: 84.5, p15: 87.7, p50: 90.3, p85: 93.9, p97: 97.6 },
  { age: 33, p3: 86.2, p15: 89.5, p50: 92.4, p85: 96.2, p97: 100.1 },
  { age: 36, p3: 88.0, p15: 91.2, p50: 95.0, p85: 99.0, p97: 102.7 },
  { age: 39, p3: 89.5, p15: 92.9, p50: 97.0, p85: 101.2, p97: 105.3 },
  { age: 42, p3: 91.0, p15: 94.5, p50: 98.7, p85: 103.3, p97: 107.8 },
  { age: 45, p3: 92.5, p15: 96.0, p50: 100.4, p85: 105.3, p97: 110.2 },
  { age: 48, p3: 94.9, p15: 98.6, p50: 102.9, p85: 107.2, p97: 111.2 },
  { age: 51, p3: 96.2, p15: 100.1, p50: 104.4, p85: 109.0, p97: 113.6 },
  { age: 54, p3: 97.5, p15: 101.5, p50: 106.0, p85: 110.7, p97: 115.7 },
  { age: 57, p3: 99.3, p15: 103.4, p50: 108.0, p85: 112.7, p97: 117.4 },
  { age: 60, p3: 101.1, p15: 105.3, p50: 110.0, p85: 114.7, p97: 119.0 },
];

const WHO_HEAD_CIRCUMFERENCE_BOYS = [
  { age: 0, p3: 31.9, p15: 33.2, p50: 34.5, p85: 35.7, p97: 37.0 },
  { age: 1, p3: 35.1, p15: 36.3, p50: 37.6, p85: 38.9, p97: 40.1 },
  { age: 2, p3: 36.8, p15: 38.0, p50: 39.1, p85: 40.4, p97: 41.5 },
  { age: 3, p3: 38.1, p15: 39.1, p50: 40.5, p85: 41.7, p97: 42.9 },
  { age: 4, p3: 39.2, p15: 40.3, p50: 41.6, p85: 42.9, p97: 44.0 },
  { age: 5, p3: 40.1, p15: 41.2, p50: 42.6, p85: 43.9, p97: 45.0 },
  { age: 6, p3: 40.9, p15: 42.0, p50: 43.3, p85: 44.6, p97: 45.8 },
  { age: 7, p3: 41.5, p15: 42.7, p50: 44.0, p85: 45.3, p97: 46.4 },
  { age: 8, p3: 42.0, p15: 43.3, p50: 44.5, p85: 45.8, p97: 47.0 },
  { age: 9, p3: 42.5, p15: 43.6, p50: 45.0, p85: 46.3, p97: 47.5 },
  { age: 10, p3: 42.9, p15: 44.1, p50: 45.4, p85: 46.6, p97: 47.9 },
  { age: 11, p3: 43.2, p15: 44.4, p50: 45.8, p85: 47.0, p97: 48.3 },
  { age: 12, p3: 43.5, p15: 44.7, p50: 46.1, p85: 47.4, p97: 48.6 },
  { age: 15, p3: 44.2, p15: 45.4, p50: 46.8, p85: 48.0, p97: 49.4 },
  { age: 18, p3: 44.9, p15: 46.1, p50: 47.5, p85: 48.8, p97: 50.0 },
  { age: 21, p3: 45.3, p15: 46.5, p50: 47.9, p85: 49.3, p97: 50.5 },
  { age: 24, p3: 45.7, p15: 46.9, p50: 48.3, p85: 49.6, p97: 50.8 },
  { age: 27, p3: 46.0, p15: 47.2, p50: 48.6, p85: 50.0, p97: 51.2 },
  { age: 30, p3: 46.3, p15: 47.5, p50: 49.0, p85: 50.4, p97: 51.6 },
  { age: 33, p3: 46.5, p15: 47.8, p50: 49.2, p85: 50.6, p97: 51.9 },
  { age: 36, p3: 46.6, p15: 47.9, p50: 49.4, p85: 50.8, p97: 52.1 },
  { age: 39, p3: 46.8, p15: 48.1, p50: 49.6, p85: 51.0, p97: 52.3 },
  { age: 42, p3: 47.0, p15: 48.3, p50: 49.8, p85: 51.2, p97: 52.5 },
  { age: 45, p3: 47.2, p15: 48.5, p50: 50.0, p85: 51.4, p97: 52.7 },
  { age: 48, p3: 47.3, p15: 48.6, p50: 50.2, p85: 51.6, p97: 53.0 },
  { age: 51, p3: 47.5, p15: 48.8, p50: 50.4, p85: 51.8, p97: 53.1 },
  { age: 54, p3: 47.6, p15: 49.0, p50: 50.5, p85: 52.0, p97: 53.3 },
  { age: 57, p3: 47.7, p15: 49.1, p50: 50.7, p85: 52.2, p97: 53.5 },
  { age: 60, p3: 47.8, p15: 49.2, p50: 50.8, p85: 52.3, p97: 53.7 },
];

// Weight for Length data (length ranges)
const WHO_WEIGHT_FOR_LENGTH_BOYS = [
  { length: 45, p3: 1.9, p15: 2.2, p50: 2.5, p85: 2.9, p97: 3.3 },
  { length: 50, p3: 2.7, p15: 3.0, p50: 3.4, p85: 3.9, p97: 4.4 },
  { length: 55, p3: 3.6, p15: 4.0, p50: 4.5, p85: 5.1, p97: 5.7 },
  { length: 60, p3: 4.7, p15: 5.2, p50: 5.7, p85: 6.4, p97: 7.2 },
  { length: 65, p3: 5.7, p15: 6.3, p50: 7.0, p85: 7.8, p97: 8.8 },
  { length: 70, p3: 6.7, p15: 7.4, p50: 8.2, p85: 9.2, p97: 10.3 },
  { length: 75, p3: 7.7, p15: 8.5, p50: 9.4, p85: 10.5, p97: 11.8 },
  { length: 80, p3: 8.6, p15: 9.5, p50: 10.6, p85: 11.9, p97: 13.3 },
  { length: 85, p3: 9.4, p15: 10.5, p50: 11.8, p85: 13.2, p97: 14.9 },
  { length: 90, p3: 10.1, p15: 11.3, p50: 12.9, p85: 14.6, p97: 16.5 },
  { length: 95, p3: 10.8, p15: 12.0, p50: 13.9, p85: 15.8, p97: 18.0 },
  { length: 100, p3: 11.4, p15: 12.7, p50: 14.9, p85: 17.0, p97: 19.5 },
  { length: 105, p3: 12.0, p15: 13.4, p50: 15.8, p85: 18.2, p97: 21.0 },
  { length: 110, p3: 12.6, p15: 14.1, p50: 16.7, p85: 19.4, p97: 22.5 },
];

// Helper function to convert age string to months
const convertAgeToMonths = (ageStr: string): number => {
  const ageStrLower = ageStr.toLowerCase();
  
  const weeksMatch = ageStrLower.match(/(\d+\.?\d*)\s*(?:week|wk|w)/);
  const monthsMatch = ageStrLower.match(/(\d+\.?\d*)\s*(?:month|mon|m)/);
  const yearsMatch = ageStrLower.match(/(\d+\.?\d*)\s*(?:year|yr|y)/);
  const daysMatch = ageStrLower.match(/(\d+\.?\d*)\s*(?:day|d)/);
  
  if (weeksMatch) {
    return parseFloat(weeksMatch[1]) / 4.33;
  } else if (monthsMatch) {
    return parseFloat(monthsMatch[1]);
  } else if (yearsMatch) {
    return parseFloat(yearsMatch[1]) * 12;
  } else if (daysMatch) {
    return parseFloat(daysMatch[1]) / 30.44;
  }
  
  return 0;
};

export function WHOGrowthCharts({ measurements, newborn, onBack }: WHOGrowthChartsProps) {
  // Prepare child data from measurements
  const childData = measurements.map(m => {
    const ageInMonths = convertAgeToMonths(m.age);
    const weight = parseFloat(m.weight);
    const length = parseFloat(m.length);
    const ofc = parseFloat(m.ofc);
    
    return {
      age: ageInMonths,
      weight,
      length,
      ofc,
      date: m.dateOfVisit,
    };
  }).filter(d => d.age > 0 && !isNaN(d.weight) && !isNaN(d.length));

  // Custom tick formatter for x-axis (age)
  const formatAgeTick = (value: number) => {
    if (value === 0) return 'Birth';
    // Show year markers at 12, 24, 36, 48, 60
    if (value === 12) return '1yr';
    if (value === 24) return '2yr';
    if (value === 36) return '3yr';
    if (value === 48) return '4yr';
    if (value === 60) return '5yr';
    // Show all other months as numbers
    return `${value}`;
  };

  // Combine WHO reference data with child data for each chart
  const weightForAgeData = WHO_WEIGHT_FOR_AGE_BOYS.map(ref => {
    const childPoint = childData.find(c => Math.abs(c.age - ref.age) < 0.5);
    return {
      ...ref,
      childWeight: childPoint?.weight,
    };
  });

  const lengthForAgeData = WHO_LENGTH_FOR_AGE_BOYS.map(ref => {
    const childPoint = childData.find(c => Math.abs(c.age - ref.age) < 0.5);
    return {
      ...ref,
      childLength: childPoint?.length,
    };
  });

  const headCircumferenceData = WHO_HEAD_CIRCUMFERENCE_BOYS.map(ref => {
    const childPoint = childData.find(c => Math.abs(c.age - ref.age) < 0.5);
    return {
      ...ref,
      childOFC: childPoint?.ofc,
    };
  });

  const weightForLengthData = WHO_WEIGHT_FOR_LENGTH_BOYS.map(ref => {
    const childPoint = childData.find(c => Math.abs(c.length - ref.length) < 2);
    return {
      ...ref,
      childWeight: childPoint?.weight,
    };
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-pink-500">
        <CardHeader className="bg-gradient-to-r from-purple-700 to-purple-800 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-center w-full mb-2">
                <div className="text-lg font-medium tracking-wide">NEW-BORN FOLLOW-UP RECORD</div>
              </div>
              <CardTitle className="text-center bg-black text-white py-2 px-4 inline-block mx-auto">
                WHO GROWTH CHARTS
              </CardTitle>
              <CardDescription className="mt-2 text-pink-100 text-center">
                Growth analysis for {newborn.childName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack} className="bg-white text-purple-900 hover:bg-purple-50">
              <ArrowLeft className="size-4 mr-2" />
              Back to Measurements
            </Button>
          </div>
        </CardHeader>
      </Card>

      {childData.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">No measurement data available to plot charts.</p>
            <p className="text-sm text-gray-400 mt-2">Please add at least one complete measurement with age, weight, length, and OFC.</p>
          </CardContent>
        </Card>
      )}

      {/* Charts Container */}
      {childData.length > 0 && (
        <div className="space-y-6">
          {/* Weight for Age Chart */}
          <Card className="border-4 border-pink-400 overflow-hidden">
            <div className="bg-white p-6">
              <ResponsiveContainer width="100%" height={450}>
                <LineChart data={weightForAgeData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="1 1" stroke="#d1d5db" strokeWidth={0.5} />
                  <XAxis 
                    dataKey="age" 
                    label={{ value: 'Age (completed months and years)', position: 'insideBottom', offset: -10, style: { fontSize: '14px', fontWeight: 500 } }}
                    stroke="#4a5568"
                    tick={{ fontSize: 10 }}
                    tickFormatter={formatAgeTick}
                    domain={[0, 60]}
                    ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60]}
                  />
                  <YAxis 
                    label={{ value: 'Weight (kg)', angle: -90, position: 'insideLeft', style: { fontSize: '14px', fontWeight: 500 } }}
                    stroke="#4a5568"
                    tick={{ fontSize: 12 }}
                    domain={[2, 24]}
                    ticks={[2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px' }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '10px' }}
                    iconType="line"
                  />
                  <Line type="monotone" dataKey="p97" stroke="#ec4899" strokeWidth={2} name="97th" dot={false} />
                  <Line type="monotone" dataKey="p85" stroke="#f59e0b" strokeWidth={2} name="85th" dot={false} />
                  <Line type="monotone" dataKey="p50" stroke="#10b981" strokeWidth={2} name="50th" dot={false} />
                  <Line type="monotone" dataKey="p15" stroke="#f59e0b" strokeWidth={2} name="15th" dot={false} />
                  <Line type="monotone" dataKey="p3" stroke="#ec4899" strokeWidth={2} name="3rd" dot={false} />
                  <Line type="monotone" dataKey="childWeight" stroke="#ef4444" strokeWidth={3} name="Child" dot={{ r: 6, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Length for Age Chart */}
          <Card className="border-4 border-pink-400 overflow-hidden">
            <div className="bg-white p-6">
              <ResponsiveContainer width="100%" height={450}>
                <LineChart data={lengthForAgeData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="1 1" stroke="#d1d5db" strokeWidth={0.5} />
                  <XAxis 
                    dataKey="age" 
                    label={{ value: 'Age (completed months and years)', position: 'insideBottom', offset: -10, style: { fontSize: '14px', fontWeight: 500 } }}
                    stroke="#4a5568"
                    tick={{ fontSize: 10 }}
                    tickFormatter={formatAgeTick}
                    domain={[0, 60]}
                    ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60]}
                  />
                  <YAxis 
                    label={{ value: 'Length/Height (cm)', angle: -90, position: 'insideLeft', style: { fontSize: '14px', fontWeight: 500 } }}
                    stroke="#4a5568"
                    tick={{ fontSize: 12 }}
                    domain={[45, 120]}
                    ticks={[45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120]}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px' }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '10px' }}
                    iconType="line"
                  />
                  <Line type="monotone" dataKey="p97" stroke="#ec4899" strokeWidth={2} name="97th" dot={false} />
                  <Line type="monotone" dataKey="p85" stroke="#f59e0b" strokeWidth={2} name="85th" dot={false} />
                  <Line type="monotone" dataKey="p50" stroke="#10b981" strokeWidth={2} name="50th" dot={false} />
                  <Line type="monotone" dataKey="p15" stroke="#f59e0b" strokeWidth={2} name="15th" dot={false} />
                  <Line type="monotone" dataKey="p3" stroke="#ec4899" strokeWidth={2} name="3rd" dot={false} />
                  <Line type="monotone" dataKey="childLength" stroke="#ef4444" strokeWidth={3} name="Child" dot={{ r: 6, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Head Circumference for Age Chart */}
          <Card className="border-4 border-pink-400 overflow-hidden">
            <div className="bg-white p-6">
              <ResponsiveContainer width="100%" height={450}>
                <LineChart data={headCircumferenceData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="1 1" stroke="#d1d5db" strokeWidth={0.5} />
                  <XAxis 
                    dataKey="age" 
                    label={{ value: 'Age (completed months and years)', position: 'insideBottom', offset: -10, style: { fontSize: '14px', fontWeight: 500 } }}
                    stroke="#4a5568"
                    tick={{ fontSize: 10 }}
                    tickFormatter={formatAgeTick}
                    domain={[0, 60]}
                    ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60]}
                  />
                  <YAxis 
                    label={{ value: 'Head circumference (cm)', angle: -90, position: 'insideLeft', style: { fontSize: '14px', fontWeight: 500 } }}
                    stroke="#4a5568"
                    tick={{ fontSize: 12 }}
                    domain={[32, 52]}
                    ticks={[32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52]}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px' }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '10px' }}
                    iconType="line"
                  />
                  <Line type="monotone" dataKey="p97" stroke="#ec4899" strokeWidth={2} name="97th" dot={false} />
                  <Line type="monotone" dataKey="p85" stroke="#f59e0b" strokeWidth={2} name="85th" dot={false} />
                  <Line type="monotone" dataKey="p50" stroke="#10b981" strokeWidth={2} name="50th" dot={false} />
                  <Line type="monotone" dataKey="p15" stroke="#f59e0b" strokeWidth={2} name="15th" dot={false} />
                  <Line type="monotone" dataKey="p3" stroke="#ec4899" strokeWidth={2} name="3rd" dot={false} />
                  <Line type="monotone" dataKey="childOFC" stroke="#ef4444" strokeWidth={3} name="Child" dot={{ r: 6, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Weight for Length Chart */}
          <Card className="border-4 border-pink-400 overflow-hidden">
            <div className="bg-white p-6">
              <ResponsiveContainer width="100%" height={450}>
                <LineChart data={weightForLengthData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="1 1" stroke="#d1d5db" strokeWidth={0.5} />
                  <XAxis 
                    dataKey="length" 
                    label={{ value: 'Length (cm)', position: 'insideBottom', offset: -10, style: { fontSize: '14px', fontWeight: 500 } }}
                    stroke="#4a5568"
                    tick={{ fontSize: 12 }}
                    domain={[45, 110]}
                    ticks={[45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110]}
                  />
                  <YAxis 
                    label={{ value: 'Weight (kg)', angle: -90, position: 'insideLeft', style: { fontSize: '14px', fontWeight: 500 } }}
                    stroke="#4a5568"
                    tick={{ fontSize: 12 }}
                    domain={[2, 22]}
                    ticks={[2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22]}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px' }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '10px' }}
                    iconType="line"
                  />
                  <Line type="monotone" dataKey="p97" stroke="#ec4899" strokeWidth={2} name="97th" dot={false} />
                  <Line type="monotone" dataKey="p85" stroke="#f59e0b" strokeWidth={2} name="85th" dot={false} />
                  <Line type="monotone" dataKey="p50" stroke="#10b981" strokeWidth={2} name="50th" dot={false} />
                  <Line type="monotone" dataKey="p15" stroke="#f59e0b" strokeWidth={2} name="15th" dot={false} />
                  <Line type="monotone" dataKey="p3" stroke="#ec4899" strokeWidth={2} name="3rd" dot={false} />
                  <Line type="monotone" dataKey="childWeight" stroke="#ef4444" strokeWidth={3} name="Child" dot={{ r: 6, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {/* Information Footer */}
      <Card className="border-pink-300">
        <CardContent className="pt-6">
          <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
            <h4 className="font-medium text-pink-900 mb-2">About WHO Growth Charts</h4>
            <p className="text-sm text-pink-800 mb-2">
              These charts show the child's growth measurements plotted against WHO growth standards. The colored lines represent different percentiles:
            </p>
            <ul className="text-sm text-pink-800 space-y-1 list-disc list-inside">
              <li><strong>97th percentile (Pink):</strong> Only 3% of children are above this line</li>
              <li><strong>85th percentile (Orange):</strong> 15% of children are above this line</li>
              <li><strong>50th percentile (Green - Median):</strong> Half of children are above and half below</li>
              <li><strong>15th percentile (Orange):</strong> Only 15% of children are below this line</li>
              <li><strong>3rd percentile (Pink):</strong> Only 3% of children are below this line</li>
              <li><strong>Red dots:</strong> This child's actual measurements</li>
            </ul>
            <p className="text-sm text-pink-800 mt-3">
              Measurements consistently above the 97th or below the 3rd percentile, or sudden changes in growth pattern, may warrant clinical attention.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}