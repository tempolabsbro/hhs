import React from "react";
import FileUpload from "@/components/file-upload";
import { PdfList } from "@/components/pdf-list";
import { ThemeSwitcher } from "@/components/theme-switcher";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-background p-4">
      <div className="w-full max-w-md mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-foreground">PDF Viewer</h1>
          <ThemeSwitcher />
        </div>

        <FileUpload />

        <div className="mt-6">
          <PdfList />
        </div>
      </div>
    </main>
  );
}
