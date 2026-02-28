import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface UploadAreaProps {
  onUpload: (file: File) => void;
  currentLogo: string | null;
  onClear: () => void;
}

export function UploadArea({ onUpload, currentLogo, onClear }: UploadAreaProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onUpload(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.type.startsWith('image/')) {
        onUpload(file);
      }
    }
  };

  if (currentLogo) {
    return (
      <div className="relative rounded-xl border border-zinc-200 bg-zinc-50 p-4 flex flex-col items-center justify-center overflow-hidden group">
        <img src={currentLogo} alt="Uploaded Logo" className="max-h-32 object-contain" />
        <button
          onClick={onClear}
          className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-full shadow-sm text-zinc-500 hover:text-zinc-900 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-xl border-2 border-dashed p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${
        isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-zinc-300 hover:border-zinc-400 bg-zinc-50 hover:bg-zinc-100'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      <div className="p-3 bg-white rounded-full shadow-sm mb-4">
        <Upload className="w-6 h-6 text-zinc-600" />
      </div>
      <h3 className="text-sm font-medium text-zinc-900 mb-1">Upload your logo</h3>
      <p className="text-xs text-zinc-500">Drag and drop or click to browse</p>
      <p className="text-xs text-zinc-400 mt-2">PNG, JPG up to 5MB (Transparent PNG recommended)</p>
    </div>
  );
}
