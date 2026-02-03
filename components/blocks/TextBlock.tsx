'use client';

import React from 'react';
import { TextComponent as TextType } from '@/types';

interface TextComponentProps {
  component: TextType;
  isSelected: boolean;
  onUpdate: (updates: Partial<TextType>) => void;
}

export const TextComponent: React.FC<TextComponentProps> = ({
  component,
  isSelected,
  onUpdate,
}) => {
  return (
    <div className="w-full">
      <p
        style={{
          fontSize: component.fontSize,
          textAlign: component.alignment,
          color: component.color,
        }}
        contentEditable={isSelected}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate({ content: e.currentTarget.textContent || '' })}
      >
        {component.content}
      </p>
      {isSelected && (
        <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Font Size</label>
            <input
              type="text"
              value={component.fontSize}
              onChange={(e) => onUpdate({ fontSize: e.target.value })}
              placeholder="e.g., 16px, 1rem"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Alignment</label>
            <select
              value={component.alignment}
              onChange={(e) => onUpdate({ alignment: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
              <option value="justify">Justify</option>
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
