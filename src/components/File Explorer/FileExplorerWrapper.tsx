"use client";

import { useState } from "react";
import FileExplorer from "./FileExplorer";
import FileViewer from "./FileViewer";

export default function FileExplorerWrapper() {
  const [selectedFile, setSelectedFile] = useState<any>(null);

  return (
    <div className="flex h-full">
      <div className="w-1/3 border-r">
        <FileExplorer onFileSelect={(file) => setSelectedFile(file)} />
      </div>

      <div className="flex-1 overflow-auto">
        {selectedFile ? (
          <FileViewer file={selectedFile} onClose={() => setSelectedFile(null)} />
        ) : (
          <p className="p-10 text-gray-500">Select a file to view/edit</p>
        )}
      </div>
    </div>
  );
}
