import React, { useState } from 'react';
import { useEditorStore } from './store/editorStore';
import { Upload, Download, Undo2, Redo2, Moon, Sun, Trash2, RotateCw, FlipHorizontal2 } from 'lucide-react';
import CanvasEditor from './components/CanvasEditor';

const FILTER_CONFIG = [
  { k: 'brightness', l: 'Brightness', m: 0, M: 200 },
  { k: 'contrast', l: 'Contrast', m: 0, M: 200 },
  { k: 'saturation', l: 'Saturation', m: 0, M: 200 },
  { k: 'grayscale', l: 'Grayscale', m: 0, M: 100 },
  { k: 'blur', l: 'Blur', m: 0, M: 20 },
  { k: 'sepia', l: 'Sepia', m: 0, M: 100 },
  { k: 'hueRotate', l: 'Hue Rotate', m: 0, M: 360 },
  { k: 'invert', l: 'Invert', m: 0, M: 100 },
];

const PRESETS = [
  {
    name: 'B&W',
    icon: '⚫',
    filters: { grayscale: 100, brightness: 100, contrast: 100, saturation: 100, blur: 0, sepia: 0, hueRotate: 0, invert: 0 },
  },
  {
    name: 'Sepia',
    icon: '📷',
    filters: { sepia: 100, brightness: 100, contrast: 100, saturation: 100, grayscale: 0, blur: 0, hueRotate: 0, invert: 0 },
  },
  {
    name: 'Vivid',
    icon: '🌈',
    filters: { brightness: 120, contrast: 130, saturation: 120, grayscale: 0, blur: 0, sepia: 0, hueRotate: 0, invert: 0 },
  },
  {
    name: 'Warm',
    icon: '🔥',
    filters: { brightness: 110, saturation: 80, contrast: 120, grayscale: 0, blur: 0, sepia: 0, hueRotate: 0, invert: 0 },
  },
];

