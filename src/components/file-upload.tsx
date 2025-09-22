"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Upload, Check, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

interface FileUploadProps {
  onFileUpload?: (file: File) => void;
  isUploading?: boolean;
}

export default function FileUpload({
  onFileUpload = () => {},
  isUploading = false,
}: FileUploadProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setError(null);
    setSuccess(false);

    if (!file) return;

    // Check if file is a PDF
    if (file.type !== "application/pdf") {
      setError("Please upload a PDF file");
      return;
    }

    // Check file size (limit to 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("File size should be less than 10MB");
      return;
    }

    // Handle successful validation
    setSuccess(true);
    onFileUpload(file);

    // Reset file input
    event.target.value = "";
  };

  return (
    <div className="w-full p-4 bg-background border-b">
      <div className="flex flex-col items-center gap-2">
        <input
          type="file"
          accept=".pdf"
          id="pdf-upload"
          onChange={handleFileChange}
          className="hidden"
          disabled={isUploading}
        />
        <label htmlFor="pdf-upload">
          <Button
            size="lg"
            className="w-full flex items-center gap-2"
            disabled={isUploading}
          >
            {isUploading ? (
              <>
                <span className="animate-spin mr-2">
                  <Upload size={20} />
                </span>
                Uploading...
              </>
            ) : (
              <>
                <Upload size={20} />
                Upload PDF
              </>
            )}
          </Button>
        </label>

        {error && (
          <Alert variant="destructive" className="mt-2">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && !isUploading && !error && (
          <Alert className="mt-2 bg-green-50 text-green-800 border-green-200">
            <Check className="h-4 w-4" />
            <AlertDescription>File uploaded successfully!</AlertDescription>
          </Alert>
        )}

        <p className="text-xs text-muted-foreground mt-1">
          Max file size: 10MB. PDF files only.
        </p>
      </div>
    </div>
  );
}
