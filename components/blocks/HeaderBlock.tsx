'use client';

import React from 'react';
import { HeaderComponent as HeaderType } from '@/types';
import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

interface HeaderComponentProps {
  component: HeaderType;
  isSelected: boolean;
  onUpdate: (updates: Partial<HeaderType>) => void;
}

export const HeaderComponent: React.FC<HeaderComponentProps> = ({
  component,
  isSelected,
  onUpdate,
}) => {
  const HeadingTag = `h${component.level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

  return (
    <div className="w-full py-4 px-6">
      <HeadingTag
        style={{
          textAlign: component.alignment,
          color: component.color,
        }}
        className="font-bold outline-none focus:outline-none"
        contentEditable={isSelected}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate({ content: e.currentTarget.textContent || '' })}
      >
        {component.content}
      </HeadingTag>
      {isSelected && (
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Heading Level</label>
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              {[1, 2, 3, 4, 5, 6].map((level) => (
                <button
                  key={level}
                  onClick={() => onUpdate({ level: level as 1 | 2 | 3 | 4 | 5 | 6 })}
                  className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    component.level === level
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  H{level}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Alignment</label>
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => onUpdate({ alignment: 'left' })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.alignment === 'left'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlignLeft size={16} strokeWidth={2} className="mx-auto" />
              </button>
              <button
                onClick={() => onUpdate({ alignment: 'center' })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.alignment === 'center'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlignCenter size={16} strokeWidth={2} className="mx-auto" />
              </button>
              <button
                onClick={() => onUpdate({ alignment: 'right' })}
                className={`flex-1 p-2 rounded-md transition-all ${
                  component.alignment === 'right'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlignRight size={16} strokeWidth={2} className="mx-auto" />
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={component.color}
                onChange={(e) => onUpdate({ color: e.target.value })}
                className="w-12 h-12 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={component.color}
                onChange={(e) => onUpdate({ color: e.target.value })}
                className="flex-1 px-3 py-2 text-sm font-mono border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
