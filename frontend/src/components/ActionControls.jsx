import React from 'react';
import { Download, Save, RotateCcw, Trash2 } from 'lucide-react';

const ActionControls = ({
  imageUrl,
  fileId,
  onReset,
  onDelete,
  onDownload,
  onSave,
  isLoading,
  fileName,
}) => {
  return (
    <div className="space-y-2">
      <h3 className="text-base font-bold text-slate-800">Actions</h3>

      <button
        onClick={onReset}
        disabled={isLoading || !imageUrl}
        className="w-full flex items-center justify-center gap-2 bg-slate-600 hover:bg-slate-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition text-sm"
      >
        <RotateCcw className="w-4 h-4" />
        Reset
      </button>

      <button
        onClick={() => onDownload(imageUrl, fileName)}
        disabled={isLoading || !imageUrl}
        className="w-full flex items-center justify-center gap-2 bg-slate-600 hover:bg-slate-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition text-sm"
      >
        <Download className="w-4 h-4" />
        Download Edited Image
      </button>

      <button
        onClick={onSave}
        disabled={isLoading || !imageUrl}
        className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition text-sm"
      >
        <Save className="w-4 h-4" />
        Save to ImageKit
      </button>

      {fileId && (
        <button
          onClick={() => onDelete(fileId)}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition text-sm"
        >
          <Trash2 className="w-4 h-4" />
          Delete Original
        </button>
      )}
    </div>
  );
};

export default ActionControls;
