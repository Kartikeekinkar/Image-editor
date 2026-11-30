import React from 'react';
import { RotateCcw, RotateCw, FlipHorizontal2, FlipVertical2 } from 'lucide-react';


const TransformControls = ({ transformations, onTransform }) => {
  const handleRotateLeft = () => {
    const newRotation = ((transformations.rotation - 90) % 360 + 360) % 360;
    onTransform({
      ...transformations,
      rotation: newRotation,
    });
  };

  const handleRotateRight = () => {
    const newRotation = (transformations.rotation + 90) % 360;
    onTransform({
      ...transformations,
      rotation: newRotation,
    });
  };

  const handleFlipHorizontal = () => {
    onTransform({
      ...transformations,
      flipHorizontal: !transformations.flipHorizontal,
    });
  };

  const handleFlipVertical = () => {
    onTransform({
      ...transformations,
      flipVertical: !transformations.flipVertical,
    });
  };

  return (
    <div className="space-y-3">
      <h3 className="text-base font-bold text-slate-800">Transform</h3>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={handleRotateLeft}
          className="flex items-center justify-center gap-1 bg-slate-700 hover:bg-slate-800 text-white font-semibold py-2 px-3 rounded-lg transition text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Rotate -90°
        </button>

        <button
          onClick={handleRotateRight}
          className="flex items-center justify-center gap-1 bg-slate-700 hover:bg-slate-800 text-white font-semibold py-2 px-3 rounded-lg transition text-sm"
        >
          <RotateCw className="w-4 h-4" />
          Rotate +90°
        </button>

        <button
          onClick={handleFlipHorizontal}
          className={`flex items-center justify-center gap-1 font-semibold py-2 px-3 rounded-lg transition text-sm ${
            transformations.flipHorizontal
              ? 'bg-slate-800 text-white'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          <FlipHorizontal2 className="w-4 h-4" />
          Flip H
        </button>

        <button
          onClick={handleFlipVertical}
          className={`flex items-center justify-center gap-1 font-semibold py-2 px-3 rounded-lg transition text-sm ${
            transformations.flipVertical
              ? 'bg-slate-800 text-white'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          <FlipVertical2 className="w-4 h-4" />
          Flip V
        </button>
      </div>

      <div className="bg-slate-100 p-2 rounded-lg text-xs text-slate-600">
        <p>
          Rotation: <span className="font-bold">{transformations.rotation}°</span>
        </p>
      </div>
    </div>
  );
};

export default TransformControls;
