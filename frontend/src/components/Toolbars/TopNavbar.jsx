import React from 'react';
import { 
  Upload, 
  Download, 
  Save, 
  Undo2, 
  Redo2, 
  Moon, 
  Sun,
  Share2,
  FileJson
} from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';

const TopNavbar = () => {
  const { darkMode, toggleDarkMode, undo, redo } = useEditorStore();

  const handleExport = async () => {
    const canvas = document.querySelector('canvas');
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `edited-${Date.now()}.png`;
    link.click();
  };

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.querySelector('canvas');
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <nav className={`${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} border-b flex items-center justify-between px-6 py-3 shadow-sm`}>
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <div className={`w-10 h-10 rounded-lg ${darkMode ? 'bg-gradient-to-br from-blue-500 to-purple-600' : 'bg-gradient-to-br from-blue-400 to-purple-500'} flex items-center justify-center`}>
          <span className="text-white font-bold text-lg">🎨</span>
        </div>
        <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Pro Editor
        </h1>
      </div>

      {/* Center: File Actions */}
      <div className="flex items-center gap-3">
        <label className={`p-2 rounded-lg cursor-pointer transition ${
          darkMode 
            ? 'hover:bg-slate-800 text-slate-300' 
            : 'hover:bg-slate-100 text-slate-600'
        }`}>
          <Upload className="w-5 h-5" />
          <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
        </label>

        <button
          onClick={undo}
          className={`p-2 rounded-lg transition ${
            darkMode 
              ? 'hover:bg-slate-800 text-slate-300' 
              : 'hover:bg-slate-100 text-slate-600'
          }`}
        >
          <Undo2 className="w-5 h-5" />
        </button>

        <button
          onClick={redo}
          className={`p-2 rounded-lg transition ${
            darkMode 
              ? 'hover:bg-slate-800 text-slate-300' 
              : 'hover:bg-slate-100 text-slate-600'
          }`}
        >
          <Redo2 className="w-5 h-5" />
        </button>

        <div className={`w-px h-6 ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`} />

        <button
          onClick={handleExport}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${
            darkMode
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          <Download className="w-4 h-4" />
          Export
        </button>

        <button
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${
            darkMode
              ? 'bg-purple-600 hover:bg-purple-700 text-white'
              : 'bg-purple-500 hover:bg-purple-600 text-white'
          }`}
        >
          <Share2 className="w-4 h-4" />
          Share
        </button>
      </div>

      {/* Right: Theme Toggle */}
      <button
        onClick={toggleDarkMode}
        className={`p-2 rounded-lg transition ${
          darkMode 
            ? 'bg-slate-800 hover:bg-slate-700 text-yellow-400' 
            : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
        }`}
      >
        {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
    </nav>
  );
};

export default TopNavbar;
