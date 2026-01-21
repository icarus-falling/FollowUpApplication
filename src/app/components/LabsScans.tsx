import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save, Plus, Trash2, Upload, FileText, Eye, X, Scan } from 'lucide-react';
import { AppContextType } from '../App';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';

type LabsScansProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

type ScanUpload = {
  id: string;
  name: string;
  file: File | null;
  fileUrl: string | null;
  notes: string;
  uploadDate: string;
};

export function LabsScans({ context, newbornId, newbornName, onBack }: LabsScansProps) {
  const [scans, setScans] = useState<ScanUpload[]>([]);
  const [viewingFile, setViewingFile] = useState<{ url: string; name: string } | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);

  const handleAddScan = () => {
    const newScan: ScanUpload = {
      id: `scan-${Date.now()}`,
      name: '',
      file: null,
      fileUrl: null,
      notes: '',
      uploadDate: new Date().toISOString().split('T')[0] // Auto-fill today's date
    };
    setScans([...scans, newScan]);
  };

  const handleRemoveScan = (id: string) => {
    setScans(scans.filter(scan => scan.id !== id));
    toast.success('Scan removed');
  };

  const handleFileUpload = (scanId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    // Check file type
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg', 'application/dicom'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Only PDF, DICOM, and image files are allowed');
      return;
    }

    // Create a URL for the file
    const fileUrl = URL.createObjectURL(file);

    setScans(scans.map(scan => 
      scan.id === scanId 
        ? { ...scan, file, fileUrl, name: scan.name || file.name }
        : scan
    ));

    toast.success('File uploaded successfully');
  };

  const handleViewFile = (url: string, name: string) => {
    setViewingFile({ url, name });
    setShowViewDialog(true);
  };

  const handleUpdateScan = (scanId: string, field: keyof ScanUpload, value: string) => {
    setScans(scans.map(scan => 
      scan.id === scanId 
        ? { ...scan, [field]: value }
        : scan
    ));
  };

  const handleSave = () => {
    // Validate that all scans have files
    const invalidScans = scans.filter(scan => !scan.file);
    if (invalidScans.length > 0) {
      toast.error('Please upload files for all scan entries or remove empty entries');
      return;
    }

    // Save each scan to the context
    scans.forEach(scan => {
      if (scan.file && scan.fileUrl) {
        const labScanRecord = {
          id: scan.id,
          newbornId,
          newbornName,
          name: scan.name,
          fileName: scan.file.name,
          fileUrl: scan.fileUrl,
          fileType: scan.file.type,
          fileSize: scan.file.size,
          notes: scan.notes,
          uploadDate: scan.uploadDate,
          uploadedBy: context.currentUser?.name || '',
          uploadedAt: new Date().toISOString()
        };
        
        // Add to context if not already there
        const existingIndex = context.labsScanRecords.findIndex(r => r.id === scan.id);
        if (existingIndex === -1) {
          context.labsScanRecords.push(labScanRecord);
        } else {
          context.labsScanRecords[existingIndex] = labScanRecord;
        }
      }
    });

    // Add audit log
    context.auditLogs.push({
      id: `log-${Date.now()}`,
      userId: context.currentUser?.id || '',
      userRole: context.currentUser?.role || 'doctor',
      userName: context.currentUser?.name || '',
      actionType: 'labs-scans-saved',
      actionDetails: `Saved ${scans.length} lab/scan record(s) for ${newbornName}`,
      relatedEntityId: newbornId,
      relatedEntityType: 'newborn',
      timestamp: new Date().toISOString()
    });

    toast.success('Labs & Scans data saved successfully');
    onBack();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-teal-500">
        <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Scan className="size-5 text-teal-600" />
                Labs and Scans
              </CardTitle>
              <CardDescription className="mt-2">
                Upload scans, tests, and imaging for {newbornName}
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

      {/* Add Scan Button */}
      <div className="flex justify-start">
        <Button onClick={handleAddScan} variant="outline">
          <Plus className="size-4 mr-2" />
          Add Lab/Scan
        </Button>
      </div>

      {/* Scans List */}
      {scans.length === 0 ? (
        <Card>
          <CardContent className="py-12 flex flex-col items-center justify-center text-center">
            <Scan className="size-16 text-gray-300 mb-4" />
            <p className="text-gray-500 mb-2">No labs or scans added yet</p>
            <p className="text-sm text-gray-400 mb-4">
              Click "Add Lab/Scan" to upload test results and imaging
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {scans.map((scan, index) => (
            <Card key={scan.id} className="border-2 border-teal-100">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">
                    Lab/Scan #{index + 1}
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveScan(scan.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="size-4 mr-1" />
                    Remove
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Test/Scan Name */}
                <div className="space-y-2">
                  <Label htmlFor={`name-${scan.id}`}>Test/Scan Name</Label>
                  <Input
                    id={`name-${scan.id}`}
                    value={scan.name}
                    onChange={(e) => handleUpdateScan(scan.id, 'name', e.target.value)}
                    placeholder="e.g., Brain MRI, Blood Test, CT Scan"
                    className="bg-gray-50"
                  />
                </div>

                {/* Upload Date (Auto-filled, read-only) */}
                <div className="space-y-2">
                  <Label htmlFor={`date-${scan.id}`}>Upload Date</Label>
                  <Input
                    id={`date-${scan.id}`}
                    type="date"
                    value={scan.uploadDate}
                    readOnly
                    className="bg-gray-100 cursor-not-allowed"
                  />
                </div>

                {/* File Upload */}
                <div className="space-y-2">
                  <Label>Upload File</Label>
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer flex-1">
                      <input
                        type="file"
                        onChange={(e) => handleFileUpload(scan.id, e)}
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png,.dcm"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        asChild
                      >
                        <span>
                          <Upload className="size-4 mr-2" />
                          {scan.file ? 'Change File' : 'Choose File'}
                        </span>
                      </Button>
                    </label>
                    {scan.fileUrl && (
                      <>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewFile(scan.fileUrl!, scan.name || 'Scan')}
                        >
                          <Eye className="size-4 mr-1" />
                          View
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => {
                            setScans(scans.map(s => 
                              s.id === scan.id 
                                ? { ...s, file: null, fileUrl: null }
                                : s
                            ));
                            toast.success('File removed');
                          }}
                        >
                          <X className="size-4" />
                        </Button>
                      </>
                    )}
                  </div>
                  {scan.file && (
                    <p className="text-sm text-gray-600 flex items-center gap-2">
                      <FileText className="size-4" />
                      {scan.file.name} ({(scan.file.size / 1024 / 1024).toFixed(2)} MB)
                    </p>
                  )}
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor={`notes-${scan.id}`}>Notes</Label>
                  <Textarea
                    id={`notes-${scan.id}`}
                    value={scan.notes}
                    onChange={(e) => handleUpdateScan(scan.id, 'notes', e.target.value)}
                    placeholder="Add notes about this test/scan (findings, observations, recommendations, etc.)"
                    className="min-h-[100px] bg-gray-50"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Instructions */}
      <Card>
        <CardContent className="pt-6">
          <div className="p-3 bg-teal-50 border border-teal-200 rounded text-sm text-teal-900">
            <p className="font-medium mb-1">Instructions:</p>
            <ul className="list-disc list-inside space-y-1 text-teal-800">
              <li>Click "Add Lab/Scan" to create a new upload entry</li>
              <li>Upload date is automatically set to today's date</li>
              <li>Upload PDF, DICOM, or image files (max 10MB per file)</li>
              <li>Add detailed notes for each test or scan</li>
              <li>Click "View" to preview uploaded files</li>
              <li>Click "Save All" to save all changes</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* File Viewer Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>View File: {viewingFile?.name}</DialogTitle>
            <DialogDescription>
              Preview of uploaded file
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 overflow-auto max-h-[70vh]">
            {viewingFile?.url && (
              <iframe
                src={viewingFile.url}
                className="w-full h-[600px] border rounded"
                title="File preview"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}