import React, { useState } from 'react';
import { Upload, RotateCw, File } from 'lucide-react';
import { validateImageFile } from '../utils/imageUtils';

const UploadSection = ({ onImageSelect, isLoading, selectedFileName }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    onImageSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    onImageSelect(file);
  };

  return (
    <div className="space-y-3">
      <h3 className="text-base font-bold text-slate-800">Upload</h3>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`rounded-lg border-2 border-dashed transition-all p-6 text-center cursor-pointer ${
          dragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-slate-300 bg-slate-50 hover:border-slate-400'
        }`}
      >
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileSelect}
          disabled={isLoading}
          className="hidden"
          id="file-input"
        />

        <label
          htmlFor="file-input"
          className="flex flex-col items-center gap-2 cursor-pointer"
        >
          <Upload className="w-6 h-6 text-slate-600" />
          <div>
            <p className="font-semibold text-slate-700 text-sm">
              {selectedFileName ? 'Replace image' : 'Choose file'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              JPG, PNG, WEBP • Max 5MB
            </p>
          </div>
        </label>
      </div>

      {selectedFileName && (
        <div className="flex items-center gap-2 bg-slate-100 p-2 rounded-lg text-xs text-slate-700">
          <File className="w-3 h-3" />
          <span className="truncate">{selectedFileName}</span>
        </div>
      )}

      {isLoading && (
        <div className="flex items-center justify-center gap-2 text-slate-600">
          <RotateCw className="w-4 h-4 animate-spin" />
          <span className="text-sm">Uploading...</span>
        </div>
      )}
    </div>
  );
};

export default UploadSection;
