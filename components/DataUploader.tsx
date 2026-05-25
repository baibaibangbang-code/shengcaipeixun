'use client';

import { useState } from 'react';

interface DataUploaderProps {
  onUpload: (file: File) => Promise<void>;
}

export default function DataUploader({ onUpload }: DataUploaderProps) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await onUpload(file);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-600 text-center">
        {uploading ? '上传中...' : '上传数据'}
        <input type="file" accept=".xlsx,.xls" onChange={handleFileChange} className="hidden" />
      </label>
    </div>
  );
}