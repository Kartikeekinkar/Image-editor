import React from 'react';
import { RotateCw } from 'lucide-react';

/**
 * Image preview component
 * Displays the edited image with live preview
 */
const ImagePreview = ({ imageUrl, isLoading, filters, transformations }) => {
  if (!imageUrl) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-100 rounded-lg border-2 border-dashed border-slate-300">
        <div className="text-center">
          <p className="text-slate-500 text-sm font-semibold">
            No image uploaded
          </p>
          <p className="text-slate-400 text-xs mt-1">
            Upload an image to see the preview
          </p>
        </div>
      </div>
    );
  }

  // Calculate CSS filter string for local images
  const getCSSFilters = () => {
    if (imageUrl.startsWith('data:') || imageUrl.startsWith('file:')) {
      const brightnessPercent = filters?.brightness || 100;
      const contrastPercent = filters?.contrast || 100;
      const saturationPercent = filters?.saturation || 100;
      const rotation = transformations?.rotation || 0;
      const flipH = transformations?.flipHorizontal ? -1 : 1;
      const flipV = transformations?.flipVertical ? -1 : 1;

      return {
        filter: `brightness(${brightnessPercent}%) contrast(${contrastPercent}%) saturate(${saturationPercent}%)`,
        transform: `rotate(${rotation}deg) scaleX(${flipH}) scaleY(${flipV})`,
      };
    }
    return {};
  };

  const filters_style = getCSSFilters();

  return (
    <div className="h-full flex flex-col items-center justify-center bg-slate-100 rounded-lg overflow-hidden relative border border-slate-200">
      {isLoading && (
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center z-10">
          <div className="flex flex-col items-center gap-2">
            <RotateCw className="w-8 h-8 text-white animate-spin" />
            <p className="text-white font-semibold text-sm">Processing...</p>
          </div>
        </div>
      )}

      <img
        src={imageUrl}
        alt="Preview"
        style={filters_style}
        className="max-w-full max-h-full object-contain transition-all duration-300"
        onError={(e) => {
          console.error('Image load error:', e);
          e.target.src =
            'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="16" fill="%23999"%3EImage failed to load%3C/text%3E%3C/svg%3E';
        }}
      />
    </div>
  );
};

export default ImagePreview;
