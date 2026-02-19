'use client';

import React from 'react';
import { ContainerComponent as ContainerType } from '@/types';

interface ContainerComponentProps {
  component: ContainerType;
  isSelected: boolean;
  onUpdate: (updates: Partial<ContainerType>) => void;
  children?: React.ReactNode;
}

export const ContainerComponent: React.FC<ContainerComponentProps> = ({
  component,
  isSelected,
  onUpdate,
  children,
}) => {
  const getMaxWidthClass = () => {
    const widthClasses = {
      full: 'max-w-full',
      lg: 'max-w-6xl',
      md: 'max-w-4xl',
      sm: 'max-w-2xl',
    };
    return widthClasses[component.maxWidth];
  };

  const getPaddingClass = () => {
    const paddingClasses = {
      none: 'p-0',
      sm: 'p-4',
      md: 'p-8',
      lg: 'p-12',
    };
    return paddingClasses[component.padding];
  };

  return (
    <div className="w-full py-4">
      <div
        className={`${getMaxWidthClass()} ${getPaddingClass()} mx-auto rounded-lg`}
        style={{ backgroundColor: component.backgroundColor }}
      >
        {component.children.length === 0 ? (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 min-h-[200px] flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-900 mb-1">Empty Container</p>
              <p className="text-xs text-gray-500">Drop components or columns here</p>
            </div>
          </div>
        ) : (
          children
        )}
      </div>

      {isSelected && (
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-4 px-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Width</label>
            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => onUpdate({ maxWidth: 'sm' })}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  component.maxWidth === 'sm'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Small
              </button>
              <button
                onClick={() => onUpdate({ maxWidth: 'md' })}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  component.maxWidth === 'md'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Medium
              </button>
              <button
                onClick={() => onUpdate({ maxWidth: 'lg' })}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  component.maxWidth === 'lg'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Large
              </button>
              <button
                onClick={() => onUpdate({ maxWidth: 'full' })}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  component.maxWidth === 'full'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Full
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Padding</label>
            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => onUpdate({ padding: 'none' })}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  component.padding === 'none'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                None
              </button>
              <button
                onClick={() => onUpdate({ padding: 'sm' })}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  component.padding === 'sm'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Small
              </button>
              <button
                onClick={() => onUpdate({ padding: 'md' })}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  component.padding === 'md'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Medium
              </button>
              <button
                onClick={() => onUpdate({ padding: 'lg' })}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  component.padding === 'lg'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Large
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Background Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={component.backgroundColor}
                onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
                className="w-12 h-12 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={component.backgroundColor}
                onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
                className="flex-1 px-3 py-2 text-sm font-mono border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
