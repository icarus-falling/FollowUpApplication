import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import { AppContextType, GeneralMovementRecord as GeneralMovementRecordType } from '../App';

type GeneralMovementsProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function GeneralMovements({ context, newbornId, newbornName, onBack }: GeneralMovementsProps) {
  const [name, setName] = useState(newbornName);
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gestationalAgeAtBirth, setGestationalAgeAtBirth] = useState('');
  
  // Week ranges: postmenstrual (26-40) and postterm (1-22)
  const postmenstrualWeeks = Array.from({ length: 15 }, (_, i) => 26 + i); // 26-40
  const posttermWeeks = Array.from({ length: 22 }, (_, i) => i + 1); // 1-22
  
  // Grid state: store marked cells
  const [gridMarks, setGridMarks] = useState<{[key: string]: string}>({});
  
  const toggleCell = (week: number | string, category: string) => {
    const key = `${week}-${category}`;
    setGridMarks(prev => {
      const newMarks = { ...prev };
      if (newMarks[key]) {
        delete newMarks[key];
      } else {
        newMarks[key] = category;
      }
      return newMarks;
    });
  };

  // Determine if a cell should be shaded (gray background)
  const isCellShaded = (week: number | string, category: string): boolean => {
    const weekNum = typeof week === 'string' ? parseInt(week.replace('PT', '')) : week;
    const isPostterm = typeof week === 'string' && week.toString().startsWith('PT');
    
    if (!isPostterm) return false;
    
    // Shading patterns for postterm weeks:
    // F-, CS, H, N: highlight from 9 to 15
    if ((category === 'F-' || category === 'CS' || category === 'H' || category === 'N') && weekNum >= 9 && weekNum <= 15) return true;
    // AF: no highlight from 6-8, highlight from 9-15
    if (category === 'AF' && weekNum >= 9 && weekNum <= 15) return true;
    
    return false;
  };

  const handleSave = () => {
    const record: GeneralMovementRecordType = {
      id: Date.now().toString(),
      newbornId: newbornId,
      dateOfVisit: new Date().toISOString().split('T')[0],
      correctedAgeAtBirth: gestationalAgeAtBirth,
      assessment: JSON.stringify(gridMarks),
      trajectoryNotes: `Name: ${name}, DOB: ${dateOfBirth}`,
      recordedBy: context.currentUser?.name || '',
      recordedAt: new Date().toISOString(),
    };
    context.addGeneralMovementRecord(record);
    toast.success('General movement assessment saved');
  };

  // Helper function to render cells for a row
  const renderRowCells = (category: string) => {
    const cells = [];
    
    // Render postmenstrual weeks (26-40)
    for (const week of postmenstrualWeeks) {
      // F- row: blank from 26 to 8 (all postmenstrual + postterm 1-8)
      if (category === 'F-') {
        cells.push(
          <td key={week} className="bg-white" style={{ width: '20px', height: '24px' }}></td>
        );
      }
      // AF row: blank from 26 to 5 (all postmenstrual + postterm 1-5)
      else if (category === 'AF') {
        cells.push(
          <td key={week} className="bg-white" style={{ width: '20px', height: '24px' }}></td>
        );
      }
      // Ch and PR rows: include boxes from 26 to 8 (all postmenstrual + postterm 1-8)
      else if (category === 'Ch' || category === 'PR') {
        const key = `${week}-${category}`;
        const isMarked = gridMarks[key];
        cells.push(
          <td
            key={week}
            className={`border border-gray-400 cursor-pointer hover:bg-blue-100 transition-colors ${
              isMarked ? 'bg-purple-600' : 'bg-white'
            }`}
            style={{ width: '20px', height: '24px' }}
            onClick={() => toggleCell(week, category)}
            title={`Week ${week} - ${category}`}
          ></td>
        );
      }
      // All other rows (CS, H, N): normal boxes
      else {
        const key = `${week}-${category}`;
        const isMarked = gridMarks[key];
        const isShaded = isCellShaded(week, category);
        cells.push(
          <td
            key={week}
            className={`border border-gray-400 cursor-pointer hover:bg-blue-100 transition-colors ${
              isShaded ? 'bg-gray-300' : isMarked ? 'bg-purple-600' : 'bg-white'
            }`}
            style={{ width: '20px', height: '24px' }}
            onClick={() => toggleCell(week, category)}
            title={`Week ${week} - ${category}`}
          ></td>
        );
      }
    }
    
    // Render postterm weeks (1-22)
    for (const week of posttermWeeks) {
      const weekKey = `PT${week}`;
      
      // F- row: blank from 26 to 8, boxes from 9-22
      if (category === 'F-') {
        if (week <= 8) {
          // Blank (no box)
          cells.push(
            <td key={weekKey} className="bg-white" style={{ width: '20px', height: '24px' }}></td>
          );
        } else {
          // Box from week 9 onwards
          const key = `${weekKey}-${category}`;
          const isMarked = gridMarks[key];
          const isShaded = isCellShaded(weekKey, category);
          cells.push(
            <td
              key={weekKey}
              className={`border border-gray-400 cursor-pointer hover:bg-blue-100 transition-colors ${
                isShaded ? 'bg-gray-300' : isMarked ? 'bg-purple-600' : 'bg-white'
              }`}
              style={{ width: '20px', height: '24px' }}
              onClick={() => toggleCell(weekKey, category)}
              title={`Week ${week} postterm - ${category}`}
            ></td>
          );
        }
      }
      // AF row: blank from 26 to 5, boxes from 6-22 (6-8 white, 9-15 highlighted)
      else if (category === 'AF') {
        if (week <= 5) {
          // Blank (no box)
          cells.push(
            <td key={weekKey} className="bg-white" style={{ width: '20px', height: '24px' }}></td>
          );
        } else {
          // Box from week 6 onwards
          const key = `${weekKey}-${category}`;
          const isMarked = gridMarks[key];
          const isShaded = isCellShaded(weekKey, category);
          cells.push(
            <td
              key={weekKey}
              className={`border border-gray-400 cursor-pointer hover:bg-blue-100 transition-colors ${
                isShaded ? 'bg-gray-300' : isMarked ? 'bg-purple-600' : 'bg-white'
              }`}
              style={{ width: '20px', height: '24px' }}
              onClick={() => toggleCell(weekKey, category)}
              title={`Week ${week} postterm - ${category}`}
            ></td>
          );
        }
      }
      // Ch and PR rows: boxes from 26 to 8, blank from 9-22
      else if (category === 'Ch' || category === 'PR') {
        if (week <= 8) {
          // Box for weeks 1-8
          const key = `${weekKey}-${category}`;
          const isMarked = gridMarks[key];
          cells.push(
            <td
              key={weekKey}
              className={`border border-gray-400 cursor-pointer hover:bg-blue-100 transition-colors ${
                isMarked ? 'bg-purple-600' : 'bg-white'
              }`}
              style={{ width: '20px', height: '24px' }}
              onClick={() => toggleCell(weekKey, category)}
              title={`Week ${week} postterm - ${category}`}
            ></td>
          );
        } else {
          // Blank from week 9 onwards
          cells.push(
            <td key={weekKey} className="bg-white" style={{ width: '20px', height: '24px' }}></td>
          );
        }
      }
      // All other rows (CS, H, N): normal boxes with highlighting from 9-15
      else {
        const key = `${weekKey}-${category}`;
        const isMarked = gridMarks[key];
        const isShaded = isCellShaded(weekKey, category);
        cells.push(
          <td
            key={weekKey}
            className={`border border-gray-400 cursor-pointer hover:bg-blue-100 transition-colors ${
              isShaded ? 'bg-gray-300' : isMarked ? 'bg-purple-600' : 'bg-white'
            }`}
            style={{ width: '20px', height: '24px' }}
            onClick={() => toggleCell(weekKey, category)}
            title={`Week ${week} postterm - ${category}`}
          ></td>
        );
      }
    }
    
    return cells;
  };

  // Row order: F-, AF, CS, Ch, PR, H, N
  const rowOrder = ['F-', 'AF', 'CS', 'Ch', 'PR', 'H', 'N'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-purple-500">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>General Movements Assessment</CardTitle>
              <CardDescription className="mt-2">
                Prechtl's Method on General Movement Assessment for {newbornName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="size-4 mr-2" />
              Back to Visit
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Clinical Assessment Form */}
      <Card>
        <CardContent className="p-6">
          <div className="flex gap-1">
            {/* Left Vertical Sidebar */}
            <div className="flex flex-col gap-0">
              {/* Narrow vertical strip with "NEW-BORN FOLLOW-UP RECORD" */}
              <div className="bg-purple-100 border border-purple-300 w-8 h-32 flex items-center justify-center">
                <div className="transform -rotate-90 whitespace-nowrap text-[9px] font-serif tracking-tight text-purple-900">
                  NEW-BORN FOLLOW-UP RECORD
                </div>
              </div>
              
              {/* Larger vertical label "GENERAL MOVEMENTS" */}
              <div className="bg-purple-800 border border-purple-900 w-8 flex-1 flex items-center justify-center min-h-[400px]">
                <div className="transform -rotate-90 whitespace-nowrap text-[11px] font-bold font-serif tracking-wide text-white">
                  GENERAL MOVEMENTS
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col">
              {/* Header Section */}
              <div className="mb-4 border border-gray-300 p-4 bg-gray-50">
                {/* Title */}
                <div className="text-center mb-3">
                  <h2 className="text-sm font-serif font-semibold">
                    Prechtl's Method on General Movement Assessment – Individual Developmental Trajectory
                  </h2>
                </div>

                {/* Input Fields */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-serif min-w-[120px]">Name:</span>
                    <Input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="flex-1 h-8 text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-serif min-w-[120px]">Date of birth:</span>
                    <Input
                      type="date"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      className="flex-1 h-8 text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-serif min-w-[120px]">Gestational age at birth:</span>
                    <Input
                      type="text"
                      value={gestationalAgeAtBirth}
                      onChange={(e) => setGestationalAgeAtBirth(e.target.value)}
                      className="flex-1 h-8 text-xs"
                      placeholder="weeks"
                    />
                  </div>
                </div>
              </div>

              {/* Main Content: Grid and Legend */}
              <div className="flex flex-col gap-4">
                {/* Primary Grid Table */}
                <div className="flex-1 overflow-x-auto">
                  <table className="border-collapse border border-gray-400">
                    <thead>
                      <tr>
                        <th className="border border-gray-400 text-[7px] font-serif font-normal px-1 py-2 bg-white" rowSpan={2}>
                          {/* Empty top-left corner */}
                        </th>
                        <th 
                          className="border border-gray-400 text-[8px] font-serif font-normal px-2 py-1 bg-white text-center" 
                          colSpan={15}
                        >
                          weeks postmenstrual age
                        </th>
                        <th 
                          className="border border-gray-400 text-[8px] font-serif font-normal px-2 py-1 bg-white text-center" 
                          colSpan={22}
                        >
                          weeks postterm age
                        </th>
                      </tr>
                      <tr>
                        {/* Postmenstrual weeks 26-40 */}
                        {postmenstrualWeeks.map(week => (
                          <th
                            key={week}
                            className="border border-gray-400 text-[7px] font-serif font-normal px-0.5 py-1 bg-white text-center min-w-[20px]"
                          >
                            {week}
                          </th>
                        ))}
                        {/* Postterm weeks 1-22 */}
                        {posttermWeeks.map(week => (
                          <th
                            key={`PT${week}`}
                            className="border border-gray-400 text-[7px] font-serif font-normal px-0.5 py-1 bg-white text-center min-w-[20px]"
                          >
                            {week}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {/* Render rows in order: F-, AF, CS, Ch, PR, H, N */}
                      {rowOrder.map((category) => (
                        <tr key={category}>
                          <td className="border border-gray-400 text-[9px] font-serif font-semibold px-2 py-3 bg-white text-left">
                            {category}
                          </td>
                          {renderRowCells(category)}
                        </tr>
                      ))}
                      
                      {/* Additional label row below N */}
                      <tr>
                        <td className="border border-gray-400 bg-white"></td>
                        <td 
                          className="border border-gray-400 text-[8px] font-serif font-normal text-center py-1 bg-white" 
                          colSpan={15}
                        >
                          weeks postmenstrual age
                        </td>
                        <td 
                          className="border border-gray-400 text-[8px] font-serif font-normal text-center py-1 bg-white" 
                          colSpan={22}
                        >
                          weeks postterm age
                        </td>
                      </tr>
                      
                      {/* Week numbers row */}
                      <tr>
                        <td className="border border-gray-400 bg-white"></td>
                        {/* Postmenstrual weeks 26-40 */}
                        {postmenstrualWeeks.map(week => (
                          <td
                            key={week}
                            className="border border-gray-400 text-[7px] font-serif font-normal px-0.5 py-1 bg-white text-center"
                          >
                            {week}
                          </td>
                        ))}
                        {/* Postterm weeks 1-22 */}
                        {posttermWeeks.map(week => (
                          <td
                            key={`PT${week}`}
                            className="border border-gray-400 text-[7px] font-serif font-normal px-0.5 py-1 bg-white text-center"
                          >
                            {week}
                          </td>
                        ))}
                      </tr>
                      
                      {/* Writhing Movements row */}
                      <tr>
                        <td className="border border-gray-400 bg-white"></td>
                        {/* Plain cells (no borders) for weeks 26-37 (12 cells for postmenstrual 26-37) */}
                        {postmenstrualWeeks.slice(0, 12).map((week, idx) => (
                          <td key={`wm-pm-${idx}`} className="bg-white" style={{ height: '32px' }}></td>
                        ))}
                        {/* Writhing Movements label spanning from postmenstrual 38 to postterm 8 */}
                        {/* That's 3 postmenstrual cells (38, 39, 40) + 8 postterm cells (1-8) = 11 cells */}
                        <td 
                          className="border border-gray-400 text-[9px] font-serif text-center py-2 bg-white" 
                          colSpan={11}
                        >
                          Writhing Movements
                        </td>
                        {/* FMs + or +/- for postterm weeks 6-8 is already included in Writhing Movements span */}
                        {/* FMs ++ or + for postterm weeks 9-15 (7 cells) - extends to row below */}
                        <td 
                          className="border border-gray-400 text-[8px] font-serif text-center py-2 bg-gray-300" 
                          colSpan={7}
                          rowSpan={2}
                        >
                          FMs ++ or +
                        </td>
                        {/* FMs ++ or + or +/- for postterm weeks 16-22 (7 cells) - extends to row below */}
                        <td 
                          className="border border-gray-400 text-[8px] font-serif text-center py-2 bg-white" 
                          colSpan={7}
                          rowSpan={2}
                        >
                          FMs ++ or + or +/-
                        </td>
                      </tr>
                      
                      {/* Row for FMs + or +/- below Writhing Movements */}
                      <tr>
                        <td className="border border-gray-400 bg-white"></td>
                        {/* Plain cells (no borders) for weeks 26-37 (12 cells) */}
                        {postmenstrualWeeks.slice(0, 12).map((week, idx) => (
                          <td key={`fm-pm-${idx}`} className="bg-white" style={{ height: '28px' }}></td>
                        ))}
                        {/* Plain cells (no borders) for postmenstrual 38-40 (3 cells) */}
                        {postmenstrualWeeks.slice(12).map((week, idx) => (
                          <td key={`fm-pm2-${idx}`} className="bg-white"></td>
                        ))}
                        {/* Plain cells (no borders) for postterm 1-5 (5 cells) */}
                        {posttermWeeks.slice(0, 5).map((week, idx) => (
                          <td key={`fm-pt1-${idx}`} className="bg-white"></td>
                        ))}
                        {/* FMs + or +/- for postterm weeks 6-8 (3 cells) */}
                        <td 
                          className="border border-gray-400 text-[8px] font-serif text-center py-2 bg-white" 
                          colSpan={3}
                        >
                          FMs + or +/-
                        </td>
                        {/* FMs ++ or + and FMs ++ or + or +/- span here from row above (rowSpan) */}
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Legend Below Table */}
                <div className="text-xs font-serif leading-tight space-y-2 border border-gray-300 p-4 bg-gray-50">
                  <p className="font-semibold mb-2 text-sm">Movement Quality Key:</p>
                  <div className="space-y-1.5">
                    <p><span className="font-semibold">N</span>, normal age-specific GMs; <span className="font-semibold">FMs</span>, fidgety movements; <span className="font-semibold">H</span>, hypokinesis (no GMs during the recording); <span className="font-semibold">PR</span>, poor repertoire of GMs; <span className="font-semibold">Ch</span>, chaotic GMs; <span className="font-semibold">CS</span>, cramped-synchronised GMs; <span className="font-semibold">AF</span>, abnormal fidgety movements; <span className="font-semibold">F-</span>, absence of fidgety movements.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg">
          <Save className="size-4 mr-2" />
          Save Assessment
        </Button>
      </div>
    </div>
  );
}