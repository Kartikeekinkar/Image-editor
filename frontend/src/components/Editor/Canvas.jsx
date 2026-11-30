import React, { useRef, useEffect, useState } from 'react';
import { useEditorStore } from '../../store/editorStore';

const Canvas = () => {
  const canvasRef = useRef(null);
  const { 
    setCanvas, 
    activeTool, 
    toolColor, 
    toolSize, 
    zoom,
    layers,
    selectedLayerId
  } = useEditorStore();
  
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      setCanvas(canvas);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, [setCanvas]);

  const getMousePos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / (zoom / 100),
      y: (e.clientY - rect.top) / (zoom / 100),
    };
  };

  const handleMouseDown = (e) => {
    if (activeTool === 'brush' || activeTool === 'pencil') {
      setIsDrawing(true);
      const pos = getMousePos(e);
      setLastPos(pos);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const pos = getMousePos(e);

    if (activeTool === 'brush') {
      ctx.strokeStyle = toolColor;
      ctx.lineWidth = toolSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 1 - toolSize / 100;
      
      ctx.beginPath();
      ctx.moveTo(lastPos.x, lastPos.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }

    setLastPos(pos);
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  return (
    <div className="flex-1 bg-slate-200 overflow-auto flex items-center justify-center">
      <div style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}>
        <canvas
          ref={canvasRef}
          width={1000}
          height={800}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="bg-white shadow-2xl cursor-crosshair"
        />
      </div>
    </div>
  );
};

export default Canvas;
