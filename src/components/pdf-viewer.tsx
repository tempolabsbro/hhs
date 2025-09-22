"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowLeft, Download, Trash2, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Slider } from "./ui/slider";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";

interface PDFViewerProps {
  pdfUrl?: string;
  fileName?: string;
  onClose?: () => void;
  onDelete?: () => void;
}

export default function PDFViewer({
  pdfUrl = "https://arxiv.org/pdf/1706.03762.pdf",
  fileName = "Sample PDF Document.pdf",
  onClose = () => {},
  onDelete = () => {},
}: PDFViewerProps) {
  const [scale, setScale] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const viewerRef = useRef<HTMLDivElement>(null);

  // This would be replaced with actual PDF.js implementation
  useEffect(() => {
    // Simulate PDF loading
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTotalPages(10); // Mock total pages
    }, 1000);

    return () => clearTimeout(timer);
  }, [pdfUrl]);

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.25, 0.5));
  };

  const handleDownload = () => {
    // In a real implementation, this would trigger the download of the PDF
    window.open(pdfUrl, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={onClose}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="truncate max-w-[200px]">
            <h2 className="text-sm font-medium">{fileName}</h2>
            <p className="text-xs text-muted-foreground">{`Page ${currentPage} of ${totalPages}`}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={handleZoomOut}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-xs w-12 text-center">
            {Math.round(scale * 100)}%
          </span>
          <Button variant="ghost" size="icon" onClick={handleZoomIn}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={handleDownload}>
            <Download className="h-4 w-4" />
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="icon">
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete PDF</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete this PDF? This action cannot
                  be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={onDelete}
                  className="bg-destructive text-destructive-foreground"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* PDF Viewer */}
      <div className="flex-1 overflow-auto bg-muted/20 p-4" ref={viewerRef}>
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-pulse text-center">
              <div className="h-8 w-8 rounded-full bg-muted mx-auto mb-2"></div>
              <p className="text-sm text-muted-foreground">Loading PDF...</p>
            </div>
          </div>
        ) : (
          <div
            className="mx-auto transition-transform"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: "top center",
              maxWidth: "100%",
            }}
          >
            {/* This would be replaced with actual PDF.js rendered pages */}
            {Array.from({ length: totalPages }).map((_, index) => (
              <Card
                key={index}
                className="mb-4 p-4 bg-white shadow-md w-full max-w-md mx-auto aspect-[3/4] flex items-center justify-center"
                onClick={() => setCurrentPage(index + 1)}
              >
                <div className="text-center">
                  <p className="text-muted-foreground">Page {index + 1}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    PDF content would render here
                  </p>
                  <div className="mt-4 h-40 bg-muted/30 rounded flex items-center justify-center">
                    <p className="text-xs text-muted-foreground">
                      PDF Content Placeholder
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Page Navigation */}
      <div className="p-4 border-t flex items-center gap-4">
        <span className="text-xs text-muted-foreground w-12">
          {currentPage}
        </span>
        <Slider
          value={[currentPage]}
          min={1}
          max={totalPages}
          step={1}
          className="flex-1"
          onValueChange={(value) => setCurrentPage(value[0])}
        />
        <span className="text-xs text-muted-foreground w-12 text-right">
          {totalPages}
        </span>
      </div>
    </div>
  );
}
