import React from 'react';
import { Sun, Contrast, Palette } from 'lucide-react';

const FilterControls = ({ filters, onFilterChange }) => {
  const handleChange = (filterName, value) => {
    onFilterChange({
      ...filters,
      [filterName]: parseInt(value),
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-base font-bold text-slate-800">Filters</h3>

      {/* Brightness */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-slate-700 font-medium text-sm">
            <Sun className="w-4 h-4 text-amber-500" />
            Brightness
          </label>
          <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded">
            {filters.brightness}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="200"
          value={filters.brightness}
          onChange={(e) => handleChange('brightness', e.target.value)}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
        />
      </div>

      {/* Contrast */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-slate-700 font-medium text-sm">
            <Contrast className="w-4 h-4 text-blue-500" />
            Contrast
          </label>
          <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded">
            {filters.contrast}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="200"
          value={filters.contrast}
          onChange={(e) => handleChange('contrast', e.target.value)}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
      </div>

      {/* Saturation */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-slate-700 font-medium text-sm">
            <Palette className="w-4 h-4 text-rose-500" />
            Saturation
          </label>
          <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded">
            {filters.saturation}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="200"
          value={filters.saturation}
          onChange={(e) => handleChange('saturation', e.target.value)}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
        />
      </div>
    </div>
  );
};

export default FilterControls;
