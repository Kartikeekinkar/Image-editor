import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import TopNavbar from '../Toolbars/TopNavbar';
import LeftToolbar from '../Toolbars/LeftToolbar';
import Canvas from './Canvas';
import RightPanel from '../Panels/RightPanel';
import BottomBar from '../Toolbars/BottomBar';

const EditorLayout = () => {
  const { darkMode } = useEditorStore();

  return (
    <div className={`h-screen flex flex-col ${darkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>
      {/* Top Navbar */}
      <TopNavbar />

      {/* Main Editor Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Toolbar */}
        <LeftToolbar />

        {/* Canvas */}
        <Canvas />

        {/* Right Panel */}
        <RightPanel />
      </div>

      {/* Bottom Bar */}
      <BottomBar />
    </div>
  );
};

export default EditorLayout;
