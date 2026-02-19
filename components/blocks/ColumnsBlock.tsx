'use client';

import React from 'react';
import { ColumnsComponent as ColumnsType } from '@/types';
import { Columns2, Columns3, Columns4 } from 'lucide-react';

interface ColumnsComponentProps {
  component: ColumnsType;
  isSelected: boolean;
  onUpdate: (updates: Partial<ColumnsType>) => void;
  children?: React.ReactNode;
}

export const ColumnsComponent: React.FC<ColumnsComponentProps> = ({
  component,
  isSelected,
  onUpdate,
  children,
}) => {
  const getGridClasses = () => {
    const gapClasses = {
      sm: 'gap-2',
      md: 'gap-4',
      lg: 'gap-6',
    };

    const distributionClasses = {
      'equal': `grid-cols-${component.columnCount}`,
      '60-40': 'grid-cols-[60%_40%]',
      '40-60': 'grid-cols-[40%_60%]',
      '33-66': 'grid-cols-[33%_66%]',
      '66-33': 'grid-cols-[66%_33%]',
    };

    return `grid ${distributionClasses[component.distribution]} ${gapClasses[component.gap]}`;
  };

  const renderEmptyColumn = (index: number) => (
    <div
      key={index}
      className="border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[200px] 
        flex items-center justify-center bg-gray-50"
    >
      <p className="text-sm text-gray-400">Drop components here</p>
    </div>
  );

  return (
    <div className="w-full py-4 px-6">
      <div className={getGridClasses()}>
        {component.children.length === 0
          ? Array.from({ length: component.columnCount }).map((_, i) => renderEmptyColumn(i))
          : children}
      </div>

      {isSelected && (
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Number of Columns</label>
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => onUpdate({ columnCount: 2 })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.columnCount === 2
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Columns2 size={20} strokeWidth={2} className="mx-auto" />
              </button>
              <button
                onClick={() => onUpdate({ columnCount: 3 })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.columnCount === 3
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Columns3 size={20} strokeWidth={2} className="mx-auto" />
              </button>
              <button
                onClick={() => onUpdate({ columnCount: 4 })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.columnCount === 4
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Columns4 size={20} strokeWidth={2} className="mx-auto" />
              </button>
            </div>
          </div>

          {component.columnCount === 2 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Column Distribution</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => onUpdate({ distribution: 'equal' })}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    component.distribution === 'equal'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  50 / 50
                </button>
                <button
                  onClick={() => onUpdate({ distribution: '60-40' })}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    component.distribution === '60-40'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  60 / 40
                </button>
                <button
                  onClick={() => onUpdate({ distribution: '40-60' })}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    component.distribution === '40-60'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  40 / 60
                </button>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Gap Size</label>
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => onUpdate({ gap: 'sm' })}
                className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  component.gap === 'sm'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Small
              </button>
              <button
                onClick={() => onUpdate({ gap: 'md' })}
                className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  component.gap === 'md'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Medium
              </button>
              <button
                onClick={() => onUpdate({ gap: 'lg' })}
                className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  component.gap === 'lg'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Large
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
