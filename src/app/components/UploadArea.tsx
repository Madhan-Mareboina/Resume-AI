import React, { useRef, useState } from 'react';
import { Upload, Lock } from 'lucide-react';

interface UploadAreaProps {
  onFileSelect: (file: File) => void;
  isUploading: boolean;
}

export function UploadArea({ onFileSelect, isUploading }: UploadAreaProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      alert('Please upload a PDF or DOCX file only.');
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10485760) {
      alert('File size must be less than 10MB.');
      return;
    }

    onFileSelect(file);
  };

  return (
    <div className="bg-blue-200 p-8 rounded-2xl shadow-xl max-w-2xl mx-auto">
      <div
        className={`rounded-xl p-12 flex flex-col items-center cursor-pointer transition-all duration-300 ${
          isDragging
            ? 'border-2 border-blue-500 bg-blue-50'
            : 'border-2 border-dashed border-slate-300 bg-white hover:border-blue-500 hover:bg-blue-50'
        } ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <Upload className="w-12 h-12 text-blue-500 mb-4" />
        <p className="text-lg font-semibold">
          {isUploading ? 'Analyzing your resume...' : 'Drop your file here (or) '}
          {!isUploading && <span className="text-blue-600">choose a file</span>}
        </p>
        <p className="text-sm text-slate-400 mt-2">PDF or DOCX only. (Max 10MB)</p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileInput}
          className="hidden"
        />
      </div>
      <p className="mt-4 text-xs text-slate-500 flex items-center justify-center">
        <Lock className="w-4 h-4 mr-1 text-green-600" />
        100% Secure & Private
      </p>
    </div>
  );
}
