import React from 'react';
import { 
  MousePointer,
  Crop,
  Pencil,
  PenTool,
  Type,
  Square,
  Circle,
  Sparkles,
  Wand2,
  Sliders,
  Palette,
  Users,
  Zap
} from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';

const LeftToolbar = () => {
  const { activeTool, setActiveTool, darkMode } = useEditorStore();

  const tools = [
    { id: 'select', icon: MousePointer, label: 'Select', group: 'basic' },
    { id: 'crop', icon: Crop, label: 'Crop', group: 'basic' },
    { id: 'brush', icon: PenTool, label: 'Brush', group: 'draw' },
    { id: 'pencil', icon: Pencil, label: 'Pencil', group: 'draw' },
    { id: 'eraser', icon: Palette, label: 'Eraser', group: 'draw' },
    { id: 'text', icon: Type, label: 'Text', group: 'draw' },
    { id: 'shapes', icon: Square, label: 'Shapes', group: 'draw' },
    { id: 'filters', icon: Sparkles, label: 'Filters', group: 'effects' },
    { id: 'blur', icon: Wand2, label: 'Blur', group: 'effects' },
    { id: 'adjust', icon: Sliders, label: 'Adjust', group: 'effects' },
    { id: 'remove_bg', icon: Wand2, label: 'Remove BG', group: 'ai' },
    { id: 'enhance', icon: Zap, label: 'Enhance', group: 'ai' },
  ];

  const toolGroups = {
    basic: 'Selection',
    draw: 'Drawing',
    effects: 'Effects',
    ai: 'AI Tools'
  };

  return (
    <div className={`w-20 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} border-r flex flex-col items-center gap-2 p-3 overflow-y-auto`}>
      {/* Render tools grouped */}
      {Object.entries(toolGroups).map(([groupId, groupName]) => {
        const groupTools = tools.filter(t => t.group === groupId);
        return (
          <div key={groupId} className="w-full">
            <p className={`text-xs font-semibold px-2 py-2 text-center ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              {groupName.length > 6 ? groupName.substring(0, 2) : groupName}
            </p>
            {groupTools.map((tool) => {
              const Icon = tool.icon;
              const isActive = activeTool === tool.id;
              return (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  title={tool.label}
                  className={`w-14 h-14 rounded-lg flex items-center justify-center transition ${
                    isActive
                      ? darkMode
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-500 text-white'
                      : darkMode
                      ? 'hover:bg-slate-800 text-slate-400 hover:text-white'
                      : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </button>
              );
            })}
            {groupId !== 'ai' && <div className={`h-px my-1 ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`} />}
          </div>
        );
      })}
    </div>
  );
};

export default LeftToolbar;
