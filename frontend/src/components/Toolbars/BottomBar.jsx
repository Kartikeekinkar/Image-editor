import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { ZoomIn, ZoomOut, Grid3x3 } from 'lucide-react';

const BottomBar = () => {
  const { darkMode, zoom, setZoom, canvas } = useEditorStore();

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 10, 200));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 10, 50));
  };

  const handleZoomReset = () => {
    setZoom(100);
  };

  return (
    <div className={`h-16 border-t ${darkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-white'} flex items-center justify-between px-6 gap-4`}>
      {/* Left - Zoom Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleZoomOut}
          className={`p-2 rounded-lg transition-colors ${
            darkMode
              ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
              : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
          }`}
          title="Zoom Out (50% minimum)"
        >
          <ZoomOut size={20} />
        </button>

        <div className={`w-24 px-3 py-2 rounded-lg text-center text-sm font-medium ${
          darkMode
            ? 'bg-slate-800 text-slate-300'
            : 'bg-slate-100 text-slate-700'
        }`}>
          {zoom}%
        </div>

        <button
          onClick={handleZoomIn}
          className={`p-2 rounded-lg transition-colors ${
            darkMode
              ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
              : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
          }`}
          title="Zoom In (200% maximum)"
        >
          <ZoomIn size={20} />
        </button>

        <button
          onClick={handleZoomReset}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            darkMode
              ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
          title="Reset Zoom to 100%"
        >
          Reset
        </button>
      </div>

      {/* Center - Canvas Info */}
      <div className={`text-sm font-medium ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>
        {canvas ? `Canvas: ${canvas.width} × ${canvas.height}px` : 'Loading canvas...'}
      </div>

      {/* Right - Grid Toggle (placeholder) */}
      <button
        className={`p-2 rounded-lg transition-colors ${
          darkMode
            ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
            : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
        }`}
        title="Toggle Grid (Coming Soon)"
      >
        <Grid3x3 size={20} />
      </button>
    </div>
  );
};

export default BottomBar;
