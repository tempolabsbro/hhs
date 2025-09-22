"use client";

import React, { useState } from "react";
import { ScrollArea } from "./ui/scroll-area";
import PdfCard from "./pdf-card";

interface PdfFile {
  id: string;
  name: string;
  thumbnail: string;
  dateAdded: string;
  size: string;
}

interface PdfListProps {
  files?: PdfFile[];
  onSelectPdf?: (file: PdfFile) => void;
}

export function PdfList({
  files = defaultFiles,
  onSelectPdf = () => {},
}: PdfListProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="w-full h-full bg-background flex flex-col">
      {/* Search input */}
      <div className="p-4 sticky top-0 z-10">
        <input
          type="text"
          placeholder="Search PDFs..."
          className="w-full p-2 rounded-md border border-input bg-background"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* PDF grid */}
      <ScrollArea className="flex-1 px-4 pb-4">
        {filteredFiles.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {filteredFiles.map((file) => (
              <PdfCard
                key={file.id}
                file={file}
                onClick={() => onSelectPdf(file)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[50vh] text-center">
            <div className="text-6xl mb-4">📄</div>
            {searchTerm ? (
              <p className="text-muted-foreground">No PDFs match your search</p>
            ) : (
              <>
                <p className="text-xl font-medium">No PDFs yet</p>
                <p className="text-muted-foreground mt-2">
                  Upload your first PDF to get started
                </p>
              </>
            )}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}

// Default mock data
const defaultFiles: PdfFile[] = [
  {
    id: "1",
    name: "Project Proposal.pdf",
    thumbnail: "https://api.dicebear.com/7.x/avataaars/svg?seed=pdf1",
    dateAdded: "2023-05-15",
    size: "2.4 MB",
  },
  {
    id: "2",
    name: "Financial Report Q2.pdf",
    thumbnail: "https://api.dicebear.com/7.x/avataaars/svg?seed=pdf2",
    dateAdded: "2023-05-10",
    size: "3.7 MB",
  },
  {
    id: "3",
    name: "User Manual.pdf",
    thumbnail: "https://api.dicebear.com/7.x/avataaars/svg?seed=pdf3",
    dateAdded: "2023-05-05",
    size: "5.1 MB",
  },
  {
    id: "4",
    name: "Meeting Notes.pdf",
    thumbnail: "https://api.dicebear.com/7.x/avataaars/svg?seed=pdf4",
    dateAdded: "2023-05-01",
    size: "1.2 MB",
  },
  {
    id: "5",
    name: "Product Roadmap.pdf",
    thumbnail: "https://api.dicebear.com/7.x/avataaars/svg?seed=pdf5",
    dateAdded: "2023-04-28",
    size: "4.5 MB",
  },
  {
    id: "6",
    name: "Research Paper.pdf",
    thumbnail: "https://api.dicebear.com/7.x/avataaars/svg?seed=pdf6",
    dateAdded: "2023-04-20",
    size: "6.8 MB",
  },
];