function App() {
  const { darkMode, toggleDarkMode } = useEditorStore();
  const [uploadedImage, setUploadedImage] = useState(null);
  const [filters, setFilters] = useState({ brightness: 100, contrast: 100, saturation: 100, grayscale: 0, blur: 0, sepia: 0, hueRotate: 0, invert: 0 });
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.querySelector('canvas');
        if (canvas) {
          canvas.width = Math.min(img.width, 1200);
          canvas.height = Math.min(img.height, 800);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setUploadedImage(file.name);
          saveToHistory(canvas.toDataURL('image/png'), { brightness: 100, contrast: 100, saturation: 100, grayscale: 0, blur: 0, sepia: 0, hueRotate: 0, invert: 0 }, 0, false, false);
          setFilters({ brightness: 100, contrast: 100, saturation: 100, grayscale: 0, blur: 0, sepia: 0, hueRotate: 0, invert: 0 });
          setRotation(0);
          setFlipH(false);
          setFlipV(false);
        }
      };
      img.src = evt.target.result;
    };
    reader.readAsDataURL(file);
  };

  const saveToHistory = (imageData, filtersData, rotVal, flipHVal, flipVVal) => {
    setHistory(prev => [...prev.slice(0, historyIndex + 1), { imageData, filtersData, rotVal, flipHVal, flipVVal }]);
    setHistoryIndex(prev => prev + 1);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const state = history[newIndex];
      const canvas = document.querySelector('canvas');
      if (canvas) {
        const img = new Image();
        img.onload = () => {
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = state.imageData;
      }
      setFilters(state.filtersData);
      setRotation(state.rotVal);
      setFlipH(state.flipHVal);
      setFlipV(state.flipVVal);
      setHistoryIndex(newIndex);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      const state = history[newIndex];
      const canvas = document.querySelector('canvas');
      if (canvas) {
        const img = new Image();
        img.onload = () => {
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = state.imageData;
      }
      setFilters(state.filtersData);
      setRotation(state.rotVal);
      setFlipH(state.flipHVal);
      setFlipV(state.flipVVal);
      setHistoryIndex(newIndex);
    }
  };

  const handleDownload = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `quickit-${Date.now()}.png`;
    link.click();
  };

  const handleClear = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    setUploadedImage(null);
    setFilters({ brightness: 100, contrast: 100, saturation: 100, grayscale: 0, blur: 0, sepia: 0, hueRotate: 0, invert: 0 });
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
    setHistory([]);
    setHistoryIndex(-1);
  };

  React.useEffect(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    const f = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) grayscale(${filters.grayscale}%) blur(${filters.blur}px) sepia(${filters.sepia}%) hue-rotate(${filters.hueRotate}deg) invert(${filters.invert}%)`;
    canvas.style.filter = f;
    canvas.style.transform = `rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`;
    // Ensure canvas uses its own stacking context to prevent filter inheritance
    canvas.style.isolation = 'isolate';
  }, [filters, rotation, flipH, flipV]);

  return (
    <div className={`h-screen flex flex-col transition-colors ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
      <header className={`border-b backdrop-blur ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
        <div className="px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg shadow ${darkMode ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white' : 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white'}`}>✨</div>
            <div>
              <h1 className={`text-2xl font-black tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>Quickit</h1>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Pro Image Editor</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold cursor-pointer shadow-sm transition-all ${darkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}>
              <Upload size={17} /> Upload
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>

            <div className={`flex gap-1 p-1 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
              <button
                onClick={handleUndo}
                disabled={historyIndex <= 0}
                className={`p-2 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-300'}`}
              >
                <Undo2 size={17} />
              </button>
              <button
                onClick={handleRedo}
                disabled={historyIndex >= history.length - 1 || history.length === 0}
                className={`p-2 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-300'}`}
              >
                <Redo2 size={17} />
              </button>
            </div>

            <button
              onClick={handleDownload}
              disabled={!uploadedImage}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-white shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed ${darkMode ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
            >
              <Download size={17} /> Download
            </button>

            <button
              onClick={handleClear}
              disabled={!uploadedImage}
              className={`p-2.5 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${darkMode ? 'text-red-400 hover:bg-red-900/30' : 'text-red-600 hover:bg-red-100'}`}
            >
              <Trash2 size={17} />
            </button>

            <button onClick={toggleDarkMode} className={`p-2.5 rounded-lg transition-colors ${darkMode ? 'bg-slate-800 hover:bg-slate-700 text-yellow-400' : 'bg-slate-200 hover:bg-slate-300 text-blue-700'}`}>
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 gap-4 lg:gap-6 p-4 lg:p-6 overflow-hidden">
        <aside className={`w-80 rounded-2xl border p-5 overflow-y-auto shadow-sm ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'}`}>
          {uploadedImage ? (
            <div className="space-y-6">
              <div>
                <h3 className={`text-sm font-bold uppercase tracking-wide mb-4 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Filters</h3>
                <div className="space-y-3">
                  {FILTER_CONFIG.map((f) => (
                    <div key={f.k}>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{f.l}</label>
                        <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${darkMode ? 'bg-slate-800 text-blue-300' : 'bg-slate-100 text-blue-700'}`}>{filters[f.k]}</span>
                      </div>
                      <input type="range" min={f.m} max={f.M} value={filters[f.k]} onChange={(e) => setFilters({ ...filters, [f.k]: Number(e.target.value) })} onMouseUp={() => { const canvas = document.querySelector('canvas'); if (canvas && uploadedImage) saveToHistory(canvas.toDataURL('image/png'), filters, rotation, flipH, flipV); }} className="w-full h-2 bg-gradient-to-r from-slate-300 to-blue-500 rounded-lg appearance-none cursor-pointer accent-blue-500" />
                    </div>
                  ))}
                </div>
              </div>
              <div className={`h-px ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
              <div>
                <h3 className={`text-sm font-bold uppercase tracking-wide mb-4 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Transform</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Rotate</label>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${darkMode ? 'bg-slate-800 text-purple-300' : 'bg-slate-100 text-purple-700'}`}>{rotation}°</span>
                    </div>
                    <input type="range" min="0" max="360" value={rotation} onChange={(e) => setRotation(Number(e.target.value))} onMouseUp={() => { const canvas = document.querySelector('canvas'); if (canvas && uploadedImage) saveToHistory(canvas.toDataURL('image/png'), filters, rotation, flipH, flipV); }} className="w-full h-2 bg-gradient-to-r from-slate-300 to-purple-500 rounded-lg appearance-none cursor-pointer accent-purple-500" />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setFlipH(!flipH); setTimeout(() => { const canvas = document.querySelector('canvas'); if (canvas && uploadedImage) saveToHistory(canvas.toDataURL('image/png'), filters, rotation, !flipH, flipV); }, 0); }} className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${flipH ? (darkMode ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white') : (darkMode ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-200 text-slate-700 hover:bg-slate-300')}`}>
                      <div className="flex items-center justify-center gap-1.5">
                        <FlipHorizontal2 size={14} /> Flip H
                      </div>
                    </button>
                    <button onClick={() => { setFlipV(!flipV); setTimeout(() => { const canvas = document.querySelector('canvas'); if (canvas && uploadedImage) saveToHistory(canvas.toDataURL('image/png'), filters, rotation, flipH, !flipV); }, 0); }} className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${flipV ? (darkMode ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white') : (darkMode ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-200 text-slate-700 hover:bg-slate-300')}`}>
                      <div className="flex items-center justify-center gap-1.5">
                        <RotateCw size={14} /> Flip V
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-14">
              <div className="text-5xl mb-3 opacity-40">🎨</div>
              <p className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Tools are ready</p>
              <p className={`text-sm mt-2 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Upload an image to unlock filters and transforms.</p>
            </div>
          )}

          <div className={`mt-6 p-3 rounded-xl text-xs ${darkMode ? 'bg-slate-800/80 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
            Tip: use Undo/Redo after each major adjustment for faster experimentation.
          </div>
        </aside>

        <main className={`flex-1 rounded-2xl border shadow-sm overflow-hidden relative ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className={`h-12 border-b flex items-center justify-between px-4 text-xs ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
            <span>{uploadedImage ? `Editing: ${uploadedImage}` : 'Canvas workspace'}</span>
            <span>{uploadedImage ? `${historyIndex + 1}/${history.length || 1} history` : 'Upload to begin'}</span>
          </div>

          <div className="h-[calc(100%-3rem)] flex items-center justify-center p-6" style={{ isolation: 'isolate' }}>
            {!uploadedImage && (
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                <div className="text-center">
                  <div className="text-6xl mb-4 opacity-40">📸</div>
                  <p className={`text-3xl font-extrabold tracking-tight ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Upload an Image</p>
                  <p className={`text-sm mt-2 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Your editing canvas will appear here instantly.</p>
                </div>
              </div>
            )}

            <div style={{ isolation: 'isolate', position: 'relative' }} className="w-full h-full flex items-center justify-center">
              <CanvasEditor uploadedImage={uploadedImage} darkMode={darkMode} />
            </div>
          </div>
        </main>

        <aside className={`w-72 rounded-2xl border p-5 overflow-y-auto shadow-sm ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="space-y-6">
            <div>
              <h3 className={`text-sm font-bold uppercase tracking-wide mb-3 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>File</h3>
              <div className={`p-3 rounded-lg text-sm truncate ${darkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800'}`} title={uploadedImage || 'No file'}>
                {uploadedImage || 'No file selected'}
              </div>
            </div>

            <div>
              <h3 className={`text-sm font-bold uppercase tracking-wide mb-3 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Status</h3>
              <div className={`space-y-2 text-xs rounded-lg p-3 ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'}`}>
                <div className="flex justify-between"><span>Mode</span><span className="font-semibold">{darkMode ? 'Dark' : 'Light'}</span></div>
                <div className="flex justify-between"><span>Rotation</span><span className="font-semibold">{rotation}°</span></div>
                <div className="flex justify-between"><span>History</span><span className="font-semibold">{Math.max(historyIndex + 1, 0)}</span></div>
              </div>
            </div>

            {uploadedImage && (
              <>
                <div className={`h-px ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
                <div>
                  <h3 className={`text-sm font-bold uppercase tracking-wide mb-3 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Presets</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {PRESETS.map((preset) => (
                      <button
                        key={preset.name}
                        onClick={() => {
                          const newF = preset.filters;
                          setFilters(newF);
                          setTimeout(() => {
                            const canvas = document.querySelector('canvas');
                            if (canvas && uploadedImage) saveToHistory(canvas.toDataURL('image/png'), newF, rotation, flipH, flipV);
                          }, 0);
                        }}
                        className={`p-3 rounded-lg text-center text-xs font-semibold transition-colors border ${darkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700' : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'}`}
                      >
                        <div className="text-lg mb-1">{preset.icon}</div>
                        {preset.name}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
