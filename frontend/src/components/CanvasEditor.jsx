import React, { useRef, useEffect, useState } from 'react';
import { useEditorStore } from '../store/editorStore';

const CanvasEditor = ({ uploadedImage, darkMode }) => {
  const canvasRef = useRef(null);
  const { activeTool, toolColor, toolSize, toolOpacity } = useEditorStore();
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });

  // Initialize canvas with white background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const getMousePos = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e) => {
    const pos = getMousePos(e);

    if (activeTool === 'brush' || activeTool === 'pencil' || activeTool === 'eraser') {
      setIsDrawing(true);
      setLastPos(pos);
    }

    if (activeTool === 'text') {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const text = prompt('Enter text:');
      if (text) {
        ctx.fillStyle = toolColor;
        ctx.font = '20px Arial';
        ctx.fillText(text, pos.x, pos.y);
      }
    }

    if (activeTool === 'shape-rect') {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.strokeStyle = toolColor;
      ctx.lineWidth = toolSize;
      ctx.strokeRect(pos.x, pos.y, 100, 100);
    }

    if (activeTool === 'shape-circle') {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.strokeStyle = toolColor;
      ctx.lineWidth = toolSize;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 50, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const handleMouseMove = (e) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getMousePos(e);

    if (activeTool === 'brush') {
      ctx.strokeStyle = toolColor;
      ctx.lineWidth = toolSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = toolOpacity;

      ctx.beginPath();
      ctx.moveTo(lastPos.x, lastPos.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else if (activeTool === 'pencil') {
      ctx.strokeStyle = toolColor;
      ctx.lineWidth = toolSize;
      ctx.lineCap = 'square';
      ctx.lineJoin = 'miter';
      ctx.globalAlpha = 1;

      ctx.beginPath();
      ctx.moveTo(lastPos.x, lastPos.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else if (activeTool === 'eraser') {
      ctx.globalAlpha = 1;
      ctx.clearRect(pos.x - toolSize / 2, pos.y - toolSize / 2, toolSize, toolSize);
    }

    setLastPos(pos);
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full relative">
      <canvas
        ref={canvasRef}
        width={1200}
        height={800}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className={`rounded-xl cursor-crosshair max-w-full max-h-full transition-all duration-300 ${uploadedImage ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} ${darkMode ? 'border-2 border-slate-700 shadow-[0_0_0_1px_rgba(51,65,85,0.3)]' : 'border-2 border-slate-300 shadow-lg'}`}
      />
    </div>
  );
};

export { CanvasEditor as default };

