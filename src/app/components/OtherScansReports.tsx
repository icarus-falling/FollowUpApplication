import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft, FileText, Eye } from 'lucide-react';
import { AppContextType } from '../App';
import { format } from 'date-fns';
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';

type OtherScansReportsProps = {
  context: AppContextType;
  newbornId: string;
  newbornName: string;
  onBack: () => void;
};

export function OtherScansReports({ context, newbornId, newbornName, onBack }: OtherScansReportsProps) {
  const [viewingFile, setViewingFile] = useState<{ url: string; name: string } | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);

  const records = context.labsScanRecords
    .filter(r => r.newbornId === newbornId)
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());

  const handleViewFile = (url: string, name: string) => {
    setViewingFile({ url, name });
    setShowViewDialog(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-indigo-500">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileText className="size-5 text-indigo-600" />
                Other Scans and Reports
              </CardTitle>
              <CardDescription className="mt-2">
                All uploaded laboratory tests and imaging scans for {newbornName}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="size-4 mr-2" />
              Back
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Records List */}
      {records.length === 0 ? (
        <Card>
          <CardContent className="py-12 flex flex-col items-center justify-center text-center">
            <FileText className="size-16 text-gray-300 mb-4" />
            <p className="text-gray-500 mb-2">No labs or scans uploaded yet</p>
            <p className="text-sm text-gray-400">
              Labs and scans will appear here once they are uploaded through the Labs & Scans section
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {records.map((record) => (
            <Card key={record.id} className="border-2 border-indigo-100 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="size-5 text-indigo-600 flex-shrink-0" />
                      <h3 className="font-semibold text-lg truncate">{record.name}</h3>
                    </div>
                    
                    <div className="space-y-1 text-sm text-gray-600">
                      <p className="flex items-center gap-2">
                        <span className="font-medium">File:</span>
                        <span className="truncate">{record.fileName}</span>
                      </p>
                      <p>
                        <span className="font-medium">Size:</span> {(record.fileSize / 1024 / 1024).toFixed(2)} MB
                      </p>
                      <p>
                        <span className="font-medium">Uploaded:</span> {format(new Date(record.uploadDate), 'MMM d, yyyy')}
                      </p>
                      <p>
                        <span className="font-medium">Uploaded by:</span> {record.uploadedBy}
                      </p>
                      <p>
                        <span className="font-medium">Uploaded at:</span> {format(new Date(record.uploadedAt), 'MMM d, yyyy h:mm a')}
                      </p>
                    </div>
                    
                    {record.notes && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm font-medium text-gray-700 mb-1">Notes:</p>
                        <p className="text-sm text-gray-600">{record.notes}</p>
                      </div>
                    )}
                  </div>
                  
                  <Button
                    variant="default"
                    size="lg"
                    onClick={() => handleViewFile(record.fileUrl, record.name)}
                    className="flex-shrink-0"
                  >
                    <Eye className="size-4 mr-2" />
                    View
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Info Card */}
      {records.length > 0 && (
        <Card>
          <CardContent className="pt-6">
            <div className="p-3 bg-indigo-50 border border-indigo-200 rounded text-sm text-indigo-900">
              <p className="font-medium mb-1">Information:</p>
              <ul className="list-disc list-inside space-y-1 text-indigo-800">
                <li>All uploaded labs and scans are displayed here with full details</li>
                <li>Click "View" to open and preview any file</li>
                <li>Files are sorted by upload date (newest first)</li>
                <li>To add new labs or scans, use the "Labs & Scans" section in the visit workflow</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      {/* View File Dialog */}
      {showViewDialog && viewingFile && (
        <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="size-5 text-indigo-600" />
                {viewingFile.name}
              </DialogTitle>
              <DialogDescription className="mt-2">
                View the uploaded file for {newbornName}
              </DialogDescription>
            </DialogHeader>
            <iframe
              src={viewingFile.url}
              className="w-full h-[500px] border-0"
              title={viewingFile.name}
            />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}