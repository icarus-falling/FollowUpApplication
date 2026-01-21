import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save, Plus, Trash2, Upload, FileText, Eye, X } from 'lucide-react';
import { AppContextType } from '../App';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';

type LabsImagingProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

type UploadedFile = {
  name: string;
  url: string;
  uploadDate: string;
};

export function LabsImaging({ context, newbornId, newbornName, onBack }: LabsImagingProps) {
  // State for Neuroimaging table
  const [neuroDates, setNeuroDates] = useState(['', '', '', '', '']);
  const [neuroData, setNeuroData] = useState({
    usg: ['', '', '', '', ''],
    mri: ['', '', '', '', ''],
    eeg: ['', '', '', '', ''],
    others: ['', '', '', '', '']
  });
  const [labsReadmission, setLabsReadmission] = useState('');

  // State for Blood Tests table (6 columns initially, can add more rows)
  const [bloodTestDates, setBloodTestDates] = useState(['', '', '', '', '', '']);
  const [bloodTestLabels, setBloodTestLabels] = useState(['', '', '', '']); // Editable test names
  const [bloodTestRows, setBloodTestRows] = useState([
    ['', '', '', '', '', ''],
    ['', '', '', '', '', ''],
    ['', '', '', '', '', ''],
    ['', '', '', '', '', '']
  ]);

  // State for file uploads - Blood Tests
  const [bloodTestFiles, setBloodTestFiles] = useState<(UploadedFile | null)[][]>(
    Array(4).fill(null).map(() => Array(6).fill(null))
  );

  // State for file uploads - Neuroimaging
  const [neuroFiles, setNeuroFiles] = useState<{
    usg: (UploadedFile | null)[],
    mri: (UploadedFile | null)[],
    eeg: (UploadedFile | null)[],
    others: (UploadedFile | null)[]
  }>({
    usg: Array(5).fill(null),
    mri: Array(5).fill(null),
    eeg: Array(5).fill(null),
    others: Array(5).fill(null)
  });

  // State for viewing files
  const [viewingFile, setViewingFile] = useState<UploadedFile | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);

  const handleNeuroDateChange = (colIndex: number, value: string) => {
    setNeuroDates(prev => prev.map((v, i) => i === colIndex ? value : v));
  };

  const handleNeuroChange = (row: keyof typeof neuroData, colIndex: number, value: string) => {
    setNeuroData(prev => ({
      ...prev,
      [row]: prev[row].map((v, i) => i === colIndex ? value : v)
    }));
  };

  const handleBloodTestDateChange = (colIndex: number, value: string) => {
    setBloodTestDates(prev => prev.map((v, i) => i === colIndex ? value : v));
  };

  const handleBloodTestLabelChange = (rowIndex: number, value: string) => {
    setBloodTestLabels(prev => prev.map((v, i) => i === rowIndex ? value : v));
  };

  const handleBloodTestChange = (rowIndex: number, colIndex: number, value: string) => {
    setBloodTestRows(prev => prev.map((row, i) => 
      i === rowIndex ? row.map((v, j) => j === colIndex ? value : v) : row
    ));
  };

  const handleAddBloodTestRow = () => {
    setBloodTestRows(prev => [...prev, ['', '', '', '', '', '']]);
    setBloodTestLabels(prev => [...prev, '']);
    setBloodTestFiles(prev => [...prev, Array(6).fill(null)]);
  };

  const handleRemoveBloodTestRow = (rowIndex: number) => {
    setBloodTestRows(prev => prev.filter((_, i) => i !== rowIndex));
    setBloodTestLabels(prev => prev.filter((_, i) => i !== rowIndex));
    setBloodTestFiles(prev => prev.filter((_, i) => i !== rowIndex));
  };

  // File upload handlers
  const handleBloodTestFileUpload = (rowIndex: number, colIndex: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    // Check file type
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Only PDF and image files are allowed');
      return;
    }

    // Create a URL for the file
    const fileUrl = URL.createObjectURL(file);
    const uploadedFile: UploadedFile = {
      name: file.name,
      url: fileUrl,
      uploadDate: new Date().toISOString()
    };

    setBloodTestFiles(prev => {
      const newFiles = [...prev];
      if (!newFiles[rowIndex]) {
        newFiles[rowIndex] = Array(6).fill(null);
      }
      newFiles[rowIndex][colIndex] = uploadedFile;
      return newFiles;
    });

    toast.success('File uploaded successfully');
  };

  const handleNeuroFileUpload = (row: keyof typeof neuroData, colIndex: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    // Check file type
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Only PDF and image files are allowed');
      return;
    }

    // Create a URL for the file
    const fileUrl = URL.createObjectURL(file);
    const uploadedFile: UploadedFile = {
      name: file.name,
      url: fileUrl,
      uploadDate: new Date().toISOString()
    };

    setNeuroFiles(prev => ({
      ...prev,
      [row]: prev[row].map((f, i) => i === colIndex ? uploadedFile : f)
    }));

    toast.success('File uploaded successfully');
  };

  const handleViewFile = (file: UploadedFile) => {
    setViewingFile(file);
    setShowViewDialog(true);
  };

  const handleRemoveBloodTestFile = (rowIndex: number, colIndex: number) => {
    setBloodTestFiles(prev => {
      const newFiles = [...prev];
      if (newFiles[rowIndex]) {
        newFiles[rowIndex][colIndex] = null;
      }
      return newFiles;
    });
    toast.success('File removed');
  };

  const handleRemoveNeuroFile = (row: keyof typeof neuroData, colIndex: number) => {
    setNeuroFiles(prev => ({
      ...prev,
      [row]: prev[row].map((f, i) => i === colIndex ? null : f)
    }));
    toast.success('File removed');
  };

  const handleSave = () => {
    toast.success('Labs & Imaging data saved successfully');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-indigo-500">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                Relevant Labs & Imaging
              </CardTitle>
              <CardDescription className="mt-2">
                Laboratory tests and imaging records for {newbornName}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="default" onClick={handleSave}>
                <Save className="size-4 mr-2" />
                Save All
              </Button>
              <Button variant="outline" onClick={onBack}>
                <ArrowLeft className="size-4 mr-2" />
                Back
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Relevant Blood Tests at Follow-up */}
      <Card>
        <CardHeader>
          <CardTitle>Relevant Blood Tests at Follow-up</CardTitle>
          <CardDescription>
            Record blood test results during follow-up visits
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-400">
              <thead>
                <tr>
                  <th className="border border-gray-400 px-3 py-2 bg-gray-100 text-left font-semibold min-w-[120px]">
                    Date
                  </th>
                  {bloodTestDates.map((date, colIndex) => (
                    <th key={`header-${colIndex}`} className="border border-gray-400 px-3 py-2 bg-gray-50 min-w-[150px]">
                      <Input
                        type="date"
                        value={date}
                        onChange={(e) => handleBloodTestDateChange(colIndex, e.target.value)}
                        className="text-sm h-8 border-gray-300"
                        placeholder="Select date"
                      />
                    </th>
                  ))}
                  <th className="border border-gray-400 px-2 py-2 bg-gray-100 w-20">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {bloodTestRows.map((row, rowIndex) => (
                  <tr key={`row-${rowIndex}`}>
                    <td className="border border-gray-400 px-2 py-2 bg-gray-50">
                      <Input
                        value={bloodTestLabels[rowIndex]}
                        onChange={(e) => handleBloodTestLabelChange(rowIndex, e.target.value)}
                        className="text-sm h-8 border-gray-300"
                        placeholder="Test name"
                      />
                    </td>
                    {row.map((cell, colIndex) => (
                      <td key={`cell-${rowIndex}-${colIndex}`} className="border border-gray-400 px-2 py-2">
                        <Input
                          value={cell}
                          onChange={(e) => handleBloodTestChange(rowIndex, colIndex, e.target.value)}
                          className="text-sm h-8 border-gray-300 mb-2"
                          placeholder="Enter results"
                        />
                        <div className="flex items-center gap-1">
                          <label className="cursor-pointer">
                            <input
                              type="file"
                              onChange={(e) => handleBloodTestFileUpload(rowIndex, colIndex, e)}
                              className="hidden"
                              accept=".pdf,.jpg,.jpeg,.png"
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="h-7 text-xs"
                              asChild
                            >
                              <span>
                                <Upload className="size-3 mr-1" />
                                {bloodTestFiles[rowIndex]?.[colIndex] ? 'Change' : 'Upload'}
                              </span>
                            </Button>
                          </label>
                          {bloodTestFiles[rowIndex]?.[colIndex] && (
                            <>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-7 text-xs"
                                onClick={() => handleViewFile(bloodTestFiles[rowIndex][colIndex]!)}
                              >
                                <Eye className="size-3 mr-1" />
                                View
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-7 text-xs text-red-600 hover:text-red-700"
                                onClick={() => handleRemoveBloodTestFile(rowIndex, colIndex)}
                              >
                                <X className="size-3" />
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    ))}
                    <td className="border border-gray-400 px-2 py-2 text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveBloodTestRow(rowIndex)}
                        disabled={bloodTestRows.length === 1}
                      >
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddBloodTestRow}
            >
              <Plus className="size-4 mr-2" />
              Add Row
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Neuroimaging at Follow-up */}
      <Card>
        <CardHeader>
          <CardTitle>Neuroimaging at Follow-up</CardTitle>
          <CardDescription>
            Record neuroimaging studies performed during follow-up
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-400">
              <thead>
                <tr>
                  <th className="border border-gray-400 px-3 py-2 bg-gray-100 text-left font-semibold min-w-[150px]">
                    Date
                  </th>
                  {neuroDates.map((date, colIndex) => (
                    <th key={`neuro-header-${colIndex}`} className="border border-gray-400 px-2 py-2 bg-gray-50 min-w-[150px]">
                      <Input
                        type="date"
                        value={date}
                        onChange={(e) => handleNeuroDateChange(colIndex, e.target.value)}
                        className="text-sm h-8 border-gray-300"
                        placeholder="Select date"
                      />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* USG Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 bg-gray-100 font-medium text-sm">
                    USG
                  </td>
                  {neuroData.usg.map((value, colIndex) => (
                    <td key={`usg-${colIndex}`} className="border border-gray-400 px-2 py-2">
                      <Input
                        value={value}
                        onChange={(e) => handleNeuroChange('usg', colIndex, e.target.value)}
                        className="text-sm h-8 border-gray-300 mb-2"
                        placeholder=""
                      />
                      <div className="flex items-center gap-1">
                        <label className="cursor-pointer">
                          <input
                            type="file"
                            onChange={(e) => handleNeuroFileUpload('usg', colIndex, e)}
                            className="hidden"
                            accept=".pdf,.jpg,.jpeg,.png"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs"
                            asChild
                          >
                            <span>
                              <Upload className="size-3 mr-1" />
                              {neuroFiles.usg[colIndex] ? 'Change' : 'Upload'}
                            </span>
                          </Button>
                        </label>
                        {neuroFiles.usg[colIndex] && (
                          <>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs"
                              onClick={() => handleViewFile(neuroFiles.usg[colIndex]!)}
                            >
                              <Eye className="size-3 mr-1" />
                              View
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs text-red-600 hover:text-red-700"
                              onClick={() => handleRemoveNeuroFile('usg', colIndex)}
                            >
                              <X className="size-3" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* MRI Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 bg-gray-100 font-medium text-sm">
                    MRI
                  </td>
                  {neuroData.mri.map((value, colIndex) => (
                    <td key={`mri-${colIndex}`} className="border border-gray-400 px-2 py-2">
                      <Input
                        value={value}
                        onChange={(e) => handleNeuroChange('mri', colIndex, e.target.value)}
                        className="text-sm h-8 border-gray-300 mb-2"
                        placeholder=""
                      />
                      <div className="flex items-center gap-1">
                        <label className="cursor-pointer">
                          <input
                            type="file"
                            onChange={(e) => handleNeuroFileUpload('mri', colIndex, e)}
                            className="hidden"
                            accept=".pdf,.jpg,.jpeg,.png"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs"
                            asChild
                          >
                            <span>
                              <Upload className="size-3 mr-1" />
                              {neuroFiles.mri[colIndex] ? 'Change' : 'Upload'}
                            </span>
                          </Button>
                        </label>
                        {neuroFiles.mri[colIndex] && (
                          <>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs"
                              onClick={() => handleViewFile(neuroFiles.mri[colIndex]!)}
                            >
                              <Eye className="size-3 mr-1" />
                              View
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs text-red-600 hover:text-red-700"
                              onClick={() => handleRemoveNeuroFile('mri', colIndex)}
                            >
                              <X className="size-3" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* EEG Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 bg-gray-100 font-medium text-sm">
                    EEG
                  </td>
                  {neuroData.eeg.map((value, colIndex) => (
                    <td key={`eeg-${colIndex}`} className="border border-gray-400 px-2 py-2">
                      <Input
                        value={value}
                        onChange={(e) => handleNeuroChange('eeg', colIndex, e.target.value)}
                        className="text-sm h-8 border-gray-300 mb-2"
                        placeholder=""
                      />
                      <div className="flex items-center gap-1">
                        <label className="cursor-pointer">
                          <input
                            type="file"
                            onChange={(e) => handleNeuroFileUpload('eeg', colIndex, e)}
                            className="hidden"
                            accept=".pdf,.jpg,.jpeg,.png"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs"
                            asChild
                          >
                            <span>
                              <Upload className="size-3 mr-1" />
                              {neuroFiles.eeg[colIndex] ? 'Change' : 'Upload'}
                            </span>
                          </Button>
                        </label>
                        {neuroFiles.eeg[colIndex] && (
                          <>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs"
                              onClick={() => handleViewFile(neuroFiles.eeg[colIndex]!)}
                            >
                              <Eye className="size-3 mr-1" />
                              View
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs text-red-600 hover:text-red-700"
                              onClick={() => handleRemoveNeuroFile('eeg', colIndex)}
                            >
                              <X className="size-3" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Others Row */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 bg-gray-100 font-medium text-sm">
                    Others
                  </td>
                  {neuroData.others.map((value, colIndex) => (
                    <td key={`others-${colIndex}`} className="border border-gray-400 px-2 py-2">
                      <Input
                        value={value}
                        onChange={(e) => handleNeuroChange('others', colIndex, e.target.value)}
                        className="text-sm h-8 border-gray-300 mb-2"
                        placeholder=""
                      />
                      <div className="flex items-center gap-1">
                        <label className="cursor-pointer">
                          <input
                            type="file"
                            onChange={(e) => handleNeuroFileUpload('others', colIndex, e)}
                            className="hidden"
                            accept=".pdf,.jpg,.jpeg,.png"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs"
                            asChild
                          >
                            <span>
                              <Upload className="size-3 mr-1" />
                              {neuroFiles.others[colIndex] ? 'Change' : 'Upload'}
                            </span>
                          </Button>
                        </label>
                        {neuroFiles.others[colIndex] && (
                          <>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs"
                              onClick={() => handleViewFile(neuroFiles.others[colIndex]!)}
                            >
                              <Eye className="size-3 mr-1" />
                              View
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs text-red-600 hover:text-red-700"
                              onClick={() => handleRemoveNeuroFile('others', colIndex)}
                            >
                              <X className="size-3" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Labs at Re-admission Row - Single Text Box */}
                <tr>
                  <td className="border border-gray-400 px-3 py-2 bg-gray-100 font-medium text-sm">
                    Labs at Re-admission
                  </td>
                  <td colSpan={5} className="border border-gray-400 px-2 py-2">
                    <Textarea
                      value={labsReadmission}
                      onChange={(e) => setLabsReadmission(e.target.value)}
                      className="w-full min-h-[60px] resize-y border-gray-300"
                      placeholder="Enter lab results at re-admission..."
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card>
        <CardContent className="pt-6">
          <div className="p-3 bg-indigo-50 border border-indigo-200 rounded text-sm text-indigo-900">
            <p className="font-medium mb-1">Instructions:</p>
            <ul className="list-disc list-inside space-y-1 text-indigo-800">
              <li>Each column represents a different follow-up visit</li>
              <li>Enter the date in the Blood Tests table header for each visit</li>
              <li>Fill in test results and imaging findings as applicable</li>
              <li>Upload PDF or image files (max 5MB) for test reports and scans</li>
              <li>Click "View" to preview uploaded files</li>
              <li>All fields are optional - enter data only when available</li>
              <li>Click "Save All" to save all changes</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* File Viewer Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>View File</DialogTitle>
            <DialogDescription>
              {viewingFile?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 overflow-auto max-h-[70vh]">
            {viewingFile && (
              <div className="flex items-center justify-center bg-gray-100 rounded p-4">
                {viewingFile.name.toLowerCase().endsWith('.pdf') ? (
                  <iframe
                    src={viewingFile.url}
                    className="w-full h-[600px] border-0"
                    title="PDF Viewer"
                  />
                ) : (
                  <img
                    src={viewingFile.url}
                    alt={viewingFile.name}
                    className="max-w-full h-auto rounded"
                  />
                )}
              </div>
            )}
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <p className="text-sm text-gray-500">
              Uploaded: {viewingFile && new Date(viewingFile.uploadDate).toLocaleString()}
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  if (viewingFile) {
                    const link = document.createElement('a');
                    link.href = viewingFile.url;
                    link.download = viewingFile.name;
                    link.click();
                  }
                }}
              >
                <FileText className="size-4 mr-2" />
                Download
              </Button>
              <Button variant="default" onClick={() => setShowViewDialog(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}