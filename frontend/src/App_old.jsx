import React, { useState, useRef } from 'react';
import { useEditorStore } from './store/editorStore';
import { 
  Upload, Download, Undo2, Redo2, Moon, Sun, Palette, 
  Brush, Eraser, Type, Square, Circle, Pencil, ZoomIn, ZoomOut,
  RotateCw, FlipHorizontal, Sparkles, Share2, X
} from 'lucide-react';
import CanvasEditor from './components/CanvasEditor';

/**
 * Main App Component - Complete Professional Image Editor
 * Lots of features: Drawing, Text, Shapes, Filters, Adjustments
 */
function App() {
  const { darkMode, toggleDarkMode, undo, redo, activeTool, setActiveTool, toolColor, setToolColor, toolSize, setToolSize } = useEditorStore();
  const [uploadedImage, setUploadedImage] = useState(null);
  const [zoom, setZoom] = useState(100);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [filters, setFilters] = useState({
    brightness: 100,
    contrast: 100,
    grayscale: 0,
    blur: 0,
    saturation: 100,
    sepia: 0,
    hueRotate: 0,
  });
  const canvasRef = useRef(null);


  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.querySelector('canvas');
          if (canvas) {
            canvas.width = img.width > 1200 ? 1200 : img.width;
            canvas.height = img.height > 800 ? 800 : img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            setUploadedImage(file.name);
          }
        };
        img.onerror = () => {
          console.error('Image failed to load');
          alert('Failed to load image. Please try another file.');
        };
        img.src = readerEvent.target.result;
      };
      reader.onerror = () => {
        console.error('FileReader error:', reader.error);
        alert('Failed to read file.');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `quickit-${Date.now()}.png`;
      link.click();
    }
  };

  const handleClear = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      setUploadedImage(null);
      setFilters({ brightness: 100, contrast: 100, grayscale: 0, blur: 0, saturation: 100, sepia: 0, hueRotate: 0 });
      setRotation(0);
    }
  };

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleFlip = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.scale(-1, 1);
      ctx.drawImage(canvas, -canvas.width, 0);
    }
  };

  return (
    <div className={`h-screen flex flex-col ${darkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>
      {/* Top Navbar */}
      <nav className={`h-20 border-b ${darkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-white'} flex items-center justify-between px-6 shadow-md`}>
        <div className="flex items-center gap-3">
          <span className="text-3xl">🎨</span>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Quickit
          </h1>
          <p className={`text-xs ml-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Simple Image Editor
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Upload Button */}
          <label className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold cursor-pointer transition ${
            darkMode
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}>
            <Upload size={20} />
            <span>Upload Photo</span>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>

          {/* Undo/Redo */}
          <button
            onClick={undo}
            className={`p-2.5 rounded-lg transition ${
              darkMode
                ? 'hover:bg-slate-800 text-slate-300'
                : 'hover:bg-slate-100 text-slate-600'
            }`}
            title="Undo"
          >
            <Undo2 size={20} />
          </button>

          <button
            onClick={redo}
            className={`p-2.5 rounded-lg transition ${
              darkMode
                ? 'hover:bg-slate-800 text-slate-300'
                : 'hover:bg-slate-100 text-slate-600'
            }`}
            title="Redo"
          >
            <Redo2 size={20} />
          </button>

          <div className={`w-px h-6 ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}></div>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold transition ${
              darkMode
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
            title="Download"
          >
            <Download size={20} />
            <span>Download</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className={`p-2.5 rounded-lg transition ${
              darkMode
                ? 'bg-slate-800 hover:bg-slate-700 text-amber-400'
                : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden gap-4 p-4">
        {/* Left Sidebar - Tools */}
        <div className={`w-20 rounded-lg border ${darkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-white'} flex flex-col items-center gap-2 p-3 shadow-sm`}>
          <p className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Tools</p>

          {/* Brush Tool */}
          <button
            onClick={() => setActiveTool('brush')}
            className={`p-3 rounded-lg transition ${
              activeTool === 'brush'
                ? darkMode ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'
                : darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
            }`}
            title="Brush (Pencil)"
          >
            <Brush size={20} />
          </button>

          {/* Eraser Tool */}
          <button
            onClick={() => setActiveTool('eraser')}
            className={`p-3 rounded-lg transition ${
              activeTool === 'eraser'
                ? darkMode ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'
                : darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
            }`}
            title="Eraser"
          >
            <Eraser size={20} />
          </button>

          {/* Text Tool */}
          <button
            onClick={() => setActiveTool('text')}
            className={`p-3 rounded-lg transition ${
              activeTool === 'text'
                ? darkMode ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'
                : darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
            }`}
            title="Text Tool"
          >
            <Type size={20} />
          </button>

          {/* Color Palette */}
          <div className={`w-12 h-px ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}></div>
          
          <label className={`p-3 rounded-lg cursor-pointer transition ${
            darkMode
              ? 'hover:bg-slate-800 text-slate-300'
              : 'hover:bg-slate-100 text-slate-600'
          }`}
            title="Color"
          >
            <Palette size={20} />
            <input
              type="color"
              value={toolColor}
              onChange={(e) => setToolColor(e.target.value)}
              className="hidden"
            />
          </label>
        </div>

        {/* Center Canvas */}
        <div className={`flex-1 rounded-lg border ${darkMode ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-white'} flex flex-col items-center justify-center overflow-auto shadow-sm relative`}>
          {!uploadedImage && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-opacity-50 z-10 pointer-events-none">
              <Upload size={48} className={darkMode ? 'text-slate-500 mx-auto mb-3' : 'text-slate-400 mx-auto mb-3'} />
              <p className={`text-lg font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Upload a photo to start editing
              </p>
              <p className={`text-sm mt-2 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                Click the "Upload Photo" button at the top
              </p>
            </div>
          )}
          <CanvasEditor uploadedImage={uploadedImage} />
        </div>

        {/* Right Sidebar - Properties */}
        <div className={`w-64 rounded-lg border ${darkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-white'} flex flex-col p-4 shadow-sm overflow-y-auto`}>
          <p className={`text-sm font-bold mb-4 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
            Tool Properties
          </p>

          {/* Brush Size */}
          <div className="mb-6">
            <label className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Size: {toolSize}px
            </label>
            <input
              type="range"
              min="1"
              max="50"
              value={toolSize}
              onChange={(e) => setToolSize(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Color Picker */}
          <div className="mb-6">
            <label className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Color
            </label>
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={toolColor}
                onChange={(e) => setToolColor(e.target.value)}
                className="w-12 h-12 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={toolColor}
                readOnly
                className={`flex-1 px-3 py-2 rounded-lg text-xs font-mono ${
                  darkMode
                    ? 'bg-slate-800 text-slate-300 border-slate-700'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                } border`}
              />
            </div>
          </div>

          {/* Info */}
          <div className={`mt-auto pt-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
            <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
              {uploadedImage ? `Editing: ${uploadedImage}` : 'No image loaded'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
