'use client';

import React from 'react';
import { HeaderComponent as HeaderType } from '@/types';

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
    <div className="w-full">
      <HeadingTag
        style={{
          textAlign: component.alignment,
          color: component.color,
        }}
        className="font-bold"
        contentEditable={isSelected}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate({ content: e.currentTarget.textContent || '' })}
      >
        {component.content}
      </HeadingTag>
      {isSelected && (
        <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Level</label>
            <select
              value={component.level}
              onChange={(e) => onUpdate({ level: parseInt(e.target.value) as 1 | 2 | 3 | 4 | 5 | 6 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              {[1, 2, 3, 4, 5, 6].map((level) => (
                <option key={level} value={level}>
                  H{level}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Alignment</label>
            <select
              value={component.alignment}
              onChange={(e) => onUpdate({ alignment: e.target.value as 'left' | 'center' | 'right' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Color</label>
            <input
              type="color"
              value={component.color}
              onChange={(e) => onUpdate({ color: e.target.value })}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
        </div>
      )}
    </div>
  );
};
