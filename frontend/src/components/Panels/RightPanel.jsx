import React, { useState } from 'react';
import { useEditorStore } from '../../store/editorStore';

const RightPanel = () => {
  const {
    activeTool,
    toolColor,
    toolSize,
    toolOpacity,
    setToolColor,
    setToolSize,
    setToolOpacity,
    darkMode,
    layers,
    selectedLayerId,
    selectLayer,
    deleteLayer,
    updateLayer,
    addLayer
  } = useEditorStore();

  return (
    <div className={`w-80 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} border-l overflow-y-auto`}>
      {/* Tool Properties */}
      <div className={`p-4 border-b ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
        <h3 className={`text-sm font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Tool Properties
        </h3>

        {/* Color */}
        <div className="mb-4">
          <label className={`text-xs font-semibold mb-2 block ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Color
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={toolColor}
              onChange={(e) => setToolColor(e.target.value)}
              className="w-12 h-12 rounded-lg cursor-pointer"
            />
            <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              {toolColor}
            </span>
          </div>
        </div>

        {/* Size */}
        <div className="mb-4">
          <label className={`text-xs font-semibold mb-2 block ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Size: {toolSize}px
          </label>
          <input
            type="range"
            min="1"
            max="50"
            value={toolSize}
            onChange={(e) => setToolSize(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Opacity */}
        <div className="mb-4">
          <label className={`text-xs font-semibold mb-2 block ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Opacity: {Math.round(toolOpacity * 100)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={toolOpacity}
            onChange={(e) => setToolOpacity(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      {/* Layers Panel */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Layers
          </h3>
          <button
            onClick={() => addLayer({ type: 'raster' })}
            className={`px-3 py-1 rounded text-xs font-semibold transition ${
              darkMode
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            +
          </button>
        </div>

        {/* Layers List */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {layers.length === 0 ? (
            <p className={`text-xs text-center py-8 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              No layers. Click + to add one.
            </p>
          ) : (
            layers.map((layer) => (
              <div
                key={layer.id}
                onClick={() => selectLayer(layer.id)}
                className={`p-3 rounded-lg cursor-pointer transition ${
                  selectedLayerId === layer.id
                    ? darkMode
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-500 text-white'
                    : darkMode
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{layer.name}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteLayer(layer.id);
                    }}
                    className="text-xs opacity-70 hover:opacity-100"
                  >
                    ✕
                  </button>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={layer.opacity}
                  onChange={(e) =>
                    updateLayer(layer.id, { opacity: parseFloat(e.target.value) })
                  }
                  className="w-full mt-2 text-xs"
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default RightPanel;
